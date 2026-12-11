require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    reason: { type: String, trim: true, default: '' },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Message = mongoose.model('Message', messageSchema);

app.get('/', (req, res) => res.send('Kaapi Kalam backend is running'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, reason, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'name, email and message are required' });
    }
    const saved = await Message.create({ name, email, reason, message });
    res.status(201).json({ ok: true, id: saved._id });
  } catch (err) {
    console.error('Save failed:', err.message);
    res.status(500).json({ ok: false, error: 'Could not save message' });
  }
});

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log('Server running on port ' + PORT));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
