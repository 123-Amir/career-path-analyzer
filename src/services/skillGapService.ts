import { careerRoles, RoleSkill } from '../data/careerData';

export interface SkillGapAnalysis {
  targetRole: string;
  roleDescription: string;
  matchedSkills: string[];
  missingSkills: {
    name: string;
    level: string;
    priority: number;
  }[];
  recommendations: string[];
  suggestedLearningOrder: string[];
  matchPercentage: number;
}

export const analyzeSkillGap = (
  targetRole: string,
  currentSkills: string[]
): SkillGapAnalysis | { error: string } => {
  const normalizedRole = targetRole.trim().toLowerCase();
  const normalizedCurrentSkills = currentSkills.map((s) =>
    s.trim().toLowerCase()
  );

  const roleData = careerRoles[normalizedRole];

  if (!roleData) {
    const availableRoles = Object.keys(careerRoles)
      .map((key) => careerRoles[key].name)
      .join(', ');
    return {
      error: `Role "${targetRole}" not found. Available roles: ${availableRoles}`,
    };
  }

  const matchedSkills: RoleSkill[] = [];
  const missingSkills: RoleSkill[] = [];

  roleData.skills.forEach((skill) => {
    const normalizedSkillName = skill.name.toLowerCase();
    if (normalizedCurrentSkills.includes(normalizedSkillName)) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const recommendations = missingSkills.slice(0, 5).map((skill) => {
    return `Focus on learning ${skill.name} (${skill.level} level) - Priority ${skill.priority}`;
  });

  const learningOrder = missingSkills.map((skill) => skill.name);

  const matchPercentage =
    roleData.skills.length > 0
      ? Math.round((matchedSkills.length / roleData.skills.length) * 100)
      : 0;

  return {
    targetRole: roleData.name,
    roleDescription: roleData.description,
    matchedSkills: matchedSkills.map((s) => s.name),
    missingSkills: missingSkills.map((s) => ({
      name: s.name,
      level: s.level,
      priority: s.priority,
    })),
    recommendations,
    suggestedLearningOrder: learningOrder,
    matchPercentage,
  };
};
