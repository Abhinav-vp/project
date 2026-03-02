## ✅ Todo App (Node.js + Express + EJS)

A simple Todo application built using Node.js, Express.js, and EJS that allows users to create, view, and manage tasks efficiently.
This project is beginner-friendly and demonstrates server-side rendering with EJS.

### ✨ Features

Add new todo items

View all todos

Delete completed todos (if implemented)

Server-side rendering using EJS

Simple and clean UI

Lightweight and easy to understand

### 🛠️ Tech Stack

Node.js

Express.js

EJS (Embedded JavaScript Templates)

CSS (optional styling)

File system / MongoDB (based on your implementation)

## 📂 Project Structure
todo-app/
│
├── app.js
├── package.json
├── package-lock.json
│
├── views/
│   ├── index.ejs
│   └── layout.ejs
│
├── public/
│   └── css/
│       └── style.css
│
├── routes/
│   └── todoRoutes.js
│
└── README.md
### 🚀 Installation & Setup
#### 1️⃣ Clone the Repository
git clone https://github.com/your-username/node-ejs-todo-app.git
cd node-ejs-todo-app
#### 2️⃣ Install Dependencies
npm install
#### 3️⃣ Run the Application
Development mode:
npm start

or (if using nodemon):

npm run dev
#### 4️⃣ Open in Browser
http://localhost:3000

(Use the port defined in your app.js)

### 🧪 How It Works

User enters a todo task

Form submits data to Express route

Server processes the request

Todos are rendered dynamically using EJS

Updated list is displayed in the browser

### 🧩 Example Routes

GET / → Display all todos

POST /add → Add a new todo

POST /delete/:id → Delete a todo (if implemented)

### 🖌️ Customization

Update UI styles in public/css/style.css

Modify templates in views/*.ejs

Add features like:

Edit todo

Mark as completed

Database storage

### 📌 Common Issues

ERR_CONNECTION_REFUSED

Make sure the server is running

Check the correct port number

EJS not rendering

Ensure app.set('view engine', 'ejs') is configured

### 📜 License

This project is licensed under the MIT License.
You are free to use and modify it.

### 🙌 Acknowledgements

Built as a learning project to understand:

Express routing

EJS templating

Basic backend logic

### ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
