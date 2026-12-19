import { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faRoute,
    faChevronDown,
    faChevronUp,
    faCheck,
    faArrowRight,
    faArrowUpRightFromSquare,
    faRotateRight,
    faLightbulb,
} from '@fortawesome/free-solid-svg-icons';
import { dsaRoadmapSteps, dsaRoadmapTips, DSA_ROADMAP_SOURCE } from '../assets/data/dsaRoadmap.js';

const STORAGE_KEY = 'dsa_roadmap_completed_topics';

const loadCompletedTopics = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const saveCompletedTopics = (topicIds) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(topicIds));
    } catch {
        // Ignore storage errors
    }
};

const DsaRoadmapSection = ({ onAlgorithmClick, onNavigate }) => {
    const [completedTopics, setCompletedTopics] = useState(loadCompletedTopics);
    const [expandedStepIds, setExpandedStepIds] = useState(() => [dsaRoadmapSteps[0].id]);

    const completedSet = useMemo(() => new Set(completedTopics), [completedTopics]);

    const totalTopics = useMemo(
        () => dsaRoadmapSteps.reduce((sum, step) => sum + step.topics.length, 0),
        []
    );

    const completedCount = useMemo(
        () =>
            dsaRoadmapSteps.reduce(
                (sum, step) => sum + step.topics.filter((t) => completedSet.has(t.id)).length,
                0
            ),
        [completedSet]
    );

    const overallPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
    const allExpanded = expandedStepIds.length === dsaRoadmapSteps.length;

    const toggleTopic = (topicId) => {
        setCompletedTopics((prev) => {
            const exists = prev.includes(topicId);
            const next = exists ? prev.filter((id) => id !== topicId) : [...prev, topicId];
            saveCompletedTopics(next);
            return next;
        });
    };

    const toggleStep = (stepId) => {
        setExpandedStepIds((prev) =>
            prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
        );
    };

    const handleToggleAllSteps = () => {
        if (allExpanded) {
            setExpandedStepIds([]);
        } else {
            setExpandedStepIds(dsaRoadmapSteps.map((s) => s.id));
        }
    };

    const handleResetProgress = () => {
        setCompletedTopics([]);
        saveCompletedTopics([]);
    };

    return (
        <section className="pt-14 sm:pt-18 lg:pt-24 pb-8 sm:pb-12 w-full flex flex-col items-center justify-center bg-default">
            <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-600/20 border border-green-500/40 text-green-300 text-xs font-medium mb-3">
                            <FontAwesomeIcon icon={faRoute} />
                            <span>Step-by-Step Learning Path</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white">
                            Complete Roadmap to Learn DSA from Scratch
                        </h2>
                        <p className="text-sm sm:text-base text-gray-300 mt-2 max-w-3xl">
                            Follow this structured 6-step roadmap from programming fundamentals to Dynamic Programming
                            and contests. Check off topics as you go to track your progress.
                        </p>
                    </div>

                    <a
                        href={DSA_ROADMAP_SOURCE.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-2 rounded-lg layout-default-bg border border-gray-700 hover:border-green-500/60 text-xs sm:text-sm text-gray-300 hover:text-white transition-colors shrink-0"
                    >
                        <span>Reference: {DSA_ROADMAP_SOURCE.source}</span>
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-green-400 text-xs" />
                    </a>
                </div>

                {/* Progress Overview Bar */}
                <div className="layout-default-bg border border-gray-700 rounded-lg p-4 sm:p-5 mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                            <span className="text-sm sm:text-base font-semibold text-white">
                                Your Roadmap Progress
                            </span>
                            <span className="text-xs sm:text-sm px-2.5 py-0.5 rounded-full bg-green-600/20 text-green-300 border border-green-500/40 font-medium">
                                {completedCount} / {totalTopics} topics ({overallPercent}%)
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleToggleAllSteps}
                                className="px-3 py-1.5 rounded-md text-xs font-medium bg-gray-700 hover:bg-gray-600 text-white border border-gray-600 transition-colors cursor-pointer"
                            >
                                {allExpanded ? 'Collapse All' : 'Expand All'}
                            </button>
                            {completedCount > 0 && (
                                <button
                                    type="button"
                                    onClick={handleResetProgress}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-gray-800 hover:bg-red-900/40 text-gray-300 hover:text-red-300 border border-gray-700 hover:border-red-600/50 transition-colors cursor-pointer"
                                >
                                    <FontAwesomeIcon icon={faRotateRight} />
                                    Reset
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-green-500 transition-all duration-300"
                            style={{ width: `${overallPercent}%` }}
                        />
                    </div>
                </div>

                {/* 6-Step Interactive Roadmap */}
                <div className="space-y-4">
                    {dsaRoadmapSteps.map((step) => {
                        const isExpanded = expandedStepIds.includes(step.id);
                        const stepDoneCount = step.topics.filter((t) => completedSet.has(t.id)).length;
                        const isStepComplete = stepDoneCount === step.topics.length;

                        return (
                            <div
                                key={step.id}
                                className={`layout-default-bg rounded-lg border transition-colors ${
                                    isStepComplete
                                        ? 'border-green-600/60'
                                        : 'border-gray-700 hover:border-gray-600'
                                }`}
                            >
                                {/* Step Header */}
                                <button
                                    type="button"
                                    onClick={() => toggleStep(step.id)}
                                    aria-expanded={isExpanded}
                                    className="w-full text-left p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 cursor-pointer"
                                >
                                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                                        <span
                                            className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                                                isStepComplete
                                                    ? 'bg-green-600 text-white'
                                                    : 'bg-gray-800 text-green-400 border border-green-500/40'
                                            }`}
                                        >
                                            {isStepComplete ? (
                                                <FontAwesomeIcon icon={faCheck} />
                                            ) : (
                                                step.stepNumber
                                            )}
                                        </span>

                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-600/20 text-blue-300 border border-blue-500/30">
                                                    {step.phase}
                                                </span>
                                                <span className="text-xs text-gray-400">{step.duration}</span>
                                                <span className="text-xs text-gray-400">
                                                    · {stepDoneCount}/{step.topics.length} done
                                                </span>
                                            </div>
                                            <h3 className="text-base sm:text-lg font-bold text-white">
                                                Step {step.stepNumber}: {step.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-gray-400 mt-1">
                                                {step.summary}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-gray-400 hover:text-white mt-1 sm:mt-0 shrink-0">
                                        <FontAwesomeIcon icon={isExpanded ? faChevronUp : faChevronDown} />
                                    </span>
                                </button>

                                {/* Step Topics Checklist */}
                                {isExpanded && (
                                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 border-t border-gray-800 space-y-2.5">
                                        {step.topics.map((topic) => {
                                            const isChecked = completedSet.has(topic.id);
                                            return (
                                                <div
                                                    key={topic.id}
                                                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-lg border transition-colors ${
                                                        isChecked
                                                            ? 'bg-green-900/15 border-green-700/50'
                                                            : 'bg-[#171921] border-gray-800 hover:border-gray-700'
                                                    }`}
                                                >
                                                    <label className="flex items-start gap-3 cursor-pointer flex-1">
                                                        <input
                                                            type="checkbox"
                                                            checked={isChecked}
                                                            onChange={() => toggleTopic(topic.id)}
                                                            className="mt-1 w-4 h-4 accent-green-500 rounded cursor-pointer shrink-0"
                                                        />
                                                        <div>
                                                            <p
                                                                className={`text-sm sm:text-base font-medium ${
                                                                    isChecked
                                                                        ? 'text-green-300 line-through'
                                                                        : 'text-white'
                                                                }`}
                                                            >
                                                                {topic.name}
                                                            </p>
                                                            <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                                                                {topic.detail}
                                                            </p>
                                                        </div>
                                                    </label>

                                                    {topic.algorithmName && onAlgorithmClick && (
                                                        <button
                                                            type="button"
                                                            onClick={() => onAlgorithmClick(topic.algorithmName)}
                                                            className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-md text-xs font-medium bg-green-600/20 hover:bg-green-600/30 text-green-300 border border-green-500/40 transition-colors cursor-pointer shrink-0"
                                                        >
                                                            <span>Study {topic.algorithmName}</span>
                                                            <FontAwesomeIcon icon={faArrowRight} />
                                                        </button>
                                                    )}

                                                    {topic.route && onNavigate && (
                                                        <button
                                                            type="button"
                                                            onClick={() => onNavigate(topic.route)}
                                                            className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-md text-xs font-medium bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40 transition-colors cursor-pointer shrink-0"
                                                        >
                                                            <span>{topic.routeLabel}</span>
                                                            <FontAwesomeIcon icon={faArrowRight} />
                                                        </button>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Practice Strategy Tips */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {dsaRoadmapTips.map((tip, idx) => (
                        <div
                            key={idx}
                            className="layout-default-bg border border-gray-700 rounded-lg p-4 flex items-start gap-3"
                        >
                            <FontAwesomeIcon
                                icon={faLightbulb}
                                className="text-yellow-400 text-base mt-1 shrink-0"
                            />
                            <div>
                                <h4 className="text-sm font-semibold text-white mb-1">{tip.title}</h4>
                                <p className="text-xs sm:text-sm text-gray-400">{tip.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DsaRoadmapSection;
