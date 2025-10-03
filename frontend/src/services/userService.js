import apiClient from './apiClient';

const getCurrentUser = () => {
  return apiClient.get('/users/me');
};

const updateCurrentUser = (userData) => {
    return apiClient.put('/users/me', userData);
}

const uploadProfilePicture = (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return apiClient.post('/users/me/picture', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export default {
  getCurrentUser,
  updateCurrentUser,
  uploadProfilePicture,
};