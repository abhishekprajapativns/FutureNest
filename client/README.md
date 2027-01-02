# FutureNest 🎓

### Discover Your Interests. Explore Your Career. Build Your Future.

FutureNest is a full-stack career guidance platform designed to help Indian students explore career opportunities based on their educational stage and personal interests.

Students can select their current educational stage (After 10th, After 12th, or After Graduation), complete an interest-based assessment, and discover career recommendations that match their interests.

The platform also allows registered students to save quiz results, bookmark careers, explore detailed career information, manage their accounts, and track their interests through a personalized dashboard.

---

## 🌟 Features

### 🎯 Career Assessment

- **Three Educational Stages:** Career guidance for students after 10th, 12th, and Graduation.
- **Interest-Based Quiz:** A 10-question assessment to understand students' interests and preferences.
- **Answer Navigation:** Back button functionality to review and change previous answers.
- **Interest Score Analysis:** Calculates scores across four interest categories:
  - Technology
  - Creativity & Design
  - Helping People
  - Business & Finance
- **Tie Handling:** Displays multiple strongest interests when two or more categories have equal scores.
- **Career Recommendations:** Suggests relevant career options based on assessment results and educational stage.

### 🔍 Career Exploration

- **Explore Careers:** Browse all 28 available career options.
- **Career Filtering:** Filter careers by educational stage or professional field, including Engineering, Medical, Commerce, Law, Design, Defence, and more.
- **Career Details:** Dedicated pages containing:
  - How to get started
  - Eligibility requirements
  - Relevant entrance examinations
  - General salary information

### 👤 User Authentication

- Student registration and login functionality.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes for authenticated users.

### 💾 Personalized Features

- **Save Quiz Results:** Logged-in students can save their assessment results.
- **Save Careers:** Bookmark interesting careers and remove them whenever needed.
- **Personalized Dashboard:** Displays saved quiz results, saved careers, educational stage, a roadmap card, and recommended careers.
- **Account Settings:** Students can update their name and delete all their saved quiz results.

---

## 📸 Screenshots

The following screenshots provide a visual overview of the FutureNest platform.

### Home Page

![FutureNest Home Page](screenshots/home.png)

### Interest Quiz

![FutureNest Quiz](screenshots/quiz.png)

### Assessment Results

![FutureNest Results](screenshots/result.png)

### Student Dashboard

![FutureNest Dashboard](screenshots/dashboard.png)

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
- Git
- GitHub
- npm

---

## 💡 Key Technical Highlights

- Developed a full-stack web application using the MERN technology stack.
- Implemented user registration and login with JWT-based authentication.
- Used bcryptjs for secure password hashing.
- Created protected API endpoints using authentication middleware.
- Developed interest-based career recommendation logic.
- Implemented score comparison and tie-handling functionality.
- Built dynamic career filtering based on educational stage and professional field.
- Used MongoDB and Mongoose for database management.
- Implemented student-specific saved quiz results and bookmarked careers.
- Developed account management functionality for updating student names and deleting saved results.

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
│       ├── data/
│       ├── config.js
│       └── ...
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── seed.js
│   └── index.js
│
├── screenshots/
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to set up and run FutureNest on your local machine.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- A MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/abhishekprajapativns/FutureNest.git
```

Navigate to the project directory:

```bash
cd FutureNest
```

### 2. Setup Backend

Navigate to the server directory:

```bash
cd server
```

Install the backend dependencies:

```bash
npm install
```

#### Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your actual MongoDB Atlas connection string and a secure JWT secret.

#### Generate a Secure JWT Secret

You can generate a secure random JWT secret using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated value into your `.env` file as `JWT_SECRET`.

#### Seed the Database

Run the following command to add career information to MongoDB:

```bash
node seed.js
```

Expected output:

```text
Careers saved: 28
```

**Important:** The `seed.js` script deletes existing career records and inserts them again. It does not delete users, saved quiz results, or saved careers.

Run this script carefully, especially when working with an existing database.

#### Start the Backend Server

```bash
node index.js
```

Or, if nodemon is configured in your project:

```bash
npm run dev
```

Expected output:

```text
Server is running on port 5000
MongoDB connected
```

**Note:** Running `node index.js` does not automatically restart the server when files change. Stop the server using `Ctrl + C` and start it again after modifying backend files or environment variables.

### 3. Setup Frontend

Open a new terminal and navigate to the client directory from the project root:

```bash
cd FutureNest/client
```

Install the frontend dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:5173
```

The frontend communicates with `http://localhost:5000` by default.

If your backend runs at a different address, create a `.env` file inside the `client` directory:

```env
VITE_API_URL=your_backend_url
```

Restart the frontend development server after changing environment variables.

---

## 🔐 Environment Variables

FutureNest requires the following environment variables for backend and frontend configuration.

### Backend Environment Variables

| Variable     | Description                                   |
| ------------ | --------------------------------------------- |
| `PORT`       | Port on which the backend server runs         |
| `MONGO_URI`  | MongoDB Atlas connection string               |
| `JWT_SECRET` | Secret key used to sign and verify JWT tokens |

### Frontend Environment Variables

| Variable       | Description          |
| -------------- | -------------------- |
| `VITE_API_URL` | Backend API base URL |

### Security Guidelines

- Never commit your `.env` file to GitHub.
- Never expose your MongoDB credentials.
- Keep your JWT secret private.
- Use strong, randomly generated secrets.
- Make sure sensitive configuration files are included in `.gitignore`.

---

## 🔗 API Documentation

The backend provides RESTful API endpoints for career exploration, authentication, quiz results, and saved careers.

### Base URL (Local)

```text
http://localhost:5000
```

### 1. Career APIs

| Method | Endpoint           | Description                           | Authentication |
| ------ | ------------------ | ------------------------------------- | -------------- |
| GET    | `/api/careers`     | Retrieve all available careers        | No             |
| GET    | `/api/careers/:id` | Retrieve details of a specific career | No             |

### 2. Authentication APIs

| Method | Endpoint            | Description                              | Authentication |
| ------ | ------------------- | ---------------------------------------- | -------------- |
| POST   | `/api/auth/signup`  | Register a new student                   | No             |
| POST   | `/api/auth/login`   | Authenticate a student and receive a JWT | No             |
| PUT    | `/api/auth/profile` | Update the name of the logged-in student | Yes            |

### 3. Quiz Result APIs

| Method | Endpoint          | Description                                            | Authentication |
| ------ | ----------------- | ------------------------------------------------------ | -------------- |
| POST   | `/api/results`    | Save quiz results                                      | Yes            |
| GET    | `/api/results/me` | Retrieve the logged-in student's results               | Yes            |
| DELETE | `/api/results/me` | Delete all saved quiz results of the logged-in student | Yes            |

### 4. Saved Career APIs

| Method | Endpoint               | Description               | Authentication |
| ------ | ---------------------- | ------------------------- | -------------- |
| GET    | `/api/saved`           | Retrieve saved career IDs | Yes            |
| POST   | `/api/saved`           | Save a career             | Yes            |
| DELETE | `/api/saved/:careerId` | Remove a saved career     | Yes            |

### Authentication Header

Protected API endpoints require a valid JWT token in the request header.

Include the following header when making authenticated API requests:

```http
Authorization: Bearer <token>
```

---

## 📄 Application Pages

| Route               | Description                    |
| ------------------- | ------------------------------ |
| `/`                 | Home Page                      |
| `/quiz/:classId`    | Interest-Based Career Quiz     |
| `/careers`          | Explore all available careers  |
| `/career/:careerId` | Career Details                 |
| `/signup`           | Student Registration           |
| `/login`            | Student Login                  |
| `/dashboard`        | Personalized Student Dashboard |
| `/settings`         | Student Settings               |

### Career Filtering

The careers page supports filtering by educational stage and professional field.

Example:

```text
/careers?field=Medical
```

This example displays careers filtered by the Medical field.

---

## 🌐 Deployment

FutureNest is not deployed yet. Deployment is planned using the following platforms:

| Component | Planned Platform |
| --------- | ---------------- |
| Frontend  | Vercel           |
| Backend   | Render           |
| Database  | MongoDB Atlas    |

For production deployment:

- Configure `MONGO_URI` and `JWT_SECRET` in the backend hosting environment.
- Configure `VITE_API_URL` in the frontend hosting environment.
- The backend currently allows requests from any website (CORS is open). For a stricter setup, restrict it to the deployed frontend address.
- Verify that the frontend and backend communicate correctly.

---

## ⚠️ Important Disclaimer

The career information provided by FutureNest, including eligibility requirements, entrance examinations, and salary details, is intended for general educational guidance only.

Admission criteria, examination patterns, eligibility rules, and salary expectations may change over time.

Students should always verify the latest information through official government, university, examination, and institutional websites before making educational or career decisions.

---

## 🎯 Project Goal

FutureNest aims to make career exploration easier and more accessible for Indian students.

By combining interest-based assessments, educational-stage filtering, career information, and personalized recommendations, the platform provides students with a starting point for exploring potential career paths and making more informed educational decisions.

---

## 👨‍💻 Developer

**Abhishek Prajapati**

Full Stack Web Developer

- **GitHub:** [abhishekprajapativns](https://github.com/abhishekprajapativns)
- **Portfolio:** [Visit My Portfolio](https://abhishek-portfolio-six-alpha.vercel.app/)

---
