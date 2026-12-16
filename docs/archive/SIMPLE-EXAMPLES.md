# OpenSafar Simple Schema Examples

Real-world examples showing how easy it is to contribute!

---

## Example 1: Absolute Minimum (Beginner)

**Scenario**: You know a route but don't have GPS coordinates yet.

```json
{
  "id": "ISB-FR-16",
  "name": "I-8 to Zero Point",
  "stops": [
    "I-8 Markaz",
    "G-9 Markaz",
    "G-7 Markaz",
    "Zero Point"
  ]
}
```

**Time to create**: 2 minutes
**What happens**: Others can add coordinates later. Your contribution is valuable!

---

## Example 2: With Coordinates (Standard)

**Scenario**: You visited each stop and got GPS coordinates.

```json
{
  "id": "ISB-FR-16",
  "name": "I-8 to Zero Point",
  "city": "islamabad",
  "operator": "CDA",
  
  "frequency": "Every 15 minutes",
  "hours": "6:00 AM - 10:00 PM",
  "fare": "Rs. 20",
  
  "stops": [
    {
      "name": "I-8 Markaz",
      "lat": 33.662,
      "lng": 73.065
    },
    {
      "name": "G-9 Markaz",
      "lat": 33.682,
      "lng": 73.040
    },
    {
      "name": "G-7 Markaz",
      "lat": 33.706,
      "lng": 73.055
    },
    {
      "name": "Zero Point",
      "lat": 33.693,
      "lng": 73.064
    }
  ]
}
```

**Time to create**: 15 minutes
**This is perfect!** You've provided everything commuters need.

---

## Example 3: Metro Line (Full Details)

**Scenario**: Official metro route with all information available.

```json
{
  "id": "LHR-METRO-OL",
  "name": "Orange Line Metro",
  "name_urdu": "اورنج لائن میٹرو",
  "city": "lahore",
  "operator": "Punjab Masstransit Authority",
  "type": "metro",
  
  "frequency": "Every 5 minutes during peak, 10 minutes off-peak",
  "hours": "6:15 AM - 10:00 PM",
  "weekend_hours": "7:00 AM - 10:00 PM",
  "fare": "Rs. 40 (Rs. 20 for students)",
  
  "vehicle": {
    "type": "Metro train",
    "features": ["AC", "Wheelchair accessible", "USB charging"],
    "capacity": 200
  },
  
  "accessible": true,
  "features": ["Real-time tracking", "Electronic displays", "Audio announcements"],
  
  "stops": [
    {
      "name": "Ali Town",
      "name_urdu": "علی ٹاؤن",
      "lat": 31.5204,
      "lng": 74.3587,
      "time": "0 min",
      "amenities": ["elevators", "escalators", "restrooms", "parking"]
    },
    {
      "name": "Thokar Niaz Baig",
      "name_urdu": "ٹھوکر نیاز بیگ",
      "lat": 31.4504,
      "lng": 74.2897,
      "time": "15 min",
      "amenities": ["elevators", "escalators", "restrooms"]
    },
    {
      "name": "Dera Gujjran",
      "name_urdu": "ڈیرہ گجراں",
      "lat": 31.5897,
      "lng": 74.2134,
      "time": "27 min",
      "amenities": ["elevators", "escalators", "parking"]
    }
  ],
  
  "notes": "Very crowded 8-10 AM and 5-7 PM. Trains run every 3 minutes during rush hour.",
  
  "metadata": {
    "added_by": "sara_malik",
    "date_added": "2026-02-15",
    "verified": true,
    "source": "PMA Official Website"
  }
}
```

**Time to create**: 30 minutes
**Result**: Complete, professional transit data!

---

## Example 4: BRT Route (Real-World)

**Scenario**: Karachi BRT Red Line

```json
{
  "id": "KHI-BRT-RED",
  "name": "Red Line BRT",
  "name_urdu": "ریڈ لائن بی آر ٹی",
  "city": "karachi",
  "operator": "Sindh Mass Transit Authority",
  "type": "brt",
  
  "frequency": "Every 8 minutes",
  "hours": "6:00 AM - 11:00 PM",
  "fare": "Rs. 30 (Rs. 15 for students)",
  
  "vehicle": {
    "type": "Articulated bus",
    "features": ["AC", "Dedicated lane", "Electronic displays"],
    "capacity": 150
  },
  
  "accessible": true,
  
  "stops": [
    {
      "name": "Numaish Chowrangi",
      "name_urdu": "نمائش چورنگی",
      "lat": 24.878,
      "lng": 67.028,
      "time": "0 min"
    },
    {
      "name": "Model Colony",
      "name_urdu": "ماڈل کالونی",
      "lat": 24.894,
      "lng": 67.089,
      "time": "12 min"
    }
  ],
  
  "notes": "Express service. Only stops at designated BRT stations."
}
```

---

## Example 5: Minibus Route (Informal)

**Scenario**: Local minibus service with flexible timings

```json
{
  "id": "PSH-MB-01",
  "name": "University Road to Saddar",
  "city": "peshawar",
  "operator": "Private operators",
  "type": "minibus",
  
  "frequency": "When full (usually 10-15 minutes)",
  "hours": "6:00 AM - 9:00 PM",
  "fare": "Rs. 15-25 depending on distance",
  
  "vehicle": "Standard minibus (12-15 seats)",
  
  "stops": [
    "University Road",
    "Hayatabad",
    "Board Chowk",
    "Saddar"
  ],
  
  "notes": "Route may vary. Tell driver your destination. Pay when you exit."
}
```

**Time to create**: 10 minutes
**Note**: Even informal routes are valuable to document!

---

## Example 6: Weekend Special Route

**Scenario**: Tourist route that only runs on weekends

```json
{
  "id": "ISB-ST-01",
  "name": "PIMS to Daman-e-Koh (Weekend Only)",
  "name_urdu": "پمز سے دمن کوہ (ویک اینڈ)",
  "city": "islamabad",
  "operator": "CDA",
  "type": "tourist",
  
  "frequency": "Every hour",
  "hours": "8:00 AM - 6:00 PM (Saturdays and Sundays only)",
  "fare": "Rs. 30",
  
  "vehicle": "Tourist bus with large windows",
  
  "stops": [
    {
      "name": "PIMS Hospital",
      "lat": 33.70283,
      "lng": 73.05329,
      "time": "0 min"
    },
    {
      "name": "Trail 3 Parking",
      "lat": 33.738,
      "lng": 73.085,
      "time": "15 min"
    },
    {
      "name": "Daman-e-Koh Viewpoint",
      "lat": 33.739,
      "lng": 73.090,
      "time": "25 min"
    }
  ],
  
  "notes": "Beautiful scenic route! Bring camera. Very crowded on public holidays."
}
```

---

## Example 7: Express Route (Limited Stops)

**Scenario**: Express service that skips some stops

```json
{
  "id": "ISB-EX-01",
  "name": "Airport Express",
  "city": "islamabad",
  "operator": "CMTA",
  "type": "express",
  
  "frequency": "Every 30 minutes",
  "hours": "5:00 AM - 11:00 PM",
  "fare": "Rs. 50",
  
  "vehicle": {
    "type": "Express bus",
    "features": ["AC", "Luggage space", "WiFi"],
    "capacity": 40
  },
  
  "stops": [
    {
      "name": "Zero Point",
      "lat": 33.693,
      "lng": 73.064,
      "time": "0 min"
    },
    {
      "name": "Faizabad",
      "lat": 33.671,
      "lng": 73.066,
      "time": "10 min"
    },
    {
      "name": "Islamabad International Airport",
      "lat": 33.549,
      "lng": 72.826,
      "time": "35 min"
    }
  ],
  
  "notes": "Non-stop between listed stations. Perfect for airport travelers."
}
```

---

## Example 8: Starting Simple, Then Enhancing

### Version 1 (Day 1) - Minimal
```json
{
  "id": "MUL-01",
  "name": "City Center to Cantt",
  "stops": [
    "City Center",
    "Gulgasht",
    "Cantt Station"
  ]
}
```

### Version 2 (Day 3) - Added coordinates
```json
{
  "id": "MUL-01",
  "name": "City Center to Cantt",
  "city": "multan",
  
  "stops": [
    {
      "name": "City Center",
      "lat": 30.197,
      "lng": 71.476
    },
    {
      "name": "Gulgasht",
      "lat": 30.207,
      "lng": 71.491
    },
    {
      "name": "Cantt Station",
      "lat": 30.215,
      "lng": 71.501
    }
  ]
}
```

### Version 3 (Week 2) - Full details
```json
{
  "id": "MUL-01",
  "name": "City Center to Cantt",
  "city": "multan",
  "operator": "Multan Metro",
  
  "frequency": "Every 12 minutes",
  "hours": "6:00 AM - 10:00 PM",
  "fare": "Rs. 25",
  
  "vehicle": "Standard bus",
  
  "stops": [
    {
      "name": "City Center",
      "lat": 30.197,
      "lng": 71.476,
      "time": "0 min",
      "landmarks": ["Main Mall", "Clock Tower"]
    },
    {
      "name": "Gulgasht",
      "lat": 30.207,
      "lng": 71.491,
      "time": "8 min",
      "landmarks": ["Gulgasht Park"]
    },
    {
      "name": "Cantt Station",
      "lat": 30.215,
      "lng": 71.501,
      "time": "15 min",
      "landmarks": ["Railway Station"]
    }
  ],
  
  "notes": "Connects downtown with railway station",
  
  "metadata": {
    "added_by": "ahmed_multan",
    "date_added": "2026-02-10",
    "verified": true
  }
}
```

**This shows**: You can start minimal and enhance over time!

---

## 🎯 Key Takeaways

1. **Start with 3 fields**: id, name, stops
2. **Add coordinates when you can**: Makes navigation possible
3. **Plain English is fine**: "Every 20 minutes" beats complex codes
4. **Enhance gradually**: Perfect is the enemy of good
5. **Your contribution matters**: Even minimal data helps travelers!

---

## ✅ Quick Validation Checklist

Before submitting, check:
- [ ] JSON is valid (test at JSONLint.com)
- [ ] Route has unique ID
- [ ] Route has a name
- [ ] At least 2 stops listed
- [ ] Coordinates are in Pakistan (if provided)
- [ ] No special characters in JSON keys

That's it!

---

**Remember**: The best contribution is the one you actually make. Don't wait for perfect! 🚀
