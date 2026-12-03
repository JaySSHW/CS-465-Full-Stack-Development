const Trip = require('../models/travlr');

// GET: /api/trips - retrieve all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});

        return res.status(200).json(trips);
    } catch (err) {
        console.error('Error retrieving trips:', err);
        return res.status(500).json({ message: 'Error retrieving trips data' });

    }
};

// GET: /api/trips/:tripCode - Retrieve a specific trip
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Trip.find({ code: req.params.tripCode }).exec();

        if (trips.length === 0) {
            return res.status(404).json({ message: 'Trip not found' });
        }

        return res.status(200).json(trips);
    } catch (err) {
        console.error('Error retrieving trip:', err);

        return res.status(500).json({ message: 'Error retrieving trip data' });
    }
};

// POST: /api/trips - Add a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const trip = await Trip.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        return res.status(201).json(trip);

    } catch (err) {
        console.error('Error adding trip:', err);
        return res.status(400).json({
            message: 'Error adding trip data'
        });
    }
};

// PUT: /api/trips/:tripCode - Update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            { new: true, runValidators: true }
        );

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);

    } catch (err) {
        console.error('Error updating trip:', err);
        return res.status(400).json({
            message: 'Error updating trip data'
        });
    }
};

// DELETE: /api/trips/:tripCode - Delete an existing trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json({
            message: 'Trip deleted successfully'
        });

    } catch (err) {
        console.error('Error deleting trip:', err);
        return res.status(500).json({
            message: 'Error deleting trip data'
        });
    }
};

// Export API controller functions
module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};

