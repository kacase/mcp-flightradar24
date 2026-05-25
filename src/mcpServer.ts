import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { 
  AirlineQuerySchema,
  AirportQuerySchema,
  LiveFlightPositionsQuerySchema,
  HistoricFlightQuerySchema,
  FlightSummaryQuerySchema,
  FlightTracksQuerySchema
} from "./types.js";
import { FlightRadar24Client } from "./flightradar24Client.js";

export function setupMcpServer(): McpServer {
  const server = new McpServer({
    name: "flightradar24-mcp",
    version: "1.0.0"
  });

  const flightradar24Client = new FlightRadar24Client(process.env.FLIGHTRADAR24_API_KEY);

  // ============= Airlines Tools =============

  server.tool(
    "getAirlineLight",
    "Get basic airline information by ICAO code",
    AirlineQuerySchema.shape,
    async (params) => {
      try {
        const airline = await flightradar24Client.getAirlineLight(params.icao);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(airline, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting airline information: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  // ============= Airports Tools =============

  server.tool(
    "getAirportLight",
    "Get basic airport information by IATA or ICAO code",
    AirportQuerySchema.shape,
    async (params) => {
      try {
        const airport = await flightradar24Client.getAirportLight(params.code);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(airport, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting airport information: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  // ============= Live Flight Positions Tools =============

  server.tool(
    "getLiveFlightPositionsLight",
    "Get live flight positions with basic information",
    LiveFlightPositionsQuerySchema.shape,
    async (params = {}) => {
      try {
        const positions = await flightradar24Client.getLiveFlightPositionsLight(params);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(positions, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting live flight positions: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  server.tool(
    "getLiveFlightPositionsFull",
    "Get live flight positions with detailed information",
    LiveFlightPositionsQuerySchema.shape,
    async (params = {}) => {
      try {
        const positions = await flightradar24Client.getLiveFlightPositionsFull(params);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(positions, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting live flight positions: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  // ============= Historic Flight Data Tools =============

  server.tool(
    "getHistoricFlightPositionsFull",
    "Get historical flight positions with detailed information",
    HistoricFlightQuerySchema.shape,
    async (params = {}) => {
      try {
        const positions = await flightradar24Client.getHistoricFlightPositionsFull(params);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(positions, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting historic flight positions: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  server.tool(
    "getHistoricFlightEventsFull",
    "Get historical flight events with detailed information",
    HistoricFlightQuerySchema.shape,
    async (params = {}) => {
      try {
        const events = await flightradar24Client.getHistoricFlightEventsFull(params);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(events, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting historic flight events: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  // ============= Flight Summary Tools =============

  server.tool(
    "getFlightSummaryFull",
    "Get detailed flight summary information",
    FlightSummaryQuerySchema.shape,
    async (params = {}) => {
      try {
        const summary = await flightradar24Client.getFlightSummaryFull(params);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(summary, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting flight summary: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  server.tool(
    "getFlightSummaryLight",
    "Get basic flight summary information",
    FlightSummaryQuerySchema.shape,
    async (params = {}) => {
      try {
        const summary = await flightradar24Client.getFlightSummaryLight(params);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(summary, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting flight summary: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  // ============= Flight Tracks Tools =============

  server.tool(
    "getFlightTracks",
    "Get flight track information",
    FlightTracksQuerySchema.shape,
    async (params = {}) => {
      try {
        const tracks = await flightradar24Client.getFlightTracks(params);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(tracks, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error getting flight tracks: ${error instanceof Error ? error.message : String(error)}`
            }
          ],
          isError: true
        };
      }
    }
  );

  // ============= Resources =============

  server.resource(
    "live-flights",
    "https://fr24api.flightradar24.com/api/live/flight-positions/light",
    async (uri, _extra) => {
      const positions = await flightradar24Client.getLiveFlightPositionsLight();
      const jsonData = JSON.stringify(positions);
      
      return {
        contents: [
          {
            uri: uri.toString(),
            text: jsonData,
            mimeType: "application/json"
          }
        ],
        _meta: {}
      };
    }
  );

  return server;
}