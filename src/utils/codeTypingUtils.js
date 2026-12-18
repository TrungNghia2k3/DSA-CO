/**
 * Utilities for the Code Typing Practice feature.
 */

/**
 * Normalize line endings and strip invisible trailing whitespace on each line
 * so users never get stuck trying to type invisible trailing spaces.
 */
export const normalizeCode = (code = '') => {
    if (!code || typeof code !== 'string') return '';
    return code
        .replace(/\r\n?/g, '\n')
        .split('\n')
        .map((line) => line.replace(/[ \t]+$/g, ''))
        .join('\n')
        .trim();
};

/**
 * Strip JS/C-style single-line (//) and block (/* ... *\/) comments while
 * preserving string literals ('...', "...", `...`).
 */
export const stripComments = (code = '') => {
    const normalized = normalizeCode(code);
    if (!normalized) return '';

    let result = '';
    let i = 0;
    const len = normalized.length;
    let inString = null; // "'", '"', or '`'

    while (i < len) {
        const ch = normalized[i];
        const next = normalized[i + 1];

        if (inString) {
            result += ch;
            if (ch === '\\' && i + 1 < len) {
                result += next;
                i += 2;
                continue;
            }
            if (ch === inString) {
                inString = null;
            }
            i += 1;
            continue;
        }

        if (ch === "'" || ch === '"' || ch === '`') {
            inString = ch;
            result += ch;
            i += 1;
            continue;
        }

        // Single-line comment
        if (ch === '/' && next === '/') {
            i += 2;
            while (i < len && normalized[i] !== '\n') {
                i += 1;
            }
            continue;
        }

        // Block comment (preserve newlines so line indices stay aligned for cleanup)
        if (ch === '/' && next === '*') {
            i += 2;
            while (i < len && !(normalized[i] === '*' && normalized[i + 1] === '/')) {
                if (normalized[i] === '\n') {
                    result += '\n';
                }
                i += 1;
            }
            i += 2; // skip closing */
            continue;
        }

        result += ch;
        i += 1;
    }

    // Track which lines were originally blank vs became blank only because comments were stripped
    const originalLines = normalized.split('\n');
    const strippedLines = result.split('\n');
    const cleanedLines = [];
    let prevBlank = false;

    for (let idx = 0; idx < strippedLines.length; idx++) {
        const line = strippedLines[idx].replace(/[ \t]+$/g, '');
        const isBlankNow = line.trim() === '';
        const wasOriginallyBlank = (originalLines[idx] || '').trim() === '';

        if (isBlankNow) {
            if (wasOriginallyBlank && !prevBlank && cleanedLines.length > 0) {
                cleanedLines.push('');
                prevBlank = true;
            }
        } else {
            cleanedLines.push(line);
            prevBlank = false;
        }
    }

    while (cleanedLines.length > 0 && cleanedLines[cleanedLines.length - 1] === '') {
        cleanedLines.pop();
    }

    return cleanedLines.join('\n');
};

/**
 * When the user presses Enter at a newline position in target code,
 * return the leading spaces/tabs of the following line for IDE-like auto-indent.
 */
export const getAutoIndentAfterNewline = (target, cursorIndex) => {
    if (!target || target[cursorIndex] !== '\n') return '';
    let i = cursorIndex + 1;
    let indent = '';
    while (i < target.length && (target[i] === ' ' || target[i] === '\t')) {
        indent += target[i];
        i += 1;
    }
    return indent;
};

/**
 * When the user presses Tab, return the appropriate spaces to insert:
 * matches upcoming indentation in target (up to 4 spaces) or falls back to 4 spaces.
 */
export const getTabInsertion = (target, cursorIndex, defaultSpaces = 4) => {
    if (target && cursorIndex < target.length) {
        if (target[cursorIndex] === '\t') return '\t';
        if (target[cursorIndex] === ' ') {
            let count = 0;
            while (
                cursorIndex + count < target.length &&
                target[cursorIndex + count] === ' ' &&
                count < defaultSpaces
            ) {
                count += 1;
            }
            return ' '.repeat(count);
        }
    }
    return ' '.repeat(defaultSpaces);
};

/**
 * Calculate live typing metrics.
 */
export const calculateTypingStats = ({
    typed = '',
    target = '',
    totalKeystrokes = 0,
    errorKeystrokes = 0,
    elapsedMs = 0,
}) => {
    let correctChars = 0;
    let currentErrors = 0;
    let firstErrorIndex = -1;

    const len = typed.length;
    for (let i = 0; i < len; i++) {
        if (typed[i] === target[i]) {
            correctChars += 1;
        } else {
            currentErrors += 1;
            if (firstErrorIndex === -1) firstErrorIndex = i;
        }
    }

    const totalChars = target.length;
    const progress = totalChars > 0 ? Math.min(100, Math.round((correctChars / totalChars) * 100)) : 0;

    // Accuracy based on all keystrokes made during the run
    const accuracy =
        totalKeystrokes > 0
            ? Math.max(0, Math.round(((totalKeystrokes - errorKeystrokes) / totalKeystrokes) * 100))
            : 100;

    // Standard WPM = (correct characters / 5) / elapsed minutes
    const minutes = elapsedMs / 60000;
    const wpm = minutes > 0.01 ? Math.round(correctChars / 5 / minutes) : 0;

    const isComplete = totalChars > 0 && typed === target;

    return {
        correctChars,
        currentErrors,
        firstErrorIndex,
        totalChars,
        progress,
        accuracy,
        wpm,
        isComplete,
    };
};

/**
 * Format milliseconds into mm:ss
 */
export const formatDuration = (ms = 0) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

/**
 * Deterministic short hash for storing per-snippet repetition stats in localStorage.
 */
export const hashSnippet = (language = '', code = '') => {
    const input = `${language}::${normalizeCode(code)}`;
    let hash = 5381;
    for (let i = 0; i < input.length; i++) {
        hash = ((hash << 5) + hash + input.charCodeAt(i)) >>> 0;
    }
    return `dsa_typing_${hash.toString(36)}`;
};
