📘 Cahier des Charges – Ashban Lik Mobile Application

1. Project Overview
Project Name: Ashban Lik
 Type: Mobile Application
 Target Platform: Android & iOS
 Context: Training project (MVP version)
Ashban Lik is a mobile application that allows users to share their experiences by rating and reviewing restaurants based on their specialization and city. The application promotes transparency and helps users discover highly rated restaurants.

2. Objectives
Allow users to discover restaurants by city, specialization, and rating

Enable users to add reviews and ratings (one review per restaurant)

Allow restaurant owners to manage their restaurant information

Provide a simple and intuitive user experience

Build a lightweight MVP suitable for a training context



3. User Roles
3.1 Regular User
Browse restaurants

View restaurant details

Add, edit, and delete reviews

Manage account settings

Delete account


3.2 Restaurant Owner
Create an owner account

Register a restaurant directly (no moderation)

Manage personal information

Manage restaurant information

4. Functional Requirements
4.1 Authentication
Login and registration available on all screens

Login required to add a review or rating

Mandatory acceptance of terms and policies before account creation

4.2 Splash Screen
Displays application name and logo

Automatically redirects to restaurant list after a few seconds


4.3 Restaurant List Screen
Displays a list of restaurants


Each restaurant card shows:

Restaurant image

Name

Short description

Average rating

Number of reviews

Filtering by:

City

Restaurant specialization

Rating

“Most Rated” badge for top-rated restaurants only


4.4 Restaurant Details Screen
Displays:


3 to 7 images of the restaurant or dishes


Restaurant name

Full description

Specialization

Address, city, country

Phone number

Number of ratings and comments

Average rating

Button: “Add Your Review”

Popup form includes:

Rating

Comment

Experience date (mandatory, default = registration date)

Username (auto-filled)

Emoji (displayed next to username)


4.5 My Reviews Screen
Displays all reviews created by the user


Each review shows:


Restaurant name


Rating


Comment


Experience date


Actions:


Edit review


Delete review


Clicking on the restaurant name redirects to restaurant details



4.6 Account Settings Screen
Regular User:
Change username


Change language


Change password


Delete account


Restaurant Owner:
The screen is divided into two sections:
Personal Information


Full name


Email


Phone number


Password


Restaurant Information


Restaurant name


Specialization


Descriptions


Address


Images


Phone number



4.7 Terms and Policy Screen
Displays application policies and terms of use


Includes a dedicated section for restaurant owners


Mandatory acceptance before account creation



5. Business Rules
A user can add only one review per restaurant


Reviews are filtered only by:


City


Specialization


Rating


No notifications system


Review date is mandatory


Emoji represents the user next to their comment



6. Technical Stack
Frontend
React Native


Expo CLI


Expo Router


React Navigation


React Query


Axios


Backend
Node.js


Express.js


Sequelize ORM


JWT Authentication



7. 🧱 Application Architecture and File Structure
The project follows a client-server architecture with a clear separation between frontend and backend.
ashbanlik-app/
│
├── frontend/
│   ├── app/
│   │   ├── _layout.jsx
│   │   ├── index.jsx
│   │   ├── restaurants/
│   │   │   ├── index.jsx
│   │   │   └── [id].jsx
│   │   ├── reviews/
│   │   │   ├── my-reviews.jsx
│   │   │   └── add-review.jsx
│   │   ├── auth/
│   │   │   ├── login.jsx
│   │   │   └── register.jsx
│   │   ├── settings/
│   │   │   └── index.jsx
│   │   └── terms.jsx
│   │
│   ├── services/
│   │   ├── instance.js
│   │   ├── auth/
│   │   │   └── queries.js
│   │   ├── restaurants/
│   │   │   └── queries.js
│   │   └── reviews/
│   │       └── queries.js
│   │
│   ├── assets/
│   │   │   └── images/
│   │
│   ├── app.json
│   ├── package.json
│   └── eslint.config.js
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── RestaurantOwner.js
│   │   │   ├── Restaurant.js
│   │   │   ├── Review.js
│   │   │   ├── Image.js
│   │   │   └── PolicyAcceptance.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── restaurantController.js
│   │   │   └── reviewController.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── restaurantRoutes.js
│   │   │   └── reviewRoutes.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── seeds/
│   │   └── app.js
│   │
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md


8. Conclusion
Ashban Lik is a lightweight yet structured mobile application designed as a training project. Its architecture and features follow modern development standards while remaining simple and extensible for future improvements.

