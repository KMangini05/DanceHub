# DanceHub

### Keeping Our Team Connected

## Project Description

DanceHub is a responsive single-page application (SPA) designed to help college dance teams stay organized, connected, and prepared. The application provides dancers and coaches with a centralized platform for viewing team announcements, managing schedules, accessing choreography information, and tracking routine progress.

DanceHub addresses the challenge of team information being scattered across multiple communication platforms. By bringing important team information into one application, DanceHub helps simplify communication, improve organization, and encourage individual accountability.

This project was developed as a final React SPA project demonstrating component-based development, client-side routing, state management, Context API, external API integration, simulated authentication, role-based access, responsive design, automated testing, and production deployment.

## Project Links

- **GitHub Repository:** [DanceHub Repository](YOUR_GITHUB_URL)
- **Live Application:** [DanceHub](YOUR_VERCEL_URL)

## Target Users

DanceHub is designed for college dance teams, specifically dancers and coaches.

- **Dancers:** Access team announcements, view upcoming events, review choreography, track individual routine progress, and view team member information.
- **Coaches:** Manage team announcements and events, monitor individual dancer progress, and view overall team choreography completion.

## Features

### Authentication and User Accounts

- User registration and login
- Username and password validation
- Duplicate username prevention
- Password confirmation
- Simulated JWT-based authentication
- Authentication session persistence
- Automatic token expiration
- Logout functionality
- Protected routes
- Role-based navigation and access

### Team Dashboard

- Centralized team announcements
- Upcoming practices, games, and performances
- Seven-day weather forecast
- Responsive dashboard layout

### Team Schedule

- View upcoming team events
- Filter events by category
- Display practice, game, and performance information
- View event dates, times, and locations

### Choreography Management

- View available dance routines
- Access individual routine details
- View routine descriptions, difficulty levels, and notes
- Mark routines as learned or not learned
- Track individual choreography completion
- Visual progress bars and completion indicators
- User-specific progress saved using localStorage

### Team Directory

- View team member information
- Search team members by name or role
- Display team roles, academic years, and majors

### Coach Management

- Coach-only management page
- Create and delete team announcements
- Create and delete team events
- Monitor individual dancer choreography progress
- View overall team choreography completion
- Automatically update announcements and events across relevant pages

### Responsive Design

- Mobile-friendly layouts
- Responsive navigation
- Flexible card layouts
- Consistent typography and styling
- Neutral color scheme suitable for different dance teams

## Technologies Used

### Frontend

- React
- Vite
- React Router DOM
- JavaScript (ES6+)
- HTML5
- CSS3
- React Context API
- Google Fonts (Fredoka)

### Authentication and Security

- Simulated JSON Web Tokens (JWT)
- Web Crypto API
- PBKDF2 password hashing
- SHA-256
- Randomly generated password salts
- sessionStorage
- localStorage
- Input validation
- Client-side role-based access control

### External API

- Open-Meteo API
- Fetch API
- Asynchronous JavaScript
- JSON response handling

### Testing

- Vitest
- React Testing Library
- Testing Library User Event
- Jest DOM
- jsdom

### Development and Deployment

- Node.js
- npm
- Visual Studio Code
- Git
- GitHub
- Vercel
- Environment variables

## Installation and Setup

### Prerequisites

Before running DanceHub locally, make sure the following are installed:

- Node.js
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_URL
```

### Step 2: Navigate to the Project Directory

```bash
cd DanceHub
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory of the project.

Add the following environment variables:

```env
VITE_WEATHER_API_URL=https://api.open-meteo.com/v1/forecast
VITE_WEATHER_LATITUDE=33.4484
VITE_WEATHER_LONGITUDE=-112.0740
```

An `.env.example` file is included as a reference for the required environment variables.

The default weather location is Phoenix, Arizona.

The Open-Meteo API does not require an API key for the current application configuration.

### Step 5: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal, typically:

```text
http://localhost:5173
```

### Step 6: Build for Production

```bash
npm run build
```

### Step 7: Preview the Production Build

```bash
npm run preview
```

## Application Routes

DanceHub uses React Router DOM to provide client-side navigation between pages.

| Route                      | Page             | Access              |
| -------------------------- | ---------------- | ------------------- |
| `/login`                   | Login            | Public              |
| `/register`                | Registration     | Public              |
| `/`                        | Dashboard        | Authenticated users |
| `/schedule`                | Team Schedule    | Authenticated users |
| `/choreography`            | Choreography     | Authenticated users |
| `/choreography/:routineId` | Routine Details  | Authenticated users |
| `/team`                    | Team Directory   | Authenticated users |
| `/coach/management`        | Coach Management | Coaches only        |
| `*`                        | Not Found        | Public              |

Protected routes prevent unauthenticated users from accessing team pages through normal application navigation.

Users who attempt to access a protected route without logging in are redirected to the login page.

Dancers who attempt to access the Coach Management page are redirected to the dashboard.

## Authentication

DanceHub uses an AuthContext to manage authentication state throughout the application.

The authentication system demonstrates registration, login, logout, session persistence, token expiration, and role-based access control.

### User Registration

New users can create an account through the registration page.

Registration includes the following validation requirements:

- Usernames must contain 3–20 characters.
- Usernames may contain letters, numbers, and underscores.
- Duplicate usernames are not permitted.
- Passwords must contain at least eight characters.
- Passwords must match the confirmation password.
- Required fields must be completed.

Newly registered users are automatically assigned the dancer role.

Registered account information is stored locally in the browser. Newly registered passwords are stored as salted password hashes rather than plain text.

### User Login

Users can log in using their registered username and password or one of the provided demonstration accounts.

When a user successfully logs in:

1. The application validates the provided credentials.
2. A simulated JWT is generated.
3. Authentication information is stored in sessionStorage.
4. AuthContext updates the application's authentication state.
5. The user is redirected to the dashboard or their originally requested protected page.

### Token Management

DanceHub uses simulated JWTs to demonstrate token-based authentication.

The token payload contains:

- Username
- User role
- Expiration time

Authentication tokens expire after one hour.

The application checks token expiration and automatically logs users out when their session expires.

Authentication information is removed from sessionStorage when a user logs out.

The tokens used in DanceHub are unsigned demonstration tokens and are not suitable for production-grade authentication.

### Demo Accounts

The following fictional accounts are available for testing the application.

| Role   | Username | Password   |
| ------ | -------- | ---------- |
| Dancer | dancer   | Dancer123! |
| Coach  | coach    | Coach123!  |

These credentials are intentionally public for demonstration purposes.

Users should not enter real passwords or sensitive personal information into this educational application.

## Role-Based Access Control

DanceHub supports two user roles: dancer and coach.

### Dancer Permissions

Dancers can:

- View the dashboard
- View team announcements
- View the team schedule
- Access choreography information
- Track individual choreography progress
- View the team directory

Dancers cannot:

- Access the Coach Management page through normal application navigation
- Create or delete team announcements through the application
- Create or delete team events through the application
- Access the coach's team progress view through the application

### Coach Permissions

Coaches can:

- Access the dashboard
- View the team schedule
- Access choreography information
- View the team directory
- Access the Coach Management page
- Create and delete announcements
- Create and delete team events
- Monitor individual dancer choreography progress
- View overall team choreography completion

Role-based permissions are implemented through AuthContext, ProtectedRoute, conditional navigation, and permission checks within DanceContext.

These permissions are client-side demonstrations and do not replace server-side authorization.

## State Management

DanceHub uses React's Context API and local component state to manage application data.

### AuthContext

AuthContext manages:

- Current authenticated user
- Authentication status
- User registration
- User login
- User logout
- User roles
- Authentication session persistence
- Token expiration

### DanceContext

DanceContext manages:

- Team announcements
- Team events
- Individual choreography progress
- Routine completion status
- Overall team progress
- Coach management functionality

Using Context API allows multiple components and pages to access shared application state without passing props through multiple component levels.

### Local Component State

React's `useState` hook is used for:

- Form inputs
- Form validation errors
- Schedule filtering
- Team member searching
- API loading states
- API error states

React's `useEffect` hook is used for:

- Fetching weather information
- Saving application data
- Maintaining authentication sessions
- Checking token expiration

## Data Persistence

DanceHub uses browser storage to maintain application information.

### localStorage

localStorage stores:

- Registered user accounts
- Salted password hashes
- Individual choreography progress
- Team announcements
- Team events

Individual choreography progress is organized by username so that different dancer accounts maintain separate progress records.

### sessionStorage

sessionStorage stores:

- Authenticated user information
- Simulated authentication tokens
- Current user role

Authentication information remains available when a page is refreshed within the same browser session.

Authentication information is removed when the user logs out or the token expires.

All stored information is specific to the browser and website origin. DanceHub does not currently use a shared backend database.

## API Integration

DanceHub integrates the Open-Meteo Weather API to provide a seven-day weather forecast on the team dashboard.

### API Information

- **API Name:** Open-Meteo
- **Website:** https://open-meteo.com/
- **Endpoint:** https://api.open-meteo.com/v1/forecast
- **HTTP Method:** GET
- **Response Format:** JSON
- **Authentication:** No API key required for the current implementation

### Weather Information

The application retrieves:

- Forecast dates
- Maximum daily temperatures
- Minimum daily temperatures
- Probability of precipitation
- Weather condition codes

Temperatures are displayed in Fahrenheit.

### Environment Variables

| Variable                 | Purpose                            |
| ------------------------ | ---------------------------------- |
| `VITE_WEATHER_API_URL`   | Open-Meteo forecast endpoint       |
| `VITE_WEATHER_LATITUDE`  | Latitude of the forecast location  |
| `VITE_WEATHER_LONGITUDE` | Longitude of the forecast location |

The weather service includes default configuration values so the application can function if the environment variables are unavailable.

### API Error Handling

The weather service uses asynchronous JavaScript, the Fetch API, and try/catch statements to retrieve and process weather information.

The application handles:

- Loading states
- Unsuccessful HTTP responses
- Network errors
- Invalid JSON responses
- Unavailable weather information

The WeatherCard component displays feedback when weather information is loading or unavailable.

## Security Implementation

DanceHub includes several frontend security improvements to demonstrate responsible application development.

### Password Hashing

Newly registered user passwords are hashed using the Web Crypto API.

Password protection includes:

- PBKDF2 password hashing
- SHA-256
- Randomly generated salts
- 600,000 hashing iterations

Passwords are verified by comparing the calculated hash with the stored password hash.

Previously registered demonstration accounts using the older password storage format are migrated to hashed passwords when they successfully log in.

The intentionally public demo account credentials remain available for testing.

### Cross-Site Scripting (XSS) Prevention

DanceHub reduces XSS risks through:

- React's built-in escaping of text rendered through JSX
- User input validation
- Required field validation
- Maximum input length restrictions
- Avoidance of unsafe HTML rendering

User-generated announcements and event information are rendered as text rather than executable HTML.

### Cross-Site Request Forgery (CSRF)

DanceHub currently uses simulated authentication and browser-based storage rather than cookie-based authentication or authenticated backend requests.

Therefore, traditional CSRF attacks against authenticated server endpoints are not applicable to the current implementation.

A future backend implementation would incorporate server-validated CSRF tokens, appropriate SameSite cookie settings, and server-side authorization.

### Authentication Token Storage

Simulated authentication tokens are stored in sessionStorage rather than persistent localStorage.

This limits session persistence and allows authentication information to be removed when the user logs out or the token expires.

However, sessionStorage remains accessible to JavaScript and does not provide the same protection as properly configured HttpOnly cookies.

### Environment Variable Management

Weather API configuration is managed through environment variables.

The `.env` file is excluded from version control using `.gitignore`.

The `.env.example` file provides an example configuration without containing confidential information.

Vite environment variables beginning with `VITE_` are publicly accessible in the compiled frontend. Therefore, private API keys, passwords, and JWT signing secrets should never be stored in these variables.

### Production Security Headers

The Vercel configuration includes the following security headers:

| Header                 | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| X-Content-Type-Options | Prevents incorrect MIME type interpretation                      |
| X-Frame-Options        | Helps prevent clickjacking                                       |
| Referrer-Policy        | Limits referrer information shared with other websites           |
| Permissions-Policy     | Restricts unnecessary camera, microphone, and geolocation access |

These security measures provide additional browser-level protection but do not replace backend security.

## Automated Testing

DanceHub uses Vitest and React Testing Library to verify application functionality, authentication, state management, and error handling.

The original MVP contained six automated tests. The final project expanded the test suite to 62 passing automated tests.

### Test Coverage Areas

- Component rendering
- Schedule filtering
- Routine progress updates
- User registration
- Username and password validation
- Duplicate username prevention
- Password hashing
- Login functionality
- Incorrect login credentials
- Authentication session persistence
- Token expiration
- Logout functionality
- Protected routes
- Role-based permissions
- Individual choreography progress
- Coach management functionality
- Weather API responses
- API error handling

### Test Files

| Test File               | Passing Tests |
| ----------------------- | ------------: |
| Event.test.jsx          |             2 |
| Schedule.test.jsx       |             2 |
| RoutineDetails.test.jsx |             2 |
| authService.test.js     |            11 |
| Register.test.jsx       |             5 |
| Login.test.jsx          |             6 |
| ProtectedRoute.test.jsx |             6 |
| AuthContext.test.jsx    |             8 |
| DanceContext.test.jsx   |            15 |
| weatherService.test.js  |             5 |
| **Total**               |        **62** |

### Running Tests

To run tests in watch mode:

```bash
npm run test
```

To run the complete test suite once:

```bash
npm run test -- --run
```

### Code Coverage

To install the Vitest coverage package:

```bash
npm install -D @vitest/coverage-v8@5.1.0
```

To generate a code coverage report:

```bash
npm run test -- --run --coverage
```

The coverage report measures:

- Statement coverage
- Branch coverage
- Function coverage
- Line coverage

The generated coverage directory is excluded from version control.

### Testing Results

- Original MVP tests: 6
- Additional final project tests: 56
- Total implemented tests: 62
- Passing implemented tests: 62
- Failing implemented tests: 0

Weather API tests use mocked responses to verify successful requests and error handling without requiring live API requests.

Automated WeatherCard component tests remain an area for future testing improvements.

## Responsive Design

DanceHub uses responsive CSS layouts to support different screen sizes.

The application includes:

- Flexible grid layouts
- Responsive navigation
- Adjustable card layouts
- Mobile-friendly forms
- Responsive progress bars
- Consistent spacing and typography

The application is designed to accommodate:

- Mobile devices: 375px
- Tablets: 768px
- Desktop devices: 1024px and larger

The neutral color scheme allows DanceHub to be suitable for different college dance teams without being limited to one school's colors.

## Deployment

DanceHub is hosted using Vercel.

### Production Deployment

The GitHub repository is connected to Vercel, allowing the application to be redeployed when changes are pushed to the configured production branch.

### Vercel Configuration

| Setting          | Configuration |
| ---------------- | ------------- |
| Framework Preset | Vite          |
| Build Command    | npm run build |
| Output Directory | dist          |
| Install Command  | npm install   |

### Environment Variables

The following environment variables can be configured through the Vercel project settings:

```env
VITE_WEATHER_API_URL=https://api.open-meteo.com/v1/forecast
VITE_WEATHER_LATITUDE=33.4484
VITE_WEATHER_LONGITUDE=-112.0740
```

### Client-Side Routing

A `vercel.json` configuration file is included to support React Router DOM in production.

The rewrite configuration redirects application routes to `index.html`, allowing React Router to handle navigation and preventing route-related 404 errors when refreshing pages.

The configuration also includes production security headers.

### Deployment Instructions

1. Push the project repository to GitHub.
2. Sign in to Vercel.
3. Import the DanceHub GitHub repository.
4. Select the Vite framework preset.
5. Configure the required environment variables.
6. Deploy the application.
7. Verify application functionality using the production URL.

### Live Application

[Visit DanceHub](YOUR_VERCEL_URL)

## Application Screenshots

### Login Page

The login page allows dancers and coaches to access the application using registered accounts or demonstration credentials.

![Login Page](screenshots/login.png)

### Registration Page

The registration page allows new dancers to create an account with username and password validation.

![Registration Page](screenshots/register.png)

### Dashboard

The dashboard provides centralized access to team announcements, upcoming events, and weather information.

![Dashboard](screenshots/dashboard.png)

### Team Schedule

The schedule page displays upcoming practices, games, and performances with event filtering.

![Team Schedule](screenshots/schedule.png)

### Choreography

The choreography page allows dancers to review routines and track individual completion progress.

![Choreography](screenshots/choreography.png)

### Coach Management

The Coach Management page allows coaches to manage announcements and events while monitoring individual and overall team choreography progress.

![Coach Management](screenshots/coach-management.png)

## Known Limitations

DanceHub is an educational frontend application that demonstrates the functionality of a team management platform.

Current limitations include:

- Authentication uses simulated JWTs rather than signed, server-generated tokens.
- Authentication and authorization are enforced on the client side.
- User accounts and team data are stored locally within the browser.
- Data is not synchronized between different devices or browsers.
- Coaches can only monitor dancer progress available within the same browser's stored data.
- Browser storage can be modified or cleared by the user.
- The application does not currently use a backend server or database.
- Server-side CSRF protection is not implemented because there are no authenticated backend endpoints.
- Newly registered users are automatically assigned the dancer role.
- The weather forecast uses a configured location rather than the user's current location.
- Choreography video integration is limited.
- Automated testing does not yet cover every component and user interaction.

DanceHub should not be used to store confidential team information or real user credentials without additional backend development and security improvements.

## Future Improvements

Future development opportunities include:

- Implementing a backend server and database
- Implementing secure, server-generated and signed JWT authentication
- Adding server-side authorization and validation
- Implementing secure session cookies and CSRF protection
- Supporting password reset and email verification
- Synchronizing team information across multiple devices
- Supporting multiple dance teams within the application
- Allowing teams to customize their colors and branding
- Adding choreography video uploads
- Adding attendance tracking
- Implementing event reminders and notifications
- Adding calendar integration
- Allowing coaches to assign individual routines
- Adding team communication and messaging features
- Supporting configurable weather locations
- Expanding automated test coverage
- Adding end-to-end testing
- Improving accessibility and keyboard navigation

## Project Development

DanceHub was developed in multiple stages, beginning with a minimum viable product (MVP) and expanding into the final single-page application.

The MVP established the core application structure, navigation, team management functionality, external API integration, responsive design, and initial automated testing.

The final development stage introduced user registration, simulated authentication, protected routes, role-based permissions, individual dancer progress tracking, additional security measures, expanded automated testing, and production configuration improvements.

This development process demonstrated the importance of planning, component organization, state management, testing, security awareness, and continuous improvement.

## Author

**Kylie Mangini**

Developed as a final React single-page application project.

DanceHub combines my interest in dance with my knowledge of computer programming to create an application that addresses the organizational and communication needs of college dance teams.

## Acknowledgments

- React Documentation: https://react.dev/
- Vite Documentation: https://vite.dev/
- React Router Documentation: https://reactrouter.com/
- Open-Meteo API: https://open-meteo.com/
- Vitest Documentation: https://vitest.dev/
- React Testing Library: https://testing-library.com/
- MDN Web Docs: https://developer.mozilla.org/
- Vercel Documentation: https://vercel.com/docs
- Google Fonts: https://fonts.google.com/

---

**DanceHub — Keeping Our Team Connected**
