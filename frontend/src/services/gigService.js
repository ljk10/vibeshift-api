import apiClient from './apiClient';

const completeGig = (gigId) => {
  return apiClient.post(`/gigs/${gigId}/complete`);
};

export default {
  completeGig,
};