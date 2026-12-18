// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const FindFirstAndLastPositionOfElementInSortedArray = () => {
    const examples = [
        {
            input: "nums = [5,7,7,8,8,10], target = 8",
            output: "[3,4]",
        },
        {
            input: "nums = [5,7,7,8,8,10], target = 6",
            output: "[-1,-1]",
        },
        {
            input: "nums = [], target = 0",
            output: "[-1,-1]",
        },
    ];

    const constraints = [
        { text: "0 <= nums.length <= 10^5", type: "math" },
        { text: "-10^9 <= nums[i] <= 10^9", type: "math" },
        { text: "nums is a non-decreasing array.", type: "text" },
        { text: "-10^9 <= target <= 10^9", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found in the array, return [-1, -1]. You must write an algorithm with O(log n) runtime complexity."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-brute-force", title: "Approach 1: Brute Force" },
                    { id: "approach-2-binary-search", title: "Approach 2: Binary Search" },
                    { id: "approach-3-in-built-function", title: "Approach 3: In-built Function" },
                ]}
            />

            <section id="approach-1-brute-force">
                <Heading heading={"Approach 1: Brute Force"} />
                <Paragraph
                    content={
                        "Scan through the array linearly, recording the first index where target appears and updating the last index each time target is seen again."
                    }
                />
                <CodeBlock codes={solutions.find_first_and_last_position_of_element_in_sorted_array.brute_force} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(1)"]}
                />
            </section>

            <section id="approach-2-binary-search">
                <Heading heading={"Approach 2: Binary Search"} />
                <Paragraph
                    content={
                        "Run two biased binary searches: one biased toward the left to find the first occurrence, and one biased toward the right to find the last occurrence."
                    }
                />
                <CodeBlock codes={solutions.find_first_and_last_position_of_element_in_sorted_array.binary_search} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(log n)", "Space Complexity: O(1)"]}
                />
            </section>

            <section id="approach-3-in-built-function">
                <Heading heading={"Approach 3: In-built Function"} />
                <Paragraph
                    content={
                        "Use built-in search helpers (indexOf / lastIndexOf in JavaScript or bisect_left / bisect_right in Python) to locate the boundaries concisely."
                    }
                />
                <CodeBlock codes={solutions.find_first_and_last_position_of_element_in_sorted_array.in_built_function} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={[
                        "Time Complexity: O(n) in JavaScript (indexOf/lastIndexOf), O(log n) in Python (bisect)",
                        "Space Complexity: O(1)",
                    ]}
                />
            </section>
        </div>
    );
};

export default FindFirstAndLastPositionOfElementInSortedArray;
