import Destination from '../models/Destination.js';

export const getAllDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find().sort({ createdAt: -1 });
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const addDestination = async (req, res) => {
  try {
    const { name, description, image, images, city, price, duration, desc } = req.body;
    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description are required.' });
    }
    const destination = await Destination.create({
      name,
      description,
      image,
      images,
      city,
      price,
      duration,
      desc,
    });
    res.status(201).json(destination);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const updateDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const update = req.body;
    const destination = await Destination.findByIdAndUpdate(id, update, { new: true });
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found.' });
    }
    res.json(destination);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const deleteDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const destination = await Destination.findByIdAndDelete(id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found.' });
    }
    res.json({ message: 'Destination deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
}; 