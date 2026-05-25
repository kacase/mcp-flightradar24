# FlightRadar24 MCP (Model Context Protocol) Server

A Model Context Protocol server that integrates with FlightRadar24 API, allowing Claude and other LLMs to access real-time and historical flight data, airport information, and airline details.

## Features

- ✈️ **Airlines**: Get basic airline information by ICAO code
- 🏢 **Airports**: Get basic airport information by IATA or ICAO code  
- 🔴 **Live Flight Positions**: Real-time flight tracking (light and full data)
- 📊 **Historic Flight Data**: Historical flight positions and events
- 📋 **Flight Summary**: Detailed and basic flight summaries
- 🛤️ **Flight Tracks**: Flight path and tracking information
- 🔧 **Type Safety**: Full TypeScript implementation with Zod validation
- 🛡️ **MCP Standards**: Follows Model Context Protocol standards

## Prerequisites

- Node.js 18+
- FlightRadar24 API key (optional for some endpoints)

## Setup

1. Install the package:
```bash
npm install -g mcp_flightradar24
```

2. Register the MCP server in Claude Desktop by updating `~/.claude/config.json`:

```json
{
  "mcpServers": {
    "flightradar24": {
      "command": "npx",
      "args": [
        "mcp_flightradar24"
      ],
      "env": {
        "FLIGHTRADAR24_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

## Environment Variables

- `FLIGHTRADAR24_API_KEY`: FlightRadar24 API key (optional - some endpoints may work without authentication)

## Available Tools

### Airlines
- **getAirlineLight**: Get basic airline information by ICAO code (name, IATA, ICAO)

### Airports  
- **getAirportLight**: Get basic airport information by IATA or ICAO code

### Live Flight Positions
- **getLiveFlightPositionsLight**: Get live flight positions with basic information
- **getLiveFlightPositionsFull**: Get live flight positions with detailed information

### Historic Flight Data
- **getHistoricFlightPositionsFull**: Get historical flight positions with detailed information
- **getHistoricFlightEventsFull**: Get historical flight events with detailed information

### Flight Summary
- **getFlightSummaryFull**: Get detailed flight summary information
- **getFlightSummaryLight**: Get basic flight summary information

### Flight Tracks
- **getFlightTracks**: Get flight track information

### Resources
- **live-flights**: Resource containing current live flight positions

## Development

Run in development mode with live reloading:
```bash
npm run dev
```

Run linting:
```bash
npm run lint
```

Build the project:
```bash
npm run build
```

Configure your MCP locally for development:
```json
{
  "mcpServers": {
    "flightradar24": {
      "command": "node",
      "args": [
        "/ABSOLUTE/PATH/TO/flightradar24_mcp/build/index.js"
      ],
      "env": {
        "FLIGHTRADAR24_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

## Usage Examples

### Get airline information
```typescript
// Get American Airlines info
await getAirlineLight({
  icao: "AAL"
});
```

### Get airport information  
```typescript
// Get London Heathrow info
await getAirportLight({
  code: "LHR"
});

// Also works with ICAO codes
await getAirportLight({
  code: "EGLL"
});
```

### Get live flight positions
```typescript
// Get flights in a specific area
await getLiveFlightPositionsLight({
  bounds: "51.4,-0.5,51.6,0.2"  // London area
});

// Get detailed flight information
await getLiveFlightPositionsFull({
  limit: "10"
});
```

### Get flight summary
```typescript
// Get detailed flight summary
await getFlightSummaryFull({
  flightId: "12345678"
});
```

## FlightRadar24 API Endpoints

This server integrates with the following FlightRadar24 API endpoints:
- `/api/static/airlines/{icao}/light` - Basic airline information
- `/api/static/airports/{code}/light` - Basic airport information  
- `/api/live/flight-positions/light` - Live flight positions (basic)
- `/api/live/flight-positions/full` - Live flight positions (detailed)
- `/api/historic/flight-positions/full` - Historical flight positions
- `/api/historic/flight-events/full` - Historical flight events
- `/api/flight-summary/full` - Detailed flight summary
- `/api/flight-summary/light` - Basic flight summary
- `/api/flight-tracks` - Flight tracks

## License

ISC