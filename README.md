# AI Resume Analyzer

AI Resume Analyzer is a full-stack MERN application that helps users analyze their resumes using AI, check ATS compatibility, and improve their resumes according to job descriptions.

It provides resume scoring, keyword matching, improvement suggestions, and AI-generated corrected resumes.

<img width="1907" height="1020" alt="Screenshot 2026-12-02 210956" src="https://github.com/user-attachments/assets/862b5624-4ee0-4a02-baad-5bbdf35cf438" />

## Features

- User Registration and Login
- JWT-based Authentication
- Upload Resume or Paste Resume Content
- Add Job Description for Resume Analysis
- AI-Powered Resume Analysis using Google Gemini
- Overall Resume Score
- ATS Compatibility Score
- Matched and Missing Keywords
- Resume Strengths and Weaknesses
- AI-Generated Improvement Suggestions
- AI-Corrected Resume
- Copy Corrected Resume
- Save Previous Resume Analyses
- View Analysis History
- Delete Previous Analyses
- Responsive User Interface

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- Google Gemini AI

## Project Structure

```text
MERN-Stack-AI-Resume-Analyzer/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controller/
│   │   │   ├── Analyser.Controller.js
│   │   │   ├── Auth.Controller.js
│   │   │   └── Message.Controller.js
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── AuthProvider.jsx
│   │   ├── pages/
│   │   │   ├── Analyzer.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── History.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone [YOUR_GITHUB_REPOSITORY_URL](https://github.com/mohadkaif122344/MERN-Stack-AI-Resume-Analyze)
cd MERN-Stack-AI-Resume-Analyzer
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=your_fronted_url
```

### 3. Database Configuration

This project uses **MongoDB** as its database and **Mongoose** for database models and operations.

You can use MongoDB Atlas or a local MongoDB database.

For MongoDB Atlas:

1. Create an account on MongoDB Atlas.
2. Create a new cluster.
3. Create a database user.
4. Configure Network Access.
5. Copy your MongoDB connection string.
6. Add the connection string to `MONGO_URI` in your backend `.env` file.

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ai_resume_analyzer
```

### 4. Google Gemini API Setup

The project uses Google Gemini AI for resume analysis and AI-generated suggestions.

1. Visit Google AI Studio.
2. Generate a Gemini API key.
3. Add the API key to your backend `.env` file.

```env
GEMINI_API_KEY=your_gemini_api_key
```

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder only if your frontend code uses a Vite environment variable for the backend API URL.

Example:

```env
VITE_API_URL=http://localhost:5000
```

## Run the Project

### Start Backend

```bash
cd backend
npm run dev
```

### Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite in your browser.

## How It Works

1. Register or log in to your account.
2. Open the Resume Analyzer.
3. Upload your resume or paste resume content.
4. Enter the job description.
5. Click the Analyze button.
6. Get your overall resume score and ATS match score.
7. Review matched keywords, missing keywords, strengths, and weaknesses.
8. Get AI-generated suggestions and an improved resume.
9. Save your analysis and access it later from History.

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT authentication |
| `GEMINI_API_KEY` | Google Gemini API key |
| `FRONTEND_URL` | Your_Frontend_Url|

## Security

- Keep your `.env` files private.
- Never upload API keys or database credentials to GitHub.
- Add `.env` to `.gitignore`.
- Use strong and secure JWT secrets.

## Screenshort

<img width="1897" height="1013" alt="Screenshot 2026-12-02 211023" src="https://github.com/user-attachments/assets/f9a1c1aa-835c-47ef-93bb-a85e0fc067ce" />

<img width="1897" height="1012" alt="Screenshot 2026-12-02 211052" src="https://github.com/user-attachments/assets/b5357ae2-c996-4ccc-bd56-f3c66ea98721" />

<img width="1896" height="831" alt="Screenshot 2026-12-02 211106" src="https://github.com/user-attachments/assets/69dd92e9-1b61-4249-b54f-392d10e245d6" />

<img width="1908" height="958" alt="Screenshot 2026-12-02 211119" src="https://github.com/user-attachments/assets/8aac16f4-46a7-442c-9147-b9580f87f0de" />

<img width="1917" height="1012" alt="Screenshot 2026-12-02 211141" src="https://github.com/user-attachments/assets/0b0818f1-e530-41f3-987d-c02c40029974" />

<img width="1872" height="816" alt="Screenshot 2026-12-02 211202" src="https://github.com/user-attachments/assets/2eb84896-f711-4975-9f6c-b12fb4292b0c" />

<img width="1905" height="811" alt="Screenshot 2026-12-02 211230" src="https://github.com/user-attachments/assets/c4d01162-69cc-4f1b-a1f6-9bdff2565660" />


## Author

**Mohammad Kaif**

