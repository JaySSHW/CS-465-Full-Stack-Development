const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// GET: Retrieve all trips from MongoDB
router.get('/trips', tripsController.tripsList);

// GET: Retrieve a specific trip by its code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// POST: Add a new trip to MongoDB
router.post('/trips', tripsController.tripsAddTrip);

// PUT: Update an existing trip by its code
router.put('/trips/:tripCode', tripsController.tripsUpdateTrip);

// DELETE: Remove an existing trip by its code
router.delete('/trips/:tripCode', tripsController.tripsDeleteTrip);

module.exports = router;