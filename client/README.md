# FutureNest 🎓

### Discover Your Interests. Explore Your Career. Build Your Future.

FutureNest is a career guidance platform designed for Indian students to help them explore suitable career options based on their educational stage and personal interests.

Students can select their current education stage (After 10th, After 12th, or After Graduation), take an interest-based quiz, and discover career recommendations based on their strongest interests.

Registered students can save their quiz results, track their interests, explore recommended careers, and access their personalized dashboard.

---

## 🌟 Features

- **Three Educational Stages:** Career guidance for students after 10th, 12th, and Graduation.
- **Interest-Based Quiz:** A short quiz to understand students' interests and preferences.
- **Interest Score Analysis:** Displays scores across four categories:
  - Technology
  - Creativity & Design
  - Helping People
  - Business & Finance
- **Career Recommendations:** Matches students with suitable careers based on their quiz results.
- **Career Details:** Dedicated pages containing information about individual career options.
- **User Authentication:** Secure signup and login functionality.
- **Password Encryption:** Passwords are hashed using bcryptjs.
- **JWT Authentication:** Secure token-based authentication.
- **Save Quiz Results:** Logged-in students can save their quiz results.
- **Personalized Dashboard:** Displays saved results, strongest interests, education stage, a roadmap, and recommended careers.

---

## 📸 Screenshots

![Home](screenshots/home.png)
![Quiz](screenshots/quiz.png)
![Result](screenshots/result.png)
![Dashboard](screenshots/dashboard.png)

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication & Security
- bcryptjs
- JSON Web Token (JWT)

### Development Tools
- Visual Studio Code
- Git & GitHub
- npm

---

## 📁 Project Structure

```text
FutureNest/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── config.js
│       └── ...
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── index.js
│
├── screenshots/
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run FutureNest locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- A MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/abhishekprajapativns/FutureNest.git
cd FutureNest
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_secret
```

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start the backend server:

```bash
node index.js
```

Or, if nodemon is configured:

```bash
npm run dev
```

Expected output:

```text
Server is running on port 5000
MongoDB connected
```

> Note: `node index.js` does not restart automatically. After changing any server file or `.env`, stop the server (`Ctrl + C`) and start it again.

### 3. Setup Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

The backend requires the following environment variables:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret key used to sign JWT tokens |

**Security Note:** Never commit your `.env` file or expose your database credentials and JWT secret publicly.

---

## 🔗 API Documentation

Base URL:

```text
http://localhost:5000
```

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/careers` | Get all careers | No |
| POST | `/api/auth/signup` | Register a new student | No |
| POST | `/api/auth/login` | Login and receive JWT | No |
| POST | `/api/results` | Save quiz results | Yes |
| GET | `/api/results/me` | Get logged-in student's results | Yes |

### Authentication Header

Protected API routes require a JWT token:

```http
Authorization: Bearer <token>
```

---

## 📄 Application Pages

| Route | Description |
|---|---|
| `/` | Home Page |
| `/quiz/:classId` | Interest Quiz |
| `/career/:careerId` | Career Details |
| `/signup` | Student Registration |
| `/login` | Student Login |
| `/dashboard` | Personalized Student Dashboard |

---

## 🔮 Future Improvements

- Hindi and English language support.
- Expanded career database with entrance exams and college information.
- Detailed career roadmaps.
- AI-powered Career Adviser.
- Dedicated My Roadmap page.
- Student Settings page.
- More detailed career assessments.
- Deployment (Render for the server, Vercel for the client).

---

## 🎯 Project Goal

The goal of FutureNest is to make career exploration easier and more accessible for Indian students by helping them understand their interests and discover potential career paths.

FutureNest aims to provide students with a starting point for making more informed educational and career decisions.

---

## 👨‍💻 Developer

**Abhishek Prajapati**

- GitHub: https://github.com/abhishekprajapativns
- Portfolio: https://abhishek-portfolio-six-alpha.vercel.app/

---

