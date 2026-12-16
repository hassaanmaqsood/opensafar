# OpenSafar Data Schema Documentation

## Overview

OpenSafar uses a flexible, extensible JSON schema that supports:
- 🚍 Multiple transit modes (bus, metro, BRT, ferry, etc.)
- ⏰ Complex scheduling (frequencies, specific times, seasonal)
- 📍 Precise geolocation data
- 🎫 Fare structures
- ♿ Accessibility information
- 🌐 Multi-language support

## Schema Version: 2.0

## Core Entities

### 1. Routes (`route-[id].json`)

A route represents a transit line or service.

```json
{
  "route_id": "string",              // Unique identifier (REQUIRED)
  "route_short_name": "string",      // Short name/number (REQUIRED)
  "route_long_name": "string",       // Full descriptive name (REQUIRED)
  "route_name_urdu": "string",       // Urdu translation (OPTIONAL)
  "city": "string",                  // City code (REQUIRED)
  "operator": "string",              // Operating agency (REQUIRED)
  "type": "string",                  // See Route Types below (REQUIRED)
  "status": "string",                // active|suspended|planned (REQUIRED)
  
  "frequency": {                     // Service frequency (REQUIRED)
    "weekday_minutes": number,       // Average frequency on weekdays
    "weekend_minutes": number,       // Average frequency on weekends
    "peak_minutes": number,          // Peak hour frequency (OPTIONAL)
    "off_peak_minutes": number       // Off-peak frequency (OPTIONAL)
  },
  
  "service_hours": {                 // Operating hours (REQUIRED)
    "start": "HH:MM",                // First service (24-hour format)
    "end": "HH:MM",                  // Last service (24-hour format)
    "days": ["string"],              // ["mon","tue",...] (OPTIONAL)
    "exceptions": [                  // Holiday/special service (OPTIONAL)
      {
        "date": "YYYY-MM-DD",
        "type": "no_service|extra_service|modified",
        "note": "string"
      }
    ]
  },
  
  "stops": [                         // Ordered list of stops (REQUIRED)
    {
      "stop_id": "string",           // Reference to stop file
      "sequence": number,            // Order in route (1, 2, 3...)
      "arrival_offset_minutes": number, // Time from first stop (OPTIONAL)
      "departure_offset_minutes": number, // If different from arrival
      "on_demand": boolean,          // Request stop (OPTIONAL)
      "boarding_type": "string",     // regular|pickup_only|dropoff_only
      "wheelchair_boarding": boolean // Stop-specific accessibility
    }
  ],
  
  "direction": {                     // Directional information (OPTIONAL)
    "forward": {
      "direction_name": "string",    // e.g., "Northbound"
      "headsign": "string",          // Displayed destination
      "polyline": "string",          // Encoded route geometry
      "waypoints": [                 // GPS points along route
        {
          "latitude": number,
          "longitude": number,
          "sequence": number
        }
      ]
    },
    "backward": {                    // Same structure as forward
      "direction_name": "string",
      "headsign": "string",
      "polyline": "string",
      "waypoints": []
    },
    "circular": boolean              // Is route a loop?
  },
  
  "fare": {                          // Fare information (OPTIONAL)
    "currency": "string",            // ISO 4217 code (PKR, USD, etc.)
    "base_fare": number,             // Base ticket price
    "distance_based": boolean,       // Fare varies by distance?
    "zones": [                       // Zone-based pricing (OPTIONAL)
      {
        "zone_id": "string",
        "from_stop": "string",
        "to_stop": "string",
        "fare": number
      }
    ],
    "passes": [                      // Available passes (OPTIONAL)
      {
        "pass_type": "daily|weekly|monthly",
        "price": number,
        "validity_days": number
      }
    ],
    "discounts": [                   // Discount information
      {
        "type": "student|senior|child|disabled",
        "percentage": number,
        "description": "string"
      }
    ]
  },
  
  "vehicles": [                      // Vehicle information (OPTIONAL)
    {
      "type": "string",              // See Vehicle Types below
      "capacity": {
        "total": number,             // Total passenger capacity
        "seated": number,            // Seated capacity
        "wheelchair_spaces": number  // Wheelchair spaces
      },
      "features": {
        "ac": boolean,               // Air conditioning
        "wifi": boolean,             // WiFi available
        "usb_charging": boolean,     // USB charging ports
        "bicycle_rack": boolean,     // Bicycle storage
        "low_floor": boolean         // Low-floor entry
      },
      "accessibility": {
        "wheelchair_accessible": boolean,
        "audio_announcements": boolean,
        "visual_announcements": boolean,
        "braille_signage": boolean
      },
      "fleet_size": number,          // Number of vehicles
      "average_age_years": number    // Average vehicle age
    }
  ],
  
  "realtime": {                      // Real-time data (OPTIONAL)
    "gtfs_rt_url": "string",         // GTFS Realtime feed URL
    "api_endpoint": "string",        // Custom API endpoint
    "tracking_available": boolean,   // Live tracking available?
    "crowding_available": boolean    // Crowding info available?
  },
  
  "metadata": {                      // Metadata (REQUIRED)
    "added_by": "string",            // Contributor username
    "added_date": "YYYY-MM-DD",      // Date added
    "last_updated": "YYYY-MM-DD",    // Last modification
    "verified": boolean,             // Field-verified data?
    "verification_date": "YYYY-MM-DD", // When verified
    "source": "string",              // Data source
    "source_url": "string",          // Source link
    "notes": "string",               // Additional notes
    "photos": ["string"],            // Photo URLs
    "version": "string"              // Schema version
  }
}
```

### 2. Stops (`stop-[id].json`)

A stop/station where passengers board or alight.

```json
{
  "stop_id": "string",               // Unique identifier (REQUIRED)
  "stop_code": "string",             // Public-facing code (OPTIONAL)
  "stop_name": "string",             // Primary name (REQUIRED)
  "stop_name_urdu": "string",        // Urdu name (OPTIONAL)
  "stop_name_alternate": ["string"], // Alternative names (OPTIONAL)
  "city": "string",                  // City code (REQUIRED)
  "type": "string",                  // See Stop Types below (REQUIRED)
  
  "location": {                      // Geolocation (REQUIRED)
    "latitude": number,              // Decimal degrees
    "longitude": number,             // Decimal degrees
    "altitude_meters": number,       // Elevation (OPTIONAL)
    "accuracy_meters": number,       // GPS accuracy (OPTIONAL)
    "location_type": "string"        // platform|entrance|station|generic
  },
  
  "address": {                       // Physical address (OPTIONAL)
    "street": "string",
    "sector": "string",              // Islamabad sector (if applicable)
    "area": "string",                // Neighborhood/area
    "city": "string",
    "province": "string",
    "postal_code": "string",
    "country": "string"
  },
  
  "parent_station": "string",        // Parent station ID (OPTIONAL)
  "platforms": [                     // For multi-platform stations
    {
      "platform_id": "string",
      "platform_name": "string",
      "routes": ["string"]           // Routes serving this platform
    }
  ],
  
  "amenities": {                     // Stop amenities (OPTIONAL)
    "shelter": boolean,              // Weather protection
    "seating": boolean,              // Seating available
    "lighting": boolean,             // Lighting at night
    "cctv": boolean,                 // Security cameras
    "real_time_display": boolean,    // Electronic display
    "ticket_machine": boolean,       // Ticket vending machine
    "restrooms": boolean,            // Toilet facilities
    "parking": {                     // Parking facilities
      "car_spaces": number,
      "motorcycle_spaces": number,
      "bicycle_parking": boolean
    },
    "retail": [                      // Shops/services
      {
        "type": "string",            // cafe|kiosk|atm|pharmacy
        "name": "string"
      }
    ]
  },
  
  "accessibility": {                 // Accessibility features (OPTIONAL)
    "wheelchair_accessible": boolean,
    "tactile_paving": boolean,       // Tactile ground indicators
    "elevator": boolean,             // Elevator access
    "escalator": boolean,            // Escalator access
    "ramp": boolean,                 // Ramp access
    "audio_announcements": boolean,  // Audio assistance
    "braille_signage": boolean,      // Braille signs
    "assistance_available": boolean  // Staff assistance
  },
  
  "nearby_landmarks": [              // Nearby points of interest
    {
      "name": "string",
      "name_urdu": "string",
      "type": "string",              // hospital|school|mall|park|mosque|etc
      "distance_meters": number,
      "bearing_degrees": number      // Direction from stop (0-360)
    }
  ],
  
  "transfers": [                     // Transfer connections (OPTIONAL)
    {
      "to_stop_id": "string",        // Connected stop
      "transfer_type": "string",     // walking|covered|elevator|escalator
      "transfer_time_minutes": number,
      "distance_meters": number,
      "barrier_free": boolean
    }
  ],
  
  "routes": ["string"],              // Routes serving this stop (REQUIRED)
  
  "schedule": {                      // Stop-specific schedule (OPTIONAL)
    "first_arrival": "HH:MM",        // First service of the day
    "last_departure": "HH:MM",       // Last service of the day
    "specific_times": [              // For non-frequent services
      {
        "route_id": "string",
        "direction": "forward|backward",
        "times": ["HH:MM"]           // Departure times
      }
    ]
  },
  
  "metadata": {                      // Metadata (REQUIRED)
    "added_by": "string",
    "added_date": "YYYY-MM-DD",
    "last_updated": "YYYY-MM-DD",
    "verified": boolean,
    "verification_date": "YYYY-MM-DD",
    "photos": ["string"],            // Photo URLs
    "street_view_url": "string",     // Google Street View link
    "notes": "string",
    "version": "string"
  }
}
```

### 3. Schedules (`schedule-[route-id].json`)

Detailed timing information for routes.

```json
{
  "route_id": "string",              // Route reference (REQUIRED)
  "schedule_type": "string",         // frequency|timetable (REQUIRED)
  "effective_date": "YYYY-MM-DD",    // When schedule starts (REQUIRED)
  "expiry_date": "YYYY-MM-DD",       // When schedule ends (OPTIONAL)
  
  "frequency_based": {               // For high-frequency services
    "weekday": {
      "periods": [
        {
          "start_time": "HH:MM",
          "end_time": "HH:MM",
          "frequency_minutes": number
        }
      ]
    },
    "weekend": {
      "periods": []                  // Same structure as weekday
    }
  },
  
  "timetable_based": {               // For scheduled services
    "weekday": {
      "trips": [
        {
          "trip_id": "string",
          "direction": "forward|backward",
          "stops": [
            {
              "stop_id": "string",
              "arrival_time": "HH:MM",
              "departure_time": "HH:MM",
              "stop_sequence": number
            }
          ]
        }
      ]
    },
    "weekend": {
      "trips": []                    // Same structure
    }
  },
  
  "special_schedules": [             // Holiday schedules (OPTIONAL)
    {
      "name": "string",              // e.g., "Eid-ul-Fitr"
      "dates": ["YYYY-MM-DD"],
      "schedule": {}                 // Same as timetable_based
    }
  ]
}
```

## Reference Lists

### Route Types
- `bus` - Regular bus service
- `metro` - Metro/subway rail
- `brt` - Bus Rapid Transit
- `tram` - Tram/light rail
- `ferry` - Water transport
- `cable_car` - Cable car/gondola
- `funicular` - Funicular railway
- `minibus` - Minibus/van service
- `shuttle` - Shuttle service
- `feeder` - Feeder service
- `express` - Express/limited-stop service
- `airport` - Airport connector

### Stop Types
- `stop` - Regular bus stop
- `station` - Metro/train station
- `interchange` - Transfer hub
- `terminal` - Route terminus
- `platform` - Specific platform
- `entrance` - Station entrance

### Vehicle Types
- `standard_bus` - 40-60 capacity bus
- `articulated_bus` - Bendy bus
- `double_decker` - Double-decker bus
- `minibus` - 12-30 capacity
- `metro_train` - Metro train
- `tram` - Tram vehicle
- `brt_vehicle` - BRT-specific vehicle

### City Codes
- `islamabad` - Islamabad Capital Territory
- `rawalpindi` - Rawalpindi
- `lahore` - Lahore
- `karachi` - Karachi
- `peshawar` - Peshawar
- `quetta` - Quetta
- `multan` - Multan
- `faisalabad` - Faisalabad

## Naming Conventions

### Route IDs
Format: `[CITY]-[TYPE]-[NUMBER]`
- Examples: `ISB-FR-01`, `LHR-METRO-OL`, `KHI-BRT-GREEN`

### Stop IDs
Format: `[CITY]-STOP-[NUMBER]`
- Examples: `ISB-STOP-0001`, `LHR-STOP-9999`

### Trip IDs
Format: `[ROUTE_ID]-[DIRECTION]-[TIME]`
- Examples: `ISB-FR-01-FWD-0600`, `LHR-METRO-OL-BWD-1830`

## Coordinate Systems

- **Format**: Decimal degrees (WGS84)
- **Precision**: 6 decimal places (±0.11m accuracy)
- **Range**: 
  - Latitude: 24° to 37° (Pakistan extent)
  - Longitude: 61° to 77° (Pakistan extent)

## Data Validation

### Required Validations
1. JSON syntax validation
2. Schema compliance
3. Coordinate bounds checking
4. ID uniqueness
5. Cross-reference integrity (stop IDs in routes exist)
6. Time format validation (HH:MM, 24-hour)
7. Date format validation (ISO 8601)

### Recommended Validations
1. Duplicate stop detection (same coordinates)
2. Route geometry validation
3. Schedule consistency checking
4. Fare logic validation

## File Organization

```
data/
├── cities/
│   └── islamabad/
│       ├── routes/
│       │   ├── route-ISB-FR-01.json
│       │   ├── route-ISB-FR-02.json
│       │   └── ...
│       ├── stops/
│       │   ├── stop-ISB-STOP-0001.json
│       │   ├── stop-ISB-STOP-0002.json
│       │   └── ...
│       ├── schedules/
│       │   ├── schedule-ISB-FR-01.json
│       │   └── ...
│       ├── photos/
│       │   ├── ISB-STOP-0001-front.jpg
│       │   └── ...
│       └── city-metadata.json
└── schema/
    ├── route-schema.json
    ├── stop-schema.json
    └── schedule-schema.json
```

## Version History

- **v2.0** (2026-02-15): Full schema with realtime and accessibility
- **v1.0** (2025-01-01): Initial schema release

---

For examples and implementation guides, see [EXAMPLES.md](EXAMPLES.md)
