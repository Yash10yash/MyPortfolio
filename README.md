# Yash Gupta - Portfolio Website

A modern, responsive, production-ready portfolio website built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Powered by Framer Motion
- **Contact Form**: Backend API to store contact messages in MongoDB
- **SEO Friendly**: Optimized meta tags and semantic HTML
- **Fully Responsive**: Works seamlessly on mobile, tablet, and desktop

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Portfolio
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
```

Start the backend server:

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:8000`

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3001`

### 4. Build for Production

**Frontend:**
```bash
cd frontend
npm run build
```

The production build will be in the `frontend/dist` directory.

**Backend:**
The backend is already configured for production. Just set `NODE_ENV=production` in your `.env` file.

## 📁 Project Structure

```
Portfolio/
├── backend/
│   ├── controllers/
│   │   └── contactController.js
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── About.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── ScrollToTop.jsx
│   │   │   └── Skills.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## 🔧 Configuration

### Backend API Endpoints

- `GET /api/health` - Health check endpoint
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact messages (for admin)

### Environment Variables

**Backend (.env):**
- `PORT` - Server port (default: 8000)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production)

## 🎨 Customization

### Colors

Edit `frontend/tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    // Your custom primary colors
  }
}
```

### Content

Update the content in respective component files:
- `frontend/src/components/Home.jsx` - Hero section
- `frontend/src/components/About.jsx` - About section
- `frontend/src/components/Skills.jsx` - Skills section
- `frontend/src/components/Projects.jsx` - Projects section
- `frontend/src/components/Achievements.jsx` - Achievements section

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to Vercel or Netlify
3. Update API URLs in `vite.config.js` for production

### Backend (Heroku/Railway/Render)

1. Set environment variables in your hosting platform
2. Deploy the backend folder
3. Update MongoDB connection string

### MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env`

## 🛠️ Technologies Used

### Frontend
- React.js 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Express Validator
- CORS
- Dotenv

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Yash Gupta**
- Email: yg745192@gmail.com
- Phone: +91 9713319182
- Location: Bhopal, Madhya Pradesh, India

## 🙏 Acknowledgments

- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- UI inspiration from modern portfolio designs
- Built with ❤️ using the MERN stack

---

**Note**: Make sure to keep your `.env` file secure and never commit it to version control. Use `.env.example` as a template.

