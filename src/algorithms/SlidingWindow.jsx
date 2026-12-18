import { References, TableOfContents, Title, Paragraph, Bullet, Heading} from "../components";

// Assets
import { algorithmsReferences } from "../assets/data";

const SlidingWindow = () => {
    return (
        <div>

            <TableOfContents items={[
                { id: 'introduction', title: 'Introduction to Sliding Window' },
                { id: 'when-to-use', title: 'When to Use Sliding Window' },
                { id: 'types', title: 'Types of Sliding Window' },
                { id: 'when-not-to-use', title: 'When Not to Use Sliding Window' },
            ]} />

            <section id="introduction">
                <Title title={"1. Introduction to Sliding Window"} />

                <Paragraph
                    content={"Sliding Window is an algorithm optimization technique commonly used to reduce the time complexity of problems involving arrays or strings. Instead of using two nested loops to iterate through all possible cases, the Sliding Window technique helps us leverage information from the previous iteration to calculate more efficiently."} />

            </section>

            <section id="when-to-use">
                <Title title={"2. When to Use Sliding Window"} />

                <Paragraph
                    content={"This technique is typically applied when a problem requires:"} />

                <Bullet
                    items={
                        [
                            "Finding the sum, average, or a specific property of a contiguous subarray/substring within an array/string.",
                            "Determining the maximum/minimum length of a subarray that satisfies a certain condition.",
                            "Optimizing problems from a brute-force approach (O(n^2)) down to O(n)."
                        ]
                    } />

            </section>

            <section id="types">
                <Title title={"3. Types of Sliding Window"} />

                <Heading heading={"a) Fixed Window"} />
                <Bullet
                    items={
                        [
                            "Example: Finding the maximum sum of a subarray of length k in an array.",
                            "Complexity: O(n)"
                        ]
                    } />

                <Heading heading={"b) Dynamic Window"} />
                <Bullet
                    items={
                        [
                            "Example: Finding the shortest subarray with a sum >= target.",
                            "Complexity: O(n)"
                        ]
                    } />
            </section>

            <section id="when-not-to-use">
                <Title title={"4. When Not to Use Sliding Window"} />

                <Bullet
                    items={
                        [
                            "When the elements are unsorted and require random access.",
                            "When the problem requires checking multiple non-contiguous combinations (subsequences).",
                            "When there is no specific rule to expand or shrink the window."
                        ]
                    } />

            </section>

            <References references={algorithmsReferences.window_sliding} />

        </div>
    );
};

export default SlidingWindow;