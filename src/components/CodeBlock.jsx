import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faKeyboard, faCode, faCopy, faCheck } from "@fortawesome/free-solid-svg-icons";
import CodeTypingPractice from "./CodeTypingPractice.jsx";

const CodeBlock = ({ language, code, enableTyping = true }) => {
    const [copied, setCopied] = useState(false);
    const [isTypingMode, setIsTypingMode] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="mb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <p className="font-bold capitalize text-green-400 text-sm sm:text-base">{language}</p>
                <div className="flex items-center gap-2">
                    {enableTyping && code && (
                        <button
                            type="button"
                            onClick={() => setIsTypingMode((prev) => !prev)}
                            className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
                                isTypingMode
                                    ? "bg-gray-700 hover:bg-gray-600 text-white border border-gray-600"
                                    : "bg-green-600/20 hover:bg-green-600/30 text-green-300 border border-green-600/50"
                            }`}
                        >
                            <FontAwesomeIcon icon={isTypingMode ? faCode : faKeyboard} />
                            {isTypingMode ? "View Code" : "Practice Typing"}
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 text-xs px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                    >
                        <FontAwesomeIcon icon={copied ? faCheck : faCopy} className={copied ? "text-green-400" : ""} />
                        {copied ? "Copied" : "Copy"}
                    </button>
                </div>
            </div>

            {isTypingMode ? (
                <CodeTypingPractice language={language} code={code} />
            ) : (
                <div className="relative overflow-hidden rounded-md">
                    <div className="overflow-x-auto">
                        <SyntaxHighlighter
                            language={language}
                            style={atomDark}
                            customStyle={{
                                fontSize: '0.875rem', // 14px
                                lineHeight: '1.25rem', // 20px
                                margin: 0,
                                borderRadius: '0.375rem',
                            }}
                            codeTagProps={{
                                style: {
                                    fontSize: 'inherit',
                                    lineHeight: 'inherit'
                                }
                            }}
                        >
                            {code}
                        </SyntaxHighlighter>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CodeBlock;
