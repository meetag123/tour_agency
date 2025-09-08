import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '',
  },
  images: {
    type: [String],
    default: [],
  },
  city: {
    type: String,
    default: '',
  },
  price: {
    type: String,
    default: '',
  },
  duration: {
    type: String,
    default: '',
  },
  desc: {
    type: String,
    default: '',
  },
}, { timestamps: true });

const Destination = mongoose.model('Destination', destinationSchema);
export default Destination; 