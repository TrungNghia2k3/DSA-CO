import React, { useState, useEffect, useMemo } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faKeyboard, faCode, faCopy, faCheck } from "@fortawesome/free-solid-svg-icons";
import CodeTypingPractice from "./CodeTypingPractice.jsx";

const PREFERRED_LANG_STORAGE_KEY = "dsa_preferred_code_lang";
const LANG_CHANGE_EVENT = "dsa-code-lang-change";

const LANGUAGE_LABELS = {
    javascript: "JavaScript",
    python: "Python",
    java: "Java",
    cpp: "C++",
    c: "C",
    typescript: "TypeScript",
    go: "Go",
};

const formatLangLabel = (lang) => LANGUAGE_LABELS[lang?.toLowerCase()] || lang;

const getSavedPreferredLanguage = () => {
    try {
        return localStorage.getItem(PREFERRED_LANG_STORAGE_KEY);
    } catch {
        return null;
    }
};

const CodeBlock = ({ language, code, codes, enableTyping = true }) => {
    // Normalize single-language (language + code) or multi-language (codes object)
    const codeEntries = useMemo(() => {
        if (codes && typeof codes === "object") {
            return Object.entries(codes).filter(([, snippet]) => typeof snippet === "string" && snippet.trim().length > 0);
        }
        if (language && code) {
            return [[language, code]];
        }
        return [];
    }, [codes, language, code]);

    const availableLanguages = useMemo(() => codeEntries.map(([lang]) => lang), [codeEntries]);

    const resolveInitialLanguage = () => {
        const saved = getSavedPreferredLanguage();
        if (saved && availableLanguages.includes(saved)) return saved;
        if (language && availableLanguages.includes(language)) return language;
        return availableLanguages[0] || "javascript";
    };

    const [activeLanguage, setActiveLanguage] = useState(resolveInitialLanguage);
    const [copied, setCopied] = useState(false);
    const [isTypingMode, setIsTypingMode] = useState(false);

    // Ensure activeLanguage stays valid if props change
    useEffect(() => {
        if (availableLanguages.length > 0 && !availableLanguages.includes(activeLanguage)) {
            setActiveLanguage(availableLanguages[0]);
        }
    }, [availableLanguages, activeLanguage]);

    // Sync language selection across CodeBlocks on the same page
    useEffect(() => {
        if (availableLanguages.length <= 1) return;
        const handleExternalChange = (event) => {
            const nextLang = event.detail;
            if (nextLang && availableLanguages.includes(nextLang)) {
                setActiveLanguage(nextLang);
            }
        };
        window.addEventListener(LANG_CHANGE_EVENT, handleExternalChange);
        return () => window.removeEventListener(LANG_CHANGE_EVENT, handleExternalChange);
    }, [availableLanguages]);

    const activeCode = useMemo(() => {
        const found = codeEntries.find(([lang]) => lang === activeLanguage);
        return found ? found[1] : codeEntries[0]?.[1] || "";
    }, [codeEntries, activeLanguage]);

    const handleLanguageSelect = (lang) => {
        setActiveLanguage(lang);
        setCopied(false);
        try {
            localStorage.setItem(PREFERRED_LANG_STORAGE_KEY, lang);
        } catch {
            // Ignore storage errors
        }
        window.dispatchEvent(new CustomEvent(LANG_CHANGE_EVENT, { detail: lang }));
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(activeCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!activeCode) return null;

    return (
        <div className="mb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                {/* Language label or multi-language tab bar */}
                {availableLanguages.length > 1 ? (
                    <div
                        className="inline-flex items-center gap-1 rounded-md bg-[#1F202A] p-1 border border-gray-700"
                        role="tablist"
                        aria-label="Programming language"
                    >
                        {availableLanguages.map((lang) => {
                            const isActive = lang === activeLanguage;
                            return (
                                <button
                                    key={lang}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => handleLanguageSelect(lang)}
                                    className={`px-3 py-1 rounded text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                                        isActive
                                            ? "bg-green-600 text-white"
                                            : "text-gray-300 hover:text-white hover:bg-gray-700/60"
                                    }`}
                                >
                                    {formatLangLabel(lang)}
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    <p className="font-bold text-green-400 text-sm sm:text-base">
                        {formatLangLabel(activeLanguage)}
                    </p>
                )}

                <div className="flex items-center gap-2">
                    {enableTyping && activeCode && (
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
                <CodeTypingPractice key={activeLanguage} language={activeLanguage} code={activeCode} />
            ) : (
                <div className="relative overflow-hidden rounded-md">
                    <div className="overflow-x-auto">
                        <SyntaxHighlighter
                            language={activeLanguage}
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
                            {activeCode}
                        </SyntaxHighlighter>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CodeBlock;
