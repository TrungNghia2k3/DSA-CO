export const solutions =
{
    backspace_string_compare: {
        "stack": {
            "javascript": `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var backspaceCompare = function (s, t) {
    const stack_s = [];
    const stack_t = [];

    // handling string s
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '#') {
            stack_s.pop();
        } else {
            stack_s.push(s[i]);
        }
    }

    // handling string t
    for (let i = 0; i < t.length; i++) {
        if (t[i] === '#') {
            stack_t.pop();
        } else {
            stack_t.push(t[i]);
        }
    }

    // Compare 2 stacks if the elements are the same then return true, otherwise return false
    if (stack_s.length !== stack_t.length) return false;

    for (let i = 0; i < stack_s.length; i++) {
        if (stack_s[i] !== stack_t[i]) return false;
    }

    return true;
};`,
            "python": `class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        stack_s = []
        stack_t = []

        # Handling string s
        for ch in s:
            if ch == '#':
                if stack_s:
                    stack_s.pop()
            else:
                stack_s.append(ch)

        # Handling string t
        for ch in t:
            if ch == '#':
                if stack_t:
                    stack_t.pop()
            else:
                stack_t.append(ch)

        # Compare both stacks
        return stack_s == stack_t`
        },
        "two_pointers": {
            "javascript": `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var backspaceCompare = function (s, t) {
    let i = s.length - 1; // index of string s
    let j = t.length - 1; // index of string t

    // Iterate from the end of strings s and t, because two strings are considered equal 
    // when their last elements are equal and we need to skip the characters deleted by the '#' character
    while (i >= 0 || j >= 0) {
        // Find the next valid character in string s, if we encounter a '#', we skip the previous character
        let skipS = 0;
        while (i >= 0 && (s[i] === '#' || skipS > 0)) {
            if (s[i] === '#') {
                skipS++;
            } else {
                skipS--;
            }
            i--;
        }

        // Find the next valid character in string t, if we encounter a '#', we skip the previous character  
        let skipT = 0;
        while (j >= 0 && (t[j] === '#' || skipT > 0)) {
            if (t[j] === '#') {
                skipT++;
            } else {
                skipT--;
            }
            j--;
        }

        // Compare valid characters of strings s and t
        // If they are not equal, return false
        if (i >= 0 && j >= 0 && s[i] !== t[j]) return false;
        
        // If one string is finished but the other isn't, return false
        if ((i >= 0) !== (j >= 0)) return false;

        i--;
        j--;
    }

    return true;
};`,
            "python": `class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        i = len(s) - 1  # index of string s
        j = len(t) - 1  # index of string t

        # Iterate from the end of both strings to skip deleted characters
        while i >= 0 or j >= 0:
            # Find the next valid character in string s
            skip_s = 0
            while i >= 0 and (s[i] == '#' or skip_s > 0):
                if s[i] == '#':
                    skip_s += 1
                else:
                    skip_s -= 1
                i -= 1

            # Find the next valid character in string t
            skip_t = 0
            while j >= 0 and (t[j] == '#' or skip_t > 0):
                if t[j] == '#':
                    skip_t += 1
                else:
                    skip_t -= 1
                j -= 1

            # Compare valid characters of s and t
            if i >= 0 and j >= 0 and s[i] != t[j]:
                return False

            # If one string is finished before the other
            if (i >= 0) != (j >= 0):
                return False

            i -= 1
            j -= 1

        return True`
        },
        "reverse_iteration": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    backspaceCompare(s, t) {
        const convert = (s) => {
            const res = [];
            let backspace = 0;
            for (let i = s.length - 1; i >= 0; i--) {
                if (s[i] === '#') {
                    backspace++;
                } else if (backspace > 0) {
                    backspace--;
                } else {
                    res.push(s[i]);
                }
            }
            return res.join('');
        };
        return convert(s) === convert(t);
    }
}`,
            "python": `class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        def convert(string: str) -> str:
            res = []
            backspace = 0
            for i in range(len(string) - 1, -1, -1):
                if string[i] == '#':
                    backspace += 1
                elif backspace > 0:
                    backspace -= 1
                else:
                    res.append(string[i])
            return "".join(res)

        return convert(s) == convert(t)`
        }
    },
    baseball_game: {
        "stack": {
            "javascript": `/**
 * @param {string[]} operations
 * @return {number}
 */
var calPoints = function (operations) {
    let sum = 0;
    const stack = [];

    for (const operation of operations) {
        if (operation === 'C') {
            // Cancel: Remove the last score and subtract from sum
            sum -= stack.pop();
            continue;
        }

        if (operation === 'D') {
            // Double: Double the last score, add to stack and sum
            const val = stack[stack.length - 1] * 2;
            stack.push(val);
            sum += val;
            continue;
        }

        if (operation === '+') {
            // Add: Sum of last two scores, add to stack and sum
            const val = stack[stack.length - 1] + stack[stack.length - 2];
            stack.push(val);
            sum += val;
            continue;
        }

        // It's a number: Add to stack and sum
        stack.push(+operation);
        sum += +operation;
    }

    return sum;
};`,
            "python": `class Solution:
    def calPoints(self, operations: list[str]) -> int:
        total = 0
        stack = []

        for operation in operations:
            if operation == 'C':
                # Cancel: Remove the last score and subtract from total
                total -= stack.pop()
            elif operation == 'D':
                # Double: Double the last score, add to stack and total
                val = stack[-1] * 2
                stack.append(val)
                total += val
            elif operation == '+':
                # Add: Sum of last two scores, add to stack and total
                val = stack[-1] + stack[-2]
                stack.append(val)
                total += val
            else:
                # It's a number: Add to stack and total
                val = int(operation)
                stack.append(val)
                total += val

        return total`
        }
    },
    container_with_most_water: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let res = 0;
        for (let i = 0; i < heights.length; i++) {
            for (let j = i + 1; j < heights.length; j++) {
                res = Math.max(res, Math.min(heights[i], heights[j]) * (j - i));
            }
        }
        return res;
    }
}`,
            "python": `class Solution:
    def maxArea(self, heights: list[int]) -> int:
        res = 0
        for i in range(len(heights)):
            for j in range(i + 1, len(heights)):
                res = max(res, min(heights[i], heights[j]) * (j - i))
        return res`
        },
        "two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let l = 0;
        let r = heights.length - 1;
        let res = 0;

        while (l < r) {
            const area = Math.min(heights[l], heights[r]) * (r - l);
            res = Math.max(res, area);
            if (heights[l] <= heights[r]) {
                l++;
            } else {
                r--;
            }
        }
        return res;
    }
}`,
            "python": `class Solution:
    def maxArea(self, heights: list[int]) -> int:
        l, r = 0, len(heights) - 1
        res = 0

        while l < r:
            area = min(heights[l], heights[r]) * (r - l)
            res = max(res, area)
            if heights[l] <= heights[r]:
                l += 1
            else:
                r -= 1

        return res`
        }
    },
    first_unique_character_in_a_string: {
        "queue_frequency": {
            "javascript": `/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function (s) {
    const MAX_CHAR = 26; // the number of lowercase letters in the English alphabet
    const count = new Array(MAX_CHAR).fill(0); // count character frequency
    const queue = []; // queue to store [character, index]

    // Iterate through string s
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        const idx = ch.charCodeAt(0) - 'a'.charCodeAt(0);

        count[idx]++;

        // Add [character, index] to queue
        queue.push([ch, i]);

        // Remove elements from the front of the queue if they have been repeated
        while (queue.length > 0) {
            const [frontChar] = queue[0];
            const frontIdx = frontChar.charCodeAt(0) - 'a'.charCodeAt(0);
            if (count[frontIdx] > 1) {
                queue.shift(); // remove
            } else {
                break; // found the first non-repeating character
            }
        }
    }

    // Return the result
    return queue.length === 0 ? -1 : queue[0][1];
};`,
            "python": `from collections import deque

class Solution:
    def firstUniqChar(self, s: str) -> int:
        MAX_CHAR = 26  # number of lowercase English letters
        count = [0] * MAX_CHAR  # count character frequency
        queue = deque()  # queue to store (character, index)

        # Iterate through string s
        for i, ch in enumerate(s):
            idx = ord(ch) - ord('a')
            count[idx] += 1

            # Add (character, index) to queue
            queue.append((ch, i))

            # Remove elements from the front if they have been repeated
            while queue:
                front_char, _ = queue[0]
                front_idx = ord(front_char) - ord('a')
                if count[front_idx] > 1:
                    queue.popleft()
                else:
                    break  # found the first non-repeating character

        # Return the result
        return -1 if not queue else queue[0][1]`
        },
        "hash_map": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    firstUniqChar(s) {
        const count = new Map();
        for (const c of s) {
            count.set(c, (count.get(c) || 0) + 1);
        }

        for (let i = 0; i < s.length; i++) {
            if (count.get(s[i]) === 1) {
                return i;
            }
        }
        return -1;
    }
}`,
            "python": `class Solution:
    def firstUniqChar(self, s: str) -> int:
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1

        for i, c in enumerate(s):
            if count[c] == 1:
                return i
        return -1`
        },
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    firstUniqChar(s) {
        for (let i = 0; i < s.length; i++) {
            let flag = true;
            for (let j = 0; j < s.length; j++) {
                if (i === j) continue;
                if (s[i] === s[j]) {
                    flag = false;
                    break;
                }
            }
            if (flag) return i;
        }
        return -1;
    }
}`,
            "python": `class Solution:
    def firstUniqChar(self, s: str) -> int:
        for i in range(len(s)):
            flag = True
            for j in range(len(s)):
                if i == j:
                    continue
                if s[i] == s[j]:
                    flag = False
                    break
            if flag:
                return i
        return -1`
        },
        "iteration": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    firstUniqChar(s) {
        let res = s.length;

        for (let ch = 'a'.charCodeAt(0); ch <= 'z'.charCodeAt(0); ch++) {
            const char = String.fromCharCode(ch);
            const firstIndex = s.indexOf(char);
            if (firstIndex !== -1 && s.lastIndexOf(char) === firstIndex) {
                res = Math.min(res, firstIndex);
            }
        }

        return res === s.length ? -1 : res;
    }
}`,
            "python": `class Solution:
    def firstUniqChar(self, s: str) -> int:
        res = len(s)

        for ch in range(ord('a'), ord('z') + 1):
            char = chr(ch)
            first_index = s.find(char)
            if first_index != -1 and s.rfind(char) == first_index:
                res = min(res, first_index)

        return -1 if res == len(s) else res`
        }
    },
    find_first_and_last_position_of_element_in_sorted_array: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    searchRange(nums, target) {
        let res = [-1, -1];

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === target) {
                if (res[0] === -1) {
                    res[0] = res[1] = i;
                } else {
                    res[1] = i;
                }
            }
        }

        return res;
    }
}`,
            "python": `class Solution:
    def searchRange(self, nums: list[int], target: int) -> list[int]:
        res = [-1, -1]

        for i in range(len(nums)):
            if nums[i] == target:
                if res[0] == -1:
                    res[0] = res[1] = i
                else:
                    res[1] = i

        return res`
        },
        "binary_search": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    searchRange(nums, target) {
        let left = this.binarySearch(nums, target, true);
        let right = this.binarySearch(nums, target, false);
        return [left, right];
    }

    /**
     * @param {number[]} nums
     * @param {number} target
     * @param {boolean} leftBias
     * @return {number}
     */
    binarySearch(nums, target, leftBias) {
        let l = 0,
            r = nums.length - 1,
            i = -1;
        while (l <= r) {
            let m = Math.floor((l + r) / 2);
            if (target > nums[m]) {
                l = m + 1;
            } else if (target < nums[m]) {
                r = m - 1;
            } else {
                i = m;
                if (leftBias) {
                    r = m - 1;
                } else {
                    l = m + 1;
                }
            }
        }
        return i;
    }
}`,
            "python": `class Solution:
    def searchRange(self, nums: list[int], target: int) -> list[int]:
        left = self.binarySearch(nums, target, True)
        right = self.binarySearch(nums, target, False)
        return [left, right]

    def binarySearch(self, nums: list[int], target: int, left_bias: bool) -> int:
        l, r = 0, len(nums) - 1
        i = -1
        while l <= r:
            m = (l + r) // 2
            if target > nums[m]:
                l = m + 1
            elif target < nums[m]:
                r = m - 1
            else:
                i = m
                if left_bias:
                    r = m - 1
                else:
                    l = m + 1
        return i`
        },
        "in_built_function": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    searchRange(nums, target) {
        let left = nums.indexOf(target);
        let right = nums.lastIndexOf(target);

        return left === -1 ? [-1, -1] : [left, right];
    }
}`,
            "python": `import bisect

class Solution:
    def searchRange(self, nums: list[int], target: int) -> list[int]:
        left = bisect.bisect_left(nums, target)
        if left == len(nums) or nums[left] != target:
            return [-1, -1]
        right = bisect.bisect_right(nums, target) - 1
        return [left, right]`
        }
    },
    four_sum: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    fourSum(nums, target) {
        let n = nums.length;
        nums.sort((a, b) => a - b);
        let res = new Set();

        for (let a = 0; a < n; a++) {
            for (let b = a + 1; b < n; b++) {
                for (let c = b + 1; c < n; c++) {
                    for (let d = c + 1; d < n; d++) {
                        if (nums[a] + nums[b] + nums[c] + nums[d] === target) {
                            res.add(JSON.stringify([nums[a], nums[b], nums[c], nums[d]]));
                        }
                    }
                }
            }
        }

        return Array.from(res).map(JSON.parse);
    }
}`,
            "python": `class Solution:
    def fourSum(self, nums: list[int], target: int) -> list[list[int]]:
        n = len(nums)
        nums.sort()
        res = set()

        for a in range(n):
            for b in range(a + 1, n):
                for c in range(b + 1, n):
                    for d in range(c + 1, n):
                        if nums[a] + nums[b] + nums[c] + nums[d] == target:
                            res.add((nums[a], nums[b], nums[c], nums[d]))

        return [list(quad) for quad in res]`
        },
        "hash_map": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    fourSum(nums, target) {
        nums.sort((a, b) => a - b);
        const count = new Map();
        for (const num of nums) {
            count.set(num, (count.get(num) || 0) + 1);
        }
        const res = [];

        for (let i = 0; i < nums.length; i++) {
            count.set(nums[i], count.get(nums[i]) - 1);
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            for (let j = i + 1; j < nums.length; j++) {
                count.set(nums[j], count.get(nums[j]) - 1);
                if (j > i + 1 && nums[j] === nums[j - 1]) continue;

                for (let k = j + 1; k < nums.length; k++) {
                    count.set(nums[k], count.get(nums[k]) - 1);
                    if (k > j + 1 && nums[k] === nums[k - 1]) continue;

                    const fourth = target - (nums[i] + nums[j] + nums[k]);
                    if ((count.get(fourth) || 0) > 0) {
                        res.push([nums[i], nums[j], nums[k], fourth]);
                    }
                }

                for (let k = j + 1; k < nums.length; k++) {
                    count.set(nums[k], count.get(nums[k]) + 1);
                }
            }

            for (let j = i + 1; j < nums.length; j++) {
                count.set(nums[j], count.get(nums[j]) + 1);
            }
        }

        return res;
    }
}`,
            "python": `from collections import Counter

class Solution:
    def fourSum(self, nums: list[int], target: int) -> list[list[int]]:
        nums.sort()
        count = Counter(nums)
        res = []
        n = len(nums)

        for i in range(n):
            count[nums[i]] -= 1
            if i > 0 and nums[i] == nums[i - 1]:
                continue

            for j in range(i + 1, n):
                count[nums[j]] -= 1
                if j > i + 1 and nums[j] == nums[j - 1]:
                    continue

                for k in range(j + 1, n):
                    count[nums[k]] -= 1
                    if k > j + 1 and nums[k] == nums[k - 1]:
                        continue

                    fourth = target - (nums[i] + nums[j] + nums[k])
                    if count[fourth] > 0:
                        res.append([nums[i], nums[j], nums[k], fourth])

                for k in range(j + 1, n):
                    count[nums[k]] += 1

            for j in range(i + 1, n):
                count[nums[j]] += 1

        return res`
        },
        "two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    fourSum(nums, target) {
        nums.sort((a, b) => a - b);
        const res = [];
        const n = nums.length;

        for (let i = 0; i < n; i++) {
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            for (let j = i + 1; j < n; j++) {
                if (j > i + 1 && nums[j] === nums[j - 1]) continue;

                let left = j + 1, right = n - 1;
                while (left < right) {
                    const sum = nums[i] + nums[j] + nums[left] + nums[right];
                    if (sum === target) {
                        res.push([nums[i], nums[j], nums[left], nums[right]]);
                        left++;
                        right--;
                        while (left < right && nums[left] === nums[left - 1]) left++;
                        while (left < right && nums[right] === nums[right + 1]) right--;
                    } else if (sum < target) {
                        left++;
                    } else {
                        right--;
                    }
                }
            }
        }

        return res;
    }
}`,
            "python": `class Solution:
    def fourSum(self, nums: list[int], target: int) -> list[list[int]]:
        nums.sort()
        res = []
        n = len(nums)

        for i in range(n):
            if i > 0 and nums[i] == nums[i - 1]:
                continue

            for j in range(i + 1, n):
                if j > i + 1 and nums[j] == nums[j - 1]:
                    continue

                left, right = j + 1, n - 1
                while left < right:
                    total = nums[i] + nums[j] + nums[left] + nums[right]
                    if total == target:
                        res.append([nums[i], nums[j], nums[left], nums[right]])
                        left += 1
                        right -= 1
                        while left < right and nums[left] == nums[left - 1]:
                            left += 1
                        while left < right and nums[right] == nums[right + 1]:
                            right -= 1
                    elif total < target:
                        left += 1
                    else:
                        right -= 1

        return res`
        },
        "k_sum_two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    fourSum(nums, target) {
        nums.sort((a, b) => a - b);
        const res = [];
        const quad = [];

        const kSum = (k, start, target) => {
            if (k === 2) {
                let l = start, r = nums.length - 1;
                while (l < r) {
                    const sum = nums[l] + nums[r];
                    if (sum < target) {
                        l++;
                    } else if (sum > target) {
                        r--;
                    } else {
                        res.push([...quad, nums[l], nums[r]]);
                        l++;
                        r--;
                        while (l < r && nums[l] === nums[l - 1]) l++;
                        while (l < r && nums[r] === nums[r + 1]) r--;
                    }
                }
                return;
            }

            for (let i = start; i < nums.length - k + 1; i++) {
                if (i > start && nums[i] === nums[i - 1]) continue;
                quad.push(nums[i]);
                kSum(k - 1, i + 1, target - nums[i]);
                quad.pop();
            }
        };

        kSum(4, 0, target);
        return res;
    }
}`,
            "python": `class Solution:
    def fourSum(self, nums: list[int], target: int) -> list[list[int]]:
        nums.sort()
        res, quad = [], []

        def kSum(k: int, start: int, target: int) -> None:
            if k == 2:
                l, r = start, len(nums) - 1
                while l < r:
                    total = nums[l] + nums[r]
                    if total < target:
                        l += 1
                    elif total > target:
                        r -= 1
                    else:
                        res.append(quad + [nums[l], nums[r]])
                        l += 1
                        r -= 1
                        while l < r and nums[l] == nums[l - 1]:
                            l += 1
                        while l < r and nums[r] == nums[r + 1]:
                            r -= 1
                return

            for i in range(start, len(nums) - k + 1):
                if i > start and nums[i] == nums[i - 1]:
                    continue
                quad.append(nums[i])
                kSum(k - 1, i + 1, target - nums[i])
                quad.pop()

        kSum(4, 0, target)
        return res`
        }
    },
    merge_two_sorted_lists: {
        "recursive_merge": {
            "javascript": `// Javascript program to merge two sorted
// linked lists recursively
class Node {
    constructor(x) {
        this.data = x;
        this.next = null;
    }
}

// Function to merge two sorted linked lists recursively
function sortedMerge(head1, head2)  {

    // Base cases
    if (head1 === null)
        return head2;
    if (head2 === null)
        return head1;

    // Recursive merging based on smaller value
    if (head1.data <= head2.data) {
        head1.next = sortedMerge(head1.next, head2);
        return head1;
    }
    else {
        head2.next = sortedMerge(head1, head2.next);
        return head2;
    }
}

function printList(curr) {
    let result = "";
    while (curr !== null) {
        result += curr.data.toString();
        if (curr.next !== null) {
            result += " ";
        }
        curr = curr.next;
    }
    console.log(result);
}

// First linked list: 5 -> 10 -> 15
let head1 = new Node(5);
head1.next = new Node(10);
head1.next.next = new Node(15);

// Second linked list: 2 -> 3 -> 20
let head2 = new Node(2);
head2.next = new Node(3);
head2.next.next = new Node(20);

let res = sortedMerge(head1, head2);
printList(res);`,
            "python": `# Python program to merge two sorted linked lists recursively
class Node:
    def __init__(self, x):
        self.data = x
        self.next = None

# Function to merge two sorted linked lists recursively
def sorted_merge(head1, head2):
    # Base cases
    if head1 is None:
        return head2
    if head2 is None:
        return head1

    # Recursive merging based on smaller value
    if head1.data <= head2.data:
        head1.next = sorted_merge(head1.next, head2)
        return head1
    else:
        head2.next = sorted_merge(head1, head2.next)
        return head2

def print_list(curr):
    result = []
    while curr is not None:
        result.append(str(curr.data))
        curr = curr.next
    print(" ".join(result))

# First linked list: 5 -> 10 -> 15
head1 = Node(5)
head1.next = Node(10)
head1.next.next = Node(15)

# Second linked list: 2 -> 3 -> 20
head2 = Node(2)
head2.next = Node(3)
head2.next.next = Node(20)

res = sorted_merge(head1, head2)
print_list(res)`
        },
        "iterative_merge": {
            "javascript": `// JavaScript program to merge two sorted
// linked lists iteratively
class Node {
    constructor(x) {
        this.data = x;
        this.next = null;
    }
}

// Function to merge two sorted linked lists iteratively
function sortedMerge(head1, head2) {

    // Create a dummy node to simplify the merging process
    let dummy = new Node(-1);
    let curr = dummy;

    // Iterate through both linked lists
    while (head1 !== null && head2 !== null) {

        // Add the smaller node to the merged list
        if (head1.data <= head2.data) {
            curr.next = head1;
            head1 = head1.next;
        }
        else {
            curr.next = head2;
            head2 = head2.next;
        }
        curr = curr.next;
    }

    // If any list is left, append it
    // to the merged list
    if (head1 !== null) {
        curr.next = head1;
    }
    else {
        curr.next = head2;
    }

    // Return the merged list starting from
    // the next of dummy node
    return dummy.next;
}

function printList(head) {
    let result = "";
    while (head !== null) {
        result += head.data;
        if (head.next !== null) {
            result += " ";
        }
        head = head.next;
    }
    console.log(result);
}

// driver code
// First linked list: 5 -> 10 -> 15 -> 40
let head1 = new Node(5);
head1.next = new Node(10);
head1.next.next = new Node(15);
head1.next.next.next = new Node(40);

// Second linked list: 2 -> 3 -> 20
let head2 = new Node(2);
head2.next = new Node(3);
head2.next.next = new Node(20);

let res = sortedMerge(head1, head2);
printList(res);`,
            "python": `# Python program to merge two sorted linked lists iteratively
class Node:
    def __init__(self, x):
        self.data = x
        self.next = None

# Function to merge two sorted linked lists iteratively
def sorted_merge(head1, head2):
    # Create a dummy node to simplify the merging process
    dummy = Node(-1)
    curr = dummy

    # Iterate through both linked lists
    while head1 is not None and head2 is not None:
        # Add the smaller node to the merged list
        if head1.data <= head2.data:
            curr.next = head1
            head1 = head1.next
        else:
            curr.next = head2
            head2 = head2.next
        curr = curr.next

    # If any list is left, append it to the merged list
    curr.next = head1 if head1 is not None else head2

    # Return the merged list starting from dummy.next
    return dummy.next

def print_list(head):
    result = []
    while head is not None:
        result.append(str(head.data))
        head = head.next
    print(" ".join(result))

# First linked list: 5 -> 10 -> 15 -> 40
head1 = Node(5)
head1.next = Node(10)
head1.next.next = Node(15)
head1.next.next.next = Node(40)

# Second linked list: 2 -> 3 -> 20
head2 = Node(2)
head2.next = Node(3)
head2.next.next = Node(20)

res = sorted_merge(head1, head2)
print_list(res)`
        }
    },
    number_of_recent_calls: {
        "queue": {
            "javascript": `class RecentCounter {
    constructor() {
        this.queue = [];
    }

    ping(t) {
        // Add the new request to the queue
        this.queue.push(t);
        
        // Remove requests that are older than (t - 3000)
        // Keep only requests in the range [t - 3000, t]
        while (this.queue.length > 0 && this.queue[0] < t - 3000) {
            this.queue.shift();
        }

        // Return the number of requests in the past 3000ms
        return this.queue.length;
    }
}

/**
 * Your RecentCounter object will be instantiated and called as such:
 * var obj = new RecentCounter();
 * var param_1 = obj.ping(t);
 */`,
            "python": `from collections import deque

class RecentCounter:
    def __init__(self):
        self.queue = deque()

    def ping(self, t: int) -> int:
        # Add the new request to the queue
        self.queue.append(t)

        # Remove requests older than (t - 3000)
        # Keep only requests in the range [t - 3000, t]
        while self.queue and self.queue[0] < t - 3000:
            self.queue.popleft()

        # Return the number of requests in the past 3000ms
        return len(self.queue)

# Your RecentCounter object will be instantiated and called as such:
# obj = RecentCounter()
# param_1 = obj.ping(t)`
        }
    },
    permutations: {
        "recursion": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        if (nums.length === 0) {
            return [[]];
        }

        let perms = this.permute(nums.slice(1));
        let res = [];
        for (let p of perms) {
            for (let i = 0; i <= p.length; i++) {
                let p_copy = p.slice();
                p_copy.splice(i, 0, nums[0]);
                res.push(p_copy);
            }
        }
        return res;
    }
}`,
            "python": `class Solution:
    def permute(self, nums: list[int]) -> list[list[int]]:
        if len(nums) == 0:
            return [[]]

        perms = self.permute(nums[1:])
        res = []
        for p in perms:
            for i in range(len(p) + 1):
                p_copy = p.copy()
                p_copy.insert(i, nums[0])
                res.append(p_copy)
        return res`
        },
        "iteration": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        let perms = [[]];
        for (let num of nums) {
            let new_perms = [];
            for (let p of perms) {
                for (let i = 0; i <= p.length; i++) {
                    let p_copy = p.slice();
                    p_copy.splice(i, 0, num);
                    new_perms.push(p_copy);
                }
            }
            perms = new_perms;
        }
        return perms;
    }
}`,
            "python": `class Solution:
    def permute(self, nums: list[int]) -> list[list[int]]:
        perms = [[]]
        for num in nums:
            new_perms = []
            for p in perms:
                for i in range(len(p) + 1):
                    p_copy = p.copy()
                    p_copy.insert(i, num)
                    new_perms.append(p_copy)
            perms = new_perms
        return perms`
        },
        "backtracking": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        let res = [];
        backtrack([], nums, new Array(nums.length).fill(false));
        return res;
        
        function backtrack(perm, nums, pick) {
            if (perm.length === nums.length) {
                res.push([...perm]);
                return;
            }
            for (let i = 0; i < nums.length; i++) {
                if (!pick[i]) {
                    perm.push(nums[i]);
                    pick[i] = true;
                    backtrack(perm, nums, pick);
                    perm.pop();
                    pick[i] = false;
                }
            }
        }
    }
}`,
            "python": `class Solution:
    def permute(self, nums: list[int]) -> list[list[int]]:
        res = []
        pick = [False] * len(nums)

        def backtrack(perm: list[int]) -> None:
            if len(perm) == len(nums):
                res.append(perm.copy())
                return
            for i in range(len(nums)):
                if not pick[i]:
                    perm.append(nums[i])
                    pick[i] = True
                    backtrack(perm)
                    perm.pop()
                    pick[i] = False

        backtrack([])
        return res`
        }
    },
    remove_element: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        const tmp = [];
        for (const num of nums) {
            if (num !== val) {
                tmp.push(num);
            }
        }
        for (let i = 0; i < tmp.length; i++) {
            nums[i] = tmp[i];
        }
        return tmp.length;
    }
}`,
            "python": `class Solution:
    def removeElement(self, nums: list[int], val: int) -> int:
        tmp = [num for num in nums if num != val]
        for i in range(len(tmp)):
            nums[i] = tmp[i]
        return len(tmp)`
        },
        "two_pointers_i": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let k = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] !== val) {
                nums[k++] = nums[i];
            }
        }
        return k;
    }
}`,
            "python": `class Solution:
    def removeElement(self, nums: list[int], val: int) -> int:
        k = 0
        for i in range(len(nums)):
            if nums[i] != val:
                nums[k] = nums[i]
                k += 1
        return k`
        },
        "two_pointers_ii": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let i = 0, n = nums.length;
        while (i < n) {
            if (nums[i] == val) {
                nums[i] = nums[--n];
            } else {
                i++;
            }
        }
        return n;
    }
}`,
            "python": `class Solution:
    def removeElement(self, nums: list[int], val: int) -> int:
        i, n = 0, len(nums)
        while i < n:
            if nums[i] == val:
                n -= 1
                nums[i] = nums[n]
            else:
                i += 1
        return n`
        }
    },
    search_in_rotated_sorted_array: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] == target) {
                return i;
            }
        }
        return -1;
    }
}`,
            "python": `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        for i in range(len(nums)):
            if nums[i] == target:
                return i
        return -1`
        },
        "binary_search": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = 0;
        let r = nums.length - 1;

        while (l < r) {
            const m = Math.floor((l + r) / 2);
            if (nums[m] > nums[r]) {
                l = m + 1;
            } else {
                r = m;
            }
        }

        const pivot = l;

        const result = this.binarySearch(nums, target, 0, pivot - 1);
        if (result !== -1) {
            return result;
        }

        return this.binarySearch(nums, target, pivot, nums.length - 1);
    }

    /**
     * @param {number[]} nums
     * @param {number} target
     * @param {number} left
     * @param {number} right
     * @return {number}
     */
    binarySearch(nums, target, left, right) {
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (nums[mid] === target) {
                return mid;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }
}`,
            "python": `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        l, r = 0, len(nums) - 1

        while l < r:
            m = (l + r) // 2
            if nums[m] > nums[r]:
                l = m + 1
            else:
                r = m

        pivot = l

        result = self.binarySearch(nums, target, 0, pivot - 1)
        if result != -1:
            return result

        return self.binarySearch(nums, target, pivot, len(nums) - 1)

    def binarySearch(self, nums: list[int], target: int, left: int, right: int) -> int:
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return -1`
        }
    },
    valid_parentheses: {
        "stack": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = []; // Initialize an empty stack
        // Map of closing brackets to their corresponding opening brackets
        const closeToOpen = {
            ')': '(',
            ']': '[',
            '}': '{'
        };

        // Iterate through each character in the string
        for (let c of s) {
            // If the character is a closing bracket
            if (closeToOpen[c]) {
                // Check if the stack is not empty and the top of the stack matches the corresponding opening bracket
                // If it matches, pop the top of the stack; otherwise, return false
                if (stack.length > 0 && stack[stack.length - 1] === closeToOpen[c]) { 
                    stack.pop();
                } else {
                    return false;
                }
            } else {
                stack.push(c);
            }
        }
        return stack.length === 0; // If the stack is empty, all brackets were matched correctly
    }
}`,
            "python": `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []  # Initialize an empty stack
        # Map of closing brackets to their corresponding opening brackets
        close_to_open = {
            ')': '(',
            ']': '[',
            '}': '{'
        }

        # Iterate through each character in the string
        for c in s:
            if c in close_to_open:
                # Check if stack is non-empty and top matches opening bracket
                if stack and stack[-1] == close_to_open[c]:
                    stack.pop()
                else:
                    return False
            else:
                stack.append(c)

        return len(stack) == 0`
        },
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        
        while (s.includes("()") || s.includes("{}") || s.includes("[]")) { // Keep removing pairs until none are left
            s = s.replace("()", ""); // Remove all pairs of parentheses
            s = s.replace("{}", ""); // Remove all pairs of curly braces
            s = s.replace("[]", ""); // Remove all pairs of square brackets
        }
        return s === ""; // If the string is empty, all pairs were matched and removed
    }
}`,
            "python": `class Solution:
    def isValid(self, s: str) -> bool:
        # Keep removing matched pairs until none are left
        while "()" in s or "{}" in s or "[]" in s:
            s = s.replace("()", "")
            s = s.replace("{}", "")
            s = s.replace("[]", "")
        return s == ""`
        },
    },
    valid_sudoku: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        for (let row = 0; row < 9; row++) {
            let seen = new Set();
            for (let i = 0; i < 9; i++) {
                if (board[row][i] === '.') continue;
                if (seen.has(board[row][i])) return false;
                seen.add(board[row][i]);
            }
        }

        for (let col = 0; col < 9; col++) {
            let seen = new Set();
            for (let i = 0; i < 9; i++) {
                if (board[i][col] === '.') continue;
                if (seen.has(board[i][col])) return false;
                seen.add(board[i][col]);
            }
        }

        for (let square = 0; square < 9; square++) {
            let seen = new Set();
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    let row = Math.floor(square / 3) * 3 + i;
                    let col = (square % 3) * 3 + j;
                    if (board[row][col] === '.') continue;
                    if (seen.has(board[row][col])) return false;
                    seen.add(board[row][col]);
                }
            }
        }

        return true;
    }
}`,
            "python": `class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        for row in range(9):
            seen = set()
            for i in range(9):
                if board[row][i] == '.':
                    continue
                if board[row][i] in seen:
                    return False
                seen.add(board[row][i])

        for col in range(9):
            seen = set()
            for i in range(9):
                if board[i][col] == '.':
                    continue
                if board[i][col] in seen:
                    return False
                seen.add(board[i][col])

        for square in range(9):
            seen = set()
            for i in range(3):
                for j in range(3):
                    row = (square // 3) * 3 + i
                    col = (square % 3) * 3 + j
                    if board[row][col] == '.':
                        continue
                    if board[row][col] in seen:
                        return False
                    seen.add(board[row][col])

        return True`
        },
        "hash_set": {
            "javascript": `class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const cols = new Map();
        const rows = new Map();
        const squares = new Map();

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === '.') continue;

                const squareKey = Math.floor(r / 3) * 3 + Math.floor(c / 3);

                if (
                    (rows.get(r) && rows.get(r).has(board[r][c])) ||
                    (cols.get(c) && cols.get(c).has(board[r][c])) ||
                    (squares.get(squareKey) &&
                        squares.get(squareKey).has(board[r][c]))
                ) {
                    return false;
                }

                if (!rows.has(r)) rows.set(r, new Set());
                if (!cols.has(c)) cols.set(c, new Set());
                if (!squares.has(squareKey)) squares.set(squareKey, new Set());

                rows.get(r).add(board[r][c]);
                cols.get(c).add(board[r][c]);
                squares.get(squareKey).add(board[r][c]);
            }
        }
        return true;
    }
}`,
            "python": `from collections import defaultdict

class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        cols = defaultdict(set)
        rows = defaultdict(set)
        squares = defaultdict(set)  # key = (r // 3, c // 3)

        for r in range(9):
            for c in range(9):
                if board[r][c] == '.':
                    continue

                if (
                    board[r][c] in rows[r]
                    or board[r][c] in cols[c]
                    or board[r][c] in squares[(r // 3, c // 3)]
                ):
                    return False

                rows[r].add(board[r][c])
                cols[c].add(board[r][c])
                squares[(r // 3, c // 3)].add(board[r][c])

        return True`
        },
        "bitmask": {
            "javascript": `class Solution {
    isValidSudoku(board) {
        let rows = new Array(9).fill(0);
        let cols = new Array(9).fill(0);
        let squares = new Array(9).fill(0);

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === '.') continue;

                let val = board[r][c] - '1';

                if (
                    rows[r] & (1 << val) ||
                    cols[c] & (1 << val) ||
                    squares[Math.floor(r / 3) * 3 + Math.floor(c / 3)] &
                        (1 << val)
                ) {
                    return false;
                }

                rows[r] |= 1 << val;
                cols[c] |= 1 << val;
                squares[Math.floor(r / 3) * 3 + Math.floor(c / 3)] |= 1 << val;
            }
        }
        return true;
    }
}`,
            "python": `class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        rows = [0] * 9
        cols = [0] * 9
        squares = [0] * 9

        for r in range(9):
            for c in range(9):
                if board[r][c] == '.':
                    continue

                val = int(board[r][c]) - 1
                bit = 1 << val
                square_idx = (r // 3) * 3 + (c // 3)

                if (rows[r] & bit) or (cols[c] & bit) or (squares[square_idx] & bit):
                    return False

                rows[r] |= bit
                cols[c] |= bit
                squares[square_idx] |= bit

        return True`
        }
    },
    three_sum: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const res = new Set();
        nums.sort((a, b) => a - b);
        for (let i = 0; i < nums.length; i++) {
            for (let j = i + 1; j < nums.length; j++) {
                for (let k = j + 1; k < nums.length; k++) {
                    if (nums[i] + nums[j] + nums[k] === 0) {
                        res.add(JSON.stringify([nums[i], nums[j], nums[k]]));
                    }
                }
            }
        }
        return Array.from(res).map(item => JSON.parse(item));
    }
}`,
            "python": `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        res = set()
        nums.sort()
        n = len(nums)

        for i in range(n):
            for j in range(i + 1, n):
                for k in range(j + 1, n):
                    if nums[i] + nums[j] + nums[k] == 0:
                        res.add((nums[i], nums[j], nums[k]))

        return [list(triplet) for triplet in res]`
        },
        "hash_map": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        const count = new Map();
        for (let num of nums) {
            count.set(num, (count.get(num) || 0) + 1);
        }

        const res = [];
        for (let i = 0; i < nums.length; i++) {
            count.set(nums[i], count.get(nums[i]) - 1);
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            for (let j = i + 1; j < nums.length; j++) {
                count.set(nums[j], count.get(nums[j]) - 1);
                if (j > i + 1 && nums[j] === nums[j - 1]) continue;

                const target = -(nums[i] + nums[j]);
                if (count.get(target) > 0) {
                    res.push([nums[i], nums[j], target]);
                }
            }

            for (let j = i + 1; j < nums.length; j++) {
                count.set(nums[j], count.get(nums[j]) + 1);
            }
        }
        return res;
    }
}`,
            "python": `from collections import Counter

class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        count = Counter(nums)
        res = []
        n = len(nums)

        for i in range(n):
            count[nums[i]] -= 1
            if i > 0 and nums[i] == nums[i - 1]:
                continue

            for j in range(i + 1, n):
                count[nums[j]] -= 1
                if j > i + 1 and nums[j] == nums[j - 1]:
                    continue

                target = -(nums[i] + nums[j])
                if count[target] > 0:
                    res.append([nums[i], nums[j], target])

            for j in range(i + 1, n):
                count[nums[j]] += 1

        return res`
        },
        "two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        const res = [];

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let l = i + 1;
            let r = nums.length - 1;
            while (l < r) {
                const sum = nums[i] + nums[l] + nums[r];
                if (sum > 0) {
                    r--;
                } else if (sum < 0) {
                    l++;
                } else {
                    res.push([nums[i], nums[l], nums[r]]);
                    l++;
                    r--;
                    while (l < r && nums[l] === nums[l - 1]) {
                        l++;
                    }
                }
            }
        }
        return res;
    }
}`,
            "python": `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        res = []

        for i in range(len(nums)):
            if nums[i] > 0:
                break
            if i > 0 and nums[i] == nums[i - 1]:
                continue

            l, r = i + 1, len(nums) - 1
            while l < r:
                total = nums[i] + nums[l] + nums[r]
                if total > 0:
                    r -= 1
                elif total < 0:
                    l += 1
                else:
                    res.append([nums[i], nums[l], nums[r]])
                    l += 1
                    r -= 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1

        return res`
        }
    },
    two_sum_ii: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        for (let i = 0; i < numbers.length; i++) {
            for (let j = i + 1; j < numbers.length; j++) {
                if (numbers[i] + numbers[j] === target) {
                    return [i + 1, j + 1];
                }
            }
        }
        return [];
    }
}`,
            "python": `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        for i in range(len(numbers)):
            for j in range(i + 1, len(numbers)):
                if numbers[i] + numbers[j] == target:
                    return [i + 1, j + 1]
        return []`
        },
        "binary_search": {
            "javascript": `class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        for (let i = 0; i < numbers.length; i++) {
            let l = i + 1, r = numbers.length - 1;
            let tmp = target - numbers[i];
            while (l <= r) {
                let mid = l + Math.floor((r - l) / 2);
                if (numbers[mid] === tmp) {
                    return [i + 1, mid + 1];
                } else if (numbers[mid] < tmp) {
                    l = mid + 1;
                } else {
                    r = mid - 1;
                }
            }
        }
        return [];
    }
}`,
            "python": `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        for i in range(len(numbers)):
            l, r = i + 1, len(numbers) - 1
            tmp = target - numbers[i]
            while l <= r:
                mid = l + (r - l) // 2
                if numbers[mid] == tmp:
                    return [i + 1, mid + 1]
                elif numbers[mid] < tmp:
                    l = mid + 1
                else:
                    r = mid - 1
        return []`
        },
        "hash_map": {
            "javascript": `class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const mp = new Map();
        for (let i = 0; i < numbers.length; i++) {
            const tmp = target - numbers[i];
            if (mp.has(tmp)) {
                return [mp.get(tmp), i + 1];
            }
            mp.set(numbers[i], i + 1);
        }
        return [];
    }
}`,
            "python": `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        mp = {}
        for i, num in enumerate(numbers):
            tmp = target - num
            if tmp in mp:
                return [mp[tmp], i + 1]
            mp[num] = i + 1
        return []`
        },
        "two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let l = 0, r = numbers.length - 1;

        while (l < r) {
            const curSum = numbers[l] + numbers[r];

            if (curSum > target) {
                r--;
            } else if (curSum < target) {
                l++;
            } else {
                return [l + 1, r + 1];
            }
        }
        return [];
    }
}`,
            "python": `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        l, r = 0, len(numbers) - 1

        while l < r:
            cur_sum = numbers[l] + numbers[r]
            if cur_sum > target:
                r -= 1
            elif cur_sum < target:
                l += 1
            else:
                return [l + 1, r + 1]

        return []`
        }
    },
    three_sum_closest: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    threeSumClosest(nums, target) {
        // Declare closestSum và minDifference ban đầu.
        // Luôn đảm bảo mảng nums có ít nhất 3 phần tử theo ràng buộc của bài toán.
        let closestSum = nums[0] + nums[1] + nums[2];
        let minDifference = Math.abs(target - closestSum);

        // Vòng lặp ngoài cùng cho phần tử thứ nhất (nums[i])
        // i chỉ cần chạy đến nums.length - 3 vì chúng ta cần ít nhất 2 phần tử nữa (j và k) sau i.
        for (let i = 0; i < nums.length - 2; i++) {

            // Vòng lặp thứ hai cho phần tử thứ hai (nums[j])
            // j bắt đầu sau i (i + 1)
            // j chỉ cần chạy đến nums.length - 2 vì chúng ta cần ít nhất 1 phần tử nữa (k) sau j.
            for (let j = i + 1; j < nums.length - 1; j++) {

                // Vòng lặp trong cùng cho phần tử thứ ba (nums[k])
                // k bắt đầu sau j (j + 1)
                // k chạy đến cuối mảng (nums.length - 1)
                for (let k = j + 1; k < nums.length; k++) {

                    let currentSum = nums[i] + nums[j] + nums[k];
                    let currentDifference = Math.abs(target - currentSum);

                    // Nếu tìm thấy tổng chính xác bằng target, đó là kết quả tốt nhất có thể, trả về ngay.
                    if (currentDifference === 0) {
                        return currentSum;
                    }

                    // Nếu khoảng cách của tổng hiện tại nhỏ hơn khoảng cách nhỏ nhất đã ghi nhận
                    if (currentDifference < minDifference) {
                        minDifference = currentDifference; // Cập nhật khoảng cách nhỏ nhất
                        closestSum = currentSum;         // Cập nhật tổng gần nhất
                    }
                }
            }
        }

        return closestSum; // Trả về tổng gần nhất sau khi đã duyệt qua tất cả các bộ ba
    }
}`,
            "python": `class Solution:
    def threeSumClosest(self, nums: list[int], target: int) -> int:
        closest_sum = nums[0] + nums[1] + nums[2]
        min_difference = abs(target - closest_sum)
        n = len(nums)

        for i in range(n - 2):
            for j in range(i + 1, n - 1):
                for k in range(j + 1, n):
                    current_sum = nums[i] + nums[j] + nums[k]
                    current_difference = abs(target - current_sum)

                    if current_difference == 0:
                        return current_sum

                    if current_difference < min_difference:
                        min_difference = current_difference
                        closest_sum = current_sum

        return closest_sum`
        },
        "two_pointers": {
            "javascript": `/**
 * @param {number[]} nums - Mảng số nguyên đầu vào.
 * @param {number} target - Giá trị mục tiêu.
 * @return {number} - Tổng của ba số gần nhất với target.
 */
function threeSumClosestTwoPointers(nums, target) {
    // Sắp xếp các phần tử trong mảng.
    // Việc này là BẮT BUỘC để thuật toán Two-Pointers hoạt động.
    nums.sort((a, b) => a - b);

    // Khởi tạo closestSum (tổng gần nhất) và minDifference (khoảng cách nhỏ nhất).
    // Bắt đầu với tổng của ba phần tử đầu tiên và khoảng cách tương ứng.
    let closestSum = nums[0] + nums[1] + nums[2];
    let minDifference = Math.abs(target - closestSum);

    // Duyệt qua từng phần tử làm số đầu tiên (nums[i]).
    // Vòng lặp dừng ở nums.length - 2 vì chúng ta cần ít nhất hai phần tử nữa (left và right) sau nums[i].
    for (let i = 0; i < nums.length - 2; i++) {
        // Khởi tạo hai con trỏ:
        // left bắt đầu ngay sau i.
        // right bắt đầu ở cuối mảng.
        let left = i + 1;
        let right = nums.length - 1;

        // Vòng lặp Two-Pointers.
        // Vòng lặp tiếp tục cho đến khi con trỏ left vượt qua con trỏ right.
        while (left < right) {
            // Tính tổng hiện tại của ba số.
            let currentSum = nums[i] + nums[left] + nums[right];

            // Nếu tổng chính xác bằng target, chúng ta đã tìm thấy kết quả tối ưu, trả về ngay.
            if (currentSum === target) {
                return target;
            }

            // Điều chỉnh con trỏ dựa trên so sánh tổng với target.
            // Nếu tổng nhỏ hơn target, cần tăng left để tổng lớn hơn (vì mảng đã sắp xếp).
            if (currentSum < target) {
                left++;
            }
            // Nếu tổng lớn hơn target, cần giảm right để tổng nhỏ hơn.
            else {
                right--;
            }

            // Tính khoảng cách tuyệt đối của tổng hiện tại so với target.
            let currentDifference = Math.abs(currentSum - target);

            // Nếu khoảng cách hiện tại nhỏ hơn khoảng cách nhỏ nhất đã ghi nhận, cập nhật.
            if (currentDifference < minDifference) {
                minDifference = currentDifference; // Cập nhật khoảng cách nhỏ nhất.
                closestSum = currentSum;         // Cập nhật tổng gần nhất.
            }
        }
    }

    // Sau khi duyệt qua tất cả các bộ ba có thể, trả về tổng gần nhất tìm được.
    return closestSum;
}`,
            "python": `class Solution:
    def threeSumClosest(self, nums: list[int], target: int) -> int:
        # Sort the array for the two-pointers approach
        nums.sort()
        closest_sum = nums[0] + nums[1] + nums[2]
        min_difference = abs(target - closest_sum)
        n = len(nums)

        for i in range(n - 2):
            left, right = i + 1, n - 1

            while left < right:
                current_sum = nums[i] + nums[left] + nums[right]

                if current_sum == target:
                    return target

                if current_sum < target:
                    left += 1
                else:
                    right -= 1

                current_difference = abs(current_sum - target)
                if current_difference < min_difference:
                    min_difference = current_difference
                    closest_sum = current_sum

        return closest_sum`
        }
    },
    two_sum: {
        "brute_force": {
            "javascript": `var twoSum = function(nums, target) {
        // 1. Iterate over every possible number pair
        for (let i = 0; i < nums.length; i++) {
            // j is always ahead of i so that we don't re-evaluate already evaluated sums
            for (let j = i + 1; j < nums.length; j++) {
                // 2. Check if a given pair adds up to our target
                if (nums[i] + nums[j] == target) {
                    // Return the indices when a pair has been found
                    return [i, j];
                }
            }
        }
};`,
            "python": `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # 1. Iterate over every possible number pair
        for i in range(len(nums)):
            # j is always ahead of i to avoid re-evaluating pairs
            for j in range(i + 1, len(nums)):
                # 2. Check if the pair adds up to target
                if nums[i] + nums[j] == target:
                    return [i, j]
        return []`
        },
        "hash_table": {
            "javascript": `var twoSum = function(nums, target) {
        // Our hash table that stores at which index the number is at
        numToIndex = {}
    
        // 1. Iterate over every number in the array
        for (let i = 0; i < nums.length; i++) {
            // 2. Calculate the complement that would sum to our target
            complement = target - nums[i];
            
            // 3. Check if that complement is in our hash table
            if (numToIndex.hasOwnProperty(complement)) {
                return [numToIndex[complement], i];
            }
            
            // 4. Add the current number to our hash table
            numToIndex[nums[i]] = i;
        }
};`,
            "python": `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Hash table storing number -> index
        num_to_index = {}

        # 1. Iterate over every number in the array
        for i, num in enumerate(nums):
            # 2. Calculate the complement needed to reach target
            complement = target - num

            # 3. Check if that complement exists in our hash table
            if complement in num_to_index:
                return [num_to_index[complement], i]

            # 4. Store the current number and its index
            num_to_index[num] = i

        return []`
        },
        "sorting": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let A = [];
        for (let i = 0; i < nums.length; i++) {
            A.push([nums[i], i]);
        }

        A.sort((a, b) => a[0] - b[0]);

        let i = 0,
            j = nums.length - 1;
        while (i < j) {
            let cur = A[i][0] + A[j][0];
            if (cur === target) {
                return [Math.min(A[i][1], A[j][1]), Math.max(A[i][1], A[j][1])];
            } else if (cur < target) {
                i++;
            } else {
                j--;
            }
        }
        return [];
    }
}`,
            "python": `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        pairs = [(num, i) for i, num in enumerate(nums)]
        pairs.sort(key=lambda x: x[0])

        i, j = 0, len(nums) - 1
        while i < j:
            cur = pairs[i][0] + pairs[j][0]
            if cur == target:
                return [min(pairs[i][1], pairs[j][1]), max(pairs[i][1], pairs[j][1])]
            elif cur < target:
                i += 1
            else:
                j -= 1

        return []`
        },
        "hash_map": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let A = [];
        for (let i = 0; i < nums.length; i++) {
            A.push([nums[i], i]);
        }

        A.sort((a, b) => a[0] - b[0]);

        let i = 0,
            j = nums.length - 1;
        while (i < j) {
            let cur = A[i][0] + A[j][0];
            if (cur === target) {
                return [Math.min(A[i][1], A[j][1]), Math.max(A[i][1], A[j][1])];
            } else if (cur < target) {
                i++;
            } else {
                j--;
            }
        }
        return [];
    }
}`,
            "python": `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            diff = target - num
            if diff in seen:
                return [seen[diff], i]
            seen[num] = i
        return []`
        }
    },
    longest_common_prefix: {
        "horizontal_scanning": {
            "javascript": `class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        if (!strs.length) return "";
        let prefix = strs[0];

        for (let i = 1; i < strs.length; i++) {
            while (!strs[i].startsWith(prefix)) {
                prefix = prefix.slice(0, -1);
                if (prefix === "") return "";
            }
        }
        return prefix;
    }
}`,
            "python": `class Solution:
    def longestCommonPrefix(self, strs: list[str]) -> str:
        if not strs:
            return ""
        prefix = strs[0]

        for s in strs[1:]:
            while not s.startswith(prefix):
                prefix = prefix[:-1]
                if not prefix:
                    return ""
        return prefix`
        },
        "sorting": {
            "javascript": `class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        if (!strs.length) return "";
        strs.sort();
        const first = strs[0];
        const last = strs[strs.length - 1];
        let i = 0;

        while (i < first.length && i < last.length && first[i] === last[i]) {
            i++;
        }
        return first.slice(0, i);
    }
}`,
            "python": `class Solution:
    def longestCommonPrefix(self, strs: list[str]) -> str:
        if not strs:
            return ""
        strs.sort()
        first, last = strs[0], strs[-1]
        i = 0

        while i < len(first) and i < len(last) and first[i] == last[i]:
            i += 1
        return first[:i]`
        }
    },
    plus_one: {
        "reverse_traversal": {
            "javascript": `class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {
        for (let i = digits.length - 1; i >= 0; i--) {
            if (digits[i] < 9) {
                digits[i]++;
                return digits;
            }
            digits[i] = 0;
        }
        // All digits were 9 (e.g. [9, 9, 9] -> [1, 0, 0, 0])
        return [1, ...digits];
    }
}`,
            "python": `class Solution:
    def plusOne(self, digits: list[int]) -> list[int]:
        for i in range(len(digits) - 1, -1, -1):
            if digits[i] < 9:
                digits[i] += 1
                return digits
            digits[i] = 0
        # All digits were 9 (e.g. [9, 9, 9] -> [1, 0, 0, 0])
        return [1] + digits`
        }
    },
    merge_sorted_array: {
        "sort_after_merge": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void}
     */
    merge(nums1, m, nums2, n) {
        for (let i = 0; i < n; i++) {
            nums1[m + i] = nums2[i];
        }
        nums1.sort((a, b) => a - b);
    }
}`,
            "python": `class Solution:
    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:
        for i in range(n):
            nums1[m + i] = nums2[i]
        nums1.sort()`
        },
        "two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void}
     */
    merge(nums1, m, nums2, n) {
        let i = m - 1;
        let j = n - 1;
        let k = m + n - 1;

        while (j >= 0) {
            if (i >= 0 && nums1[i] > nums2[j]) {
                nums1[k] = nums1[i];
                i--;
            } else {
                nums1[k] = nums2[j];
                j--;
            }
            k--;
        }
    }
}`,
            "python": `class Solution:
    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:
        i, j, k = m - 1, n - 1, m + n - 1

        while j >= 0:
            if i >= 0 and nums1[i] > nums2[j]:
                nums1[k] = nums1[i]
                i -= 1
            else:
                nums1[k] = nums2[j]
                j -= 1
            k -= 1`
        }
    },
    best_time_to_buy_and_sell_stock: {
        "brute_force": {
            "javascript": `class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;
        for (let i = 0; i < prices.length; i++) {
            for (let j = i + 1; j < prices.length; j++) {
                maxProfit = Math.max(maxProfit, prices[j] - prices[i]);
            }
        }
        return maxProfit;
    }
}`,
            "python": `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        max_profit = 0
        for i in range(len(prices)):
            for j in range(i + 1, len(prices)):
                max_profit = max(max_profit, prices[j] - prices[i])
        return max_profit`
        },
        "one_pass": {
            "javascript": `class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice = Infinity;
        let maxProfit = 0;

        for (const price of prices) {
            if (price < minPrice) {
                minPrice = price;
            } else {
                maxProfit = Math.max(maxProfit, price - minPrice);
            }
        }
        return maxProfit;
    }
}`,
            "python": `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min_price = float("inf")
        max_profit = 0

        for price in prices:
            if price < min_price:
                min_price = price
            else:
                max_profit = max(max_profit, price - min_price)
        return max_profit`
        }
    },
    valid_palindrome: {
        "reverse_string": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
        return cleaned === cleaned.split("").reverse().join("");
    }
}`,
            "python": `class Solution:
    def isPalindrome(self, s: str) -> bool:
        cleaned = "".join(ch.lower() for ch in s if ch.isalnum())
        return cleaned == cleaned[::-1]`
        },
        "two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const isAlphaNum = (ch) => /[a-zA-Z0-9]/.test(ch);
        let l = 0;
        let r = s.length - 1;

        while (l < r) {
            while (l < r && !isAlphaNum(s[l])) l++;
            while (l < r && !isAlphaNum(s[r])) r--;

            if (s[l].toLowerCase() !== s[r].toLowerCase()) {
                return false;
            }
            l++;
            r--;
        }
        return true;
    }
}`,
            "python": `class Solution:
    def isPalindrome(self, s: str) -> bool:
        l, r = 0, len(s) - 1

        while l < r:
            while l < r and not s[l].isalnum():
                l += 1
            while l < r and not s[r].isalnum():
                r -= 1

            if s[l].lower() != s[r].lower():
                return False
            l += 1
            r -= 1
        return True`
        }
    },
    contains_duplicate: {
        "sorting": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    containsDuplicate(nums) {
        nums.sort((a, b) => a - b);
        for (let i = 1; i < nums.length; i++) {
            if (nums[i] === nums[i - 1]) {
                return true;
            }
        }
        return false;
    }
}`,
            "python": `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        nums.sort()
        for i in range(1, len(nums)):
            if nums[i] == nums[i - 1]:
                return True
        return False`
        },
        "hash_set": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    containsDuplicate(nums) {
        const seen = new Set();
        for (const num of nums) {
            if (seen.has(num)) return true;
            seen.add(num);
        }
        return false;
    }
}`,
            "python": `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        seen = set()
        for num in nums:
            if num in seen:
                return True
            seen.add(num)
        return False`
        }
    },
    valid_anagram: {
        "sorting": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        return s.split("").sort().join("") === t.split("").sort().join("");
    }
}`,
            "python": `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        return sorted(s) == sorted(t)`
        },
        "hash_map": {
            "javascript": `class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        const count = new Array(26).fill(0);

        for (let i = 0; i < s.length; i++) {
            count[s.charCodeAt(i) - 97]++;
            count[t.charCodeAt(i) - 97]--;
        }
        return count.every((c) => c === 0);
    }
}`,
            "python": `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = [0] * 26

        for ch_s, ch_t in zip(s, t):
            count[ord(ch_s) - ord('a')] += 1
            count[ord(ch_t) - ord('a')] -= 1
        return all(c == 0 for c in count)`
        }
    },
    move_zeroes: {
        "extra_array": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {void}
     */
    moveZeroes(nums) {
        const nonZero = [];
        for (const num of nums) {
            if (num !== 0) nonZero.push(num);
        }
        for (let i = 0; i < nums.length; i++) {
            nums[i] = i < nonZero.length ? nonZero[i] : 0;
        }
    }
}`,
            "python": `class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        non_zero = [num for num in nums if num != 0]
        for i in range(len(nums)):
            nums[i] = non_zero[i] if i < len(non_zero) else 0`
        },
        "two_pointers": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {void}
     */
    moveZeroes(nums) {
        let insertPos = 0;

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] !== 0) {
                [nums[insertPos], nums[i]] = [nums[i], nums[insertPos]];
                insertPos++;
            }
        }
    }
}`,
            "python": `class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        insert_pos = 0

        for i in range(len(nums)):
            if nums[i] != 0:
                nums[insert_pos], nums[i] = nums[i], nums[insert_pos]
                insert_pos += 1`
        }
    },
    range_sum_query_immutable: {
        "brute_force": {
            "javascript": `class NumArray {
    /**
     * @param {number[]} nums
     */
    constructor(nums) {
        this.nums = nums;
    }

    /**
     * @param {number} left
     * @param {number} right
     * @return {number}
     */
    sumRange(left, right) {
        let total = 0;
        for (let i = left; i <= right; i++) {
            total += this.nums[i];
        }
        return total;
    }
}`,
            "python": `class NumArray:
    def __init__(self, nums: list[int]):
        self.nums = nums

    def sumRange(self, left: int, right: int) -> int:
        total = 0
        for i in range(left, right + 1):
            total += self.nums[i]
        return total`
        },
        "prefix_sum": {
            "javascript": `class NumArray {
    /**
     * @param {number[]} nums
     */
    constructor(nums) {
        this.prefix = [0];
        for (const num of nums) {
            this.prefix.push(this.prefix[this.prefix.length - 1] + num);
        }
    }

    /**
     * @param {number} left
     * @param {number} right
     * @return {number}
     */
    sumRange(left, right) {
        return this.prefix[right + 1] - this.prefix[left];
    }
}`,
            "python": `class NumArray:
    def __init__(self, nums: list[int]):
        self.prefix = [0]
        for num in nums:
            self.prefix.append(self.prefix[-1] + num)

    def sumRange(self, left: int, right: int) -> int:
        return self.prefix[right + 1] - self.prefix[left]`
        }
    },
    max_consecutive_ones: {
        "one_pass": {
            "javascript": `class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let currentStreak = 0;
        let maxStreak = 0;

        for (const num of nums) {
            if (num === 1) {
                currentStreak++;
                maxStreak = Math.max(maxStreak, currentStreak);
            } else {
                currentStreak = 0;
            }
        }
        return maxStreak;
    }
}`,
            "python": `class Solution:
    def findMaxConsecutiveOnes(self, nums: list[int]) -> int:
        current_streak = 0
        max_streak = 0

        for num in nums:
            if num == 1:
                current_streak += 1
                max_streak = max(max_streak, current_streak)
            else:
                current_streak = 0
        return max_streak`
        }
    }
}

