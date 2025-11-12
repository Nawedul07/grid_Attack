import Score from '../models/Score.js';

// @desc    Get all scores (leaderboard)
// @route   GET /api/scores
// @access  Public
const getScores = async (req, res) => {
  try {
    const scores = await Score.find({})
      .sort({ score: -1 })
      .limit(10);

    res.json(scores);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Submit a new score
// @route   POST /api/scores
// @access  Private
const submitScore = async (req, res) => {
  try {
    const { score } = req.body;
    const { _id, username } = req.user;

    const newScore = new Score({
      score,
      user: _id,
      username,
    });

    const createdScore = await newScore.save();

    res.status(201).json(createdScore);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export { getScores, submitScore };
