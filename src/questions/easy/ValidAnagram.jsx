// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const ValidAnagram = () => {
    const examples = [
        {
            input: 's = "anagram", t = "nagaram"',
            output: "true",
        },
        {
            input: 's = "rat", t = "car"',
            output: "false",
        },
    ];

    const constraints = [
        { text: "1 <= s.length, t.length <= 5 * 10^4", type: "math" },
        { text: "s and t consist of lowercase English letters.", type: "text" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "Given two strings s and t, return true if t is an anagram of s, and false otherwise. An anagram is a word formed by rearranging all letters of another word using each original letter exactly once."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-sorting", title: "Approach 1: Sorting" },
                    { id: "approach-2-frequency-array", title: "Approach 2: Frequency Array (Optimal)" },
                ]}
            />

            <section id="approach-1-sorting">
                <Heading heading={"Approach 1: Sorting"} />
                <Paragraph content={"Two strings are anagrams if and only if they become identical after sorting their characters."} />
                <CodeBlock codes={solutions.valid_anagram.sorting} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n log n)", "Space Complexity: O(n)"]}
                />
            </section>

            <section id="approach-2-frequency-array">
                <Heading heading={"Approach 2: Frequency Array (Optimal)"} />
                <Paragraph
                    content={
                        "Maintain a fixed-size count array of length 26 for lowercase letters 'a' to 'z'. Increment counts for characters in s and decrement for characters in t; if all counts return to 0, they are anagrams."
                    }
                />
                <CodeBlock codes={solutions.valid_anagram.hash_map} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(1) — fixed array of 26 integers"]}
                />
            </section>
        </div>
    );
};

export default ValidAnagram;
