import { z } from "zod";

export const AirlineQuerySchema = z.object({
  icao: z.string().describe("Airline ICAO code (e.g., 'AAL', 'SAS', 'DLH')")
});

export const AirportQuerySchema = z.object({
  code: z.string().describe("Airport IATA or ICAO code (e.g., 'LHR', 'EGLL', 'DXB', 'OMDB')")
});

export const LiveFlightPositionsQuerySchema = z.object({
  bounds: z.string().optional().describe("Geographical bounds in format 'lat1,lng1,lat2,lng2'"),
  faa: z.string().optional().describe("Show FAA radar data (0 or 1)"),
  mlat: z.string().optional().describe("Show MLAT data (0 or 1)"),
  flarm: z.string().optional().describe("Show FLARM data (0 or 1)"),
  adsb: z.string().optional().describe("Show ADS-B data (0 or 1)"),
  gnd: z.string().optional().describe("Show ground vehicles (0 or 1)"),
  air: z.string().optional().describe("Show aircraft in air (0 or 1)"),
  vehicles: z.string().optional().describe("Show ground vehicles (0 or 1)"),
  estimated: z.string().optional().describe("Show estimated positions (0 or 1)"),
  maxage: z.string().optional().describe("Maximum age of positions in seconds"),
  stats: z.string().optional().describe("Include statistics (0 or 1)"),
  limit: z.string().optional().describe("Maximum number of results"),
  offset: z.string().optional().describe("Number of results to skip for pagination")
});

export const HistoricFlightQuerySchema = z.object({
  bounds: z.string().optional().describe("Geographical bounds in format 'north,south,west,east' (comma-separated float values)"),
  timestamp: z.string().optional().describe("Unix timestamp for historical data"),
  flights: z.string().optional().describe("Flight numbers (comma-separated values, max 15)"),
  callsigns: z.string().optional().describe("Flight callsigns (comma-separated values, max 15)"),
  registrations: z.string().optional().describe("Aircraft registrations (comma-separated values, max 15)"),
  limit: z.string().optional().describe("Maximum number of results"),
  offset: z.string().optional().describe("Number of results to skip for pagination")
});

export const FlightSummaryQuerySchema = z.object({
  flight_ids: z.string().optional().describe("Comma-separated fr24_ids (maximum 15 IDs). Cannot be combined with flight_datetime"),
  flight_datetime_from: z.string().optional().describe("Flight date lower range (YYYY-MM-DDTHH:MM:SS), uses first_seen. Cannot be combined with flight_ids"),
  flight_datetime_to: z.string().optional().describe("Flight date upper range (YYYY-MM-DDTHH:MM:SS), uses first_seen. Cannot be combined with flight_ids"),
  flights: z.string().optional().describe("Flight numbers (comma-separated values, max 15)"),
  callsigns: z.string().optional().describe("Flight callsigns (comma-separated values, max 15)"),
  registrations: z.string().optional().describe("Aircraft registrations (comma-separated values, max 15)"),
  airports: z.string().optional().describe("Airport codes (comma-separated values, max 15)"),
  limit: z.string().optional().describe("Maximum number of results (max 20000)")
});

export const FlightTracksQuerySchema = z.object({
  flight_id: z.string().optional().describe("FR24 flight identifier"),
  timestamp: z.string().optional().describe("Unix timestamp for flight tracks")
});