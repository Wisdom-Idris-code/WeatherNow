## WeatherNow — AI Agent-Assisted Coding Plan
## Project Overview

Project: WeatherNow
Type: Live weather dashboard
Primary Goal: Build a polished, responsive, location-aware weather application that demonstrates real-world JavaScript/API development skills.

## Core Technologies
JavaScript
React
OpenWeather API
CSS
Browser Geolocation API
localStorage
Git/GitHub
Core Features
Current weather
Automatic user-location detection
City search
5-day forecast
Weather details
Dynamic weather backgrounds
CSS weather animations
Celsius/Fahrenheit conversion
Offline/local caching
Loading and error states
Responsive design
Production deployment
AI Agent Rules

## The AI coding agent must follow these rules throughout the project.

1. Work one phase at a time

Never implement multiple future phases together.

Complete the current phase, test it, and wait for approval before proceeding.

2. Inspect before modifying

Before changing existing files:

Inspect the relevant project structure.
Read the existing implementation.
Understand how the current code works.
Avoid replacing working code unnecessarily.

3. Keep the architecture maintainable

Use appropriate separation between:

Components
API/service logic
State management
Utility functions
Styling
Browser APIs
Storage logic

Do not place the entire application inside App.jsx.

4. Do not invent dependencies

Only install a package when there is a clear technical reason.

Prefer native browser functionality when it is sufficient.

5. Never expose secrets

Never hard-code the OpenWeather API key.

Use environment variables and ensure .env is excluded from Git.

6. Explain important decisions

When introducing a significant implementation decision, briefly explain:

What was changed
Why it was changed
What problem it solves
7. Test after every phase

Before declaring a phase complete:

Run the application.
Test the feature manually.
Check the browser console.
Fix errors introduced by the phase.
Confirm existing functionality still works.
8. Do not prematurely optimize

Build a correct and maintainable implementation first.

Optimize performance only after the application works correctly.

## PHASE 01 — Project Foundation
## Objective

## Create the WeatherNow application foundation and establish a clean project structure.

Tasks
Create the React application.
Establish the project directory structure.
Configure Git.
Create .gitignore.
Create .env.example.
Configure the application entry point.
Create the initial application layout.
Add global CSS/reset styles.
Confirm the application runs successfully.
Expected Structure
weathernow/
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   └── index.jsx
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
Completion Criteria

## The application starts successfully and displays the initial WeatherNow interface.

Do not implement weather API functionality yet.

## PHASE 02 — Application UI Foundation
## Objective

Build the initial visual structure of WeatherNow before connecting real weather data.

Tasks

Create the main interface sections:

Header
Application title/logo
Search area
Current-weather section
Weather details section
Forecast section
Loading state
Error state

Use temporary/mock data where necessary.

Requirements
Responsive layout.
Mobile-first considerations.
Clean spacing and typography.
Reusable React components.
No hard-coded API logic inside UI components.
Completion Criteria

WeatherNow has a complete visual skeleton that can later receive real weather data.

Do not implement OpenWeather requests yet.

## PHASE 03 — OpenWeather API Integration
## Objective

Connect WeatherNow to OpenWeather and retrieve real weather data.

Tasks
Configure the OpenWeather API key.
Create a dedicated weather service.
Implement the current-weather request.
Implement the 5-day forecast request.
Handle successful responses.
Handle API errors.
Handle network failures.
Keep API logic outside presentation components.
API Capabilities

The application should eventually use:

Current Weather
5-Day Forecast
Geocoding

Use the same OpenWeather API key.

Completion Criteria

The application can retrieve and display real weather data for a known location.

Do not implement automatic geolocation or caching yet.

## PHASE 04 — Weather Data Processing
## Objective

Transform raw OpenWeather responses into clean application data.

Tasks

Create utility functions for:

Temperature formatting
Weather descriptions
Weather icons
Wind speed
Humidity
Pressure
Visibility
Forecast grouping
Date/time formatting

The UI should consume clean application data rather than repeatedly parsing the raw API response.

Completion Criteria

Weather information is consistently formatted throughout the application.

## PHASE 05 — Location Detection
## Objective

Allow WeatherNow to automatically detect the user's location.

Tasks

Use the browser:

navigator.geolocation

Implement:

Location permission request
Latitude/longitude retrieval
Permission-denied handling
Location-unavailable handling
Timeout handling
Weather retrieval using coordinates
User Experience

When appropriate:

Opening WeatherNow
        ↓
Request location
        ↓
Permission granted
        ↓
Get coordinates
        ↓
Fetch weather
        ↓
Display local weather

If permission is denied, the application must remain usable.

Completion Criteria

WeatherNow can automatically load weather for the user's current location.

## PHASE 06 — City Search
## Objective

Allow users to search for weather by city.

Tasks
Build the search interface.
Accept city names.
Use OpenWeather Geocoding.
Convert city → coordinates.
Retrieve weather using those coordinates.
Display the searched location.
Handle invalid locations.
Handle empty searches.
Handle network failures.
Completion Criteria

A user can search for a city such as:

Freetown
London
New York
Tokyo
Nairobi

and receive its weather.

## PHASE 07 — 5-Day Forecast
Objective

Build the complete forecast experience.

Tasks
Process OpenWeather forecast data.
Group forecast information by day.
Display approximately five forecast days.
Display:
Day
Weather condition
Weather icon
Temperature
High/low where appropriate

Create a reusable:

ForecastCard

component.

Completion Criteria

The application displays a clear and readable 5-day forecast.

## PHASE 08 — Dynamic Weather Environment
Objective

Make the application's visual environment react to weather conditions.

Weather States

Support appropriate visual states for:

Clear
Clouds
Rain
Drizzle
Thunderstorm
Snow
Mist/Fog
Day
Night
Tasks
Create weather-specific CSS classes.
Change backgrounds dynamically.
Add appropriate transitions.
Create subtle weather animations.
Avoid excessive animations that negatively affect usability.
Completion Criteria

Changing weather conditions visibly changes the application's environment.

## PHASE 09 — Weather Animations
Objective

Add polished CSS-based weather effects.

Examples
Clear
Subtle sunlight effect.
Clouds
Slow-moving cloud effects.
Rain
Rain animation.
Snow
Falling snow effect.
Thunderstorm
Subtle lightning effect.
Requirements

Animations must:

Use CSS where practical.
Be lightweight.
Not block interaction.
Not significantly affect performance.
Respect prefers-reduced-motion.
Completion Criteria

Weather animations enhance the application without becoming distracting.

## PHASE 10 — Temperature Units
Objective

Allow users to switch between Celsius and Fahrenheit.

Tasks

Implement:

°C
°F

The selected unit should affect:

Current temperature
Feels-like temperature
Forecast temperatures
Relevant temperature displays
Requirements

Keep the conversion logic in a utility function.

Do not duplicate conversion calculations throughout components.

Completion Criteria

Users can switch between Celsius and Fahrenheit without breaking weather data.

## PHASE 11 — Local Storage & Offline Caching
## Objective

Make WeatherNow usable when the network is unavailable.

Tasks

Create a dedicated storage utility.

Cache:

Weather data
Forecast data
Location information where appropriate
Timestamp of cached data

Implement:

API request
     ↓
Successful?
 ┌───┴───┐
YES      NO
 ↓        ↓
Cache    Check cache
data       ↓
         Available?
        ┌───┴───┐
       YES      NO
        ↓        ↓
 Show cached   Show error
Requirements
Do not treat stale data as fresh data.
Display an appropriate cached/offline indication.
Prevent corrupted localStorage data from crashing the application.
Handle storage failures safely.
Completion Criteria

WeatherNow can display previously cached weather when the API/network is unavailable.

## PHASE 12 — Loading, Error & Empty States
Objective

Make the application resilient and professional.

Implement
Loading
Initial loading state
Search loading state
Forecast loading state where necessary
Errors

Handle:

Invalid API response
API failure
Network failure
Location permission denial
Location timeout
Invalid city
Missing weather data
Empty States

Handle situations where:

No location is selected.
No search has been performed.
Weather information is unavailable.
Completion Criteria

The application never leaves the user staring at a blank or broken interface.

## PHASE 13 — Responsive & Accessibility Pass
## Objective

Make WeatherNow usable across different devices and users.

Tasks

Test:

Mobile
Tablet
Laptop
Large desktop

Improve:

Keyboard navigation
Focus states
Semantic HTML
Form labels
Button accessibility
Color contrast
Screen-reader-friendly information
Reduced motion
Completion Criteria

WeatherNow remains usable and visually consistent across screen sizes.

## PHASE 14 — Performance & Code Quality
## Objective

Improve the technical quality of the application after functionality is complete.

Tasks

Review:

Unnecessary re-renders
Duplicate API requests
Excessive localStorage reads
Large assets
CSS performance
Component complexity
Unnecessary dependencies
Error handling
API request lifecycle

Use caching and efficient state updates where appropriate.

Completion Criteria

The application is responsive and performs well without unnecessary complexity.

Do not sacrifice maintainability for minor performance gains.

## PHASE 15 — Security & Configuration Review
## Objective

Prepare the application for public deployment.

Tasks

Verify:

API key is not committed to Git.
.env is ignored.
.env.example contains no real secrets.
API usage is appropriately restricted where possible.
No sensitive information is logged.
Production environment variables are configured correctly.
Completion Criteria

No secrets or unnecessary sensitive information are present in the repository.

## PHASE 16 — Testing & Bug Fixing
Objective

Perform a complete application test before deployment.

Test Scenarios
Location
Permission granted
Permission denied
Location unavailable
Location timeout
Search
Valid city
Invalid city
Empty search
Special characters
Slow network
Weather
Clear weather
Rain
Snow
Clouds
Thunderstorm
Night
Cache
First visit
Returning visit
Offline visit
Expired cache
Corrupted cache
Responsive
Mobile
Tablet
Desktop
Completion Criteria

All major user flows work correctly.