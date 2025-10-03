import { Box, Typography, LinearProgress, Paper } from '@mui/material';
import { motion } from 'framer-motion';

function ProgressDisplay({ user }) {
  // Simple formula for leveling up
  const gupForNextLevel = user.level * 100;
  const progress = (user.gup / gupForNextLevel) * 100;

  return (
    <Paper elevation={6} sx={{ padding: 4, textAlign: 'center' }}>
      <Typography variant="h6" sx={{ color: 'var(--text-secondary)' }}>
        LEVEL
      </Typography>
      <motion.div
        key={`level-${user.level}`} // Key change triggers animation
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h1" sx={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>
          {user.level}
        </Typography>
      </motion.div>

      <Typography variant="h6" sx={{ color: 'var(--text-secondary)', mt: 4 }}>
        GLOW UP POINTS (GUP)
      </Typography>
       <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
          {user.gup}
        </Typography>

      <Box sx={{ mt: 4 }}>
        <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>
          Progress to Next Level
        </Typography>
        <LinearProgress 
          variant="determinate" 
          value={progress > 100 ? 100 : progress} 
          sx={{ height: 10, borderRadius: 5, mt: 1 }} 
        />
      </Box>
    </Paper>
  );
}

export default ProgressDisplay;