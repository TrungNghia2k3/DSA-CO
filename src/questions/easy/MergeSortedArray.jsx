// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const MergeSortedArray = () => {
    const examples = [
        {
            input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
            output: "[1,2,2,3,5,6]",
            explanation: "The arrays we are merging are [1,2,3] and [2,5,6]. The result is [1,2,2,3,5,6].",
        },
        {
            input: "nums1 = [1], m = 1, nums2 = [], n = 0",
            output: "[1]",
        },
        {
            input: "nums1 = [0], m = 0, nums2 = [1], n = 1",
            output: "[1]",
        },
    ];

    const constraints = [
        { text: "nums1.length == m + n", type: "math" },
        { text: "nums2.length == n", type: "math" },
        { text: "0 <= m, n <= 200", type: "math" },
        { text: "-10^9 <= nums1[i], nums2[j] <= 10^9", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n representing the number of elements in nums1 and nums2 respectively. Merge nums2 into nums1 as one sorted array in-place."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-sort", title: "Approach 1: Copy & Sort" },
                    { id: "approach-2-two-pointers", title: "Approach 2: Two Pointers from the End (Optimal)" },
                ]}
            />

            <section id="approach-1-sort">
                <Heading heading={"Approach 1: Copy & Sort"} />
                <Paragraph
                    content={"Copy all elements of nums2 into the trailing empty slots of nums1, then sort nums1."}
                />
                <CodeBlock codes={solutions.merge_sorted_array.sort_after_merge} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O((m + n) log(m + n))", "Space Complexity: O(1) extra space"]}
                />
            </section>

            <section id="approach-2-two-pointers">
                <Heading heading={"Approach 2: Two Pointers from the End (Optimal)"} />
                <Paragraph
                    content={
                        "Filling nums1 from the back avoids overwriting unmerged elements in nums1. Place the larger of nums1[i] and nums2[j] at index k and move pointers backward."
                    }
                />
                <Bullet
                    heading={"Algorithm Steps:"}
                    bold
                    type="ol"
                    items={[
                        "Set i = m - 1, j = n - 1, and write pointer k = m + n - 1.",
                        "While j >= 0: if i >= 0 and nums1[i] > nums2[j], write nums1[i] at nums1[k] and decrement i; otherwise write nums2[j] and decrement j.",
                        "Decrement k after each placement. Once j < 0, any remaining elements in nums1 are already in sorted position.",
                    ]}
                />
                <CodeBlock codes={solutions.merge_sorted_array.two_pointers} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(m + n)", "Space Complexity: O(1) — completely in-place"]}
                />
            </section>
        </div>
    );
};

export default MergeSortedArray;
