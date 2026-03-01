# VidyaVerse - Architecture Documentation

## 🏛️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      VidyaVerse                         │
│              AI-Powered Learning Platform               │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                       App.jsx                           │
│  • Authentication State Management                      │
│  • View Routing (Login/Dashboard/Practice)              │
│  • Session Monitoring                                   │
└─────────────────────────────────────────────────────────┘
                            │
            ┌───────────────┼───────────────┐
            ▼               ▼               ▼
    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
    │  Login.jsx   │ │Dashboard.jsx │ │ Practice.jsx │
    └──────────────┘ └──────────────┘ └──────────────┘
            │               │               │
            └───────────────┼───────────────┘
                            ▼
            ┌───────────────────────────────┐
            │     Shared Services           │
            ├───────────────────────────────┤
            │  • supabaseClient.js          │
            │  • ai.js                      │
            │  • index.css                  │
            └───────────────────────────────┘
```

## 📦 Component Breakdown

### App.jsx (Root Component)
**Responsibilities:**
- Manage global authentication state
- Handle view routing logic
- Monitor Supabase auth changes
- Display loading states

**State:**
```javascript
{
  user: Object | null,           // Current authenticated user
  currentView: 'login' | 'dashboard' | 'practice',
  loading: boolean               // Initial load state
}
```

**Key Functions:**
- `handleLogout()` - Sign out and reset view
- `useEffect()` - Session monitoring

---

### Login.jsx
**Responsibilities:**
- User authentication (sign in/sign up)
- Form validation
- Error handling
- Success messaging

**State:**
```javascript
{
  email: string,
  password: string,
  loading: boolean,
  error: string,
  message: string
}
```

**Props:**
- `onLoginSuccess: () => void` - Callback after successful login

**Key Functions:**
- `handleLogin(e)` - Sign in with email/password
- `handleSignUp()` - Create new account

**Design Features:**
- Glassmorphism card
- Hover effects on buttons
- Input focus states
- Error/success feedback

---

### Dashboard.jsx
**Responsibilities:**
- Display user information
- Show CCI score with progress bar
- Language selection
- Statistics display
- Navigation to practice

**State:**
```javascript
{
  language: 'en' | 'hi' | 'ta' | 'te',
  cciScore: number,
  userName: string
}
```

**Props:**
- `user: Object` - Current user data
- `onStartPractice: () => void` - Navigate to practice
- `onLogout: () => void` - Sign out callback

**Key Functions:**
- `getConfidenceLevel(score)` - Calculate confidence badge
- `useEffect()` - Extract user name from email

**UI Sections:**
1. Header (welcome + logout)
2. CCI Score Card (large display + progress)
3. Language Selector (dropdown)
4. Start Practice Button
5. Stats Grid (3 cards)

---

### Practice.jsx
**Responsibilities:**
- Display questions
- Collect answers and explanations
- Generate AI hints
- Evaluate responses
- Show feedback

**State:**
```javascript
{
  question: string,
  answer: string,
  explanation: string,
  hints: string[],
  feedback: Object | null,
  loading: boolean,
  hintLoading: boolean
}
```

**Props:**
- `user: Object` - Current user
- `onBack: () => void` - Return to dashboard

**Key Functions:**
- `handleGetHint()` - Request AI hint
- `handleSubmit()` - Evaluate answer

**UI Sections:**
1. Header (back button)
2. Question Card
3. Answer Input
4. Explanation Textarea
5. Hints Display
6. Action Buttons
7. Feedback Card (conditional)

---

## 🔧 Service Modules

### supabaseClient.js
**Purpose:** Supabase configuration and client initialization

**Exports:**
```javascript
export const supabase = createClient(url, key)
```

**Usage:**
- Authentication: `supabase.auth.signInWithPassword()`
- Database: `supabase.from('table').select()`
- Real-time: `supabase.channel('changes')`

---

### ai.js
**Purpose:** AI integration layer

**Functions:**

1. **getAIHint(question, currentAnswer)**
   - Generates contextual hints
   - Returns: `Promise<string>`
   - Current: Mock implementation
   - TODO: Integrate real AI API

2. **evaluateExplanation(question, answer, explanation)**
   - Assesses answer quality
   - Returns: `Promise<Object>`
   - Object shape:
     ```javascript
     {
       correct: boolean,
       clarityScore: number,
       conceptualDepth: number,
       feedback: string
     }
     ```

3. **getRecommendations(userProfile)**
   - Personalized learning suggestions
   - Returns: `Promise<Array>`

---

## 🎨 Styling Architecture

### Design System
**No CSS framework** - Pure inline styles for:
- Maximum control
- No build overhead
- Easy customization
- Component encapsulation

### Style Objects Pattern
```javascript
const styles = {
  container: { /* ... */ },
  card: { /* ... */ },
  button: { /* ... */ }
}

// Usage
<div style={styles.container}>
```

### Glassmorphism Recipe
```javascript
{
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
}
```

### Interactive States
- Hover: `onMouseEnter` / `onMouseLeave`
- Focus: `onFocus` / `onBlur`
- Disabled: Conditional style merging

---

## 🔄 Data Flow

### Authentication Flow
```
User Input → Login.jsx
    ↓
Supabase Auth
    ↓
Session Created
    ↓
App.jsx (state update)
    ↓
Dashboard.jsx (render)
```

### Practice Flow
```
Dashboard → Practice.jsx
    ↓
User answers question
    ↓
Request AI hint (optional)
    ↓
Submit answer + explanation
    ↓
ai.js evaluates
    ↓
Display feedback
    ↓
Update CCI score (future)
```

---

## 📊 State Management

### Strategy: Component State
- No Redux/Context needed
- Props drilling is minimal
- Each component owns its state
- Parent-child communication via callbacks

### Future Considerations
If app grows, consider:
- React Context for user data
- Custom hooks for shared logic
- State management library

---

## 🔐 Security Considerations

### Current Implementation
- Supabase handles auth tokens
- Session stored in localStorage
- API keys in client (public keys only)

### Production Recommendations
1. Use environment variables
2. Implement Row Level Security (RLS) in Supabase
3. Add rate limiting
4. Validate all inputs
5. Sanitize user content

---

## 🚀 Performance Optimizations

### Current
- Minimal re-renders
- No unnecessary state updates
- Efficient event handlers

### Future Enhancements
1. React.memo for expensive components
2. useMemo for computed values
3. Lazy loading for routes
4. Image optimization
5. Code splitting

---

## 📱 Responsive Design

### Approach
- Flexible layouts (flexbox/grid)
- Relative units (%, rem)
- Max-width containers
- Mobile-first mindset

### Breakpoints (implicit)
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

## 🧪 Testing Strategy

### Recommended Tests
1. **Unit Tests**
   - AI functions
   - Utility functions
   - State logic

2. **Integration Tests**
   - Auth flow
   - Practice submission
   - Navigation

3. **E2E Tests**
   - Complete user journeys
   - Cross-browser testing

---

## 🔮 Future Enhancements

### Phase 2
- [ ] Real AI integration
- [ ] Question bank database
- [ ] User progress tracking
- [ ] Multiple question types

### Phase 3
- [ ] Social features
- [ ] Leaderboards
- [ ] Achievements/badges
- [ ] Study groups

### Phase 4
- [ ] Mobile app (React Native)
- [ ] Offline mode
- [ ] Video explanations
- [ ] Live tutoring

---

## 📚 Dependencies Explained

### Core
- **react** - UI library
- **react-dom** - DOM rendering
- **@supabase/supabase-js** - Backend services

### Dev
- **vite** - Build tool
- **eslint** - Code linting

### Optional (already installed)
- **framer-motion** - Animations (not used in current implementation)
- **lucide-react** - Icons (not used in current implementation)
- **i18next** - Internationalization (not used in current implementation)

---

## 🎯 Design Principles

1. **Simplicity** - Clean, minimal code
2. **Modularity** - Reusable components
3. **Clarity** - Self-documenting code
4. **Performance** - Optimized rendering
5. **Accessibility** - Semantic HTML
6. **Maintainability** - Consistent patterns

---

## 📖 Code Conventions

### Naming
- Components: PascalCase (`Login.jsx`)
- Functions: camelCase (`handleSubmit`)
- Constants: UPPER_SNAKE_CASE (`API_KEY`)
- Styles: camelCase (`buttonPrimary`)

### File Structure
```javascript
// 1. Imports
import { useState } from 'react';

// 2. Component
function Component({ props }) {
  // 3. State
  const [state, setState] = useState();
  
  // 4. Effects
  useEffect(() => {}, []);
  
  // 5. Handlers
  const handleClick = () => {};
  
  // 6. Render
  return <div>...</div>;
}

// 7. Styles
const styles = {};

// 8. Export
export default Component;
```

---

**This architecture is designed to scale from MVP to production while maintaining code quality and developer experience.**
