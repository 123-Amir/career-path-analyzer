import { useState } from 'react';
import { CareerInput } from './components/CareerInput';
import { SkillGapResults } from './components/SkillGapResults';
import { RoadmapView } from './components/RoadmapView';
import { analyzeSkillGap, SkillGapAnalysis } from './services/skillGapService';
import { getRoadmap } from './services/roadmapService';
import { CareerRoadmap } from './data/careerData';
import { ArrowLeft } from 'lucide-react';
import TechNewsList from './components/TechNewsList';

type View = 'input' | 'results' | 'roadmap';

function App() {
  const [view, setView] = useState<View>('input');
  const [analysis, setAnalysis] = useState<SkillGapAnalysis | null>(null);
  const [roadmap, setRoadmap] = useState<CareerRoadmap | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = (targetRole: string, currentSkills: string[]) => {
    setError(null);
    const result = analyzeSkillGap(targetRole, currentSkills);

    if ('error' in result) {
      setError(result.error);
      return;
    }

    setAnalysis(result);

    const roadmapResult = getRoadmap(targetRole);
    if ('error' in roadmapResult) {
      setError(roadmapResult.error);
      return;
    }

    setRoadmap(roadmapResult);
    setView('results');
  };

  const handleReset = () => {
    setView('input');
    setAnalysis(null);
    setRoadmap(null);
    setError(null);
  };

  const handleViewRoadmap = () => {
    setView('roadmap');
  };

  const handleBackToResults = () => {
    setView('results');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="py-12 px-4">
        {view !== 'input' && (
          <div className="w-full max-w-6xl mx-auto mb-6">
            <button
              onClick={view === 'results' ? handleReset : handleBackToResults}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              {view === 'results' ? 'Start New Analysis' : 'Back to Results'}
            </button>
          </div>
        )}

        {view === 'input' && (
          <>
            <CareerInput onAnalyze={handleAnalyze} />
            {error && (
              <div className="w-full max-w-2xl mx-auto mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}
          </>
        )}

        {view === 'results' && analysis && (
          <div className="w-full max-w-6xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="col-span-1">
              <SkillGapResults analysis={analysis} />
            </div>

            <div className="col-span-1">
              <div className="p-4 bg-white rounded shadow">
                <h3 className="text-lg font-semibold mb-2">Roadmap Summary</h3>
                {roadmap ? (
                  <div className="text-sm text-gray-700">A roadmap is available. Click to view full plan.</div>
                ) : (
                  <div className="text-sm text-gray-500">No roadmap generated yet.</div>
                )}
              </div>
            </div>

            <div className="col-span-1">
              {roadmap ? (
                <div className="flex flex-col gap-4">
                  <button
                    onClick={handleViewRoadmap}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition shadow-md hover:shadow-lg"
                  >
                    View Learning Roadmap
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-white rounded shadow text-sm text-gray-500">Generate a roadmap to see suggestions here.</div>
              )}
            </div>
          </div>
        )}

        {view === 'roadmap' && roadmap && (
          <div className="w-full max-w-6xl mx-auto mt-6">
            <RoadmapView roadmap={roadmap} />
          </div>
        )}

        {view !== 'input' && (
          <div className="w-full max-w-6xl mx-auto mt-8">
            <TechNewsList />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
