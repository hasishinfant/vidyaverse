# VidyaVerse - Quick Start Guide

## 🚀 Get Running in 3 Steps

### Step 1: Install
```bash
cd frontend
npm install
```

### Step 2: Configure Supabase
Your Supabase credentials are already in `src/supabaseClient.js`:
- URL: `https://smmgmimlumetuotvnaro.supabase.co`
- Key: Already configured

### Step 3: Run
```bash
npm run dev
```

Visit `http://localhost:5173` in your browser!

## 📋 What You Get

### ✅ Complete Pages
1. **Login** - Beautiful glassmorphism auth page
2. **Dashboard** - CCI score, stats, language selector
3. **Practice** - Questions, AI hints, evaluation

### ✅ Features Working
- User authentication (sign up/sign in)
- Session management
- Navigation between pages
- AI hint generation (mock)
- Answer evaluation (mock)
- Responsive design
- Smooth animations

## 🎨 Design Highlights

- **Apple-style glassmorphism** - Translucent cards with blur
- **Premium gradient background** - Purple to blue
- **Smooth transitions** - Hover effects on all buttons
- **Clean typography** - System fonts
- **No Tailwind** - Pure inline styles

## 🔧 Customization Points

### 1. Replace Mock AI Functions
Edit `src/ai.js`:
```javascript
export async function getAIHint(question, currentAnswer) {
  // Replace with your AI API call
  const response = await fetch('YOUR_AI_API', {
    method: 'POST',
    body: JSON.stringify({ question, currentAnswer })
  });
  return response.json();
}
```

### 2. Add Real Questions
Edit `src/Practice.jsx`:
```javascript
const [question] = useState('Your real question here');
```

### 3. Connect to Database
The app is ready for Supabase tables:
- `users` - Store user profiles and CCI scores
- `attempts` - Track practice attempts
- `questions` - Question bank

### 4. Change Colors
Edit the gradient in `src/App.jsx`:
```javascript
background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
```

## 📱 Test User Flow

1. **Sign Up**
   - Enter email: `test@example.com`
   - Enter password: `password123`
   - Click "Create Account"
   - Check email for confirmation

2. **Sign In**
   - Enter credentials
   - Click "Sign In"
   - Redirects to Dashboard

3. **Practice**
   - Click "Start Practice Session"
   - Answer question
   - Write explanation
   - Get AI hints (optional)
   - Submit and see feedback

4. **Logout**
   - Click "Logout" button
   - Returns to login page

## 🐛 Troubleshooting

### Issue: "Module not found"
```bash
npm install
```

### Issue: Supabase errors
- Check your Supabase project is active
- Verify URL and API key in `supabaseClient.js`
- Enable Email authentication in Supabase dashboard

### Issue: Styles not loading
- Clear browser cache
- Check `index.css` is imported in `main.jsx`

## 📦 Build for Production

```bash
npm run build
```

Output will be in `dist/` folder.

Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag `dist` folder to Netlify
- **Any static host**: Upload `dist` folder

## 🎯 Next Steps

1. **Add Real AI** - Integrate OpenAI, Anthropic, or custom model
2. **Question Bank** - Create database of questions
3. **User Profiles** - Store learning history
4. **Analytics** - Track progress over time
5. **Gamification** - Badges, streaks, leaderboards
6. **Social Features** - Share progress, compete with friends

## 💡 Pro Tips

- Use Chrome DevTools to inspect glassmorphism effects
- Test on mobile devices for responsive design
- Check console for any errors
- Monitor Supabase dashboard for auth issues

## 📞 Need Help?

- Check `README.md` for detailed documentation
- Review component comments in source files
- Test with mock data first before connecting real APIs

---

**You're all set!** 🎉 Start building the future of education.
