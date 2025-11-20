import { Calendar, BookOpen, CheckCircle } from 'lucide-react';
import { CareerRoadmap } from '../data/careerData';

interface RoadmapViewProps {
  roadmap: CareerRoadmap;
}

export const RoadmapView = ({ roadmap }: RoadmapViewProps) => {
  const totalWeeks = roadmap.phases.reduce((sum, phase) => sum + phase.durationWeeks, 0);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{roadmap.role} Roadmap</h2>
            <p className="text-gray-600 mt-2">Your structured path to success</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600">{totalWeeks}</div>
            <div className="text-sm text-gray-600">Total Weeks</div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {roadmap.phases.map((phase, index) => (
          <div key={phase.phaseNumber} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                    {phase.phaseNumber}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{phase.phaseName}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-blue-100">{phase.durationWeeks} weeks</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-gray-600" />
                <h4 className="text-lg font-semibold text-gray-900">Learning Topics</h4>
              </div>
              <ul className="space-y-3">
                {phase.topics.map((topic, topicIndex) => (
                  <li key={topicIndex} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {index < roadmap.phases.length - 1 && (
              <div className="flex justify-center py-4">
                <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-blue-300"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
