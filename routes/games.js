const express = require('express');
const router = express.Router();
const gamesCtrl = require('.GameTracker-backend./controllers/gamesController');

router.get('/', gamesCtrl.getAllGames);
router.get('/:id', gamesCtrl.getGameById);
router.post('/', gamesCtrl.createGame);
router.put('/:id', gamesCtrl.updateGame);
router.delete('/:id', gamesCtrl.deleteGame);

module.exports = router;
