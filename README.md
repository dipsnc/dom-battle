# Maharashtra Schools Missing Facility Tracker

A complete React frontend for tracking and supporting school facility needs across Maharashtra, India.

## 🚀 Features

### Landing Page
- Hero section with call-to-actions
- Mission and statistics overview
- How it works (3-step process)
- Role selection navigation

### School Dashboard (`/school`)
- Collapsible sidebar navigation
- Dashboard with statistics (Total Reports, Verified, Pending, Fulfilled)
- New report submission with form validation
- Report management and progress tracking
- Mobile-responsive design

### Government Admin Dashboard (`/admin`)
- Interactive Leaflet map with colored markers
  - 🔴 Pending reports
  - 🟡 Under Review
  - 🟢 Verified
  - ✅ Fulfilled
- Report verification workflow
- Analytics dashboard with district and facility breakdowns
- Report queue management

### Public Explore Page (`/explore`)
- Verified needs browsing
- Urgent needs carousel
- Filtering by district and facility type
- Support/donation functionality
- Progress tracking and funding status
- "Shop-like" UI for easy browsing

## 🛠️ Tech Stack

- **React 19** - Frontend framework
- **TailwindCSS** - Styling and responsive design
- **React Router DOM** - Client-side routing
- **Leaflet.js + React-Leaflet** - Interactive maps
- **Lucide React** - Icons
- **Vite** - Build tool and dev server

## 📁 Project Structure

```
src/
├── components/          # Reusable components (if needed)
├── context/
│   └── AppContext.jsx   # Global state management
├── data/
│   └── mockData.js      # Mock data for development
├── pages/
│   ├── LandingPage.jsx      # Main landing page
│   ├── RoleSelection.jsx    # Role selection page
│   ├── SchoolDashboard.jsx  # School portal
│   ├── AdminDashboard.jsx   # Government admin portal
│   └── ExplorePage.jsx      # Public browsing page
├── App.jsx              # Main app with routing
├── main.jsx             # App entry point
└── index.css            # Global styles and Tailwind imports
```

## 🎨 Design System

### Colors
- **Dark**: `#0c2346` - Primary dark color
- **Light**: `#fbfbfe` - Background color  
- **Primary**: `#19366b` - Primary brand color
- **Secondary**: `#a6d7ff` - Secondary/muted color
- **Accent**: `#ffcf4b` - Accent/highlight color
- **Verified**: `#2ecc71` - Success/verified status
- **Pending**: `#e74c3c` - Error/pending status  
- **Review**: `#f39c12` - Warning/review status

### Typography
- Uses system fonts for performance
- TailwindCSS typography classes

## 🗺️ Map Integration

- Uses OpenStreetMap tiles (free, no API key needed)
- Custom colored markers for different report statuses
- Interactive popups with report details
- Click-to-view functionality

## 📊 State Management

- React Context API for global state
- Actions for:
  - Adding new reports
  - Updating report status
  - Updating progress/funding
  - Filter management

## 🔧 Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📱 Responsive Design

- Mobile-first approach
- Collapsible sidebar navigation
- Touch-friendly interactions
- Optimized for tablets and mobile devices

## 🧪 Mock Data

The application uses realistic mock data including:
- Sample school reports from various Maharashtra districts
- Different facility types (roofs, desks, lab equipment, etc.)
- Various urgency levels and statuses
- Geographic coordinates for mapping

## 🚦 Status Workflow

1. **Pending** - Newly submitted reports
2. **Under Review** - Government reviewing authenticity
3. **Verified** - Approved for public visibility and support
4. **Fulfilled** - Fully funded/completed

## 🎯 Key Interactions

### School Users
- Submit new facility reports
- Track report progress
- View verification status

### Government Admins  
- View all reports on interactive map
- Verify/reject reports
- Monitor district-wide statistics

### Public Users
- Browse verified needs
- Filter by location/type
- Support schools with donations
- Track funding progress

## 🔮 Future Enhancements

- Payment gateway integration
- Photo upload functionality  
- Real-time notifications
- Advanced analytics
- Multi-language support
- WhatsApp integration for notifications

## 📄 License

Built for Frontend Hackathon 2025 - Educational purposes.

---

**Built with ❤️ for Maharashtra Schools**

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
