# NutriTrack - Nutrition & Meal Tracking System

NutriTrack is a full-stack web application designed to help users log their meals, track daily caloric intake, and maintain a history of their nutrition habits. The app provides a clean, responsive front-end integrated securely with a Node.js, Express, and MongoDB backend.

## ✨ Features
- **User Authentication**: Secure Login & auto-registration using JWT and bcrypt password hashing.
- **Meal Management**: Add, view, modify, and delete meals (Breakfast, Lunch, Dinner, Snack).
- **Dashboard Tracking**: Automatically calculates total meals logged and total caloric intake dynamically.
- **Validation**: Strict backend validation ensures all entered data meets security and formatting requirements.
- **Error Handling**: Graceful error handling and intuitive Toast UI notifications.

## 🛠️ Tech Stack
- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript (DOM Manipulation & Fetch API).
- **Backend / Server**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ORM).
- **Security**: jsonwebtoken (JWT) for secure session persistence, bcryptjs for password encryption.

## 🚀 Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine and access to a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (or local setup).

### 1. Clone & Install
Use your terminal to navigate into the project folder, then run:

```bash
npm install
```

### 2. Environment Variables (.env)
Create a `.env` file in the root directory and configure the following:

```env
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/nutritrack?retryWrites=true&w=majority
JWT_SECRET=supersecret_jwt_key_you_should_change
NODE_ENV=development
```
*(Remember to replace the `MONGO_URI` with your actual MongoDB connection string!)*

### 3. Run the Server
You can run the server in development mode using `nodemon` (if installed) or directly via node.

```bash
npm start
# or for hot reloading:
npm run dev
```

### 4. Open in Browser
Open `http://localhost:3000` in your web browser. The backend will serve the `index.html` file automatically!

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login`
  - Body: `{ email, password }`
  - *Returns JWT token. If the user doesn't exist, it securely registers them.*

### Meals

All meal routes require an `Authorization: Bearer <token>` in the Headers.

- `GET /api/meals` - Retrieves all meals belonging to the authenticated user.
- `POST /api/meals` - Adds a new meal.
  - Body: `{ mealType, foodName, quantity, calories }`
- `PUT /api/meals/:id` - Updates an existing meal.
- `DELETE /api/meals/:id` - Deletes a meal by its `_id`.
