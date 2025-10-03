import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';
import { Container, Box, TextField, Button, Typography, Alert, Avatar } from '@mui/material';
import { motion } from 'framer-motion';

function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    username: '', email: '', bio: '', pronouns: '', instagramLink: '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        bio: user.bio || '',
        pronouns: user.pronouns || '',
        instagramLink: user.instagramLink || '',
      });
      if (user.profilePictureUrl) {
        setPreview(`http://localhost:8080${user.profilePictureUrl}`);
      }
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handlePictureUpload = async () => {
    if (!selectedFile) return;
    setMessage('');
    setError('');
    try {
      const response = await userService.uploadProfilePicture(selectedFile);
      updateUser(response.data);
      setMessage('Profile picture updated!');
      setSelectedFile(null); // Clear the selected file after upload
    } catch (err) {
      setError('Failed to upload picture.');
    }
  };

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await userService.updateCurrentUser(formData);
      updateUser(response.data);
      setMessage('Profile details saved successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    }
  };
  
  if (!user) {
      return <Typography sx={{ textAlign: 'center', mt: 4 }}>Loading...</Typography>
  }

  return (
    <Container component="main" maxWidth="sm">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h5">Edit Profile</Typography>
        
        <Box sx={{ my: 3, textAlign: 'center' }}>
          <Avatar src={preview} sx={{ width: 120, height: 120, margin: 'auto', mb: 2 }} />
          <Button variant="outlined" component="label">
            Choose Picture
            <input type="file" hidden accept="image/*" onChange={handleFileChange} />
          </Button>
          {selectedFile && (
            <Button variant="contained" onClick={handlePictureUpload} sx={{ ml: 1 }}>
              Upload Picture
            </Button>
          )}
        </Box>
        
        <Box component="form" onSubmit={handleTextSubmit} sx={{ width: '100%' }}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
          
          <TextField margin="normal" fullWidth label="Username" name="username" value={formData.username} onChange={handleChange} required />
          <TextField margin="normal" fullWidth label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required />
          <TextField margin="normal" fullWidth label="Pronouns" name="pronouns" value={formData.pronouns} onChange={handleChange} placeholder="e.g., she/her, they/them" />
          <TextField margin="normal" fullWidth label="Bio" name="bio" value={formData.bio} onChange={handleChange} multiline rows={4} placeholder="Tell us a bit about yourself..." />
          <TextField margin="normal" fullWidth label="Instagram Link" name="instagramLink" value={formData.instagramLink} onChange={handleChange} placeholder="https://instagram.com/username" />

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
              Save Profile Changes
            </Button>
          </motion.div>
        </Box>
      </Box>
    </Container>
  );
}

export default ProfilePage;