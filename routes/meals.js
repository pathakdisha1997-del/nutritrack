const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Meal = require('../models/Meal');

// @route   GET /api/meals
// @desc    Get all meals for logged-in user
// @access  Private
router.get('/', auth, async (req, res, next) => {
    try {
        // Find meals for the authenticated user, sort by date descending
        const meals = await Meal.find({ userId: req.user.id }).sort({ date: -1 });
        res.json(meals);
    } catch (err) {
        next(err);
    }
});

// @route   POST /api/meals
// @desc    Add a new meal
// @access  Private
router.post('/', auth, async (req, res, next) => {
    const { mealType, foodName, quantity, calories } = req.body;

    if (!mealType || !foodName || !quantity || calories === undefined) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    if (calories < 0) {
        return res.status(400).json({ message: 'Calories cannot be negative' });
    }

    const validMealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
    if (!validMealTypes.includes(mealType)) {
        return res.status(400).json({ message: 'Invalid meal type' });
    }

    try {
        const newMeal = new Meal({
            userId: req.user.id,
            mealType,
            foodName,
            quantity,
            calories: Number(calories)
        });

        const meal = await newMeal.save();
        res.status(201).json(meal);
    } catch (err) {
        next(err);
    }
});

// @route   PUT /api/meals/:id
// @desc    Update a meal
// @access  Private
router.put('/:id', auth, async (req, res, next) => {
    const { mealType, foodName, quantity, calories } = req.body;

    // Build meal object
    const mealFields = {};
    if (mealType) {
        const validMealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
        if (!validMealTypes.includes(mealType)) {
            return res.status(400).json({ message: 'Invalid meal type' });
        }
        mealFields.mealType = mealType;
    }
    if (foodName) mealFields.foodName = foodName;
    if (quantity) mealFields.quantity = quantity;
    if (calories !== undefined) {
        if (calories < 0) {
            return res.status(400).json({ message: 'Calories cannot be negative' });
        }
        mealFields.calories = Number(calories);
    }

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
        next(err);
    }
});

// @route   DELETE /api/meals/:id
// @desc    Delete a meal
// @access  Private
router.delete('/:id', auth, async (req, res, next) => {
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
        next(err);
    }
});

module.exports = router;
