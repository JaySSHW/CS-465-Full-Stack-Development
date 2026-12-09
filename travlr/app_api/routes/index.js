const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const ctrlAuth = require('../controllers/authentication');

// Method to authenticate our JWT.
function authenticateJWT(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.sendStatus(401);
    }

    const headers = authHeader.split(' ');

    if (headers.length !== 2 || headers[0] !== 'Bearer') {
        return res.sendStatus(401);
    }

    const token = headers[1];

    jwt.verify(token, process.env.JWT_SECRET,
        { algorithms: ['HS256'] }, (err, verified) => {
            if (err) {
                return res.sendStatus(401);
            }

            req.auth = verified;
            next();
        });
}

// GET: Retrieve all trips from MongoDB
router.get('/trips', tripsController.tripsList);

// GET: Retrieve a specific trip by its code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// POST: Add a new trip to MongoDB
router.post('/trips', authenticateJWT,
    tripsController.tripsAddTrip);

// PUT: Update an existing trip by its code
router.put('/trips/:tripCode', authenticateJWT,
    tripsController.tripsUpdateTrip);

// DELETE: Remove an existing trip by its code
router.delete('/trips/:tripCode', authenticateJWT,
    tripsController.tripsDeleteTrip);

// User registration and login
router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

module.exports = router;