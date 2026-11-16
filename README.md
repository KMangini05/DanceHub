# DanceHub

## Project Description

DanceHub is a React single-page application (SPA) designed to help college dance teams stay organized and connected. The application provides a central location for team schedules, announcements, choreography, and team member information.

The goal of DanceHub is to make it easier for dancers and coaches to communicate, prepare for performances, and manage team activities.

## Technologies Used

- React
- Vite
- JavaScript
- React Router
- React Context API
- CSS3
- Open-Meteo Weather API
- Browser localStorage
- Vitest
- React Testing Library
- Vercel

## Features

**Dashboard**

- View upcoming practices, games, and performances.
- Read team announcements.
- View a seven-day weather forecast.

**Team Schedule**

- View scheduled team events.
- Filter events by Practice, Game, or Performance.

**Choreography Library**

- Browse team routines.
- View routine descriptions, difficulty levels, and practice notes.
- Mark routines as learned.
- Track choreography learning progress.

**Team Directory**

- View dancers and coaches.
- Search team members by name or role.

**Coach Management**

- Create and delete announcements.
- Add and delete team events.
- Automatically update the Dashboard and Schedule.

**Additional Features**

- Responsive design for mobile, tablet, and desktop.
- Local storage for saving events, announcements, and choreography progress.
- Custom 404 page for invalid routes.

## Application Routes

| Route                      | Description                |
| -------------------------- | -------------------------- |
| `/`                        | Dashboard                  |
| `/schedule`                | Team Schedule              |
| `/choreography`            | Choreography Library       |
| `/choreography/:routineId` | Individual Routine Details |
| `/team`                    | Team Directory             |
| `/coach/management`        | Coach Management           |
| `*`                        | Page Not Found             |

## Installation and Setup

To run DanceHub locally:

1. Clone the GitHub repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

5. Open the local URL displayed in the terminal.

## Weather API

DanceHub uses the Open-Meteo API to retrieve a seven-day weather forecast for Phoenix, Arizona.

The forecast includes daily high temperatures, low temperatures, and precipitation probabilities.

API documentation: https://open-meteo.com/en/docs

The API does not require an API key for the application's current noncommercial use.

## Testing

DanceHub uses Vitest and React Testing Library.

The initial test suite includes six passing tests covering:

- EventCard rendering
- Schedule rendering and filtering
- Routine Details rendering
- Choreography learning progress interactions

Run tests using:

`npm run test`

Create a production build using:

`npm run build`

## Deployment

DanceHub is deployed using Vercel and connected to GitHub for automatic deployments.

**Live Application:** (https://vercel.com/kylie15/dance-hub)

**GitHub Repository:** (https://github.com/KMangini05/DanceHub)

## Known Limitations

- Team data is currently stored locally in the browser rather than in a shared database.
- Changes made in one browser are not automatically shared with other users.
- Coach Management does not currently require authentication.
- The weather forecast currently uses Phoenix, Arizona, as its location.
- Choreography practice videos are not yet available for the sample routines.

## Future Improvements

Future versions of DanceHub could include:

- User accounts and secure coach-only access.
- A shared database for team information.
- Attendance tracking for practices and performances.
- Choreography video uploads.
- Team-specific colors and branding.
- Customizable weather locations.
- Notifications and reminders for upcoming events.

## Project Purpose

DanceHub was created as a React SPA final project to demonstrate component-based development, routing, API integration, state management, responsive design, automated testing, and deployment.
