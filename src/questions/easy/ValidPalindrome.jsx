// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const ValidPalindrome = () => {
    const examples = [
        {
            input: 's = "A man, a plan, a canal: Panama"',
            output: "true",
            explanation: '"amanaplanacanalpanama" is a palindrome.',
        },
        {
            input: 's = "race a car"',
            output: "false",
            explanation: '"raceacar" is not a palindrome.',
        },
        {
            input: 's = " "',
            output: "true",
            explanation: "After removing non-alphanumeric characters, s is an empty string which reads the same forward and backward.",
        },
    ];

    const constraints = [
        { text: "1 <= s.length <= 2 * 10^5", type: "math" },
        { text: "s consists only of printable ASCII characters.", type: "text" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Given a string s, return true if it is a palindrome, or false otherwise."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-reverse-string", title: "Approach 1: Filter & Reverse" },
                    { id: "approach-2-two-pointers", title: "Approach 2: Two Pointers (O(1) Space)" },
                ]}
            />

            <section id="approach-1-reverse-string">
                <Heading heading={"Approach 1: Filter & Reverse"} />
                <Paragraph content={"Build a lowercase alphanumeric-only string and compare it against its reverse."} />
                <CodeBlock codes={solutions.valid_palindrome.reverse_string} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(n) for the cleaned string"]}
                />
            </section>

            <section id="approach-2-two-pointers">
                <Heading heading={"Approach 2: Two Pointers (O(1) Space)"} />
                <Paragraph
                    content={
                        "Use two pointers starting at the left and right ends of s. Skip non-alphanumeric characters on either side and compare lowercase characters inward."
                    }
                />
                <CodeBlock codes={solutions.valid_palindrome.two_pointers} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n)", "Space Complexity: O(1) — no extra string allocated"]}
                />
            </section>
        </div>
    );
};

export default ValidPalindrome;
