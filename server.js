import dotenv from 'dotenv'
dotenv.config({ path: '.env' })
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import bodyParser from 'body-parser';
import OpenAI from 'openai';
import axios from 'axios';
import FormData from 'form-data';

const app = express();
const server = createServer(app);

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
}));
app.use(express.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST', 'PATCH', 'DELETE']
    },
    maxHttpBufferSize: 1e7 // 10MB for video frames
});

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Python Proctoring Backend Configuration
const PROCTORING_API_URL = process.env.PROCTORING_API_URL || 'http://localhost:5001';

const users = {};
const rooms = {};
const interviewSessions = {};
const proctoringMonitors = {}; // Track proctoring status per room

// Helper function to call OpenAI
async function callOpenAI(prompt, systemPrompt = "You are a helpful assistant.") {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: prompt }
            ],
            temperature: 0.7,
        });
        return response.choices[0].message.content;
    } catch (error) {
        console.error('OpenAI Error:', error);
        throw error;
    }
}

// Function to send frame to Python proctoring backend
async function sendFrameToProctoring(meetingId, frameData) {
    try {
        // Convert base64 to buffer
        const base64Data = frameData.replace(/^data:image\/\w+;base64,/, '');
        const buffer = Buffer.from(base64Data, 'base64');

        const formData = new FormData();
        formData.append('frame', buffer, {
            filename: 'frame.jpg',
            contentType: 'image/jpeg'
        });
        formData.append('meetingId', meetingId);

        const response = await axios.post(`${PROCTORING_API_URL}/analyze_frame`, formData, {
            headers: {
                ...formData.getHeaders()
            },
            timeout: 5000 // 5 second timeout
        });

        return response.data;
    } catch (error) {
        console.error('Error sending frame to proctoring backend:', error.message);
        return null;
    }
}

io.on('connection', (socket) => {
    console.log("Socket Connected " + socket.id);

    socket.on("disconnect", () => {
        Object.keys(rooms).forEach(meetingId => {
            rooms[meetingId].users = rooms[meetingId].users.filter(x => x !== socket.id);
        });
        delete users[socket.id];
    });

    socket.on("join", (data) => {
        const meetingId = data.meetingId;
        users[socket.id] = { meetingId };
        
        if (!rooms[meetingId]) {
            rooms[meetingId] = {
                meetingId,
                users: []
            };
            
            // Initialize interview session
            interviewSessions[meetingId] = {
                currentQuestionIndex: 0,
                questions: [],
                submissions: [],
                candidatePerformance: [],
                startTime: null,
                endTime: null
            };

            // Initialize proctoring monitor
            proctoringMonitors[meetingId] = {
                isActive: false,
                violations: [],
                headPoseCount: 0,
                gazeCount: 0,
                mobileCount: 0
            };
        }
        rooms[meetingId].users.push(socket.id);
        console.log("User entered room: " + meetingId + " user: " + socket.id);
    });

    // ==================== PROCTORING HANDLERS ====================

    socket.on('startProctoring', async (data) => {
        const { meetingId } = data;
        
        if (proctoringMonitors[meetingId]) {
            proctoringMonitors[meetingId].isActive = true;
            
            // Notify Python backend to start monitoring session
            try {
                await axios.post(`${PROCTORING_API_URL}/start_session`, {
                    meetingId,
                    timestamp: new Date().toISOString()
                });
            } catch (error) {
                console.error('Error starting proctoring session:', error.message);
            }

            // Broadcast to all users in room
            rooms[meetingId]?.users.forEach((user) => {
                io.to(user).emit('proctoringStatus', {
                    isActive: true,
                    message: 'Proctoring monitoring started'
                });
            });

            console.log(`Proctoring started for room ${meetingId}`);
        }
    });

    socket.on('stopProctoring', async (data) => {
        const { meetingId } = data;
        
        if (proctoringMonitors[meetingId]) {
            proctoringMonitors[meetingId].isActive = false;

            // Notify Python backend to end session
            try {
                await axios.post(`${PROCTORING_API_URL}/end_session`, {
                    meetingId,
                    timestamp: new Date().toISOString()
                });
            } catch (error) {
                console.error('Error ending proctoring session:', error.message);
            }

            rooms[meetingId]?.users.forEach((user) => {
                io.to(user).emit('proctoringStatus', {
                    isActive: false,
                    message: 'Proctoring monitoring stopped'
                });
            });

            console.log(`Proctoring stopped for room ${meetingId}`);
        }
    });

    socket.on('videoFrame', async (data) => {
        const { meetingId, frame } = data;
        
        if (!proctoringMonitors[meetingId]?.isActive) return;

        // Send frame to Python proctoring backend
        const result = await sendFrameToProctoring(meetingId, frame);

        if (result && result.violations && result.violations.length > 0) {
            // Process violations
            result.violations.forEach(violation => {
                const violationData = {
                    violationType: violation.type, // 'head_pose', 'gaze', 'mobile'
                    details: violation.message,
                    severity: violation.severity || 'medium',
                    timestamp: new Date().toISOString()
                };

                // Update counters
                if (violation.type === 'head_pose') {
                    proctoringMonitors[meetingId].headPoseCount++;
                } else if (violation.type === 'gaze') {
                    proctoringMonitors[meetingId].gazeCount++;
                } else if (violation.type === 'mobile') {
                    proctoringMonitors[meetingId].mobileCount++;
                }

                proctoringMonitors[meetingId].violations.push(violationData);

                // Broadcast violation to all users in room
                rooms[meetingId]?.users.forEach((user) => {
                    io.to(user).emit('proctoringViolation', violationData);
                });
            });

            console.log(`Violations detected in room ${meetingId}:`, result.violations);
        }
    });

    socket.on('getProctoringReport', async (data) => {
        const { meetingId } = data;
        
        try {
            const response = await axios.get(`${PROCTORING_API_URL}/get_report/${meetingId}`);
            socket.emit('proctoringReport', response.data);
        } catch (error) {
            console.error('Error fetching proctoring report:', error.message);
            socket.emit('proctoringError', { 
                message: 'Failed to fetch proctoring report' 
            });
        }
    });

    // ==================== AI INTERVIEW HANDLERS ====================

    socket.on('startInterview', async (data) => {
        const { meetingId, difficulty, topics, numberOfQuestions } = data;
        
        try {
            const session = interviewSessions[meetingId];
            session.startTime = new Date();

            const prompt = `You are an expert technical interviewer. Generate ${numberOfQuestions || 3} high-quality coding interview questions.

Requirements:
- Difficulty Level: ${difficulty || 'medium'}
- Topics to cover: ${topics?.join(', ') || 'arrays, strings, algorithms, data structures'}
- Each question should be practical and test real problem-solving skills
- Include edge cases and constraints

For each question, provide:
1. A unique ID (1, 2, 3...)
2. A clear, concise title
3. A detailed problem description (2-4 paragraphs)
4. 2-3 concrete examples with input/output
5. Constraints (array size limits, value ranges, etc.)
6. Expected time and space complexity
7. Topics/tags for categorization
8. Difficulty level

IMPORTANT: Return ONLY a valid JSON array with no additional text, markdown formatting, or code blocks. Just pure JSON.

JSON Structure:
[
  {
    "id": 1,
    "title": "Two Sum Problem",
    "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
    "examples": [
      "Input: nums = [2,7,11,15], target = 9\\nOutput: [0,1]\\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].",
      "Input: nums = [3,2,4], target = 6\\nOutput: [1,2]"
    ],
    "constraints": [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists"
    ],
    "difficulty": "easy",
    "topics": ["array", "hash-table"],
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)"
  }
]

Generate the questions now:`;

            const text = await callOpenAI(prompt, "You are an expert technical interviewer. Generate coding questions in pure JSON format only.");
            
            // Clean and parse JSON
            let cleanText = text.trim();
            cleanText = cleanText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
            cleanText = cleanText.replace(/^[^[\{]*/, '').replace(/[^}\]]*$/, '');
            
            const questions = JSON.parse(cleanText);
            
            interviewSessions[meetingId].questions = questions;
            
            // Broadcast questions to all users in the room
            rooms[meetingId].users.forEach((user) => {
                io.to(user).emit('questionsGenerated', {
                    questions,
                    currentIndex: 0,
                    totalQuestions: questions.length
                });
            });
            
            console.log(`Generated ${questions.length} questions for room ${meetingId}`);
            
        } catch (error) {
            console.error('Error generating questions:', error);
            socket.emit('interviewError', { 
                message: 'Failed to generate questions. Please check your API key and try again.',
                error: error.message 
            });
        }
    });

    socket.on('submitCode', async (data) => {
        const { meetingId, code, language, questionId } = data;
        
        try {
            const session = interviewSessions[meetingId];
            const question = session.questions.find(q => q.id === questionId);
            
            if (!question) {
                socket.emit('evaluationError', { message: 'Question not found' });
                return;
            }

            const evaluationPrompt = `You are an expert code reviewer evaluating a candidate's solution in a technical interview.

QUESTION:
Title: ${question.title}
Description: ${question.description}
Expected Complexity: Time ${question.timeComplexity}, Space ${question.spaceComplexity}

CANDIDATE'S SOLUTION:
Language: ${language}
Code:
${code}

EVALUATION CRITERIA:
1. Correctness (40 points): Does the solution solve the problem correctly? Does it handle edge cases?
2. Time Complexity (20 points): How efficient is the algorithm?
3. Space Complexity (15 points): How memory-efficient is it?
4. Code Quality (25 points): Is it readable, well-structured, and following best practices?

Provide a detailed, constructive evaluation. Be fair but thorough.

IMPORTANT: Return ONLY a valid JSON object with no markdown, code blocks, or extra text.

JSON Structure:
{
  "correctness": "correct|partially_correct|incorrect",
  "correctnessScore": 85,
  "correctnessExplanation": "The solution correctly handles most cases but misses...",
  "timeComplexity": "O(n log n)",
  "timeComplexityScore": 75,
  "timeComplexityExplanation": "Uses sorting which is O(n log n). Could be optimized to O(n) using...",
  "spaceComplexity": "O(n)",
  "spaceComplexityScore": 80,
  "spaceComplexityExplanation": "Uses additional array storage...",
  "codeQuality": 85,
  "codeQualityExplanation": "Well-structured with good variable names. Consider adding comments for...",
  "overallScore": 82,
  "feedback": "Good solution overall! The logic is sound and handles most test cases. However, there's room for optimization...",
  "strengths": [
    "Clear variable naming",
    "Handles edge cases well",
    "Good code structure"
  ],
  "weaknesses": [
    "Could be more efficient",
    "Missing inline comments"
  ],
  "suggestions": [
    "Consider using a hash map for O(n) time complexity",
    "Add edge case handling for empty arrays",
    "Use more descriptive variable names"
  ],
  "edgeCasesHandled": ["empty array", "single element"],
  "edgeCasesMissed": ["duplicate values", "negative numbers"]
}

Evaluate now:`;

            const text = await callOpenAI(evaluationPrompt, "You are an expert code reviewer. Return only pure JSON with no formatting.");
            
            // Clean and parse JSON
            let cleanText = text.trim();
            cleanText = cleanText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
            cleanText = cleanText.replace(/^[^{]*/, '').replace(/[^}]*$/, '');
            
            const evaluation = JSON.parse(cleanText);
            
            // Store submission
            session.submissions.push({
                questionId,
                code,
                language,
                evaluation,
                timestamp: new Date()
            });
            
            session.candidatePerformance.push({
                questionId,
                questionTitle: question.title,
                score: evaluation.overallScore,
                correctness: evaluation.correctness
            });
            
            // Broadcast evaluation to all users
            rooms[meetingId].users.forEach((user) => {
                io.to(user).emit('codeEvaluated', {
                    questionId,
                    evaluation,
                    nextQuestionAvailable: session.currentQuestionIndex < session.questions.length - 1,
                    currentProgress: {
                        completed: session.submissions.length,
                        total: session.questions.length
                    }
                });
            });
            
            console.log(`Evaluated code for question ${questionId} in room ${meetingId}. Score: ${evaluation.overallScore}`);
            
        } catch (error) {
            console.error('Error evaluating code:', error);
            socket.emit('evaluationError', { 
                message: 'Failed to evaluate code. Please try again.',
                error: error.message 
            });
        }
    });

    socket.on('nextQuestion', (data) => {
        const { meetingId } = data;
        const session = interviewSessions[meetingId];
        
        if (session.currentQuestionIndex < session.questions.length - 1) {
            session.currentQuestionIndex++;
            
            rooms[meetingId].users.forEach((user) => {
                io.to(user).emit('questionChanged', {
                    currentIndex: session.currentQuestionIndex,
                    question: session.questions[session.currentQuestionIndex],
                    progress: {
                        current: session.currentQuestionIndex + 1,
                        total: session.questions.length
                    }
                });
            });
            
            console.log(`Moved to question ${session.currentQuestionIndex + 1} in room ${meetingId}`);
        } else {
            // Interview completed
            session.endTime = new Date();
            const avgScore = session.candidatePerformance.length > 0
                ? session.candidatePerformance.reduce((acc, p) => acc + p.score, 0) / session.candidatePerformance.length
                : 0;
            
            rooms[meetingId].users.forEach((user) => {
                io.to(user).emit('interviewCompleted', {
                    averageScore: avgScore,
                    performance: session.candidatePerformance,
                    totalQuestions: session.questions.length,
                    duration: Math.round((session.endTime - session.startTime) / 1000 / 60),
                    proctoringViolations: proctoringMonitors[meetingId]?.violations.length || 0
                });
            });
            
            console.log(`Interview completed in room ${meetingId}. Average score: ${avgScore.toFixed(2)}`);
        }
    });

    // ==================== WebRTC HANDLERS ====================

    socket.on("iceCandidate", ({ candidate }) => {
        const meetingId = users[socket.id]?.meetingId;
        if (!meetingId) return;
        
        const otherUsers = rooms[meetingId]?.users || [];
        otherUsers.forEach((user) => {
            if (user !== socket.id) {
                io.to(user).emit('iceCandidate', { candidate });
            }
        });
    });

    socket.on('localDescription', ({ description }) => {
        const meetingId = users[socket.id]?.meetingId;
        if (!meetingId) return;
        
        const otherUsers = rooms[meetingId]?.users || [];
        otherUsers.forEach((user) => {
            if (user !== socket.id) {
                io.to(user).emit('localDescription', { description });
            }
        });
    });

    socket.on('remoteDescription', ({ description }) => {
        const meetingId = users[socket.id]?.meetingId;
        if (!meetingId) return;
        
        const otherUsers = rooms[meetingId]?.users || [];
        otherUsers.forEach((user) => {
            if (user !== socket.id) {
                io.to(user).emit('remoteDescription', { description });
            }
        });
    });

    socket.on('iceCandidateReply', ({ candidate }) => {
        const meetingId = users[socket.id]?.meetingId;
        if (!meetingId) return;
        
        const otherUsers = rooms[meetingId]?.users || [];
        otherUsers.forEach((user) => {
            if (user !== socket.id) {
                io.to(user).emit('iceCandidateReply', { candidate });
            }
        });
    });
});

app.get('/', (req, res) => {
    res.send("AI Interview Platform with Proctoring - Running");
});

app.get('/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        activeRooms: Object.keys(rooms).length,
        activeSessions: Object.keys(interviewSessions).length,
        proctoringMonitors: Object.keys(proctoringMonitors).filter(k => proctoringMonitors[k].isActive).length
    });
});

const PORT = process.env.PORT || 5006;
server.listen(PORT, () => {
    console.log(`🚀 AI Interview Server with Proctoring listening on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`🎥 Proctoring Backend: ${PROCTORING_API_URL}`);
});