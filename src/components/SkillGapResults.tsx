import { CheckCircle, XCircle, TrendingUp, BookOpen } from 'lucide-react';
import { SkillGapAnalysis } from '../services/skillGapService';

interface SkillGapResultsProps {
  analysis: SkillGapAnalysis;
}

export const SkillGapResults = ({ analysis }: SkillGapResultsProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{analysis.targetRole}</h2>
            <p className="text-gray-600 mt-2">{analysis.roleDescription}</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600">{analysis.matchPercentage}%</div>
            <div className="text-sm text-gray-600">Match</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Matched Skills</h3>
            </div>
            {analysis.matchedSkills.length > 0 ? (
              <ul className="space-y-2">
                {analysis.matchedSkills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">No matching skills found</p>
            )}
          </div>

          <div className="bg-orange-50 rounded-lg p-6 border border-orange-200">
            <div className="flex items-center gap-2 mb-4">
              <XCircle className="w-6 h-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Missing Skills</h3>
            </div>
            {analysis.missingSkills.length > 0 ? (
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {analysis.missingSkills.map((skill) => (
                  <li key={skill.name} className="flex items-center justify-between text-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                      {skill.name}
                    </div>
                    <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded">
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">You have all required skills!</p>
            )}
          </div>
        </div>
      </div>

      {analysis.recommendations.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Top Recommendations</h3>
          </div>
          <ul className="space-y-3">
            {analysis.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <span className="text-gray-700">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.suggestedLearningOrder.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Suggested Learning Order</h3>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {analysis.suggestedLearningOrder.map((skill, index) => (
              <div
                key={skill}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </span>
                <span className="text-gray-700 text-sm">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
