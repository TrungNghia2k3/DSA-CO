// Components
import { Bullet, CodeBlock, Heading, Paragraph, ExampleList, ConstraintsBullet, TableOfContents } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const PlusOne = () => {
    const examples = [
        {
            input: "digits = [1,2,3]",
            output: "[1,2,4]",
            explanation: "The array represents the integer 123. Incrementing by one gives 123 + 1 = 124. Thus, the result should be [1,2,4].",
        },
        {
            input: "digits = [4,3,2,1]",
            output: "[4,3,2,2]",
            explanation: "The array represents the integer 4321. Incrementing by one gives 4321 + 1 = 4322. Thus, the result should be [4,3,2,2].",
        },
        {
            input: "digits = [9]",
            output: "[1,0]",
            explanation: "The array represents the integer 9. Incrementing by one gives 9 + 1 = 10. Thus, the result should be [1,0].",
        },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading 0's."
                }
            />

            <Paragraph content={"Increment the large integer by one and return the resulting array of digits."} />

            <ExampleList examples={examples} />

            <ConstraintsBullet
                constraints={[
                    { text: "1 <= digits.length <= 100", type: "math" },
                    { text: "0 <= digits[i] <= 9", type: "math" },
                    { text: "digits does not contain any leading 0's.", type: "text" },
                ]}
            />

            <TableOfContents
                items={[{ id: "approach-1-reverse-traversal", title: "Approach 1: Reverse Traversal (Schoolbook Carry)" }]}
            />

            <section id="approach-1-reverse-traversal">
                <Heading heading={"Approach 1: Reverse Traversal (Schoolbook Carry)"} />
                <Paragraph
                    content={
                        "Traverse the array from the least significant digit (rightmost) to the left. As soon as you encounter a digit less than 9, increment it and return immediately. If the digit is 9, set it to 0 and carry 1 to the next digit."
                    }
                />
                <Bullet
                    heading={"Algorithm Steps:"}
                    bold
                    type="ol"
                    items={[
                        "Loop index i from digits.length - 1 down to 0.",
                        "If digits[i] < 9, increment digits[i] and return digits.",
                        "Otherwise set digits[i] = 0 and continue carrying 1 leftward.",
                        "If the loop finishes (all digits were 9), prepend 1 to the front of the array.",
                    ]}
                />
                <CodeBlock codes={solutions.plus_one.reverse_traversal} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={[
                        "Time Complexity: O(n) in the worst case (when all digits are 9).",
                        "Space Complexity: O(1) auxiliary space (or O(n) only when creating a new array for all 9s).",
                    ]}
                />
            </section>
        </div>
    );
};

export default PlusOne;
