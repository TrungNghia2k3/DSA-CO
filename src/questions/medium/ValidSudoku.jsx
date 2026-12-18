// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const ValidSudoku = () => {
    const examples = [
        {
            input: "board = 9x9 partially filled Sudoku grid with no duplicates in any row, column, or 3x3 box",
            output: "true",
        },
        {
            input: "board = 9x9 Sudoku grid with two '8's in the top-left 3x3 sub-box",
            output: "false",
            explanation: "Since there are two 8's in the top-left 3x3 sub-box, the board is invalid.",
        },
    ];

    const constraints = [
        { text: "board.length == 9", type: "math" },
        { text: "board[i].length == 9", type: "math" },
        { text: "board[i][j] is a digit 1-9 or '.'.", type: "text" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated: each row, each column, and each of the nine 3 x 3 sub-boxes must contain the digits 1-9 without repetition."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-brute-force", title: "Approach 1: Brute Force" },
                    { id: "approach-2-hash-set", title: "Approach 2: Hash Set (Single Pass)" },
                    { id: "approach-3-bitmask", title: "Approach 3: Bitmask" },
                ]}
            />

            <section id="approach-1-brute-force">
                <Heading heading={"Approach 1: Brute Force"} />
                <Paragraph
                    content={
                        "Validate all 9 rows, then all 9 columns, and finally all 9 3x3 sub-boxes separately using a set to detect duplicates."
                    }
                />
                <CodeBlock codes={solutions.valid_sudoku.brute_force} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n²)", "Space Complexity: O(n²)"]}
                />
            </section>

            <section id="approach-2-hash-set">
                <Heading heading={"Approach 2: Hash Set (Single Pass)"} />
                <Paragraph
                    content={
                        "Traverse the board once, maintaining separate sets for each row, column, and 3x3 sub-box to detect any repeated digit immediately."
                    }
                />
                <CodeBlock codes={solutions.valid_sudoku.hash_set} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n²)", "Space Complexity: O(n²)"]}
                />
            </section>

            <section id="approach-3-bitmask">
                <Heading heading={"Approach 3: Bitmask"} />
                <Paragraph
                    content={
                        "Use a 9-bit integer bitmask for each row, column, and 3x3 sub-box instead of sets, checking and marking seen digits with bitwise AND and OR operations."
                    }
                />
                <CodeBlock codes={solutions.valid_sudoku.bitmask} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n²)", "Space Complexity: O(n)"]}
                />
            </section>
        </div>
    );
};

export default ValidSudoku;
