const Game = require('.GameTracker-backend/models/Review.js');
('/models/Game');
const Review = require('.GameTracker-backend/models/Review.js');
('/models/Review');
exports.getAllGames = async (req, res) => {
  try {
    const q = req.query.q;
    const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
    const games = await Game.find(filter).sort({ createdAt: -1 });
    res.json(games);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener juegos' });
  }
};

exports.getGameById = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ error: 'Juego no encontrado' });
    const reviews = await Review.find({ game: game._id }).sort({ createdAt: -1 });
    res.json({ game, reviews });
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el juego' });
  }
};

exports.createGame = async (req, res) => {
  try {
    const newGame = new Game(req.body);
    const saved = await newGame.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Error al crear juego', details: err.message });
  }
};

exports.updateGame = async (req, res) => {
  try {
    const updated = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Juego no encontrado' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Error al actualizar juego' });
  }
};

exports.deleteGame = async (req, res) => {
  try {
    const removed = await Game.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Juego no encontrado' });
    // eliminar reseñas relacionadas
    await Review.deleteMany({ game: req.params.id });
    res.json({ message: 'Juego eliminado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar juego' });
  }
};
