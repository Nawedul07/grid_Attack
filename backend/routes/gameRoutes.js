import express from 'express';
import {
  createGame,
  getGameState,
  placeDefender,
  removeDefender,
  collectResource,
  endGame,
} from '../controllers/gameController.js';

const router = express.Router();

router.post('/create', createGame);
router.get('/:userId', getGameState);
router.post('/:userId/place-defender', placeDefender);
router.post('/:userId/remove-defender', removeDefender);
router.post('/:userId/collect-resource', collectResource);
router.post('/:userId/end', endGame);

export default router;
