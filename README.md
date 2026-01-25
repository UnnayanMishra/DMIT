# The Brain Tech Institute Consulting Website

A professional business website for DMIT (Dermatoglyphics Multiple Intelligence Test) & MindTech consulting services, built with React + TypeScript frontend and FastAPI backend.

## 🏗️ Project Structure

```
Papa/
├── frontend/          # React + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/    # Reusable components (Navbar, Footer)
│   │   ├── pages/         # Page components (Home, About, Services, etc.)
│   │   ├── services/      # API client configuration
│   │   └── ...
│   ├── package.json
│   └── ...
├── backend/           # FastAPI backend
│   ├── main.py           # FastAPI app and routes
│   ├── models.py         # Pydantic models
│   ├── email_service.py  # SMTP email service
│   ├── requirements.txt
│   └── .env.example      # Environment variables template
├── .gitignore
└── README.md
```

## 🚀 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) and **npm** or **yarn**
- **Python** (v3.8 or higher) and **pip**
- **Gmail account** with App Password enabled (for email functionality)

## 📦 Setup Instructions

### 1. Clone and Navigate

```bash
cd Papa
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your Gmail credentials:

```env
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password_here
SMTP_RECEIVER=your_email@gmail.com
```

**Important:** For Gmail, you need to:
1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password: [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Use the generated App Password (not your regular Gmail password) in `SMTP_PASSWORD`

#### Run Backend Server

```bash
# From the backend directory
uvicorn main:app --reload --port 8000
```

The API will be available at `https://braintech-dmit.onrender.com`

You can also access the interactive API documentation at:
- Swagger UI: `https://braintech-dmit.onrender.com/docs`
- ReDoc: `https://braintech-dmit.onrender.com/redoc`

### 3. Frontend Setup

#### Install Node Dependencies

```bash
cd frontend
npm install
```

#### Run Development Server

```bash
# From the frontend directory
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🔧 Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `SMTP_EMAIL` | Your Gmail address | `your_email@gmail.com` |
| `SMTP_PASSWORD` | Gmail App Password | `abcd efgh ijkl mnop` |
| `SMTP_RECEIVER` | Email address to receive enquiries | `your_email@gmail.com` |

**Security Note:** Never commit `.env` files to version control. They are already included in `.gitignore`.

## 📝 Available Scripts

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend

- `uvicorn main:app --reload` - Start development server with auto-reload
- `uvicorn main:app --host 0.0.0.0 --port 8000` - Start production server

## 🌐 Pages

1. **Home** (`/`) - Hero section, highlights, CTAs, ethical disclaimer
2. **What is DMIT** (`/what-is-dmit`) - Explanation of DMIT and multiple intelligence
3. **About** (`/about`) - Personal branding and expertise
4. **Services** (`/services`) - Service offerings and process
5. **Contact** (`/contact`) - Enquiry form with validation

## 🔌 API Endpoints

### POST `/api/enquiry`

Submit an enquiry form.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "age": 25,
  "purpose": "DMIT Assessment",
  "message": "I would like to schedule an assessment."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Your enquiry has been submitted successfully. We will get back to you soon."
}
```

## 🎨 Design Features

- **Color Palette**: Psychology/education theme (blues, purples, soft greens)
- **Responsive Design**: Mobile-first approach, works on all devices
- **Animations**: Smooth fade-in and slide-up animations
- **Typography**: Clear hierarchy and professional feel
- **Accessibility**: Semantic HTML and proper ARIA labels

## 🔒 Security

- All secrets stored in environment variables
- No hard-coded credentials
- CORS configured for frontend origins
- Input validation using Pydantic models
- Email authentication with TLS encryption

## 🚢 Production Deployment

### Frontend

1. Build the production bundle:
   ```bash
   cd frontend
   npm run build
   ```

2. The `dist/` folder contains the production-ready files.

3. Deploy to your hosting service (Vercel, Netlify, etc.)

### Backend

1. Set environment variables on your hosting platform

2. Run with a production ASGI server:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```

3. Consider using a process manager like PM2 or supervisor

4. Set up reverse proxy (nginx) for production

## 📧 Email Configuration

The backend uses Gmail SMTP to send enquiry emails. When an enquiry is submitted:

1. Form data is validated using Pydantic
2. Email is formatted with all enquiry details
3. Email is sent via SMTP to the configured receiver
4. Success/error responses are logged

## 🐛 Troubleshooting

### Backend Issues

- **SMTP Authentication Error**: Ensure you're using an App Password, not your regular Gmail password
- **Module Not Found**: Run `pip install -r requirements.txt` again
- **Port Already in Use**: Change the port in the uvicorn command

### Frontend Issues

- **API Connection Error**: Ensure the backend is running on port 8000
- **Build Errors**: Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- **CORS Errors**: Check that the frontend URL is in the CORS allowed origins in `backend/main.py`

## 📄 License

This project is proprietary and confidential.

## 🤝 Support

For issues or questions, please contact the development team.

---

**Note**: This website is for educational and consulting purposes. DMIT assessments are not medical diagnoses and should not replace professional medical or psychological advice.

