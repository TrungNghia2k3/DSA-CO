// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const SearchInRotatedSortedArray = () => {
    const examples = [
        {
            input: "nums = [4,5,6,7,0,1,2], target = 0",
            output: "4",
        },
        {
            input: "nums = [4,5,6,7,0,1,2], target = 3",
            output: "-1",
        },
        {
            input: "nums = [1], target = 0",
            output: "-1",
        },
    ];

    const constraints = [
        { text: "1 <= nums.length <= 5000", type: "math" },
        { text: "-10^4 <= nums[i] <= 10^4", type: "math" },
        { text: "All values of nums are unique.", type: "text" },
        { text: "-10^4 <= target <= 10^4", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "There is an integer array nums sorted in ascending order (with distinct values) that is possibly rotated at an unknown pivot index. Given the array nums after rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-brute-force", title: "Approach 1: Brute Force" },
                    { id: "approach-2-binary-search", title: "Approach 2: Binary Search (Find Pivot)" },
                ]}
            />

            <section id="approach-1-brute-force">
                <Heading heading={"Approach 1: Brute Force"} />
                <Paragraph content={"Iterate through each element of nums and return the index as soon as target is found."} />
                <CodeBlock codes={solutions.search_in_rotated_sorted_array.brute_force} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(1)"]}
                />
            </section>

            <section id="approach-2-binary-search">
                <Heading heading={"Approach 2: Binary Search (Find Pivot)"} />
                <Paragraph
                    content={
                        "First use binary search to locate the rotation pivot (index of the minimum element), which splits the array into two sorted halves. Then run standard binary search on the two halves."
                    }
                />
                <CodeBlock codes={solutions.search_in_rotated_sorted_array.binary_search} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(log n)", "Space Complexity: O(1)"]}
                />
            </section>
        </div>
    );
};

export default SearchInRotatedSortedArray;
