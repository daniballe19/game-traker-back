const express = require('express');
const router = express.Router();
const reviewsCtrl = require('../controllers/reviewsController');

router.get('/', reviewsCtrl.getAllReviews);
router.post('/', reviewsCtrl.createReview);
router.put('/:id', reviewsCtrl.updateReview);
router.delete('/:id', reviewsCtrl.deleteReview);

module.exports = router;
