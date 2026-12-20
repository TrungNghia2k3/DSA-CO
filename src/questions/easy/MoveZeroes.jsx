// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const MoveZeroes = () => {
    const examples = [
        {
            input: "nums = [0,1,0,3,12]",
            output: "[1,3,12,0,0]",
        },
        {
            input: "nums = [0]",
            output: "[0]",
        },
    ];

    const constraints = [
        { text: "1 <= nums.length <= 10^4", type: "math" },
        { text: "-2^31 <= nums[i] <= 2^31 - 1", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-extra-array", title: "Approach 1: Extra Array (Warm-up)" },
                    { id: "approach-2-two-pointers", title: "Approach 2: Two Pointers In-Place (Optimal)" },
                ]}
            />

            <section id="approach-1-extra-array">
                <Heading heading={"Approach 1: Extra Array (Warm-up)"} />
                <Paragraph
                    content={"Collect all non-zero elements into a temporary list, write them back to the front of nums, and fill the remaining slots with 0."}
                />
                <CodeBlock codes={solutions.move_zeroes.extra_array} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(n)"]}
                />
            </section>

            <section id="approach-2-two-pointers">
                <Heading heading={"Approach 2: Two Pointers In-Place (Optimal)"} />
                <Paragraph
                    content={
                        "Keep a slow pointer insertPos marking where the next non-zero element belongs. Whenever the fast pointer i finds a non-zero element, swap nums[insertPos] and nums[i] and increment insertPos."
                    }
                />
                <Bullet
                    heading={"Algorithm Steps:"}
                    bold
                    type="ol"
                    items={[
                        "Initialize insertPos = 0.",
                        "Scan i from 0 to nums.length - 1.",
                        "If nums[i] != 0, swap nums[insertPos] with nums[i] and increment insertPos.",
                    ]}
                />
                <CodeBlock codes={solutions.move_zeroes.two_pointers} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n) — single pass", "Space Complexity: O(1) — in-place"]}
                />
            </section>
        </div>
    );
};

export default MoveZeroes;
