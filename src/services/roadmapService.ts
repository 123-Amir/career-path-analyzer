import { careerRoadmaps, CareerRoadmap } from '../data/careerData';

export const getRoadmap = (
  targetRole: string
): CareerRoadmap | { error: string } => {
  const normalizedRole = targetRole.trim().toLowerCase();

  const roadmap = careerRoadmaps[normalizedRole];

  if (!roadmap) {
    const availableRoles = Object.keys(careerRoadmaps)
      .map((key) => careerRoadmaps[key].role)
      .join(', ');
    return {
      error: `Roadmap for "${targetRole}" not found. Available roles: ${availableRoles}`,
    };
  }

  return roadmap;
};
