import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import vibeService from '../services/vibeService';
import gigService from '../services/gigService';
import ProgressDisplay from './ProgressDisplay';
import { Typography, Box, Paper, Checkbox, FormControlLabel, Grid, Card, CardContent, CardActions } from '@mui/material';
import { motion } from 'framer-motion';

const getInitialCompletedGigs = (vibeId) => {
  if (!vibeId) return new Set();
  const saved = localStorage.getItem(`completedGigs_${vibeId}`);
  return saved ? new Set(JSON.parse(saved)) : new Set();
};

function Dashboard() {
  const { user, updateUser } = useAuth();
  const [gigs, setGigs] = useState([]);
  const [completedGigs, setCompletedGigs] = useState(
    () => getInitialCompletedGigs(user?.currentVibe?.id)
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && user.currentVibe) {
      vibeService.getAllGigsForVibe(user.currentVibe.id).then(response => {
        setGigs(response.data);
        setIsLoading(false);
      }).catch(error => {
        console.error("Failed to fetch gigs:", error);
        setIsLoading(false);
      });
    } else if (user) {
        setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user?.currentVibe?.id) {
      localStorage.setItem(`completedGigs_${user.currentVibe.id}`, JSON.stringify([...completedGigs]));
    }
  }, [completedGigs, user]);

  const handleCompleteGig = async (gigId) => {
    if (completedGigs.has(gigId)) return;
    try {
      const response = await gigService.completeGig(gigId);
      setCompletedGigs(prev => new Set(prev).add(gigId));
      updateUser(response.data);
    } catch (error) {
      console.error("Failed to complete gig:", error);
    }
  };

  if (isLoading || !user) {
    return <div>Loading your dashboard...</div>;
  }
  
  // This part is to handle the case where the user is logged in but hasn't selected a vibe yet.
  // We'll redirect them to the homepage where they can choose one. In our current setup,
  // the HomePage will show the vibe selection, so this is fine.
  if (!user.currentVibe) {
      return (
          <Box sx={{ padding: 3, textAlign: 'center' }}>
              <Typography variant="h5">Welcome, {user.username}!</Typography>
              <Typography>You haven't selected a Vibe yet. Go to the homepage to choose one.</Typography>
          </Box>
      )
  }

  return (
    <Box sx={{ flexGrow: 1, padding: 3 }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Current Vibe: {user.currentVibe.name}
        </Typography>
      </motion.div>

      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <ProgressDisplay user={user} />
          </motion.div>
        </Grid>
        <Grid item xs={12} md={6}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                <Typography variant="h5" component="h2" gutterBottom>Your Daily Gigs:</Typography>
                <Paper elevation={6} sx={{ p: 1, maxHeight: 400, overflowY: 'auto' }}>
                    <Grid container spacing={2} sx={{p: 2}}>
                    {gigs.map((gig, index) => (
                        <Grid item xs={12} key={gig.id}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        >
                            <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography gutterBottom variant="h6" component="div">
                                {gig.description}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                Difficulty: {gig.difficulty}
                                </Typography>
                            </CardContent>
                            <CardActions sx={{ justifyContent: 'space-between', padding: '0 16px 8px' }}>
                                <Typography variant="h6" sx={{ color: 'var(--primary-color)' }}>
                                +{gig.points} GUP
                                </Typography>
                                <Checkbox
                                checked={completedGigs.has(gig.id)}
                                onChange={() => handleCompleteGig(gig.id)}
                                disabled={completedGigs.has(gig.id)}
                                color="primary"
                                />
                            </CardActions>
                            </Card>
                        </motion.div>
                        </Grid>
                    ))}
                    </Grid>
                </Paper>
            </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;