E-Commerce Web Application

A simple single-page e-commerce application built with React (frontend) and Node.js + Express + MongoDB (backend), supporting JWT authentication, item listing with filters, and a persistent shopping cart.

Features
Backend

JWT-based authentication (signup & login)

CRUD APIs for items (name, price, category, description, image)

Filtering items by name, category, price range

Add to cart, remove from cart, view cart

Persistent cart linked to user accounts

Frontend

React single-page application

Signup and login pages

Item listing page with:

Filters (category, price range, search by name)

Add to cart functionality

Cart page with:

Add/remove items

Persistent cart across sessions

Total price displayed in ₹ (Rupee)

Responsive design using Tailwind CSS

Tech Stack

Frontend: React, Tailwind CSS, React Router DOM
Backend: Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken
Database: MongoDB (local(Testing Purpose) AND  Atlas(FOR Deployment))

<!-- ---------------------------------------<<<<<<<<<<<<<<<<<<<<<<<<-------------------------------------- -->

Setup Instructions
1. Backend
Navigate to the backend folder:
cd backend

Install dependencies:
npm install

Create a .env file:
MONGO_URI=<your_mongo_connection_string>
JWT_SECRET=<your_jwt_secret>


Start the server:
node server.js 


Server runs on http://localhost:4000

2. Frontend
Navigate to the frontend folder:
cd frontend

Install dependencies:
npm install

Start the development server:
npm start

Frontend runs on http://localhost:3000

API Endpoints
Auth
Method	Endpoint	Description
POST	/api/auth/signup	Signup new user
POST	/api/auth/login	Login existing user
Items
Method	Endpoint	Description
GET	/api/items	Get all items (with optional filters: q, category, minPrice, maxPrice)
POST	/api/items	Create new item
PUT	/api/items/:id	Update item
DELETE	/api/items/:id	Delete item
Cart
Method	Endpoint	Description
GET	/api/cart	Get current user's cart
POST	/api/cart	Add item to cart (itemId, qty)
DELETE	/api/cart/:itemId	Remove item from cart (optional qty)

<!-- ------------------------------------------------------------------ -->
Frontend Usage
Navigate to /signup to create a new account.
Navigate to /login to sign in.
Browse /items page to view products:
Use category and price filters
Search by name
Add items to cart
Go to /cart to view and manage your cart:
Remove items completely or decrease quantity
Total price displayed in ₹