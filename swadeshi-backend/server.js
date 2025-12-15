const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const CryptoBlock = require('./blockchain'); // Import the class
const BlockModel = require('./models/BlockModel'); // Import the DB Model
const authRoutes = require('./routes/auth'); // Import auth routes

const app = express();
app.use(cors());
app.use(express.json());

// --- 1. CONNECT TO MONGODB ---
// Replace the URL below with your own Connection String if using Atlas (Cloud)
// Or keep it as localhost if you have MongoDB installed locally
const MONGO_URI = 'mongodb://127.0.0.1:27017/swadeshiLedger';

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Connected to Local MongoDB via Compass"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// --- 2. AUTH ROUTES ---
app.use('/api/auth', authRoutes);

// --- 3. BLOCKCHAIN ROUTES ---

// Get the full chain from Database
app.get('/chain', async (req, res) => {
  try {
    const chain = await BlockModel.find().sort({ index: 1 });
    res.json({ chain });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mine a new block and save to Database
app.post('/mine', authRoutes.verifyToken, async (req, res) => {
  try {
    // 1. Get the last block from the DB to link the chain
    const lastBlock = await BlockModel.findOne().sort({ index: -1 });

    let newIndex = 0;
    let prevHash = "0";

    // If DB is not empty, use the last block's data
    if (lastBlock) {
      newIndex = lastBlock.index + 1;
      prevHash = lastBlock.hash;
    } else {
      // If DB is empty, this is the Genesis Block (Index 0)
      // Note: Usually Genesis blocks are hardcoded, but this handles the "first run" logic dynamically
    }

    // 2. Create the new Block (Using the logic class for Math)
    const newBlockLogic = new CryptoBlock(
      newIndex,
      new Date().toISOString(),
      req.body.data,
      prevHash
    );

    // 3. Perform Proof of Work (Mining)
    newBlockLogic.mineBlock(2); // Difficulty 2

    // 4. Save to MongoDB
    const newBlockDb = new BlockModel({
      index: newBlockLogic.index,
      timestamp: newBlockLogic.timestamp,
      data: newBlockLogic.data,
      previousHash: newBlockLogic.previousHash,
      hash: newBlockLogic.hash,
      nonce: newBlockLogic.nonce
    });

    await newBlockDb.save();

    res.json({
      message: "Block mined and saved to MongoDB!",
      block: newBlockDb
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check Integrity (Audit)
app.get('/validate', async (req, res) => {
  try {
    const chain = await BlockModel.find().sort({ index: 1 });
    let isValid = true;

    for (let i = 1; i < chain.length; i++) {
      const currentBlock = chain[i];
      const previousBlock = chain[i - 1];

      // Re-calculate hash to check for tampering
      const checkBlock = new CryptoBlock(
        currentBlock.index,
        currentBlock.timestamp,
        currentBlock.data,
        currentBlock.previousHash
      );
      checkBlock.nonce = currentBlock.nonce; // Use the stored nonce

      // 1. Check if hash matches content
      if (currentBlock.hash !== checkBlock.calculateHash()) {
        isValid = false; 
        break;
      }

      // 2. Check if linked to previous block correctly
      if (currentBlock.previousHash !== previousBlock.hash) {
        isValid = false; 
        break;
      }
    }

    res.json({ isSecure: isValid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log('Swadeshi Node running on port 5000');
});