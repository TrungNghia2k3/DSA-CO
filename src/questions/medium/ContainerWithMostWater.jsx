// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const ContainerWithMostWater = () => {
    const examples = [
        {
            input: "height = [1,8,6,2,5,4,8,3,7]",
            output: "49",
            explanation: "The vertical lines at indices 1 and 8 form a container holding min(8, 7) * (8 - 1) = 49 units of water.",
        },
        {
            input: "height = [1,1]",
            output: "1",
        },
    ];

    const constraints = [
        { text: "n == height.length", type: "math" },
        { text: "2 <= n <= 10^5", type: "math" },
        { text: "0 <= height[i] <= 10^4", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container such that the container contains the most water."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-brute-force", title: "Approach 1: Brute Force" },
                    { id: "approach-2-two-pointers", title: "Approach 2: Two Pointers" },
                ]}
            />

            <section id="approach-1-brute-force">
                <Heading heading={"Approach 1: Brute Force"} />
                <Paragraph
                    content={
                        "Check every possible pair of lines (i, j) and compute the water area min(height[i], height[j]) * (j - i), keeping track of the maximum."
                    }
                />
                <CodeBlock codes={solutions.container_with_most_water.brute_force} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n²)", "Space Complexity: O(1)"]}
                />
            </section>

            <section id="approach-2-two-pointers">
                <Heading heading={"Approach 2: Two Pointers"} />
                <Paragraph
                    content={
                        "Start with two pointers at both ends of the array. At each step, compute the area and move the pointer pointing to the shorter line inward, since moving the taller line cannot increase the container height."
                    }
                />
                <CodeBlock codes={solutions.container_with_most_water.two_pointers} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(1)"]}
                />
            </section>
        </div>
    );
};

export default ContainerWithMostWater;
