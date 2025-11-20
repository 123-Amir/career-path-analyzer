import { useState } from 'react';
import { Target, Plus, X } from 'lucide-react';

interface CareerInputProps {
  onAnalyze: (targetRole: string, currentSkills: string[]) => void;
}

export const CareerInput = ({ onAnalyze }: CareerInputProps) => {
  const [targetRole, setTargetRole] = useState('');
  const [currentSkill, setCurrentSkill] = useState('');
  const [skills, setSkills] = useState<string[]>([]);

  const handleAddSkill = () => {
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()]);
      setCurrentSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleAnalyze = () => {
    if (targetRole.trim() && skills.length > 0) {
      onAnalyze(targetRole, skills);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-lg">
          <Target className="w-6 h-6 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Career Path Analyzer</h1>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="targetRole" className="block text-sm font-medium text-gray-700 mb-2">
            Target Role
          </label>
          <input
            id="targetRole"
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g., Full Stack Developer, Data Scientist"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          />
          <p className="mt-2 text-sm text-gray-500">
            Available roles: Full Stack Developer, Frontend Developer, Backend Developer, DevOps Engineer, Data Scientist
          </p>
        </div>

        <div>
          <label htmlFor="currentSkill" className="block text-sm font-medium text-gray-700 mb-2">
            Current Skills
          </label>
          <div className="flex gap-2">
            <input
              id="currentSkill"
              type="text"
              value={currentSkill}
              onChange={(e) => setCurrentSkill(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter a skill and press Enter"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add
            </button>
          </div>

          {skills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg"
                >
                  <span className="text-sm font-medium">{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="hover:bg-blue-100 rounded-full p-1 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={!targetRole.trim() || skills.length === 0}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition shadow-md hover:shadow-lg"
        >
          Analyze My Career Path
        </button>
      </div>
    </div>
  );
};
