// Components
import { Bullet, CodeBlock, Heading, Paragraph, TableOfContents, ExampleList, ConstraintsBullet } from "../../components";

// Assets
import { solutions } from "../../assets/data";

const BestTimeToBuyAndSellStock = () => {
    const examples = [
        {
            input: "prices = [7,1,5,3,6,4]",
            output: "5",
            explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5.",
        },
        {
            input: "prices = [7,6,4,3,1]",
            output: "0",
            explanation: "Prices only decrease, so no transaction is done and max profit is 0.",
        },
    ];

    const constraints = [
        { text: "1 <= prices.length <= 10^5", type: "math" },
        { text: "0 <= prices[i] <= 10^4", type: "math" },
    ];

    return (
        <div>
            <Paragraph
                content={
                    "You are given an array prices where prices[i] is the price of a given stock on the ith day. Maximize your profit by choosing a single day to buy one stock and a different day in the future to sell that stock. Return the maximum profit, or 0 if no profit is possible."
                }
            />

            <ExampleList examples={examples} />

            <ConstraintsBullet constraints={constraints} />

            <TableOfContents
                items={[
                    { id: "approach-1-brute-force", title: "Approach 1: Brute Force" },
                    { id: "approach-2-one-pass", title: "Approach 2: One Pass (Running Minimum)" },
                ]}
            />

            <section id="approach-1-brute-force">
                <Heading heading={"Approach 1: Brute Force"} />
                <Paragraph content={"Try every buy day i and every later sell day j > i, keeping the maximum difference prices[j] - prices[i]."} />
                <CodeBlock codes={solutions.best_time_to_buy_and_sell_stock.brute_force} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n²)", "Space Complexity: O(1)"]}
                />
            </section>

            <section id="approach-2-one-pass">
                <Heading heading={"Approach 2: One Pass (Running Minimum)"} />
                <Paragraph
                    content={
                        "To maximize profit when selling on day i, you always want to have bought at the lowest price seen before day i. Track minPrice as you scan left to right."
                    }
                />
                <Bullet
                    heading={"Algorithm Steps:"}
                    bold
                    type="ol"
                    items={[
                        "Initialize minPrice = Infinity and maxProfit = 0.",
                        "For each price in prices: if price < minPrice, update minPrice; otherwise update maxProfit = max(maxProfit, price - minPrice).",
                        "Return maxProfit.",
                    ]}
                />
                <CodeBlock codes={solutions.best_time_to_buy_and_sell_stock.one_pass} />
                <Bullet
                    heading={"Time & Space Complexity"}
                    bold
                    items={["Time Complexity: O(n) — single scan", "Space Complexity: O(1)"]}
                />
            </section>
        </div>
    );
};

export default BestTimeToBuyAndSellStock;
