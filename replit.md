# Exercise Tracker - FreeCodeCamp Project

## Overview
This is a REST API project from FreeCodeCamp's curriculum for an Exercise Tracker application. The application is built with Node.js, Express, and serves a simple HTML frontend for interacting with the API.

## Project Architecture
- **Backend**: Node.js with Express framework
- **Frontend**: Static HTML/CSS/JavaScript served by Express
- **Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 (required for Replit proxy setup)

## Key Configuration Changes for Replit
- Modified `index.js` to bind to `0.0.0.0:5000` instead of localhost:3000
- Added `app.set('trust proxy', true)` for Replit's iframe proxy setup
- Configured workflow to run `npm start` on port 5000
- Set up deployment configuration for autoscale deployment

## API Endpoints (as per FreeCodeCamp requirements)
- `POST /api/users` - Create a new user
- `POST /api/users/:_id/exercises` - Add exercises for a user
- `GET /api/users/:_id/logs` - Get user's exercise log with optional query parameters

## Recent Changes (Sep 22, 2025)
- Initial setup for Replit environment
- Configured Express server for proxy trust and correct host binding
- Set up deployment configuration for production readiness

## User Preferences
- No specific user preferences documented yet

## Dependencies
- express: ^4.16.4
- cors: ^2.8.5
- dotenv: ^8.2.0