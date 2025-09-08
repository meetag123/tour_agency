import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  destinationId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  travelers: {
    type: Number,
    required: true,
    min: 1,
  },
  date: {
    type: String,
    required: true,
  },
  message: String,
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking; 