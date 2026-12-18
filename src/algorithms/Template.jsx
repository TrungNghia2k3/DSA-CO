// Components
import { Image, Heading, Bullet, CodeBlock, Title, Paragraph, BlockQuote, SubHeading, TableOfContents, References } from "../components";

// Assets
import { examples, algorithmsReferences, images } from "../assets/data";


// This is template component for algorithms (not to use)
const Template = () => {
    return (
        <div>

            {/* Paragraph Template */}
            <Paragraph
                content={"Array is a linear data structure where all elements are arranged sequentially. It is collection of elements of same data type stored at contiguous memory locations."} />

            {/* Image Template */}
            <Image imageURL={images.array["image 0"]} caption="What is Array - GeeksforGeeks"
                link="https://www.geeksforgeeks.org/what-is-array" />

            {/* Table of Contents Template */}
            <TableOfContents items={[
                { id: 'introduction', title: 'Introduction' },
                { id: 'when-to-use', title: 'When to use' },
                { id: 'types', title: 'Types' },
                { id: 'implementation', title: 'Implementation' },
                { id: 'applications', title: 'Applications' },
                { id: 'advantages', title: 'Advantages' },
                { id: 'disadvantages', title: 'Disadvantages' },
            ]} />

            {/*Heading Template */}
            <Heading heading={"Is the array always of a fixed size?"} />

            {/* Sub Heading Template */}
            <SubHeading subHeading={"Basic terminologies of Array"} />

            {/* Bullet Template */}
            <Bullet
                heading={"Basic terminologies of Array"}
                items={["Array Index: In an array, elements are identified by their indexes. Array index starts from 0.",
                    "Array element: Elements are items stored in an array and can be accessed by their index.",
                    "Array Length: The length of an array is determined by the number of elements it can contain."]}
            />

            {/* Code Block Template */}
            <CodeBlock language={"javascript"} code={examples.array["example 1"].javascript} />

            {/* Block Quote Template */}
            <BlockQuote
                quote={"The idea of an array is to represent many instances in one variable."}
                centered italic
            />

            {/* Reference Template */}
            <References references={algorithmsReferences.array} />
        </div>
    );
}

export default Template;