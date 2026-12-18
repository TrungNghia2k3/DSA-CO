import { solutions } from '../assets/data/solutions.js';

const TITLE_TO_SOLUTION_KEY = {
    '3Sum': 'three_sum',
    '3Sum Closest': 'three_sum_closest',
    '4Sum': 'four_sum',
    'Two Sum II - Input Array Is Sorted': 'two_sum_ii',
};

// Disambiguate titles that appear in multiple problem sets (e.g., LeetCode vs Codeforces)
const SOLUTION_KEY_SPECIFIC_IDS = {
    permutations: [46],
};

export const toSolutionKey = (title = '') => {
    if (!title || typeof title !== 'string') return '';
    if (Object.prototype.hasOwnProperty.call(TITLE_TO_SOLUTION_KEY, title)) {
        return TITLE_TO_SOLUTION_KEY[title];
    }
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '');
};

export const getQuestionSolutionInfo = (question) => {
    const title = typeof question === 'string' ? question : question?.title;
    const id = typeof question === 'object' && question !== null ? question.id : undefined;

    const key = toSolutionKey(title);
    if (!key || !Object.prototype.hasOwnProperty.call(solutions, key)) {
        return { hasSolution: false, approachCount: 0, languages: [] };
    }

    if (
        id !== undefined &&
        Object.prototype.hasOwnProperty.call(SOLUTION_KEY_SPECIFIC_IDS, key) &&
        !SOLUTION_KEY_SPECIFIC_IDS[key].includes(id)
    ) {
        return { hasSolution: false, approachCount: 0, languages: [] };
    }

    const approaches = Object.values(solutions[key] || {});
    const langSet = new Set();
    for (const approach of approaches) {
        if (approach && typeof approach === 'object') {
            for (const [lang, code] of Object.entries(approach)) {
                if (typeof code === 'string' && code.trim().length > 0) {
                    langSet.add(lang);
                }
            }
        }
    }

    return {
        hasSolution: approaches.length > 0 && langSet.size > 0,
        approachCount: approaches.length,
        languages: Array.from(langSet),
    };
};

export const hasQuestionSolution = (question) => getQuestionSolutionInfo(question).hasSolution;
