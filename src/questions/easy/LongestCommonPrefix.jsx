// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const LongestCommonPrefix = () => {
    const examples = [
        {
            input: 'strs = ["flower","flow","flight"]',
            output: '"fl"',
        },
        {
            input: 'strs = ["dog","racecar","car"]',
            output: '""',
            explanation: "There is no common prefix among the input strings.",
        },
    ];

    const constraints = [
        { text: "1 <= strs.length <= 200", type: "math" },
        { text: "0 <= strs[i].length <= 200", type: "math" },
        { text: "strs[i] consists of only lowercase English letters.", type: "text" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string \"\"."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-horizontal-scanning", title: "Approach 1: Horizontal Scanning" },
                    { id: "approach-2-sorting", title: "Approach 2: Sorting & Compare Endpoints" },
                ]}
            />

            <section id="approach-1-horizontal-scanning">
                <Heading heading={"Approach 1: Horizontal Scanning"} />
                <Paragraph
                    content={
                        "Assume the first string is the common prefix, then shrink it character by character from the end until every subsequent string starts with it."
                    }
                />
                <Bullet
                    heading={"Algorithm Steps:"}
                    bold
                    type="ol"
                    items={[
                        "Initialize prefix = strs[0].",
                        "For each remaining string s in strs, while s does not start with prefix, trim the last character of prefix.",
                        "If prefix becomes empty, immediately return \"\".",
                        "Return the remaining prefix.",
                    ]}
                />
                <CodeBlock codes={solutions.longest_common_prefix.horizontal_scanning} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={[
                        "Time Complexity: O(S), where S is the sum of all characters in all strings.",
                        "Space Complexity: O(1) extra space.",
                    ]}
                />
            </section>

            <section id="approach-2-sorting">
                <Heading heading={"Approach 2: Sorting & Compare Endpoints"} />
                <Paragraph
                    content={
                        "Sort the array lexicographically. The longest common prefix of the entire array must equal the common prefix of just the first and last strings."
                    }
                />
                <CodeBlock codes={solutions.longest_common_prefix.sorting} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={[
                        "Time Complexity: O(n log n · m), where n is the number of strings and m is the average string length.",
                        "Space Complexity: O(1) or O(n) depending on the language's sorting implementation.",
                    ]}
                />
            </section>
        </div>
    );
};

export default LongestCommonPrefix;
