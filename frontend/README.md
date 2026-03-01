# VidyaVerse - AI-Powered Adaptive Learning Platform

A premium, production-ready EdTech platform built with React (Vite) featuring Apple-style glassmorphism design and AI-powered personalized learning.

## 🌟 Features

### Core Functionality
- **Personalized Practice Questions** - Adaptive learning based on student performance
- **AI Hints** - Intelligent, context-aware hints to guide learning
- **Explanation Evaluation** - AI-powered assessment of student reasoning
- **CCI Tracking** - Proprietary Confidence & Clarity Index metric
- **Multilingual Support** - English, Hindi, Tamil, Telugu

### Design
- **Premium Glassmorphism UI** - Apple-inspired translucent cards with blur effects
- **Smooth Animations** - Polished transitions and hover effects
- **Fully Responsive** - Works seamlessly on all devices
- **Clean Typography** - Apple system fonts for optimal readability
- **Minimal Color Palette** - Focused, distraction-free interface

## 🏗️ Architecture

```
frontend/
├── src/
│   ├── App.jsx              # Main app with routing logic
│   ├── Login.jsx            # Authentication page
│   ├── Dashboard.jsx        # User dashboard with CCI score
│   ├── Practice.jsx         # Interactive practice interface
│   ├── ai.js                # AI helper functions
│   ├── supabaseClient.js    # Supabase configuration
│   ├── index.css            # Global styles
│   └── main.jsx             # App entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Supabase account (for authentication and database)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure Supabase**
   - Update `src/supabaseClient.js` with your Supabase URL and API key
   - Set up authentication in your Supabase project

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📱 Pages & Components

### 1. Login Page
- Glassmorphism card design
- Email + password authentication
- Sign in and create account options
- Error handling with visual feedback

### 2. Dashboard
- Welcome message with user info
- Large CCI score display with progress bar
- Confidence level badge (Excellent/Good/Fair/Needs Work)
- Language selector dropdown
- Stats grid (Questions Solved, Hints Used, Accuracy)
- Start Practice button

### 3. Practice Page
- Question display card
- Answer input field
- Explanation textarea
- AI Hint button with hint history
- Submit button with loading state
- Feedback display with clarity score
- Back to dashboard navigation

## 🎨 Design System

### Colors
- Primary Gradient: `#667eea` → `#764ba2`
- Success: `#51cf66`
- Warning: `#ffd43b`
- Error: `#ff6b6b`
- Text: White with varying opacity

### Glassmorphism Effect
```css
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(20px);
border-radius: 24px;
border: 1px solid rgba(255, 255, 255, 0.2);
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
```

### Typography
- Font Family: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto`
- Headings: 700 weight, tight letter-spacing
- Body: 400-600 weight

## 🔧 Configuration

### Environment Variables
Create a `.env` file:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

### AI Integration
The `ai.js` file contains mock implementations. Replace with actual AI API calls:
- `getAIHint()` - Generate contextual hints
- `evaluateExplanation()` - Assess answer quality
- `getRecommendations()` - Personalized learning paths

## 📊 CCI Score Calculation

```javascript
const baseScore = correct ? 40 : 10;
const clarityBonus = clarityScore / 2;
const depthBonus = conceptualDepth / 2;
const hintPenalty = hintsUsed * 5;
const cciGain = Math.max(0, baseScore + clarityBonus + depthBonus - hintPenalty);
```

## 🌐 Multilingual Support

Languages supported:
- **English** (en)
- **Hindi** (hi) - हिंदी
- **Tamil** (ta) - தமிழ்
- **Telugu** (te) - తెలుగు

## 🔐 Authentication Flow

1. User enters email/password
2. Supabase handles authentication
3. Session stored and monitored
4. Auto-redirect based on auth state
5. Logout clears session

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "@supabase/supabase-js": "^2.x"
}
```

## 🎯 UX Goals

The platform delivers:
- **Calm** - Soft colors, generous spacing
- **Confident** - Clear typography, decisive actions
- **Premium** - Glassmorphism, smooth animations
- **Focused** - Minimal distractions, clear hierarchy
- **Intelligent** - AI-powered, adaptive
- **Modern** - Contemporary design patterns

## 🚢 Deployment

### Build
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables

## 📝 Notes

- No Tailwind CSS - Pure inline styles for maximum control
- Modular component structure
- Clean separation of concerns
- Production-ready code with error handling
- Fully commented for maintainability

## 🤝 Contributing

This is a production-ready template. Customize as needed:
- Replace mock AI functions with real API calls
- Add more question types
- Implement user profiles
- Add progress tracking
- Create admin dashboard

## 📄 License

MIT License - Feel free to use for your projects

---

Built with ❤️ for the future of education
