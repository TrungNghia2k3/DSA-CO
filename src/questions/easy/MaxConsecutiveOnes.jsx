// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const MaxConsecutiveOnes = () => {
    const examples = [
        {
            input: "nums = [1,1,0,1,1,1]",
            output: "3",
            explanation: "The first two digits or the last three digits are consecutive 1s. The maximum number of consecutive 1s is 3.",
        },
        {
            input: "nums = [1,0,1,1,0,1]",
            output: "2",
        },
    ];

    const constraints = [
        { text: "1 <= nums.length <= 10^5", type: "math" },
        { text: "nums[i] is either 0 or 1.", type: "text" },
    ];

    return (
        <div>
            <Paragraph content={"Given a binary array nums, return the maximum number of consecutive 1's in the array."} />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[{ id: "approach-1-one-pass", title: "Approach 1: One-Pass Streak Counter" }]}
            />

            <section id="approach-1-one-pass">
                <Heading heading={"Approach 1: One-Pass Streak Counter"} />
                <Paragraph
                    content={
                        "Scan through the array once while maintaining currentStreak. Increment it whenever you see 1 (updating maxStreak), and reset it to 0 whenever you see 0."
                    }
                />
                <Bullet
                    heading={"Algorithm Steps:"}
                    bold
                    type="ol"
                    items={[
                        "Initialize currentStreak = 0 and maxStreak = 0.",
                        "For each num in nums: if num == 1, increment currentStreak and update maxStreak = max(maxStreak, currentStreak); otherwise reset currentStreak = 0.",
                        "Return maxStreak.",
                    ]}
                />
                <CodeBlock codes={solutions.max_consecutive_ones.one_pass} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(1)"]}
                />
            </section>
        </div>
    );
};

export default MaxConsecutiveOnes;
