import { Problem } from "@/lib/problem";

export const problems: Problem[] = [
  {
    id: "two-sum",
    title: "1. Two Sum",
    difficulty: "Easy",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return **indices of the two numbers** such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    starterCode: `function twoSum(nums, target) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { id: "tc2", input: [[3, 2, 4], 6], expected: [1, 2] },
      { id: "tc3", input: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: "palindrome-number",
    title: "2. Palindrome Number",
    difficulty: "Easy",
    description: `Given an integer \`x\`, return \`true\` if \`x\` is a **palindrome**, and \`false\` otherwise.

An integer is a palindrome when it reads the same forward and backward.`,
    examples: [
      { input: "x = 121", output: "true", explanation: "121 reads as 121 from left to right and from right to left." },
      { input: "x = -121", output: "false", explanation: "From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome." },
      { input: "x = 10", output: "false", explanation: "Reads 01 from right to left. Therefore it is not a palindrome." },
    ],
    constraints: ["-2^31 <= x <= 2^31 - 1"],
    starterCode: `function isPalindrome(x) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [121], expected: true },
      { id: "tc2", input: [-121], expected: false },
      { id: "tc3", input: [10], expected: false },
      { id: "tc4", input: [0], expected: true },
    ],
  },
  {
    id: "valid-parentheses",
    title: "3. Valid Parentheses",
    difficulty: "Easy",
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is **valid**.

An input string is valid if:

1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
      { input: 's = "([])"', output: "true" },
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'.",
    ],
    starterCode: `function isValid(s) {\n  \n}`,
    testCases: [
      { id: "tc1", input: ["()"], expected: true },
      { id: "tc2", input: ["()[]{}"], expected: true },
      { id: "tc3", input: ["(]"], expected: false },
      { id: "tc4", input: ["([])"], expected: true },
    ],
  },
  {
    id: "merge-sorted-array",
    title: "4. Merge Sorted Array",
    difficulty: "Easy",
    description: `You are given two integer arrays \`nums1\` and \`nums2\`, sorted in **non-decreasing order**, and two integers \`m\` and \`n\`, representing the number of elements in \`nums1\` and \`nums2\` respectively.

**Merge** \`nums1\` and \`nums2\` into a single array sorted in non-decreasing order.

The final sorted array should be returned as a new array. Do not modify the input arrays.`,
    examples: [
      {
        input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
        output: "[1,2,2,3,5,6]",
        explanation: "The arrays we are merging are [1,2,3] and [2,5,6].",
      },
      { input: "nums1 = [1], m = 1, nums2 = [], n = 0", output: "[1]" },
      { input: "nums1 = [0], m = 0, nums2 = [1], n = 1", output: "[1]" },
    ],
    constraints: [
      "nums1.length == m + n",
      "nums2.length == n",
      "0 <= m, n <= 200",
      "1 <= m + n <= 200",
    ],
    starterCode: `function merge(nums1, m, nums2, n) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [[1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3], expected: [1, 2, 2, 3, 5, 6] },
      { id: "tc2", input: [[1], 1, [], 0], expected: [1] },
      { id: "tc3", input: [[0], 0, [1], 1], expected: [1] },
    ],
  },
  {
    id: "fibonacci",
    title: "5. Fibonacci Number",
    difficulty: "Easy",
    description: `The **Fibonacci numbers**, commonly denoted \`F(n)\`, form a sequence, called the **Fibonacci sequence**, such that each number is the sum of the two preceding ones, starting from \`0\` and \`1\`. That is,

\`\`\`
F(0) = 0, F(1) = 1
F(n) = F(n - 1) + F(n - 2), for n > 1.
\`\`\`

Given \`n\`, calculate \`F(n)\`.`,
    examples: [
      { input: "n = 2", output: "1", explanation: "F(2) = F(1) + F(0) = 1 + 0 = 1." },
      { input: "n = 3", output: "2", explanation: "F(3) = F(2) + F(1) = 1 + 1 = 2." },
      { input: "n = 4", output: "3", explanation: "F(4) = F(3) + F(2) = 2 + 1 = 3." },
    ],
    constraints: ["0 <= n <= 30"],
    starterCode: `function fib(n) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [2], expected: 1 },
      { id: "tc2", input: [3], expected: 2 },
      { id: "tc3", input: [4], expected: 3 },
      { id: "tc4", input: [0], expected: 0 },
      { id: "tc5", input: [10], expected: 55 },
    ],
  },
  {
    id: "reverse-linked-list",
    title: "6. Reverse Linked List",
    difficulty: "Easy",
    description: `Given the \`head\` of a singly linked list, reverse the list, and return the **reversed list**.

A linked list node is represented as: \`{ val: number, next: ListNode | null }\`

Return the new head node of the reversed list.`,
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
      { input: "head = [1,2]", output: "[2,1]" },
      { input: "head = []", output: "[]" },
    ],
    constraints: [
      "The number of nodes in the list is the range [0, 5000].",
      "-5000 <= Node.val <= 5000",
    ],
    starterCode: `function reverseList(head) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [{ val: 1, next: { val: 2, next: { val: 3, next: { val: 4, next: { val: 5, next: null } } } } }], expected: { val: 5, next: { val: 4, next: { val: 3, next: { val: 2, next: { val: 1, next: null } } } } } },
      { id: "tc2", input: [{ val: 1, next: { val: 2, next: null } }], expected: { val: 2, next: { val: 1, next: null } } },
      { id: "tc3", input: [null], expected: null },
    ],
  },
  {
    id: "maximum-subarray",
    title: "7. Maximum Subarray",
    difficulty: "Medium",
    description: `Given an integer array \`nums\`, find the **subarray** with the largest sum, and return its sum.

A subarray is a contiguous part of an array.`,
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum 6." },
      { input: "nums = [1]", output: "1", explanation: "The subarray [1] has the largest sum 1." },
      { input: "nums = [5,4,-1,7,8]", output: "23", explanation: "The subarray [5,4,-1,7,8] has the largest sum 23." },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    starterCode: `function maxSubArray(nums) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { id: "tc2", input: [[1]], expected: 1 },
      { id: "tc3", input: [[5, 4, -1, 7, 8]], expected: 23 },
      { id: "tc4", input: [[-1]], expected: -1 },
    ],
  },
  {
    id: "group-anagrams",
    title: "8. Group Anagrams",
    difficulty: "Medium",
    description: `Given an array of strings \`strs\`, group the **anagrams** together. You can return the answer in **any order**.

An **anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, using all the original letters exactly once.`,
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: 'strs = [""]', output: '[[""]]' },
      { input: 'strs = ["a"]', output: '[["a"]]' },
    ],
    constraints: [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] consists of lowercase English letters.",
    ],
    starterCode: `function groupAnagrams(strs) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]] },
      { id: "tc2", input: [[""]], expected: [[""]] },
      { id: "tc3", input: [["a"]], expected: [["a"]] },
    ],
  },
  {
    id: "longest-palindromic-substring",
    title: "9. Longest Palindromic Substring",
    difficulty: "Medium",
    description: `Given a string \`s\`, return the **longest palindromic substring** in \`s\`.

A string is palindromic if it reads the same forward and backward.

A substring is a contiguous non-empty sequence of characters within a string.`,
    examples: [
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also a valid answer.' },
      { input: 's = "cbbd"', output: '"bb"' },
    ],
    constraints: [
      "1 <= s.length <= 1000",
      "s consist of only digits and English letters.",
    ],
    starterCode: `function longestPalindrome(s) {\n  \n}`,
    testCases: [
      { id: "tc1", input: ["babad"], expected: "bab" },
      { id: "tc2", input: ["cbbd"], expected: "bb" },
      { id: "tc3", input: ["a"], expected: "a" },
    ],
  },
  {
    id: "trapping-rain-water",
    title: "10. Trapping Rain Water",
    difficulty: "Hard",
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.

The array \`height\` represents the height of bars at each position. Water trapped between bars depends on the minimum of the maximum heights to the left and right of each position.`,
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", explanation: "The above elevation map is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water are being trapped." },
      { input: "height = [4,2,0,3,2,5]", output: "9" },
    ],
    constraints: [
      "n == height.length",
      "1 <= n <= 2 * 10^4",
      "0 <= height[i] <= 10^5",
    ],
    starterCode: `function trap(height) {\n  \n}`,
    testCases: [
      { id: "tc1", input: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6 },
      { id: "tc2", input: [[4, 2, 0, 3, 2, 5]], expected: 9 },
      { id: "tc3", input: [[0]], expected: 0 },
    ],
  },
];

export function getProblemById(id: string): Problem | undefined {
  return problems.find((p) => p.id === id);
}

export function getProblems(): Problem[] {
  return problems;
}
