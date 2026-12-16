# OpenSafar Schema Examples

This guide provides real-world examples of how to structure your data contributions.

## Example 1: Simple Bus Route

A basic feeder route with minimal information:

```json
{
  "route_id": "ISB-FR-25",
  "route_short_name": "FR-25",
  "route_long_name": "G-13 to F-9 Park",
  "city": "islamabad",
  "operator": "CDA",
  "type": "feeder",
  "status": "active",
  
  "frequency": {
    "weekday_minutes": 20,
    "weekend_minutes": 30
  },
  
  "service_hours": {
    "start": "06:00",
    "end": "22:00"
  },
  
  "stops": [
    {
      "stop_id": "ISB-STOP-2501",
      "sequence": 1,
      "arrival_offset_minutes": 0
    },
    {
      "stop_id": "ISB-STOP-2502",
      "sequence": 2,
      "arrival_offset_minutes": 5
    },
    {
      "stop_id": "ISB-STOP-2503",
      "sequence": 3,
      "arrival_offset_minutes": 12
    }
  ],
  
  "metadata": {
    "added_by": "ahmad_khan",
    "added_date": "2026-02-15",
    "last_updated": "2026-02-15",
    "verified": true,
    "source": "Field Survey",
    "version": "2.0"
  }
}
```

## Example 2: Metro Line with Full Details

A comprehensive metro route with all optional fields:

```json
{
  "route_id": "LHR-METRO-OL",
  "route_short_name": "Orange Line",
  "route_long_name": "Lahore Metro Orange Line",
  "route_name_urdu": "لاہور میٹرو اورنج لائن",
  "city": "lahore",
  "operator": "Punjab Masstransit Authority",
  "type": "metro",
  "status": "active",
  
  "frequency": {
    "weekday_minutes": 5,
    "weekend_minutes": 7,
    "peak_minutes": 3,
    "off_peak_minutes": 10
  },
  
  "service_hours": {
    "start": "06:15",
    "end": "22:00",
    "exceptions": [
      {
        "date": "2026-04-11",
        "type": "no_service",
        "note": "Eid-ul-Fitr - No service"
      }
    ]
  },
  
  "stops": [
    {
      "stop_id": "LHR-STOP-OL01",
      "sequence": 1,
      "arrival_offset_minutes": 0,
      "boarding_type": "regular",
      "wheelchair_boarding": true
    },
    {
      "stop_id": "LHR-STOP-OL02",
      "sequence": 2,
      "arrival_offset_minutes": 3,
      "boarding_type": "regular",
      "wheelchair_boarding": true
    }
  ],
  
  "direction": {
    "forward": {
      "direction_name": "Eastbound",
      "headsign": "Ali Town",
      "waypoints": [
        {
          "latitude": 31.5204,
          "longitude": 74.3587,
          "sequence": 1
        },
        {
          "latitude": 31.5234,
          "longitude": 74.3650,
          "sequence": 2
        }
      ]
    },
    "backward": {
      "direction_name": "Westbound",
      "headsign": "Dera Gujjran"
    },
    "circular": false
  },
  
  "fare": {
    "currency": "PKR",
    "base_fare": 40,
    "distance_based": false,
    "passes": [
      {
        "pass_type": "daily",
        "price": 200,
        "validity_days": 1
      },
      {
        "pass_type": "weekly",
        "price": 1000,
        "validity_days": 7
      },
      {
        "pass_type": "monthly",
        "price": 2500,
        "validity_days": 30
      }
    ],
    "discounts": [
      {
        "type": "student",
        "percentage": 50,
        "description": "Students with valid ID"
      },
      {
        "type": "senior",
        "percentage": 50,
        "description": "Seniors 60+ years"
      }
    ]
  },
  
  "vehicles": [
    {
      "type": "metro_train",
      "capacity": {
        "total": 200,
        "seated": 48,
        "wheelchair_spaces": 2
      },
      "features": {
        "ac": true,
        "wifi": false,
        "usb_charging": true,
        "bicycle_rack": false,
        "low_floor": true
      },
      "accessibility": {
        "wheelchair_accessible": true,
        "audio_announcements": true,
        "visual_announcements": true,
        "braille_signage": true
      },
      "fleet_size": 27,
      "average_age_years": 2
    }
  ],
  
  "realtime": {
    "tracking_available": true,
    "crowding_available": false,
    "api_endpoint": "https://api.punjabmasstransit.gov.pk/realtime/orange"
  },
  
  "metadata": {
    "added_by": "sara_malik",
    "added_date": "2026-01-20",
    "last_updated": "2026-02-15",
    "verified": true,
    "verification_date": "2026-02-10",
    "source": "PMA Official Website",
    "source_url": "https://punjabmasstransit.gov.pk",
    "photos": [
      "https://opensafar.org/photos/LHR-METRO-OL-train.jpg",
      "https://opensafar.org/photos/LHR-METRO-OL-station.jpg"
    ],
    "version": "2.0"
  }
}
```

## Example 3: Stop with Full Details

A comprehensive stop/station entry:

```json
{
  "stop_id": "ISB-STOP-0001",
  "stop_code": "PIMS-01",
  "stop_name": "PIMS Hospital Main Gate",
  "stop_name_urdu": "پمز ہسپتال مین گیٹ",
  "stop_name_alternate": ["Pakistan Institute of Medical Sciences", "PIMS"],
  "city": "islamabad",
  "type": "stop",
  
  "location": {
    "latitude": 33.70283,
    "longitude": 73.05329,
    "altitude_meters": 508,
    "accuracy_meters": 5,
    "location_type": "platform"
  },
  
  "address": {
    "street": "Park Road",
    "sector": "G-8",
    "area": "Sector G-8/3",
    "city": "Islamabad",
    "province": "Islamabad Capital Territory",
    "postal_code": "44000",
    "country": "Pakistan"
  },
  
  "amenities": {
    "shelter": true,
    "seating": true,
    "lighting": true,
    "cctv": true,
    "real_time_display": false,
    "ticket_machine": false,
    "restrooms": false,
    "parking": {
      "car_spaces": 0,
      "motorcycle_spaces": 5,
      "bicycle_parking": false
    },
    "retail": [
      {
        "type": "kiosk",
        "name": "Tea Stall"
      }
    ]
  },
  
  "accessibility": {
    "wheelchair_accessible": false,
    "tactile_paving": false,
    "elevator": false,
    "escalator": false,
    "ramp": false,
    "audio_announcements": false,
    "braille_signage": false,
    "assistance_available": true
  },
  
  "nearby_landmarks": [
    {
      "name": "PIMS Hospital",
      "name_urdu": "پمز ہسپتال",
      "type": "hospital",
      "distance_meters": 50,
      "bearing_degrees": 90
    },
    {
      "name": "Children Hospital",
      "name_urdu": "بچوں کا ہسپتال",
      "type": "hospital",
      "distance_meters": 200,
      "bearing_degrees": 180
    }
  ],
  
  "transfers": [
    {
      "to_stop_id": "ISB-STOP-0002",
      "transfer_type": "walking",
      "transfer_time_minutes": 3,
      "distance_meters": 150,
      "barrier_free": true
    }
  ],
  
  "routes": ["ISB-FR-03A", "ISB-FR-04", "ISB-FR-06", "ISB-METRO-ORANGE"],
  
  "schedule": {
    "first_arrival": "06:00",
    "last_departure": "22:30"
  },
  
  "metadata": {
    "added_by": "fatima_shah",
    "added_date": "2026-02-01",
    "last_updated": "2026-02-15",
    "verified": true,
    "verification_date": "2026-02-14",
    "photos": [
      "https://opensafar.org/photos/ISB-STOP-0001-front.jpg",
      "https://opensafar.org/photos/ISB-STOP-0001-shelter.jpg"
    ],
    "street_view_url": "https://goo.gl/maps/xyz",
    "notes": "Busy stop during hospital visiting hours (2-6 PM)",
    "version": "2.0"
  }
}
```

## Example 4: Detailed Schedule

A timetable-based schedule:

```json
{
  "route_id": "ISB-FR-03A",
  "schedule_type": "timetable",
  "effective_date": "2026-01-01",
  "expiry_date": "2026-06-30",
  
  "timetable_based": {
    "weekday": {
      "trips": [
        {
          "trip_id": "ISB-FR-03A-FWD-0600",
          "direction": "forward",
          "stops": [
            {
              "stop_id": "ISB-STOP-0001",
              "arrival_time": "06:00",
              "departure_time": "06:00",
              "stop_sequence": 1
            },
            {
              "stop_id": "ISB-STOP-0002",
              "arrival_time": "06:05",
              "departure_time": "06:06",
              "stop_sequence": 2
            },
            {
              "stop_id": "ISB-STOP-0003",
              "arrival_time": "06:15",
              "departure_time": "06:15",
              "stop_sequence": 3
            }
          ]
        },
        {
          "trip_id": "ISB-FR-03A-FWD-0620",
          "direction": "forward",
          "stops": [
            {
              "stop_id": "ISB-STOP-0001",
              "arrival_time": "06:20",
              "departure_time": "06:20",
              "stop_sequence": 1
            },
            {
              "stop_id": "ISB-STOP-0002",
              "arrival_time": "06:25",
              "departure_time": "06:26",
              "stop_sequence": 2
            },
            {
              "stop_id": "ISB-STOP-0003",
              "arrival_time": "06:35",
              "departure_time": "06:35",
              "stop_sequence": 3
            }
          ]
        }
      ]
    },
    "weekend": {
      "trips": [
        {
          "trip_id": "ISB-FR-03A-FWD-0700",
          "direction": "forward",
          "stops": []
        }
      ]
    }
  },
  
  "special_schedules": [
    {
      "name": "Eid-ul-Fitr",
      "dates": ["2026-04-11", "2026-04-12", "2026-04-13"],
      "schedule": {
        "trips": []
      }
    }
  ]
}
```

## Example 5: Frequency-Based Schedule

For high-frequency services:

```json
{
  "route_id": "LHR-METRO-OL",
  "schedule_type": "frequency",
  "effective_date": "2026-01-01",
  
  "frequency_based": {
    "weekday": {
      "periods": [
        {
          "start_time": "06:15",
          "end_time": "09:00",
          "frequency_minutes": 3
        },
        {
          "start_time": "09:00",
          "end_time": "16:00",
          "frequency_minutes": 7
        },
        {
          "start_time": "16:00",
          "end_time": "20:00",
          "frequency_minutes": 3
        },
        {
          "start_time": "20:00",
          "end_time": "22:00",
          "frequency_minutes": 10
        }
      ]
    },
    "weekend": {
      "periods": [
        {
          "start_time": "07:00",
          "end_time": "22:00",
          "frequency_minutes": 7
        }
      ]
    }
  }
}
```

## Example 6: Multi-Platform Station

A major interchange with multiple platforms:

```json
{
  "stop_id": "ISB-STOP-9999",
  "stop_name": "Golra Morh Metro Station",
  "stop_name_urdu": "گولڑا مور میٹرو سٹیشن",
  "city": "islamabad",
  "type": "station",
  
  "location": {
    "latitude": 33.608,
    "longitude": 72.969,
    "location_type": "station"
  },
  
  "platforms": [
    {
      "platform_id": "ISB-STOP-9999-P1",
      "platform_name": "Platform 1 - Orange Line Northbound",
      "routes": ["ISB-METRO-ORANGE"]
    },
    {
      "platform_id": "ISB-STOP-9999-P2",
      "platform_name": "Platform 2 - Orange Line Southbound",
      "routes": ["ISB-METRO-ORANGE"]
    },
    {
      "platform_id": "ISB-STOP-9999-B1",
      "platform_name": "Bus Bay 1 - Feeder Routes",
      "routes": ["ISB-FR-09", "ISB-FR-10", "ISB-FR-11"]
    }
  ],
  
  "amenities": {
    "shelter": true,
    "seating": true,
    "lighting": true,
    "cctv": true,
    "real_time_display": true,
    "ticket_machine": true,
    "restrooms": true,
    "parking": {
      "car_spaces": 50,
      "motorcycle_spaces": 100,
      "bicycle_parking": true
    },
    "retail": [
      {
        "type": "cafe",
        "name": "Coffee Shop"
      },
      {
        "type": "kiosk",
        "name": "Newsstand"
      },
      {
        "type": "atm",
        "name": "Bank ATM"
      }
    ]
  },
  
  "accessibility": {
    "wheelchair_accessible": true,
    "tactile_paving": true,
    "elevator": true,
    "escalator": true,
    "ramp": true,
    "audio_announcements": true,
    "braille_signage": true,
    "assistance_available": true
  },
  
  "routes": ["ISB-METRO-ORANGE", "ISB-FR-09", "ISB-FR-10", "ISB-FR-11", "ISB-FR-13"],
  
  "metadata": {
    "added_by": "ali_raza",
    "added_date": "2026-01-15",
    "verified": true,
    "version": "2.0"
  }
}
```

## Tips for Contributors

### 1. Start Simple
Begin with just required fields:
- Route/stop ID, name, location
- Basic frequency and service hours
- Metadata

### 2. Add Details Gradually
- First pass: Basic information
- Second pass: Amenities and features
- Third pass: Schedules and timetables
- Fourth pass: Photos and verification

### 3. Field Verification
When possible, visit the location to verify:
- GPS coordinates (use phone GPS)
- Stop amenities
- Service frequency
- Take photos

### 4. Use Tools
- Google Maps: For coordinates and landmarks
- JSONLint: Validate JSON syntax
- GPS apps: Record accurate coordinates
- Transit apps: Verify schedules

### 5. Document Sources
Always cite where you got the information:
- Official websites
- Printed schedules
- Field surveys
- Community reports

---

For more examples, see the `/examples` folder in the repository.
