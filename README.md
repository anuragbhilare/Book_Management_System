📚 Book Management System

A full-stack Book Management System built using the MERN stack.
The application allows users to add, view, update, and delete books through a clean and responsive interface.

This project demonstrates full CRUD operations, REST API integration, and frontend-backend connectivity using MongoDB Atlas.

---------------------------------------------------------------------------------------------------------------------------------------------------------

🚀 Features

Add new books with details (title, author, price, published year, description)

View complete list of books

Update existing book records

Delete books

Responsive user interface

MongoDB Atlas cloud database integration

---------------------------------------------------------------------------------------------------------------------------------------------------------

Tech Stack
> Frontend
React.js
React Router
Axios
Tailwind CSS
Vite
> Backend
Node.js
Express.js
MongoDB Atlas
Mongoose

---------------------------------------------------------------------------------------------------------------------------------------------------------

📂 Project Structure
BookManagement/
│
├── client/                # React frontend
│   └── my-project/
│
├── server/                # Express backend
│   ├── controller/
│   ├── model/
│   ├── routes/
│   └── index.js
│
└── .gitignore

---------------------------------------------------------------------------------------------------------------------------------------------------------

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/anuragbhilare/Book_Management_System.git
cd Book_Management_System

2️⃣ Backend Setup
cd server
npm install
npm start

3️⃣ Frontend Setup
cd client/my-project
npm install
npm run dev

---------------------------------------------------------------------------------------------------------------------------------------------------------

🔗 API Endpoints
Method     	Endpoint     	      Description
POST      	/book/addbooks    	Add a new book
GET	        /book/viewlist	    Get all books
PUT        	/book/update	      Update book
DELETE	    /book/deletebook  	Delete book

---------------------------------------------------------------------------------------------------------------------------------------------------------

🎯 What I Learned
> Designing REST APIs with Express.
> Connecting React frontend to backend using Axios.
> Working with MongoDB Atlas.
> Structuring a full-stack project.
> Handling CRUD operations efficiently.

---------------------------------------------------------------------------------------------------------------------------------------------------------

📌 Future Improvements
> Authentication (JWT-based login system)
> Search and filter functionality
> Deployment (Render + Vercel)
> Better UI enhancements

---------------------------------------------------------------------------------------------------------------------------------------------------------

👨‍💻 Author
> Anurag Bhilare
> Computer Engineering Student
> Focused on building practical full-stack projects.
