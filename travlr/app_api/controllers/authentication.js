const passport = require('passport');
const User = require('../models/user');

// Register a new user.
const register = async (req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    const user = new User({
        name: req.body.name,
        email: req.body.email
    });

    user.setPassword(req.body.password);

    try {
        await user.save();

        const token = user.generateJWT();

        return res.status(200).json({
            token
        });
    } catch (err) {
        return res.status(400).json(err);
    }
};

// Login an existing user.
const login = (req, res) => {
    // Validate email and password.
    if (!req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({"message": "All fields required"});
    }

    // Delegate authentication to passport module.
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res
                .status(404)
                .json(err);
        }

        if (user) {
            const token = user.generateJWT();
            res
                .status(200)
                .json({token});
        } else {
            res
                .status(401)
                .json(info);
        }
    })(req, res);
};

module.exports = {
    register,
    login
};