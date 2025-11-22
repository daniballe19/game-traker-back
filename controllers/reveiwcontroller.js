const Review = require('.GameTracker-backend/models/Review.js');
/models/Review.js
exports.getAllReviews = async (req, res) => {
  try {
    const q = req.query.q;
    const filter = q ? { content: { $regex: q, $options: 'i' } } : {};
    const reviews = await Review.find(filter).populate('game').sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener reseñas' });
  }
};

exports.createReview = async (req, res) => {
  try {
    const review = new Review(req.body);
    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Error al crear reseña' });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const updated = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Reseña no encontrada' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Error al actualizar reseña' });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const removed = await Review.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Reseña no encontrada' });
    res.json({ message: 'Reseña eliminada' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar reseña' });
  }
};
