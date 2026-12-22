
import api from "./api";

export const getAllSkills = async () => {
  const response = await api.get("/skills");
  return response.data;
};

export const getCommonSkills = async () => {
  const response = await api.get("/skills/common");
  return response.data;
};

export const getAvailableRoles = async () => {
  const response = await api.get("/skills/roles");
  return response.data;
};

export const getSkillsByRole = async (role) => {
  const response = await api.get(
    `/skills/roles/${encodeURIComponent(role)}`
  );
  return response.data;
};

export const getSkillById = async (skillId) => {
  const response = await api.get(`/skills/${skillId}`);
  return response.data;
};

// Temporary local progress (until login is implemented)
export const getSkillProgress = async (skillId) => {
  const saved = localStorage.getItem(`skill-progress-${skillId}`);

  return {
    completedTopics: saved ? JSON.parse(saved) : [],
  };
};

export const updateSkillProgress = async (skillId, completedTopics) => {
  localStorage.setItem(
    `skill-progress-${skillId}`,
    JSON.stringify(completedTopics)
  );

  return { completedTopics };
};
