// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const RangeSumQueryImmutable = () => {
    const examples = [
        {
            input: '["NumArray", "sumRange", "sumRange", "sumRange"], [[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]',
            output: "[null, 1, -1, -3]",
            explanation: [
                "NumArray numArray = new NumArray([-2, 0, 3, -5, 2, -1]);",
                "numArray.sumRange(0, 2); // return (-2) + 0 + 3 = 1",
                "numArray.sumRange(2, 5); // return 3 + (-5) + 2 + (-1) = -1",
                "numArray.sumRange(0, 5); // return (-2) + 0 + 3 + (-5) + 2 + (-1) = -3",
            ].join("\n"),
        },
    ];

    const constraints = [
        { text: "1 <= nums.length <= 10^4", type: "math" },
        { text: "-10^5 <= nums[i] <= 10^5", type: "math" },
        { text: "0 <= left <= right < nums.length", type: "math" },
        { text: "At most 10^4 calls will be made to sumRange.", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "Given an integer array nums, handle multiple queries of the following type: calculate the sum of the elements of nums between indices left and right inclusive where left <= right."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-brute-force", title: "Approach 1: Brute Force" },
                    { id: "approach-2-prefix-sum", title: "Approach 2: Prefix Sum (Optimal)" },
                ]}
            />

            <section id="approach-1-brute-force">
                <Heading heading={"Approach 1: Brute Force"} />
                <Paragraph content={"Store nums directly and sum elements from left to right on every sumRange query."} />
                <CodeBlock codes={solutions.range_sum_query_immutable.brute_force} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n) per query", "Space Complexity: O(1) extra space"]}
                />
            </section>

            <section id="approach-2-prefix-sum">
                <Heading heading={"Approach 2: Prefix Sum (Optimal)"} />
                <Paragraph
                    content={
                        "Precompute a prefix sum array where prefix[k] stores the sum of the first k elements (nums[0..k-1]). Then any range sum [left, right] is computed in O(1) via prefix[right + 1] - prefix[left]."
                    }
                />
                <Bullet
                    heading={"Algorithm Steps:"}
                    bold
                    type="ol"
                    items={[
                        "Initialize prefix = [0].",
                        "For each num in nums, append prefix[last] + num.",
                        "For sumRange(left, right), return prefix[right + 1] - prefix[left].",
                    ]}
                />
                <CodeBlock codes={solutions.range_sum_query_immutable.prefix_sum} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={[
                        "Time Complexity: O(n) initialization, O(1) per sumRange query",
                        "Space Complexity: O(n) for the prefix sum array",
                    ]}
                />
            </section>
        </div>
    );
};

export default RangeSumQueryImmutable;
