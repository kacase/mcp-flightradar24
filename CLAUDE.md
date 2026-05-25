# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands
- `npm run build` - Build the TypeScript project
- `npm test` - Run tests (when implemented)
- `npm run lint` - Lint the code (when implemented)
- `npm start` - Start the MCP server (when implemented)

## Code Style Guidelines
- **TypeScript**: Use strict typing with explicit return types
- **Formatting**: Follow 2-space indentation, trailing commas
- **Imports**: Group by external packages first, then internal modules
- **Naming**: camelCase for variables/functions, PascalCase for classes/types
- **Error Handling**: Use typed error responses when possible
- **Modules**: Use ES modules (type: "module" is set in package.json)
- **SDK Usage**: Follow @modelcontextprotocol/sdk patterns for tools and resources

## Project Structure
- `/src` - TypeScript source files
- `/build` - Compiled JavaScript output

This project is a model context protocol server for FlightRadar24. It allows Claude to:

1. **Airlines functionality**:
   - Get basic airline information by ICAO code

2. **Airports functionality**:
   - Get basic airport information by IATA or ICAO code

3. **Live flight positions functionality**:
   - Get live flight positions with basic information (light)
   - Get live flight positions with detailed information (full)

4. **Historic flight data functionality**:
   - Get historical flight positions with detailed information
   - Get historical flight events with detailed information

5. **Flight summary functionality**:
   - Get detailed flight summary information
   - Get basic flight summary information

6. **Flight tracks functionality**:
   - Get flight track information

The server uses the FlightRadar24 API to interact with flight and aviation data.

## Environment Variables
- `FLIGHTRADAR24_API_KEY` - API key for FlightRadar24 API access

## API Endpoints Implemented
- `/api/static/airlines/{icao}/light` - Get basic airline information
- `/api/static/airports/{code}/light` - Get basic airport information  
- `/api/live/flight-positions/light` - Get live flight positions (basic)
- `/api/live/flight-positions/full` - Get live flight positions (detailed)
- `/api/historic/flight-positions/full` - Get historical flight positions
- `/api/historic/flight-events/full` - Get historical flight events
- `/api/flight-summary/full` - Get detailed flight summary
- `/api/flight-summary/light` - Get basic flight summary
- `/api/flight-tracks` - Get flight tracks

## FlightRadar24 MCP Server Specifications
- This is an MCP Server for FlightRadar24 aviation data
- The user should set the FLIGHTRADAR24_API_KEY environment variable for API access
- Should include the specified flight radar endpoints for aviation data access