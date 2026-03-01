# VidyaVerse - Component Style Guide

## 🎨 Visual Design Reference

### Color Palette

```
Primary Gradient
├─ Start: #667eea (Purple-Blue)
└─ End:   #764ba2 (Deep Purple)

Status Colors
├─ Success:  #51cf66 (Green)
├─ Warning:  #ffd43b (Yellow)
├─ Error:    #ff6b6b (Red)
└─ Info:     #667eea (Blue)

Text Colors
├─ Primary:   rgba(255, 255, 255, 1.0)
├─ Secondary: rgba(255, 255, 255, 0.8)
├─ Tertiary:  rgba(255, 255, 255, 0.7)
└─ Disabled:  rgba(255, 255, 255, 0.5)
```

---

## 🧩 Component Library

### 1. Glassmorphism Card

**Visual:**
```
┌─────────────────────────────────────┐
│  Translucent white background       │
│  with blur effect                   │
│                                     │
│  Content goes here                  │
│                                     │
└─────────────────────────────────────┘
```

**Code:**
```javascript
const glassCard = {
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  borderRadius: '24px',
  padding: '40px',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
}
```

**Usage:**
- Login card
- Dashboard cards
- Practice question card
- Feedback display

---

### 2. Primary Button

**Visual:**
```
┌─────────────────────┐
│   White Button      │  ← Solid white
│   Purple Text       │  ← #667eea text
└─────────────────────┘
     ↓ Hover
┌─────────────────────┐
│   Lifted Effect     │  ← translateY(-2px)
└─────────────────────┘
```

**Code:**
```javascript
const primaryButton = {
  padding: '16px',
  fontSize: '16px',
  fontWeight: '600',
  borderRadius: '12px',
  border: 'none',
  background: 'white',
  color: '#667eea',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
}
```

**States:**
- Default: White background
- Hover: Lift up 2px
- Disabled: 60% opacity
- Loading: Show loading text

---

### 3. Secondary Button

**Visual:**
```
┌─────────────────────┐
│  Translucent Glass  │  ← rgba(255,255,255,0.1)
│  White Text         │
└─────────────────────┘
     ↓ Hover
┌─────────────────────┐
│  Slightly Brighter  │  ← rgba(255,255,255,0.15)
└─────────────────────┘
```

**Code:**
```javascript
const secondaryButton = {
  padding: '16px',
  fontSize: '16px',
  fontWeight: '600',
  borderRadius: '12px',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  background: 'rgba(255, 255, 255, 0.1)',
  color: 'white',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
}
```

---

### 4. Input Field

**Visual:**
```
┌─────────────────────────────────────┐
│ Label Text                          │
├─────────────────────────────────────┤
│ Input field with glass effect       │
│ Placeholder text...                 │
└─────────────────────────────────────┘
     ↓ Focus
┌─────────────────────────────────────┐
│ Brighter border                     │
└─────────────────────────────────────┘
```

**Code:**
```javascript
const input = {
  padding: '14px 18px',
  fontSize: '16px',
  borderRadius: '12px',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  background: 'rgba(255, 255, 255, 0.1)',
  color: 'white',
  outline: 'none',
  transition: 'all 0.3s ease',
}
```

**States:**
- Default: Subtle border
- Focus: Brighter border (0.5 opacity)
- Error: Red border
- Disabled: Lower opacity

---

### 5. Progress Bar

**Visual:**
```
Background Bar (gray)
┌─────────────────────────────────────┐
│████████████████░░░░░░░░░░░░░░░░░░░│ 85%
└─────────────────────────────────────┘
     ↑ Filled portion (colored)
```

**Code:**
```javascript
const progressContainer = {
  width: '100%',
  height: '8px',
  background: 'rgba(255, 255, 255, 0.2)',
  borderRadius: '10px',
  overflow: 'hidden',
}

const progressBar = {
  height: '100%',
  borderRadius: '10px',
  transition: 'width 0.5s ease',
  width: `${percentage}%`,
  background: color, // Dynamic based on score
}
```

---

### 6. Badge

**Visual:**
```
┌──────────────┐
│  Excellent   │  ← Rounded pill shape
└──────────────┘    Colored background
```

**Code:**
```javascript
const badge = {
  padding: '6px 16px',
  borderRadius: '20px',
  fontSize: '14px',
  fontWeight: '600',
  color: 'white',
  background: color, // Dynamic
}
```

**Variants:**
- Excellent: Green (#51cf66)
- Good: Yellow (#ffd43b)
- Fair: Orange (#ff922b)
- Needs Work: Red (#ff6b6b)

---

### 7. Stat Card

**Visual:**
```
┌─────────────────────┐
│                     │
│        24           │  ← Large number
│                     │
│  Questions Solved   │  ← Label
│                     │
└─────────────────────┘
```

**Code:**
```javascript
const statCard = {
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(20px)',
  borderRadius: '20px',
  padding: '30px',
  textAlign: 'center',
  border: '1px solid rgba(255, 255, 255, 0.2)',
}

const statValue = {
  fontSize: '36px',
  fontWeight: '700',
  color: 'white',
  marginBottom: '8px',
}

const statLabel = {
  fontSize: '14px',
  color: 'rgba(255, 255, 255, 0.7)',
}
```

---

### 8. Hint Display

**Visual:**
```
┌─────────────────────────────────────┐
│ 💡 AI Hints                         │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ Hint 1: Think about...          │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ Hint 2: Consider...             │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Code:**
```javascript
const hintItem = {
  padding: '12px 16px',
  background: 'rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  marginBottom: '10px',
  fontSize: '15px',
  color: 'rgba(255, 255, 255, 0.9)',
}
```

---

### 9. Feedback Card

**Visual:**
```
┌─────────────────────────────────────┐
│ ✓  Correct!                         │  ← Icon + Title
├─────────────────────────────────────┤
│ Your explanation demonstrates...    │  ← Feedback text
├─────────────────────────────────────┤
│  Clarity Score    │   Hints Used    │  ← Metrics
│       85%         │        2        │
└─────────────────────────────────────┘
```

**Code:**
```javascript
const feedbackCard = {
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(20px)',
  borderRadius: '24px',
  padding: '40px',
  border: '2px solid',
  borderColor: correct ? '#51cf66' : '#ff6b6b',
}
```

---

## 📐 Spacing System

```
Extra Small:  8px   (gap between related items)
Small:        12px  (input padding)
Medium:       20px  (card padding)
Large:        30px  (section spacing)
Extra Large:  40px  (page padding)
```

---

## 🔤 Typography Scale

```
Display:      72px  (CCI score)
Heading 1:    36px  (page titles)
Heading 2:    28px  (section titles)
Heading 3:    20px  (card titles)
Body Large:   18px  (buttons)
Body:         16px  (inputs, text)
Body Small:   15px  (hints)
Caption:      14px  (labels)
```

---

## 🎭 Animation Patterns

### Hover Lift
```javascript
onMouseEnter={(e) => {
  e.target.style.transform = 'translateY(-2px)';
}}
onMouseLeave={(e) => {
  e.target.style.transform = 'translateY(0)';
}}
```

### Fade In
```javascript
{
  opacity: 0,
  animation: 'fadeIn 0.3s ease forwards'
}
```

### Slide Up
```javascript
{
  transform: 'translateY(20px)',
  opacity: 0,
  animation: 'slideUp 0.4s ease forwards'
}
```

---

## 📱 Responsive Patterns

### Container
```javascript
{
  width: '100%',
  maxWidth: '800px',  // Desktop max
  padding: '40px 20px',  // Mobile padding
}
```

### Grid
```javascript
{
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '20px',
}
```

### Flex Wrap
```javascript
{
  display: 'flex',
  flexWrap: 'wrap',
  gap: '20px',
}
```

---

## 🎨 Usage Examples

### Login Page Layout
```
┌─────────────────────────────────────┐
│                                     │
│         ┌─────────────────┐         │
│         │   VidyaVerse    │         │
│         │   Tagline       │         │
│         ├─────────────────┤         │
│         │   Email Input   │         │
│         │   Pass Input    │         │
│         │   Sign In Btn   │         │
│         │   Create Btn    │         │
│         └─────────────────┘         │
│                                     │
└─────────────────────────────────────┘
```

### Dashboard Layout
```
┌─────────────────────────────────────┐
│ Welcome, User    [Logout]           │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ CCI Score: 85/100               │ │
│ │ ████████████████░░░░░░░░░░░░░░  │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ Language: [English ▼]           │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │   Start Practice Session        │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ ┌─────┐  ┌─────┐  ┌─────┐          │
│ │ 24  │  │ 18  │  │ 92% │          │
│ │Ques │  │Hints│  │ Acc │          │
│ └─────┘  └─────┘  └─────┘          │
└─────────────────────────────────────┘
```

### Practice Page Layout
```
┌─────────────────────────────────────┐
│ [← Back]                            │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ Question: What is...?           │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ Your Answer: [input]            │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ Explanation: [textarea]         │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ [Get Hint]  [Submit Answer]         │
└─────────────────────────────────────┘
```

---

## 🎯 Design Principles Applied

1. **Consistency** - Same patterns everywhere
2. **Hierarchy** - Clear visual importance
3. **Spacing** - Generous whitespace
4. **Contrast** - Readable text on gradient
5. **Feedback** - Visual response to actions
6. **Simplicity** - No unnecessary elements

---

## 💡 Pro Tips

1. **Always test on gradient background** - Colors look different
2. **Use blur sparingly** - Performance impact
3. **Maintain 4.5:1 contrast ratio** - Accessibility
4. **Test hover states** - Should feel responsive
5. **Keep animations subtle** - Don't distract

---

**This guide ensures consistent, premium design across all components.**
