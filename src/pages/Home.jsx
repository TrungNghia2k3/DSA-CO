import HeroSection from "../layouts/HeroSection";
import DsaRoadmapSection from "../layouts/DsaRoadmapSection";
import AlgorithmsSection from "../layouts/AlgorithmsSection";
import ClassicProblemsSection from "../layouts/ClassicProblemsSection";

const Home = ({ onAlgorithmClick, onClassicProblemClick, onNavigate }) => {
    return (
        <div className="w-full flex flex-col items-center justify-center">
            <HeroSection />
            <DsaRoadmapSection onAlgorithmClick={onAlgorithmClick} onNavigate={onNavigate} />
            <AlgorithmsSection onAlgorithmClick={onAlgorithmClick}/>
            <ClassicProblemsSection onProblemClick={onClassicProblemClick}/>
        </div>
    );
};

export default Home;