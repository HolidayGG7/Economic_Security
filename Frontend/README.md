# Frontend - Economic Security Platform

## React Application with Neon/Tech Theme

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at `http://localhost:3000`

---

## 📁 Structure

```
Frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── CustomCursor.js     # Custom cursor follower
│   │   ├── Navbar.js/css       # Navigation bar
│   │   ├── ScrollAnimation.js  # Scroll-triggered animations
│   │   └── TypingText.js       # Typing text effect
│   ├── context/
│   │   └── AuthContext.js      # Authentication context
│   ├── pages/
│   │   ├── Home.js/css         # Landing page
│   │   ├── Login.js            # Login page
│   │   ├── Register.js         # Registration page
│   │   ├── Auth.css            # Auth pages styles
│   │   ├── Programs.js/css     # Programs listing
│   │   ├── ProgramDetail.js/css# Single program view
│   │   ├── Profile.js/css      # User profile
│   │   └── AdminDashboard.js/css # Admin panel
│   ├── utils/
│   │   └── api.js              # Axios API client
│   ├── App.js                  # Main app component
│   ├── App.css                 # App styles
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── .env                        # Environment variables
├── .gitignore
├── package.json
└── README.md                   # This file
```

---

## 🎨 Theme & Design

### Color Palette

```css
/* Neon Colors */
--neon-cyan: #00ffff      /* Primary - buttons, links */
--neon-pink: #ff006e      /* Secondary - accents */
--neon-purple: #a855f7    /* Tertiary - highlights */
--neon-blue: #3b82f6
--neon-green: #10b981
--neon-yellow: #fbbf24

/* Dark Theme */
--bg-primary: #0a0a0f     /* Main background */
--bg-secondary: #13131a   /* Sections */
--bg-tertiary: #1a1a24    /* Cards */
--bg-card: rgba(26, 26, 36, 0.8)

/* Text */
--text-primary: #ffffff
--text-secondary: #b4b4c6
--text-tertiary: #7a7a8c
```

### Typography

```css
/* Tech-style headers */
font-family: 'Orbitron', sans-serif;

/* Body text */
font-family: 'Rajdhani', sans-serif;
```

### Animations

- **Custom Cursor**: Follows mouse with lag effect
- **Scroll Animations**: Elements fade/slide in on scroll
- **Typing Effect**: Text types out letter by letter
- **Hover Effects**: Glow and scale on hover
- **Loading States**: Neon spinners

---

## 📄 Pages

### 1. Home (`/`)
- Hero section with typing animation
- Statistics dashboard
- Features grid
- Call-to-action section
- Smooth scroll indicators

### 2. Login (`/login`)
- Email/password form
- Demo credentials display
- Animated background
- Form validation
- Error handling

### 3. Register (`/register`)
- User registration form
- Password confirmation
- Validation feedback
- Auto-login on success

### 4. Programs (`/programs`)
- Grid view of all programs
- Filters (category, status, region)
- Search functionality
- Pagination
- Sorting options
- Category badges
- Status indicators

### 5. Program Detail (`/programs/:id`)
- Full program information
- Financial details
- Timeline information
- Target metrics
- Comments section
- Official document links
- Related statistics

### 6. Profile (`/profile`)
- User information display
- Avatar with initials
- Account details
- Registration date
- Last login time

### 7. Admin Dashboard (`/admin`)
- Statistics overview
- Create new program form
- Full CRUD capabilities
- All form fields
- Publish toggle

---

## 🔌 API Integration

### API Client (`utils/api.js`)

```javascript
import { authAPI, programsAPI } from './utils/api';

// Auth
await authAPI.register(data);
await authAPI.login(credentials);
await authAPI.logout();
await authAPI.getMe();

// Programs
await programsAPI.getAll(params);
await programsAPI.getOne(id);
await programsAPI.create(data);
await programsAPI.update(id, data);
await programsAPI.delete(id);
await programsAPI.getStatistics();
await programsAPI.addComment(id, data);
```

### Axios Configuration

- Base URL: `http://localhost:5000/api`
- Credentials: Included
- Auto token attachment
- 401 redirect to login
- Error interceptors

---

## 🎯 Features

### Authentication
- Context-based auth state
- Persistent login (localStorage)
- Protected routes
- Role-based access
- Auto-logout on 401

### Responsive Design
- Mobile-first approach
- Breakpoints:
  - Mobile: 320px+
  - Tablet: 768px+
  - Desktop: 1024px+
  - Large: 1440px+

### Animations
```javascript
// Typing Text
<TypingText text="Hello" speed={60} delay={0} />

// Scroll Animation
<ScrollAnimation animation="slideInUp" delay={100}>
  <Component />
</ScrollAnimation>

// Custom Cursor
<CustomCursor /> // Auto-initializes
```

### Form Validation
- Required field checks
- Email format validation
- Password strength
- Matching passwords
- Real-time feedback

---

## 🔧 Components

### CustomCursor
```javascript
// Automatically follows mouse
// Changes on hover over interactive elements
// Pulse effect on click
// Disabled on mobile
```

### Navbar
```javascript
// Sticky navigation
// Transparent → solid on scroll
// Mobile hamburger menu
// Active link highlighting
// User menu (logged in)
```

### ScrollAnimation
```javascript
// Fade in on scroll
// Multiple animation types
// Delay support
// Threshold customization
```

### TypingText
```javascript
// Letter-by-letter typing
// Speed customization
// Delay before start
// Callback on complete
// Blinking cursor
```

---

## 🎨 Styling

### Global Styles (`index.css`)
- CSS variables
- Reset styles
- Utility classes
- Animations
- Responsive helpers

### Component Styles
- Modular CSS files
- BEM-like naming
- Scoped to components
- Responsive breakpoints

### Utility Classes
```css
.text-center
.text-gradient
.mt-1 to .mt-5
.mb-1 to .mb-5
.p-1 to .p-5
.animate-glow
.animate-float
.animate-slide-up
```

---

## 📱 Responsive Design

### Desktop (1024px+)
- Full navigation
- Multi-column grids
- Custom cursor
- All animations

### Tablet (768px+)
- Collapsible menu
- 2-column grids
- Touch-optimized
- Simplified animations

### Mobile (320px+)
- Hamburger menu
- Single column
- No custom cursor
- Essential animations
- Touch-friendly buttons

---

## 🔒 Protected Routes

```javascript
// Public routes
/ - Home
/programs - Programs list
/programs/:id - Program detail
/login - Login
/register - Register

// Authenticated routes
/profile - User profile

// Admin-only routes
/admin - Admin dashboard
```

---

## 🌐 Context & State

### AuthContext
```javascript
const {
  user,              // Current user object
  loading,           // Loading state
  error,             // Error message
  register,          // Register function
  login,             // Login function
  logout,            // Logout function
  updateProfile,     // Update function
  isAdmin,           // Check if admin
  isAuthenticated    // Check if logged in
} = useAuth();
```

---

## 🔄 Data Flow

1. Component mounts
2. Call API via utils/api.js
3. Axios interceptor adds token
4. Backend processes request
5. Response returned
6. State updated
7. UI re-renders

---

## 🎯 Performance

- Lazy loading components
- Image optimization
- CSS animations (GPU-accelerated)
- Debounced search
- Pagination for large lists
- Efficient re-renders

---

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

---

## 📦 Build & Deploy

### Development Build
```bash
npm start
```

### Production Build
```bash
npm run build

# Outputs to: build/
# Optimized and minified
# Ready for deployment
```

### Deployment Options

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
# Drag & drop build folder
# Or connect GitHub repo
```

**GitHub Pages:**
```bash
npm install -g gh-pages
npm run build
gh-pages -d build
```

---

## 🔧 Configuration

### Environment Variables (`.env`)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=Economic Security Platform
```

### Package.json Scripts
```json
{
  "start": "react-scripts start",
  "build": "react-scripts build",
  "test": "react-scripts test",
  "eject": "react-scripts eject"
}
```

---

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "react-scripts": "5.0.1",
  "axios": "^1.6.2",
  "framer-motion": "^10.16.16"
}
```

---

## 🎨 Design Decisions

### Why Neon/Tech Theme?
- Modern, engaging aesthetic
- Stands out from traditional government sites
- Appeals to younger demographics
- Represents innovation and progress

### Why Custom Cursor?
- Enhanced user experience
- Brand differentiation
- Interactive feel
- Modern web trend

### Why React?
- Component reusability
- Fast rendering
- Large ecosystem
- Easy state management

---

## 🐛 Common Issues

### CORS Error
**Problem:** API calls failing
**Solution:** Ensure backend is running on port 5000

### Cursor Not Showing
**Problem:** Custom cursor not visible
**Solution:** Check you're on desktop (disabled on mobile)

### Build Fails
**Problem:** npm run build fails
**Solution:** Delete node_modules and reinstall

---

## 📝 Notes

- Custom cursor disabled on mobile for better UX
- Animations use CSS for performance
- Images should be optimized before adding
- Always test on multiple screen sizes

---

**Frontend is ready! Connect to backend and enjoy! 🎨✨**
