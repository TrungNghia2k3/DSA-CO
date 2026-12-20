// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const ContainsDuplicate = () => {
    const examples = [
        {
            input: "nums = [1,2,3,1]",
            output: "true",
            explanation: "The element 1 occurs at indices 0 and 3.",
        },
        {
            input: "nums = [1,2,3,4]",
            output: "false",
            explanation: "All elements are distinct.",
        },
        {
            input: "nums = [1,1,1,3,3,4,3,2,4,2]",
            output: "true",
        },
    ];

    const constraints = [
        { text: "1 <= nums.length <= 10^5", type: "math" },
        { text: "-10^9 <= nums[i] <= 10^9", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-sorting", title: "Approach 1: Sorting" },
                    { id: "approach-2-hash-set", title: "Approach 2: Hash Set (Optimal)" },
                ]}
            />

            <section id="approach-1-sorting">
                <Heading heading={"Approach 1: Sorting"} />
                <Paragraph
                    content={"Sort the array first so any duplicate values become adjacent, then check neighboring pairs in one pass."}
                />
                <CodeBlock codes={solutions.contains_duplicate.sorting} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n log n)", "Space Complexity: O(1) or O(n) depending on the sort algorithm"]}
                />
            </section>

            <section id="approach-2-hash-set">
                <Heading heading={"Approach 2: Hash Set (Optimal)"} />
                <Paragraph
                    content={
                        "Track visited elements in a Hash Set. For each element, if it is already in the set return true immediately; otherwise insert it."
                    }
                />
                <CodeBlock codes={solutions.contains_duplicate.hash_set} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n) average", "Space Complexity: O(n) for the hash set"]}
                />
            </section>
        </div>
    );
};

export default ContainsDuplicate;
