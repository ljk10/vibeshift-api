import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import vibeService from '../services/vibeService';
import Dashboard from '../components/Dashboard'; // Import the new Dashboard

function HomePage() {
  // Get the full user object from our AuthContext
  const { user } = useAuth();
  const [vibes, setVibes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // This effect now only runs if the user has NOT selected a vibe
  useEffect(() => {
    if (user && !user.currentVibe) {
      vibeService.getAllVibes()
        .then(response => {
          setVibes(response.data);
          setIsLoading(false);
        })
        .catch(error => {
          console.error("Failed to fetch vibes:", error);
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, [user]);

  const handleSelectVibe = async (vibeId) => {
    try {
      await vibeService.selectVibe(vibeId);
      alert('Vibe selected! Refresh the page to see your new dashboard.');
      // In a real app, we would update the user in the context here
      // to avoid a manual refresh, but this is simpler for now.
    } catch (error) {
      console.error("Failed to select vibe:", error);
    }
  };

  if (isLoading || !user) {
    return <div>Loading...</div>;
  }

  // The main conditional rendering logic
  if (user.currentVibe) {
    // If user has a vibe, show the Dashboard
    return <Dashboard currentVibe={user.currentVibe} />;
  } else {
    // If user does NOT have a vibe, show the selection list
    return (
      <div>
        <h2>Choose Your Vibe</h2>
        <div className="vibe-list">
          {vibes.map(vibe => (
            <div key={vibe.id} className="vibe-card">
              <h3>{vibe.name}</h3>
              <p>{vibe.description}</p>
              <span>{vibe.category}</span>
              <button onClick={() => handleSelectVibe(vibe.id)} style={{ marginTop: '1rem' }}>
                Select
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default HomePage;