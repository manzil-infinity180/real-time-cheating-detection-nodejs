
const QUESTION_BANK = {
    easy: [
        {
            id: 'easy_1',
            title: "Two Sum",
            description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
            examples: [
                "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].",
                "Input: nums = [3,2,4], target = 6\nOutput: [1,2]",
                "Input: nums = [3,3], target = 6\nOutput: [0,1]"
            ],
            constraints: [
                "2 <= nums.length <= 10^4",
                "-10^9 <= nums[i] <= 10^9",
                "-10^9 <= target <= 10^9",
                "Only one valid answer exists"
            ],
            difficulty: "easy",
            topics: ["array", "hash-table"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)"
        },
        {
            id: 'easy_2',
            title: "Valid Palindrome",
            description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, return true if it is a palindrome, or false otherwise.",
            examples: [
                "Input: s = \"A man, a plan, a canal: Panama\"\nOutput: true\nExplanation: \"amanaplanacanalpanama\" is a palindrome.",
                "Input: s = \"race a car\"\nOutput: false\nExplanation: \"raceacar\" is not a palindrome.",
                "Input: s = \" \"\nOutput: true\nExplanation: Empty string is a palindrome."
            ],
            constraints: [
                "1 <= s.length <= 2 * 10^5",
                "s consists only of printable ASCII characters"
            ],
            difficulty: "easy",
            topics: ["string", "two-pointers"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'easy_3',
            title: "Best Time to Buy and Sell Stock",
            description: "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
            examples: [
                "Input: prices = [7,1,5,3,6,4]\nOutput: 5\nExplanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.",
                "Input: prices = [7,6,4,3,1]\nOutput: 0\nExplanation: In this case, no transactions are done and the max profit = 0."
            ],
            constraints: [
                "1 <= prices.length <= 10^5",
                "0 <= prices[i] <= 10^4"
            ],
            difficulty: "easy",
            topics: ["array", "dynamic-programming"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'easy_4',
            title: "Valid Parentheses",
            description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order. Every close bracket has a corresponding open bracket of the same type.",
            examples: [
                "Input: s = \"()\"\nOutput: true",
                "Input: s = \"()[]{}\"\nOutput: true",
                "Input: s = \"(]\"\nOutput: false",
                "Input: s = \"([)]\"\nOutput: false"
            ],
            constraints: [
                "1 <= s.length <= 10^4",
                "s consists of parentheses only '()[]{}'."
            ],
            difficulty: "easy",
            topics: ["string", "stack"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)"
        },
        {
            id: 'easy_5',
            title: "Merge Two Sorted Lists",
            description: "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
            examples: [
                "Input: list1 = [1,2,4], list2 = [1,3,4]\nOutput: [1,1,2,3,4,4]",
                "Input: list1 = [], list2 = []\nOutput: []",
                "Input: list1 = [], list2 = [0]\nOutput: [0]"
            ],
            constraints: [
                "The number of nodes in both lists is in the range [0, 50].",
                "-100 <= Node.val <= 100",
                "Both list1 and list2 are sorted in non-decreasing order."
            ],
            difficulty: "easy",
            topics: ["linked-list", "recursion"],
            timeComplexity: "O(n + m)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'easy_6',
            title: "Maximum Subarray",
            description: "Given an integer array nums, find the subarray with the largest sum, and return its sum. A subarray is a contiguous non-empty sequence of elements within an array.",
            examples: [
                "Input: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nExplanation: The subarray [4,-1,2,1] has the largest sum 6.",
                "Input: nums = [1]\nOutput: 1\nExplanation: The subarray [1] has the largest sum 1.",
                "Input: nums = [5,4,-1,7,8]\nOutput: 23\nExplanation: The subarray [5,4,-1,7,8] has the largest sum 23."
            ],
            constraints: [
                "1 <= nums.length <= 10^5",
                "-10^4 <= nums[i] <= 10^4"
            ],
            difficulty: "easy",
            topics: ["array", "dynamic-programming", "divide-and-conquer"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'easy_7',
            title: "Remove Duplicates from Sorted Array",
            description: "Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums. Consider the number of unique elements of nums to be k, to get accepted, you need to do the following things: Change the array nums such that the first k elements of nums contain the unique elements in the order they were present in nums initially. The remaining elements of nums are not important as well as the size of nums. Return k.",
            examples: [
                "Input: nums = [1,1,2]\nOutput: 2, nums = [1,2,_]\nExplanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.",
                "Input: nums = [0,0,1,1,1,2,2,3,3,4]\nOutput: 5, nums = [0,1,2,3,4,_,_,_,_,_]"
            ],
            constraints: [
                "1 <= nums.length <= 3 * 10^4",
                "-100 <= nums[i] <= 100",
                "nums is sorted in non-decreasing order."
            ],
            difficulty: "easy",
            topics: ["array", "two-pointers"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)"
        }
    ],
    medium: [
        {
            id: 'med_1',
            title: "3Sum",
            description: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. Notice that the solution set must not contain duplicate triplets.",
            examples: [
                "Input: nums = [-1,0,1,2,-1,-4]\nOutput: [[-1,-1,2],[-1,0,1]]\nExplanation: The distinct triplets are [-1,0,1] and [-1,-1,2].",
                "Input: nums = [0,1,1]\nOutput: []\nExplanation: The only possible triplet does not sum up to 0.",
                "Input: nums = [0,0,0]\nOutput: [[0,0,0]]"
            ],
            constraints: [
                "3 <= nums.length <= 3000",
                "-10^5 <= nums[i] <= 10^5"
            ],
            difficulty: "medium",
            topics: ["array", "two-pointers", "sorting"],
            timeComplexity: "O(n²)",
            spaceComplexity: "O(n)"
        },
        {
            id: 'med_2',
            title: "Longest Substring Without Repeating Characters",
            description: "Given a string s, find the length of the longest substring without repeating characters. A substring is a contiguous non-empty sequence of characters within a string.",
            examples: [
                "Input: s = \"abcabcbb\"\nOutput: 3\nExplanation: The answer is \"abc\", with the length of 3.",
                "Input: s = \"bbbbb\"\nOutput: 1\nExplanation: The answer is \"b\", with the length of 1.",
                "Input: s = \"pwwkew\"\nOutput: 3\nExplanation: The answer is \"wke\", with the length of 3."
            ],
            constraints: [
                "0 <= s.length <= 5 * 10^4",
                "s consists of English letters, digits, symbols and spaces."
            ],
            difficulty: "medium",
            topics: ["string", "hash-table", "sliding-window"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(min(m, n))"
        },
        {
            id: 'med_3',
            title: "Container With Most Water",
            description: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store. Notice that you may not slant the container.",
            examples: [
                "Input: height = [1,8,6,2,5,4,8,3,7]\nOutput: 49\nExplanation: The vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. The max area of water is 49.",
                "Input: height = [1,1]\nOutput: 1"
            ],
            constraints: [
                "n == height.length",
                "2 <= n <= 10^5",
                "0 <= height[i] <= 10^4"
            ],
            difficulty: "medium",
            topics: ["array", "two-pointers", "greedy"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'med_4',
            title: "Group Anagrams",
            description: "Given an array of strings strs, group the anagrams together. You can return the answer in any order. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
            examples: [
                "Input: strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\nOutput: [[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]",
                "Input: strs = [\"\"]\nOutput: [[\"\"]]",
                "Input: strs = [\"a\"]\nOutput: [[\"a\"]]"
            ],
            constraints: [
                "1 <= strs.length <= 10^4",
                "0 <= strs[i].length <= 100",
                "strs[i] consists of lowercase English letters."
            ],
            difficulty: "medium",
            topics: ["array", "hash-table", "string", "sorting"],
            timeComplexity: "O(n * k log k)",
            spaceComplexity: "O(n * k)"
        },
        {
            id: 'med_5',
            title: "Product of Array Except Self",
            description: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation.",
            examples: [
                "Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]",
                "Input: nums = [-1,1,0,-3,3]\nOutput: [0,0,9,0,0]"
            ],
            constraints: [
                "2 <= nums.length <= 10^5",
                "-30 <= nums[i] <= 30",
                "The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer."
            ],
            difficulty: "medium",
            topics: ["array", "prefix-sum"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'med_6',
            title: "Longest Palindromic Substring",
            description: "Given a string s, return the longest palindromic substring in s. A string is palindromic if it reads the same forward and backward.",
            examples: [
                "Input: s = \"babad\"\nOutput: \"bab\"\nExplanation: \"aba\" is also a valid answer.",
                "Input: s = \"cbbd\"\nOutput: \"bb\""
            ],
            constraints: [
                "1 <= s.length <= 1000",
                "s consist of only digits and English letters."
            ],
            difficulty: "medium",
            topics: ["string", "dynamic-programming"],
            timeComplexity: "O(n²)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'med_7',
            title: "Search in Rotated Sorted Array",
            description: "There is an integer array nums sorted in ascending order (with distinct values). Prior to being passed to your function, nums is possibly rotated at an unknown pivot index k (1 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed). For example, [0,1,2,4,5,6,7] might be rotated at pivot index 3 and become [4,5,6,7,0,1,2]. Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums. You must write an algorithm with O(log n) runtime complexity.",
            examples: [
                "Input: nums = [4,5,6,7,0,1,2], target = 0\nOutput: 4",
                "Input: nums = [4,5,6,7,0,1,2], target = 3\nOutput: -1",
                "Input: nums = [1], target = 0\nOutput: -1"
            ],
            constraints: [
                "1 <= nums.length <= 5000",
                "-10^4 <= nums[i] <= 10^4",
                "All values of nums are unique.",
                "nums is an ascending array that is possibly rotated.",
                "-10^4 <= target <= 10^4"
            ],
            difficulty: "medium",
            topics: ["array", "binary-search"],
            timeComplexity: "O(log n)",
            spaceComplexity: "O(1)"
        }
    ],
    hard: [
        {
            id: 'hard_1',
            title: "Median of Two Sorted Arrays",
            description: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
            examples: [
                "Input: nums1 = [1,3], nums2 = [2]\nOutput: 2.00000\nExplanation: merged array = [1,2,3] and median is 2.",
                "Input: nums1 = [1,2], nums2 = [3,4]\nOutput: 2.50000\nExplanation: merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5."
            ],
            constraints: [
                "nums1.length == m",
                "nums2.length == n",
                "0 <= m <= 1000",
                "0 <= n <= 1000",
                "1 <= m + n <= 2000",
                "-10^6 <= nums1[i], nums2[i] <= 10^6"
            ],
            difficulty: "hard",
            topics: ["array", "binary-search", "divide-and-conquer"],
            timeComplexity: "O(log(m+n))",
            spaceComplexity: "O(1)"
        },
        {
            id: 'hard_2',
            title: "Trapping Rain Water",
            description: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
            examples: [
                "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6\nExplanation: The elevation map is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water are being trapped.",
                "Input: height = [4,2,0,3,2,5]\nOutput: 9"
            ],
            constraints: [
                "n == height.length",
                "1 <= n <= 2 * 10^4",
                "0 <= height[i] <= 10^5"
            ],
            difficulty: "hard",
            topics: ["array", "two-pointers", "dynamic-programming", "stack"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)"
        },
        {
            id: 'hard_3',
            title: "Longest Valid Parentheses",
            description: "Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring.",
            examples: [
                "Input: s = \"(()\"\nOutput: 2\nExplanation: The longest valid parentheses substring is \"()\".",
                "Input: s = \")()())\"\nOutput: 4\nExplanation: The longest valid parentheses substring is \"()()\".",
                "Input: s = \"\"\nOutput: 0"
            ],
            constraints: [
                "0 <= s.length <= 3 * 10^4",
                "s[i] is '(', or ')'."
            ],
            difficulty: "hard",
            topics: ["string", "dynamic-programming", "stack"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)"
        },
        {
            id: 'hard_4',
            title: "Merge k Sorted Lists",
            description: "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
            examples: [
                "Input: lists = [[1,4,5],[1,3,4],[2,6]]\nOutput: [1,1,2,3,4,4,5,6]\nExplanation: The linked-lists are:\n[\n  1->4->5,\n  1->3->4,\n  2->6\n]\nmerging them into one sorted list:\n1->1->2->3->4->4->5->6",
                "Input: lists = []\nOutput: []",
                "Input: lists = [[]]\nOutput: []"
            ],
            constraints: [
                "k == lists.length",
                "0 <= k <= 10^4",
                "0 <= lists[i].length <= 500",
                "-10^4 <= lists[i][j] <= 10^4",
                "lists[i] is sorted in ascending order.",
                "The sum of lists[i].length will not exceed 10^4."
            ],
            difficulty: "hard",
            topics: ["linked-list", "divide-and-conquer", "heap", "merge-sort"],
            timeComplexity: "O(N log k)",
            spaceComplexity: "O(log k)"
        },
        {
            id: 'hard_5',
            title: "Sliding Window Maximum",
            description: "You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window.",
            examples: [
                "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3,3,5,5,6,7]\nExplanation:\nWindow position                Max\n---------------               -----\n[1  3  -1] -3  5  3  6  7       3\n 1 [3  -1  -3] 5  3  6  7       3\n 1  3 [-1  -3  5] 3  6  7       5\n 1  3  -1 [-3  5  3] 6  7       5\n 1  3  -1  -3 [5  3  6] 7       6\n 1  3  -1  -3  5 [3  6  7]      7",
                "Input: nums = [1], k = 1\nOutput: [1]"
            ],
            constraints: [
                "1 <= nums.length <= 10^5",
                "-10^4 <= nums[i] <= 10^4",
                "1 <= k <= nums.length"
            ],
            difficulty: "hard",
            topics: ["array", "queue", "sliding-window", "heap", "monotonic-queue"],
            timeComplexity: "O(n)",
            spaceComplexity: "O(k)"
        },
        {
            id: 'hard_6',
            title: "Word Ladder",
            description: "A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that: Every adjacent pair of words differs by a single letter. Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to be in wordList. sk == endWord. Given two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.",
            examples: [
                "Input: beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]\nOutput: 5\nExplanation: One shortest transformation sequence is \"hit\" -> \"hot\" -> \"dot\" -> \"dog\" -> \"cog\", which is 5 words long.",
                "Input: beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]\nOutput: 0\nExplanation: The endWord \"cog\" is not in wordList, therefore there is no valid transformation sequence."
            ],
            constraints: [
                "1 <= beginWord.length <= 10",
                "endWord.length == beginWord.length",
                "1 <= wordList.length <= 5000",
                "wordList[i].length == beginWord.length",
                "beginWord, endWord, and wordList[i] consist of lowercase English letters.",
                "beginWord != endWord",
                "All the words in wordList are unique."
            ],
            difficulty: "hard",
            topics: ["hash-table", "string", "breadth-first-search"],
            timeComplexity: "O(M² × N)",
            spaceComplexity: "O(M² × N)"
        },
        {
            id: 'hard_7',
            title: "Regular Expression Matching",
            description: "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*' where: '.' Matches any single character. '*' Matches zero or more of the preceding element. The matching should cover the entire input string (not partial).",
            examples: [
                "Input: s = \"aa\", p = \"a\"\nOutput: false\nExplanation: \"a\" does not match the entire string \"aa\".",
                "Input: s = \"aa\", p = \"a*\"\nOutput: true\nExplanation: '*' means zero or more of the preceding element, 'a'. Therefore, by repeating 'a' once, it becomes \"aa\".",
                "Input: s = \"ab\", p = \".*\"\nOutput: true\nExplanation: \".*\" means \"zero or more (*) of any character (.)\"."
            ],
            constraints: [
                "1 <= s.length <= 20",
                "1 <= p.length <= 20",
                "s contains only lowercase English letters.",
                "p contains only lowercase English letters, '.', and '*'.",
                "It is guaranteed for each appearance of the character '*', there will be a previous valid character to match."
            ],
            difficulty: "hard",
            topics: ["string", "dynamic-programming", "recursion"],
            timeComplexity: "O(m × n)",
            spaceComplexity: "O(m × n)"
        }
    ]
};

function getRandomQuestions(numberOfQuestions = 3, difficulty = 'medium') {
    let pool = [];
    
    if (difficulty === 'mixed') {
        const easyCount = Math.ceil(numberOfQuestions * 0.33);
        const mediumCount = Math.ceil(numberOfQuestions * 0.34);
        const hardCount = numberOfQuestions - easyCount - mediumCount;
        
        pool = [
            ...getRandomFromArray(QUESTION_BANK.easy, easyCount),
            ...getRandomFromArray(QUESTION_BANK.medium, mediumCount),
            ...getRandomFromArray(QUESTION_BANK.hard, hardCount)
        ];
    } else {
        const difficultyPool = QUESTION_BANK[difficulty] || QUESTION_BANK.medium;
        pool = getRandomFromArray(difficultyPool, numberOfQuestions);
    }
    
    return shuffleArray(pool).map((q, index) => ({
        ...q,
        id: index + 1
    }));
}

function getRandomFromArray(array, count) {
    const shuffled = shuffleArray([...array]);
    return shuffled.slice(0, Math.min(count, array.length));
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

export { QUESTION_BANK, getRandomQuestions };