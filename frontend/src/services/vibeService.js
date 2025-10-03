import apiClient from './apiClient';

const getAllVibes = () => {
  return apiClient.get('/vibes');
};

const selectVibe = (vibeId) => {
  return apiClient.post(`/vibes/${vibeId}/select`);
};

// Add this new function
const getAllGigsForVibe = (vibeId) => {
  return apiClient.get(`/vibes/${vibeId}/gigs`);
};

export default {
  getAllVibes,
  selectVibe,
  getAllGigsForVibe, // Export it
};