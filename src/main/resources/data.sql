TRUNCATE TABLE vibes, gigs RESTART IDENTITY CASCADE;

-- STEP 1: Insert the parent records (Vibes) first.
INSERT INTO vibes(name, description, category) VALUES
('Gym Rat', 'A 30-day challenge to build a consistent workout habit.', 'Fitness'),
('Dopamine Detox', 'Reduce screen time and reclaim your focus over 2 weeks.', 'Mindfulness'),
('Code & Conquer', 'Commit to coding every day for a month to sharpen your skills.', 'Productivity');

-- STEP 2: Now insert the child records (Gigs) that reference the Vibes.
-- Gigs for Vibe 1 (Gym Rat)
INSERT INTO gigs(description, points, difficulty, vibe_id) VALUES
('Complete a 30-minute cardio session.', 20, 'Mid', 1),
('Drink 8 glasses of water.', 5, 'Low-key', 1),
('Full body strength workout.', 50, 'Max Effort', 1);

-- Gigs for Vibe 2 (Dopamine Detox)
INSERT INTO gigs(description, points, difficulty, vibe_id) VALUES
('No social media for the first hour of the day.', 15, 'Mid', 2),
('Read a book for 20 minutes.', 10, 'Low-key', 2);