const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Meal = require('../models/Meal');

// @route   GET /api/meals
// @desc    Get all meals for logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        // Find meals for the authenticated user, sort by date descending
        const meals = await Meal.find({ userId: req.user.id }).sort({ date: -1 });
        res.json(meals);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/meals
// @desc    Add a new meal
// @access  Private
router.post('/', auth, async (req, res) => {
    const { mealType, foodName, quantity, calories } = req.body;

    if (!mealType || !foodName || !quantity || !calories) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    try {
        const newMeal = new Meal({
            userId: req.user.id,
            mealType,
            foodName,
            quantity,
            calories
        });

        const meal = await newMeal.save();
        res.json(meal);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/meals/:id
// @desc    Update a meal
// @access  Private
router.put('/:id', auth, async (req, res) => {
    const { mealType, foodName, quantity, calories } = req.body;

    // Build meal object
    const mealFields = {};
    if (mealType) mealFields.mealType = mealType;
    if (foodName) mealFields.foodName = foodName;
    if (quantity) mealFields.quantity = quantity;
    if (calories) mealFields.calories = calories;

    try {
        let meal = await Meal.findById(req.params.id);

        if (!meal) return res.status(404).json({ message: 'Meal not found' });

        // Make sure user owns meal
        if (meal.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        meal = await Meal.findByIdAndUpdate(
            req.params.id,
            { $set: mealFields },
            { new: true }
        );

        res.json(meal);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE /api/meals/:id
// @desc    Delete a meal
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const meal = await Meal.findById(req.params.id);

        if (!meal) return res.status(404).json({ message: 'Meal not found' });

        // Make sure user owns meal
        if (meal.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await Meal.findByIdAndDelete(req.params.id);

        res.json({ message: 'Meal removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
