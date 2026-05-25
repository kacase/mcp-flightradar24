import fetch from 'isomorphic-fetch';

export interface AirlineLight {
  name: string;
  iata: string | null;
  icao: string;
}

export interface AirportLight {
  name: string | null;
  iata: string | null;
  icao: string;
  lon: number;
  lat: number;
}

export interface AirportFull extends AirportLight {
  elevation: number;
  country: {
    code: string;
    name: string;
  };
  city: string;
  state: string | null;
  timezone: {
    name: string;
    offset: number;
  };
}

export interface FlightPosition {
  flight: {
    identification: {
      number: {
        default: string;
      };
      callsign: string;
    };
    status: {
      text: string;
      icon: string;
    };
    aircraft: {
      model: {
        code: string;
        text: string;
      };
      registration: string;
    };
    airline: {
      name: string;
      short: string;
      code: {
        iata: string;
        icao: string;
      };
    };
  };
  airport: {
    origin: {
      code: {
        iata: string;
        icao: string;
      };
      name: string;
      position: {
        latitude: number;
        longitude: number;
      };
      timezone: {
        name: string;
        offset: number;
      };
    };
    destination: {
      code: {
        iata: string;
        icao: string;
      };
      name: string;
      position: {
        latitude: number;
        longitude: number;
      };
      timezone: {
        name: string;
        offset: number;
      };
    };
  };
  trail: Array<{
    lat: number;
    lng: number;
    alt: number;
    spd: number;
    ts: number;
    hd: number;
  }>;
}

export class FlightRadar24Client {
  private readonly baseUrl = 'https://fr24api.flightradar24.com';
  private readonly apiKey?: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey;
  }

  private async request(endpoint: string, params?: Record<string, string>): Promise<any> {
    const url = new URL(`${this.baseUrl}${endpoint}`);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, value);
        }
      });
    }

    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Accept-Version': 'v1',
    };

    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`FlightRadar24 API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getAirlineLight(icao: string): Promise<AirlineLight> {
    return this.request(`/api/static/airlines/${icao}/light`);
  }

  async getAirportLight(code: string): Promise<AirportLight> {
    return this.request(`/api/static/airports/${code}/light`);
  }

  async getAirportFull(code: string): Promise<AirportFull> {
    return this.request(`/api/static/airports/${code}/full`);
  }

  async getLiveFlightPositionsLight(params?: {
    bounds?: string;
    faa?: string;
    mlat?: string;
    flarm?: string;
    adsb?: string;
    gnd?: string;
    air?: string;
    vehicles?: string;
    estimated?: string;
    maxage?: string;
    stats?: string;
    limit?: string;
    offset?: string;
  }): Promise<any> {
    return this.request('/api/live/flight-positions/light', params);
  }

  async getLiveFlightPositionsFull(params?: {
    bounds?: string;
    faa?: string;
    mlat?: string;
    flarm?: string;
    adsb?: string;
    gnd?: string;
    air?: string;
    vehicles?: string;
    estimated?: string;
    maxage?: string;
    stats?: string;
    limit?: string;
    offset?: string;
  }): Promise<any> {
    return this.request('/api/live/flight-positions/full', params);
  }

  async getHistoricFlightPositionsFull(params?: {
    bounds?: string;
    timestamp?: string;
    flights?: string;
    callsigns?: string;
    registrations?: string;
    limit?: string;
    offset?: string;
  }): Promise<any> {
    return this.request('/api/historic/flight-positions/full', params);
  }

  async getHistoricFlightEventsFull(params?: {
    bounds?: string;
    timestamp?: string;
    flights?: string;
    callsigns?: string;
    registrations?: string;
    limit?: string;
    offset?: string;
  }): Promise<any> {
    return this.request('/api/historic/flight-events/full', params);
  }

  async getFlightSummaryFull(params?: {
    flight_ids?: string;
    flight_datetime_from?: string;
    flight_datetime_to?: string;
    flights?: string;
    callsigns?: string;
    registrations?: string;
    airports?: string;
    limit?: string;
  }): Promise<any> {
    return this.request('/api/flight-summary/full', params);
  }

  async getFlightSummaryLight(params?: {
    flight_ids?: string;
    flight_datetime_from?: string;
    flight_datetime_to?: string;
    flights?: string;
    callsigns?: string;
    registrations?: string;
    airports?: string;
    limit?: string;
  }): Promise<any> {
    return this.request('/api/flight-summary/light', params);
  }

  async getFlightTracks(params?: {
    flight_id?: string;
    timestamp?: string;
  }): Promise<any> {
    return this.request('/api/flight-tracks', params);
  }
}