import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { capitalize } from "../utils/utils.js";
import { getQuestionSolutionInfo } from "../utils/solutionUtils.js";

const QuestionCard = ({ question, onClick }) => {
    const { id, title, difficulty, category } = question;
    const solutionInfo = getQuestionSolutionInfo(question);

    return (
        <div
            onClick={onClick}
            className="layout-default-bg text-white p-4 rounded-lg cursor-pointer hover:bg-[#2a2b38] transition-colors"
        >
            <div className="flex items-center justify-between gap-2 w-full">
                <h3 className="text-xl font-bold">{id}. {title}</h3>
                <p
                    className={`text-sm capitalize shrink-0 ${
                        difficulty === 'easy'
                            ? 'text-green-500'
                            : difficulty === 'medium'
                                ? 'text-yellow-500'
                                : 'text-red-500'
                    }`}
                >
                    {difficulty}
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm mt-2">
                {solutionInfo.hasSolution && (
                    <span
                        title={`${solutionInfo.approachCount} approach${solutionInfo.approachCount > 1 ? 'es' : ''} (${solutionInfo.languages.join(', ')})`}
                        className="inline-flex items-center gap-1 bg-green-600/20 text-green-300 border border-green-500/40 rounded px-2 py-1 text-xs font-medium"
                    >
                        <FontAwesomeIcon icon={faCheckCircle} className="text-green-400" />
                        Solution
                    </span>
                )}
                {category.map((tag, i) => (
                    <span
                        key={i}
                        className="bg-gray-700 rounded px-2 py-1 text-xs"
                    >
                        {capitalize(tag)}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default QuestionCard;
