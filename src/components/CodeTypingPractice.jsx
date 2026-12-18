import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faRotateRight,
    faEye,
    faEyeSlash,
    faCheckCircle,
    faKeyboard,
    faTrophy,
    faFire,
    faVolumeHigh,
    faVolumeXmark,
} from '@fortawesome/free-solid-svg-icons';
import {
    normalizeCode,
    stripComments,
    getAutoIndentAfterNewline,
    getTabInsertion,
    calculateTypingStats,
    formatDuration,
    hashSnippet,
} from '../utils/codeTypingUtils';
import {
    TYPING_SOUND_PROFILES,
    DEFAULT_TYPING_SOUND_PROFILE,
    loadSavedSoundProfile,
    saveSoundProfile,
    preloadTypingSoundProfile,
    playTypingSound,
} from '../utils/typingSound';

const loadSavedHistory = (storageKey) => {
    try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return { reps: 0, bestWpm: 0, bestAccuracy: 0 };
        const parsed = JSON.parse(raw);
        return {
            reps: Number(parsed.reps) || 0,
            bestWpm: Number(parsed.bestWpm) || 0,
            bestAccuracy: Number(parsed.bestAccuracy) || 0,
        };
    } catch {
        return { reps: 0, bestWpm: 0, bestAccuracy: 0 };
    }
};

const saveHistory = (storageKey, history) => {
    try {
        localStorage.setItem(storageKey, JSON.stringify(history));
    } catch {
        // Ignore storage quota or private browsing errors
    }
};

const CodeTypingPractice = ({ language = 'javascript', code = '' }) => {
    const [mode, setMode] = useState('guided'); // 'guided' | 'blind'
    const [skipComments, setSkipComments] = useState(false);
    const [autoIndent, setAutoIndent] = useState(true);
    const [isPeeking, setIsPeeking] = useState(false);

    const [typed, setTyped] = useState('');
    const [totalKeystrokes, setTotalKeystrokes] = useState(0);
    const [errorKeystrokes, setErrorKeystrokes] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [now, setNow] = useState(() => Date.now());
    const [isFocused, setIsFocused] = useState(false);
    const [pasteBlockedNotice, setPasteBlockedNotice] = useState(false);
    const [soundProfile, setSoundProfile] = useState(() => loadSavedSoundProfile());
    const lastActiveSoundRef = useRef(
        loadSavedSoundProfile() === 'off' ? DEFAULT_TYPING_SOUND_PROFILE : loadSavedSoundProfile()
    );

    const storageKey = useMemo(() => hashSnippet(language, code), [language, code]);
    const [history, setHistory] = useState(() => loadSavedHistory(storageKey));

    const textareaRef = useRef(null);
    const activeCharRef = useRef(null);
    const codeContainerRef = useRef(null);

    const targetCode = useMemo(() => {
        return skipComments ? stripComments(code, language) : normalizeCode(code);
    }, [code, language, skipComments]);

    // Pre-split target code into lines with their starting global character offsets
    const lines = useMemo(() => {
        const rawLines = targetCode.split('\n');
        let offset = 0;
        return rawLines.map((lineText, lineIndex) => {
            const lineObj = {
                lineNumber: lineIndex + 1,
                text: lineText,
                startOffset: offset,
                hasNewline: lineIndex < rawLines.length - 1,
            };
            offset += lineText.length + (lineObj.hasNewline ? 1 : 0);
            return lineObj;
        });
    }, [targetCode]);

    // Preload real switch audio samples when sound profile changes
    useEffect(() => {
        if (soundProfile !== 'off') {
            preloadTypingSoundProfile(soundProfile);
        }
    }, [soundProfile]);

    // Sync saved repetition history if snippet changes
    useEffect(() => {
        setHistory(loadSavedHistory(storageKey));
    }, [storageKey]);

    // Live timer while typing is active
    useEffect(() => {
        if (!startTime || endTime) return;
        const intervalId = setInterval(() => {
            setNow(Date.now());
        }, 250);
        return () => clearInterval(intervalId);
    }, [startTime, endTime]);

    // Focus textarea on mount for immediate typing
    useEffect(() => {
        textareaRef.current?.focus({ preventScroll: true });
    }, []);

    // Keep the active typing cursor visible inside scrollable code containers
    useEffect(() => {
        if (!isFocused || !activeCharRef.current || !codeContainerRef.current) return;
        const container = codeContainerRef.current;
        const caret = activeCharRef.current;
        const caretTop = caret.offsetTop;
        const caretBottom = caretTop + caret.offsetHeight;
        const viewTop = container.scrollTop;
        const viewBottom = viewTop + container.clientHeight;

        if (caretTop < viewTop + 32) {
            container.scrollTop = Math.max(0, caretTop - 48);
        } else if (caretBottom > viewBottom - 32) {
            container.scrollTop = caretBottom - container.clientHeight + 48;
        }
    }, [typed.length, isFocused]);

    const elapsedMs = useMemo(() => {
        if (!startTime) return 0;
        const current = endTime || now;
        return Math.max(0, current - startTime);
    }, [startTime, endTime, now]);

    const stats = useMemo(
        () =>
            calculateTypingStats({
                typed,
                target: targetCode,
                totalKeystrokes,
                errorKeystrokes,
                elapsedMs,
            }),
        [typed, targetCode, totalKeystrokes, errorKeystrokes, elapsedMs]
    );

    const resetSession = useCallback((shouldFocus = true) => {
        setTyped('');
        setTotalKeystrokes(0);
        setErrorKeystrokes(0);
        setStartTime(null);
        setEndTime(null);
        setIsPeeking(false);
        setPasteBlockedNotice(false);
        if (shouldFocus) {
            requestAnimationFrame(() => textareaRef.current?.focus({ preventScroll: true }));
        }
    }, []);

    const handleToggleSkipComments = () => {
        setSkipComments((prev) => !prev);
        resetSession(true);
    };

    const handleModeChange = (nextMode) => {
        setMode(nextMode);
        setIsPeeking(false);
        requestAnimationFrame(() => textareaRef.current?.focus({ preventScroll: true }));
    };

    const handleSoundProfileChange = (nextProfile) => {
        setSoundProfile(nextProfile);
        saveSoundProfile(nextProfile);
        if (nextProfile !== 'off') {
            lastActiveSoundRef.current = nextProfile;
            preloadTypingSoundProfile(nextProfile);
            playTypingSound('key', nextProfile);
        }
        requestAnimationFrame(() => textareaRef.current?.focus({ preventScroll: true }));
    };

    const handleToggleMute = () => {
        const nextProfile = soundProfile === 'off' ? lastActiveSoundRef.current : 'off';
        handleSoundProfileChange(nextProfile);
    };

    const applyNextTyped = useCallback(
        (nextTyped, addedCharsCount = 0, addedErrorsCount = 0, soundKind = null) => {
            if (endTime) return;
            // Prevent typing beyond target length
            const clamped = nextTyped.slice(0, targetCode.length);

            const timestamp = Date.now();
            const effectiveStart = startTime || (clamped.length > 0 ? timestamp : null);
            if (!startTime && clamped.length > 0) {
                setStartTime(timestamp);
                setNow(timestamp);
            }

            const nextTotalKeystrokes = totalKeystrokes + addedCharsCount;
            const nextErrorKeystrokes = errorKeystrokes + addedErrorsCount;

            setTyped(clamped);
            if (addedCharsCount > 0) {
                setTotalKeystrokes(nextTotalKeystrokes);
            }
            if (addedErrorsCount > 0) {
                setErrorKeystrokes(nextErrorKeystrokes);
            }

            // Check completion
            if (targetCode.length > 0 && clamped === targetCode) {
                setEndTime(timestamp);
                setNow(timestamp);
                playTypingSound('complete', soundProfile);

                const finalElapsed = effectiveStart ? Math.max(1, timestamp - effectiveStart) : 1;
                const finalStats = calculateTypingStats({
                    typed: clamped,
                    target: targetCode,
                    totalKeystrokes: nextTotalKeystrokes,
                    errorKeystrokes: nextErrorKeystrokes,
                    elapsedMs: finalElapsed,
                });

                setHistory((prev) => {
                    const updated = {
                        reps: prev.reps + 1,
                        bestWpm: Math.max(prev.bestWpm, finalStats.wpm),
                        bestAccuracy: Math.max(prev.bestAccuracy, finalStats.accuracy),
                    };
                    saveHistory(storageKey, updated);
                    return updated;
                });
            } else if (soundKind) {
                playTypingSound(soundKind, soundProfile);
            }
        },
        [endTime, targetCode, startTime, totalKeystrokes, errorKeystrokes, storageKey, soundProfile]
    );

    const handleChange = (e) => {
        if (endTime) return;
        const nextValue = e.target.value.replace(/\r\n?/g, '\n');

        if (nextValue.length > typed.length) {
            const inserted = nextValue.slice(typed.length);
            let errors = 0;
            for (let i = 0; i < inserted.length; i++) {
                const idx = typed.length + i;
                if (idx < targetCode.length && inserted[i] !== targetCode[idx]) {
                    errors += 1;
                }
            }
            const lastChar = inserted[inserted.length - 1];
            const soundKind = errors > 0 ? 'error' : lastChar === ' ' || lastChar === '\n' ? 'space' : 'key';
            applyNextTyped(nextValue, inserted.length, errors, soundKind);
        } else if (nextValue.length < typed.length) {
            // Backspace or deletion
            applyNextTyped(nextValue, 0, 0, 'key');
        }
    };

    const handleKeyDown = (e) => {
        // Quick restart after completion with Ctrl+Enter
        if (endTime && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            resetSession(true);
            return;
        }

        if (e.key === 'Escape') {
            e.preventDefault();
            resetSession(true);
            return;
        }

        if (endTime) return;

        // Handle Tab to insert expected indentation instead of leaving input
        if (e.key === 'Tab') {
            e.preventDefault();
            const insertion = getTabInsertion(targetCode, typed.length);
            let errors = 0;
            for (let i = 0; i < insertion.length; i++) {
                if (targetCode[typed.length + i] !== insertion[i]) {
                    errors += 1;
                }
            }
            applyNextTyped(typed + insertion, 1, errors > 0 ? 1 : 0, errors > 0 ? 'error' : 'space');
            return;
        }

        // Handle Enter with smart auto-indent
        if (e.key === 'Enter') {
            e.preventDefault();
            const expectedIsNewline = targetCode[typed.length] === '\n';
            const indent = autoIndent && expectedIsNewline ? getAutoIndentAfterNewline(targetCode, typed.length) : '';
            const insertion = '\n' + indent;
            applyNextTyped(typed + insertion, 1, expectedIsNewline ? 0 : 1, expectedIsNewline ? 'space' : 'error');
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        setPasteBlockedNotice(true);
        setTimeout(() => setPasteBlockedNotice(false), 2000);
    };

    const focusEditor = () => {
        textareaRef.current?.focus({ preventScroll: true });
    };

    if (!targetCode) {
        return (
            <div className="visualizer-container text-sm text-gray-400">
                No code available to practice.
            </div>
        );
    }

    const showGhostText = mode === 'guided' || isPeeking;

    return (
        <div className="mb-5 rounded-lg border border-gray-700 bg-[#181a22] overflow-hidden">
            {/* Top Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#1F202A] border-b border-gray-700">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-400 mr-1">
                        <FontAwesomeIcon icon={faKeyboard} />
                        Typing Practice
                    </span>

                    {/* Mode Switcher */}
                    <div className="inline-flex rounded-md bg-gray-800 p-0.5 border border-gray-700 text-xs">
                        <button
                            type="button"
                            onClick={() => handleModeChange('guided')}
                            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                                mode === 'guided'
                                    ? 'bg-green-600 text-white font-medium'
                                    : 'text-gray-300 hover:text-white'
                            }`}
                        >
                            Guided
                        </button>
                        <button
                            type="button"
                            onClick={() => handleModeChange('blind')}
                            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                                mode === 'blind'
                                    ? 'bg-green-600 text-white font-medium'
                                    : 'text-gray-300 hover:text-white'
                            }`}
                        >
                            Blind Recall
                        </button>
                    </div>

                    {/* Hold to Peek (only in Blind mode) */}
                    {mode === 'blind' && !stats.isComplete && (
                        <button
                            type="button"
                            onMouseDown={() => setIsPeeking(true)}
                            onMouseUp={() => {
                                setIsPeeking(false);
                                focusEditor();
                            }}
                            onMouseLeave={() => setIsPeeking(false)}
                            onTouchStart={() => setIsPeeking(true)}
                            onTouchEnd={() => setIsPeeking(false)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-blue-600/20 text-blue-300 border border-blue-600/40 hover:bg-blue-600/30 transition-colors cursor-pointer select-none"
                            title="Hold to peek at the reference code"
                        >
                            <FontAwesomeIcon icon={isPeeking ? faEye : faEyeSlash} />
                            Hold to Peek
                        </button>
                    )}
                </div>

                {/* Options, Sound & Reset */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300">
                    {/* Typing Sound Controls */}
                    <div className="inline-flex items-center gap-1.5">
                        <button
                            type="button"
                            onClick={handleToggleMute}
                            className={`inline-flex items-center justify-center w-7 h-7 rounded border transition-colors cursor-pointer ${
                                soundProfile === 'off'
                                    ? 'bg-gray-800 text-gray-500 border-gray-700 hover:text-gray-300'
                                    : 'bg-green-600/20 text-green-400 border-green-600/40 hover:bg-green-600/30'
                            }`}
                            title={soundProfile === 'off' ? 'Bật âm thanh gõ phím' : 'Tắt âm thanh gõ phím'}
                            aria-label={soundProfile === 'off' ? 'Unmute typing sound' : 'Mute typing sound'}
                        >
                            <FontAwesomeIcon icon={soundProfile === 'off' ? faVolumeXmark : faVolumeHigh} />
                        </button>
                        <select
                            value={soundProfile}
                            onChange={(e) => handleSoundProfileChange(e.target.value)}
                            aria-label="Typing sound profile"
                            title={TYPING_SOUND_PROFILES.find((p) => p.id === soundProfile)?.desc || ''}
                            className="bg-gray-800 text-gray-200 border border-gray-600 rounded px-2 py-1 text-xs focus:border-green-500 focus:outline-none cursor-pointer"
                        >
                            {TYPING_SOUND_PROFILES.map((p) => (
                                <option key={p.id} value={p.id} title={p.desc}>
                                    {p.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={skipComments}
                            onChange={handleToggleSkipComments}
                            className="accent-green-500 cursor-pointer"
                        />
                        <span>Skip comments</span>
                    </label>

                    <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={autoIndent}
                            onChange={(e) => {
                                setAutoIndent(e.target.checked);
                                focusEditor();
                            }}
                            className="accent-green-500 cursor-pointer"
                        />
                        <span>Auto-indent</span>
                    </label>

                    <button
                        type="button"
                        onClick={() => resetSession(true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gray-700 hover:bg-gray-600 text-white border border-gray-600 transition-colors cursor-pointer"
                        title="Reset (Esc)"
                    >
                        <FontAwesomeIcon icon={faRotateRight} />
                        Reset
                    </button>
                </div>
            </div>

            {/* Live Stats Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-2.5 bg-[#15171e] border-b border-gray-800 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <div>
                        <span className="text-gray-400 mr-1.5">Progress:</span>
                        <span className="font-semibold text-white">{stats.progress}%</span>
                    </div>
                    <div>
                        <span className="text-gray-400 mr-1.5">WPM:</span>
                        <span className="font-semibold text-green-400">{stats.wpm}</span>
                    </div>
                    <div>
                        <span className="text-gray-400 mr-1.5">Accuracy:</span>
                        <span
                            className={`font-semibold ${
                                stats.accuracy >= 95
                                    ? 'text-green-400'
                                    : stats.accuracy >= 85
                                        ? 'text-yellow-400'
                                        : 'text-red-400'
                            }`}
                        >
                            {stats.accuracy}%
                        </span>
                    </div>
                    <div>
                        <span className="text-gray-400 mr-1.5">Time:</span>
                        <span className="font-mono text-gray-200">{formatDuration(elapsedMs)}</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div
                        className="inline-flex items-center gap-1.5 text-orange-300"
                        title="Number of completed repetitions for this code snippet"
                    >
                        <FontAwesomeIcon icon={faFire} className="text-orange-400" />
                        <span className="font-semibold">Reps: {history.reps}</span>
                    </div>
                    {history.bestWpm > 0 && (
                        <div className="hidden sm:inline-flex items-center gap-1.5 text-yellow-300">
                            <FontAwesomeIcon icon={faTrophy} className="text-yellow-400" />
                            <span>Best: {history.bestWpm} WPM</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Thin Progress Bar */}
            <div className="w-full h-1 bg-gray-800">
                <div
                    className={`h-full transition-all duration-150 ${
                        stats.currentErrors > 0 ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${stats.progress}%` }}
                />
            </div>

            {/* Typing Code Canvas */}
            <div
                ref={codeContainerRef}
                onClick={focusEditor}
                className="relative max-h-[460px] overflow-auto p-4 font-mono text-sm leading-6 cursor-text select-none bg-[#121418]"
            >
                {/* Hidden textarea capturing real keyboard input */}
                <textarea
                    ref={textareaRef}
                    value={typed}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onPaste={handlePaste}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    aria-label={`Code typing practice for ${language}`}
                    className="fixed top-0 left-0 opacity-0 pointer-events-none w-0 h-0"
                />

                {/* Unfocused hint overlay */}
                {!isFocused && !stats.isComplete && (
                    <div className="sticky top-0 z-10 mb-3 flex items-center justify-center rounded-md bg-gray-800/90 border border-gray-600 px-3 py-1.5 text-xs text-gray-200 backdrop-blur-xs">
                        Click anywhere in the code area to focus and start typing (Esc to reset)
                    </div>
                )}

                {pasteBlockedNotice && (
                    <div className="sticky top-0 z-10 mb-3 flex items-center justify-center rounded-md bg-orange-900/80 border border-orange-600 px-3 py-1.5 text-xs text-orange-200">
                        Paste is disabled — type the code manually to build muscle memory!
                    </div>
                )}

                {/* Line-by-line character renderer */}
                <pre className="m-0 whitespace-pre">
                    <code>
                        {lines.map((line) => {
                            const lineEndOffset = line.startOffset + line.text.length;
                            const isActiveLine =
                                !stats.isComplete &&
                                typed.length >= line.startOffset &&
                                typed.length <= lineEndOffset;

                            return (
                                <div
                                    key={line.lineNumber}
                                    className={`flex items-start px-2 -mx-2 rounded ${
                                        isActiveLine && isFocused ? 'bg-gray-800/40' : ''
                                    }`}
                                >
                                    {/* Line Number */}
                                    <span className="inline-block w-8 pr-3 text-right text-xs text-gray-600 select-none shrink-0 leading-6">
                                        {line.lineNumber}
                                    </span>

                                    {/* Line Characters */}
                                    <span className="flex-1">
                                        {line.text.split('').map((char, charIdx) => {
                                            const globalIdx = line.startOffset + charIdx;
                                            const isTyped = globalIdx < typed.length;
                                            const isCurrent = globalIdx === typed.length && !stats.isComplete;
                                            const isCorrect = isTyped && typed[globalIdx] === char;

                                            let displayChar = char;
                                            let className = '';

                                            if (isTyped) {
                                                if (isCorrect) {
                                                    className = 'text-emerald-300';
                                                } else {
                                                    className = 'bg-red-500/35 text-red-200 rounded-[2px]';
                                                    // In blind mode, show what the user typed so we don't spoil the answer.
                                                    // In guided mode, show expected char (or visible dot for space) to keep alignment.
                                                    if (mode === 'blind' && !isPeeking) {
                                                        displayChar = typed[globalIdx] === '\n' ? '↵' : typed[globalIdx];
                                                    } else if (char === ' ') {
                                                        displayChar = '·';
                                                    }
                                                }
                                            } else if (isCurrent) {
                                                className = isFocused
                                                    ? 'bg-green-500/40 text-white border-b-2 border-green-400 rounded-[2px]'
                                                    : 'bg-gray-600/40 text-gray-300 rounded-[2px]';
                                                if (!showGhostText) {
                                                    displayChar = '\u00A0';
                                                }
                                            } else {
                                                className = showGhostText
                                                    ? 'text-gray-500'
                                                    : 'text-transparent';
                                            }

                                            return (
                                                <span
                                                    key={globalIdx}
                                                    ref={isCurrent ? activeCharRef : undefined}
                                                    className={className}
                                                >
                                                    {displayChar}
                                                </span>
                                            );
                                        })}

                                        {/* Newline marker at end of line */}
                                        {line.hasNewline && (() => {
                                            const nlIdx = lineEndOffset;
                                            const isTyped = nlIdx < typed.length;
                                            const isCurrent = nlIdx === typed.length && !stats.isComplete;
                                            const isCorrect = isTyped && typed[nlIdx] === '\n';

                                            if (isCurrent) {
                                                return (
                                                    <span
                                                        ref={activeCharRef}
                                                        className={`inline-block px-1 text-xs rounded-[2px] ${
                                                            isFocused
                                                                ? 'bg-green-500/40 text-green-200 border-b-2 border-green-400'
                                                                : 'bg-gray-700 text-gray-400'
                                                        }`}
                                                    >
                                                        ↵
                                                    </span>
                                                );
                                            }

                                            if (isTyped && !isCorrect) {
                                                return (
                                                    <span className="inline-block px-1 text-xs bg-red-500/40 text-red-200 rounded-[2px]">
                                                        ↵
                                                    </span>
                                                );
                                            }

                                            return null;
                                        })()}
                                    </span>
                                </div>
                            );
                        })}
                    </code>
                </pre>
            </div>

            {/* Warning if reached end with mistakes */}
            {!stats.isComplete && typed.length >= targetCode.length && stats.currentErrors > 0 && (
                <div className="px-4 py-2.5 bg-orange-900/30 border-t border-orange-700/60 text-xs sm:text-sm text-orange-200 flex items-center justify-between gap-2">
                    <span>
                        Almost done! Fix <strong>{stats.currentErrors}</strong> mistake
                        {stats.currentErrors > 1 ? 's' : ''} using Backspace to complete this repetition.
                    </span>
                </div>
            )}

            {/* Completion Summary Banner */}
            {stats.isComplete && (
                <div className="px-4 py-4 bg-green-900/25 border-t border-green-700/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-start sm:items-center gap-3">
                        <FontAwesomeIcon
                            icon={faCheckCircle}
                            className="text-green-400 text-xl mt-0.5 sm:mt-0 shrink-0"
                        />
                        <div>
                            <p className="text-sm sm:text-base font-semibold text-green-300">
                                Completed Repetition #{history.reps}!
                            </p>
                            <p className="text-xs sm:text-sm text-gray-300">
                                {stats.wpm} WPM · {stats.accuracy}% Accuracy · {formatDuration(elapsedMs)}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {mode === 'guided' && (
                            <button
                                type="button"
                                onClick={() => {
                                    setMode('blind');
                                    resetSession(true);
                                }}
                                className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
                            >
                                Try Blind Recall
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => resetSession(true)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-green-600 hover:bg-green-700 text-white transition-colors cursor-pointer"
                        >
                            <FontAwesomeIcon icon={faRotateRight} />
                            Practice Again (Ctrl+Enter)
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CodeTypingPractice;
