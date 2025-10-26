Astro Mock App - SSR Student Directory
A professional Astro application demonstrating Server-Side Rendering (SSR) with dual-mode API integration (Real API + Mock API) and comprehensive testing setup.

🚀 Features
Dual-Mode Architecture: Switch between Real API and Mock API seamlessly

Server-Side Rendering: Fast initial loads with SSR data fetching

TypeScript: Full type safety throughout the application

Playwright Testing: End-to-end testing with API mocking

Responsive Design: Mobile-first student card components

Environment-Based Configuration: Different behaviors for dev/test/prod

astro-mock-app/
├── src/
│   ├── components/
│   │   └── StudentCard.astro          # Student card UI component
│   ├── types/
│   │   └── student.ts                 # TypeScript interfaces
│   ├── mocks/
│   │   └── students.ts                # Mock data and utilities
│   ├── pages/
│   │   ├── api/
│   │   │   ├── students.ts            # Mock API endpoint
│   │   │   └── health.ts              # Health check endpoint
│   │   ├── index.astro                # Main page (SSR data fetching)
│   │   ├── test-mock.astro            # Mock data test page
│   │   └── debug.astro                # Debug information page
├── server/
│   ├── api.js                         # Express.js real API server
│   └── students.json                  # Real student data
├── tests/
│   ├── mocks/
│   │   └── studentHandlers.ts         # Playwright API mock handlers
│   ├── fixtures/
│   │   └── testStudents.ts            # Test data fixtures
│   └── examples/
│       └── ssr-mock.test.ts           # Playwright test examples
├── playwright.config.ts               # Playwright configuration
├── astro.config.mjs                   # Astro configuration
└── package.json


🛠️ Technology Stack
Framework: Astro 4.0+ with SSR

Language: TypeScript

Backend: Express.js (Real API server)

Testing: Playwright

Styling: CSS with modern features

Package Manager: npm

⚡ Quick Start
Prerequisites
Node.js 18+

npm

Installation
# Clone the repository
git clone <repository-url>
cd astro-mock-app

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install


🎯 Running the Application
Mode 1: Mock API (Development)
npm run dev
Starts Astro dev server only

Uses internal mock API endpoints

Visit: http://localhost:4321

Shows: 🟡 Mock API badge

Mode 2: Real API (Full Development)
npm run server:dev

Starts both Real API server + Astro dev server

Uses external API server on port 3001

Visit: http://localhost:4321

Shows: 🟢 Real API badge

Mode 3: Production Build

npm run build
npm run preview

🧪 Testing
Run All Tests

npm run test:ui

Test Scenarios Covered
✅ Successful data loading

✅ Empty state handling

✅ API error scenarios

✅ Loading states

✅ Network failures

✅ Responsive design

✅ Component rendering

📡 API Endpoints
Real API Server (Port 3001)
text
GET /api/students     # Get all students
GET /health          # Health check
GET /                # API info
Mock API Endpoints (Port 4321)
text
GET /api/students     # Mock student data
GET /api/health      # Mock health check
🎨 Components
StudentCard.astro
Displays student information

Responsive grid layout

Enrollment status badges

Course tags

GPA display

Key Features:
Avatar images from Unsplash

Hover animations

Mobile-responsive design

Status indicators (Enrolled/Not Enrolled)

📊 Data Models
Student Interface
typescript
interface Student {
  id: number;
  name: string;
  email: string;
  avatar: string;
  grade: string;
  major: string;
  gpa: number;
  enrolled: boolean;
  courses: string[];
}
🔧 Configuration
Environment Variables
ASTRO_API_BASE_URL: Set to http://localhost:3001 for real API mode

Astro Configuration
SSR mode enabled

Vite configuration for mock handling

TypeScript strict mode

🎭 Testing Strategy
Playwright Configuration
Multiple browser support (Chromium, Firefox, WebKit)

Visual testing capabilities

API request interception

Mobile viewport testing

Mock Handlers
Successful responses

Error scenarios

Empty data states

Network failures

Slow responses

📱 Pages
Main Page (/)
SSR data fetching

Environment-aware API calls

Real-time API source indicator

Statistics dashboard

Debug information panel

Test Pages
/test-mock: Direct mock data test

/debug: Comprehensive debug information

🔄 Development Workflow
1. Feature Development
bash
npm run dev  # Fast development with mock data
2. API Integration
bash
npm run server:dev  # Test with real API
3. Testing
bash
npm test  # Run all tests against mock API
4. Production Build
bash
npm run build  # Create production build
🚨 Troubleshooting
Common Issues
API Connection Failed

Check if real API server is running on port 3001

Verify ASTRO_API_BASE_URL environment variable

Mock API Not Working

Ensure Astro dev server is running on port 4321

Check browser console for errors

Playwright Tests Failing

Run npx playwright install to ensure browsers are installed

Check that Astro dev server is running during tests

Debug Tools
Visit /debug for comprehensive environment information

Check browser developer console for SSR logs

API source badge indicates current data source

📈 Performance Features
SSR: Fast initial page loads

Efficient Re-rendering: Astro's island architecture

Optimized Images: Properly sized avatars from Unsplash

CSS Optimization: Minimal, scoped styles

TypeScript: Build-time error checking

🤝 Contributing
Fork the repository

Create a feature branch

Make changes with tests

Submit a pull request

Development Guidelines
Use TypeScript for all new code

Add Playwright tests for new features

Maintain dual-mode compatibility

Update mock data when adding new fields

📄 License
MIT License - feel free to use this project for learning and development.

🙏 Acknowledgments
Astro for the amazing framework

Playwright for reliable testing

Unsplash for avatar images

Express.js for the API server foundation

🚀 Quick Setup Commands
bash
# Create new project
mkdir astro-mock-app
cd astro-mock-app

# Initialize package.json
npm init -y

# Install dependencies
npm install astro express cors
npm install --save-dev @playwright/test @types/node concurrently wait-on cross-env

# Create folder structure
mkdir -p src/{components,types,mocks,pages/api} server tests/{mocks,fixtures,examples}

# Start development
npm run dev          # Mock API mode
npm run server:dev   # Real API mode
npm test            # Run tests
Happy Coding! 🎉

This README.md file contains the complete documentation for the Astro Mock App project. Save this content to a file named README.md in your project root directory.


