# VidyaVerse - Accessibility & UX Guide

## ♿ Accessibility Features

### Current Implementation

#### Semantic HTML
```javascript
// Good: Semantic elements
<button>Submit</button>
<input type="email" />
<label>Email</label>

// Avoid: Non-semantic
<div onClick={}>Submit</div>
```

#### Form Labels
All inputs have associated labels:
```javascript
<label style={styles.label}>Email</label>
<input type="email" required />
```

#### Keyboard Navigation
- Tab through all interactive elements
- Enter to submit forms
- Escape to close modals (future)

#### Color Contrast
- White text on gradient background
- Meets WCAG AA standards
- Status colors are distinguishable

---

## ⌨️ Keyboard Shortcuts

### Current Support

**Login Page**
- `Tab` - Navigate between fields
- `Enter` - Submit form
- `Shift + Tab` - Navigate backwards

**Dashboard**
- `Tab` - Navigate buttons
- `Enter` - Activate focused button
- `Space` - Select dropdown option

**Practice Page**
- `Tab` - Move between inputs
- `Ctrl/Cmd + Enter` - Submit answer
- `Escape` - Back to dashboard (future)

---

## 🎯 Focus Management

### Visual Focus Indicators

**Current:**
```javascript
onFocus={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)'}
onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
```

**Enhanced (Recommended):**
```javascript
const focusStyle = {
  outline: '2px solid #667eea',
  outlineOffset: '2px',
}
```

---

## 🔊 Screen Reader Support

### Improvements Needed

#### Add ARIA Labels
```javascript
// Login button
<button
  type="submit"
  aria-label="Sign in to your account"
>
  Sign In
</button>

// CCI Score
<div
  role="status"
  aria-label={`Your confidence score is ${cciScore} out of 100`}
>
  {cciScore}
</div>

// Loading state
<div
  role="status"
  aria-live="polite"
  aria-busy={loading}
>
  {loading ? 'Loading...' : 'Ready'}
</div>
```

#### Form Validation
```javascript
<input
  type="email"
  aria-required="true"
  aria-invalid={error ? 'true' : 'false'}
  aria-describedby={error ? 'email-error' : undefined}
/>
{error && (
  <span id="email-error" role="alert">
    {error}
  </span>
)}
```

---

## 📱 Touch Targets

### Minimum Sizes
```javascript
// Good: 44x44px minimum
const button = {
  padding: '16px',  // Creates 48px+ height
  minHeight: '44px',
}

// Bad: Too small
const button = {
  padding: '4px',  // Only 20px height
}
```

### Spacing Between Targets
```javascript
// Good: 8px+ gap
const buttonGroup = {
  display: 'flex',
  gap: '15px',  // Prevents mis-taps
}
```

---

## 🎨 Color Accessibility

### Current Palette
```
Background: Gradient (#667eea → #764ba2)
Text: White (rgba(255, 255, 255, 1.0))
Contrast Ratio: 4.5:1+ ✓

Status Colors:
- Success: #51cf66 (Green) ✓
- Warning: #ffd43b (Yellow) ⚠️ Check on white
- Error: #ff6b6b (Red) ✓
```

### Color Blindness
- Don't rely on color alone
- Use icons + text
- Provide patterns/textures

**Example:**
```javascript
// Good: Icon + color
<span style={{ color: '#51cf66' }}>
  ✓ Correct
</span>

// Bad: Color only
<span style={{ color: '#51cf66' }}>
  Correct
</span>
```

---

## 🔤 Typography Accessibility

### Font Sizes
```javascript
// Minimum 16px for body text
const bodyText = {
  fontSize: '16px',  // ✓ Readable
}

// Avoid small text
const tinyText = {
  fontSize: '12px',  // ⚠️ Too small
}
```

### Line Height
```javascript
// Good: 1.5+ for body text
const readable = {
  lineHeight: '1.6',
}

// Bad: Too tight
const cramped = {
  lineHeight: '1.0',
}
```

### Font Weight
```javascript
// Ensure sufficient weight
const heading = {
  fontWeight: '600',  // ✓ Clear
}

const body = {
  fontWeight: '400',  // ✓ Readable
}
```

---

## 🖱️ Mouse & Touch Interactions

### Hover States
```javascript
// Visual feedback on hover
onMouseEnter={(e) => {
  e.target.style.transform = 'translateY(-2px)';
}}
onMouseLeave={(e) => {
  e.target.style.transform = 'translateY(0)';
}}
```

### Active States
```javascript
// Visual feedback on click
onMouseDown={(e) => {
  e.target.style.transform = 'scale(0.98)';
}}
onMouseUp={(e) => {
  e.target.style.transform = 'scale(1)';
}}
```

### Disabled States
```javascript
// Clear disabled appearance
const disabledButton = {
  opacity: 0.6,
  cursor: 'not-allowed',
  pointerEvents: 'none',
}
```

---

## 📋 Form Accessibility

### Input Requirements
```javascript
<input
  type="email"
  required
  aria-required="true"
  placeholder="you@example.com"
  autoComplete="email"
/>
```

### Error Messages
```javascript
{error && (
  <div
    role="alert"
    aria-live="assertive"
    style={styles.errorText}
  >
    {error}
  </div>
)}
```

### Success Messages
```javascript
{message && (
  <div
    role="status"
    aria-live="polite"
    style={styles.successText}
  >
    {message}
  </div>
)}
```

---

## 🌐 Internationalization (i18n)

### Language Support
```javascript
const languages = {
  en: 'English',
  hi: 'हिंदी',
  ta: 'தமிழ்',
  te: 'తెలుగు',
}
```

### RTL Support (Future)
```javascript
// For Arabic, Hebrew, etc.
const rtlStyle = {
  direction: language === 'ar' ? 'rtl' : 'ltr',
}
```

---

## 🎯 Loading States

### Visual Indicators
```javascript
// Spinner
<div style={styles.loader}></div>

// Text
<button disabled={loading}>
  {loading ? 'Loading...' : 'Submit'}
</button>

// Progress bar
<div style={{ width: `${progress}%` }}></div>
```

### Screen Reader Announcements
```javascript
<div
  role="status"
  aria-live="polite"
  aria-busy={loading}
>
  {loading && 'Loading content, please wait'}
</div>
```

---

## 🚨 Error Handling

### User-Friendly Messages
```javascript
// Good: Clear and actionable
"Please enter a valid email address"

// Bad: Technical jargon
"Error 422: Unprocessable Entity"
```

### Error Recovery
```javascript
// Provide clear next steps
<div role="alert">
  <p>Unable to sign in.</p>
  <button>Try Again</button>
  <button>Reset Password</button>
</div>
```

---

## 📊 Progress Feedback

### Visual Progress
```javascript
// Progress bar
<div style={styles.progressBarContainer}>
  <div style={{
    ...styles.progressBar,
    width: `${percentage}%`
  }} />
</div>

// Step indicator
<div>Step 1 of 3</div>
```

### Completion Feedback
```javascript
// Success state
<div role="status">
  ✓ Answer submitted successfully!
</div>
```

---

## 🎮 Interactive Elements

### Buttons
```javascript
// Clear purpose
<button aria-label="Submit your answer">
  Submit
</button>

// Loading state
<button
  disabled={loading}
  aria-busy={loading}
>
  {loading ? 'Submitting...' : 'Submit'}
</button>
```

### Links
```javascript
// Descriptive text
<a href="/dashboard">
  Return to Dashboard
</a>

// Not: "Click here"
```

---

## 🔍 Focus Trapping

### Modal Dialogs (Future)
```javascript
// Trap focus within modal
useEffect(() => {
  if (isOpen) {
    const focusableElements = modal.querySelectorAll(
      'button, input, select, textarea'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    firstElement.focus();
    
    // Handle Tab key
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    });
  }
}, [isOpen]);
```

---

## 📱 Mobile Accessibility

### Touch Gestures
- Swipe to navigate (future)
- Pinch to zoom (allow)
- Double-tap to activate

### Viewport Settings
```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1, maximum-scale=5"
/>
```

### Orientation Support
```javascript
// Support both portrait and landscape
@media (orientation: landscape) {
  // Adjust layout
}
```

---

## 🧪 Testing Checklist

### Manual Testing
- [ ] Tab through all elements
- [ ] Test with keyboard only
- [ ] Check focus indicators
- [ ] Verify color contrast
- [ ] Test with screen reader
- [ ] Check on mobile
- [ ] Test with zoom (200%)

### Automated Testing
```bash
# Install axe-core
npm install --save-dev @axe-core/react

# Add to main.jsx
if (process.env.NODE_ENV !== 'production') {
  import('@axe-core/react').then(axe => {
    axe.default(React, ReactDOM, 1000);
  });
}
```

---

## 🎯 WCAG Compliance

### Level A (Must Have)
- [x] Keyboard accessible
- [x] Text alternatives
- [x] Color contrast
- [ ] ARIA labels (add)
- [ ] Focus management (improve)

### Level AA (Should Have)
- [x] Minimum contrast 4.5:1
- [x] Resize text 200%
- [ ] Multiple ways to navigate
- [ ] Consistent navigation
- [ ] Error identification

### Level AAA (Nice to Have)
- [ ] Contrast 7:1
- [ ] No timing
- [ ] No interruptions
- [ ] Extended audio description

---

## 🚀 Quick Wins

### Easy Improvements
1. Add ARIA labels to all buttons
2. Improve focus indicators
3. Add skip navigation link
4. Enhance error messages
5. Add loading announcements

### Implementation
```javascript
// Skip to main content
<a href="#main" style={styles.skipLink}>
  Skip to main content
</a>

<main id="main">
  {/* Page content */}
</main>

const skipLink = {
  position: 'absolute',
  left: '-9999px',
  ':focus': {
    left: '0',
    top: '0',
    zIndex: 9999,
  }
}
```

---

## 📚 Resources

### Tools
- [WAVE](https://wave.webaim.org/) - Accessibility checker
- [axe DevTools](https://www.deque.com/axe/) - Browser extension
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Audit tool

### Guidelines
- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

---

**Making education accessible to everyone! ♿**
