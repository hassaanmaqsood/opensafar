# OpenSafar Refined Tag Schema v3.0

## 🎯 Balance: Flexibility + Structure

Tags are flexible, BUT some things are essential for navigation. This guide defines what's required vs. what's optional.

---

## 📋 Required vs. Optional

### Route Level

#### ✅ REQUIRED (Must Have)
```json
{
  "id": "ISB-FR-25",           // Unique identifier
  "name": "G-13 to F-9 Park",  // Human-readable name
  "stops": []                   // Ordered list of stops
}
```

#### 🎨 RECOMMENDED (Should Have)
```json
{
  "tags": {
    "city": "islamabad",        // For city filtering
    "operator": "cda"            // Who runs it
  }
}
```

#### 💡 OPTIONAL (Nice to Have)
```json
{
  "tags": {
    "service": {...},
    "features": [...],
    // anything else!
  }
}
```

---

### Stop Level

#### ✅ REQUIRED (Must Have)
```json
{
  "name": "G-13 Markaz",       // Stop name
  "location": {
    "lat": 33.653,             // Latitude (required for navigation)
    "lng": 73.033              // Longitude (required for navigation)
  }
}
```

#### 🎨 RECOMMENDED (Should Have)
```json
{
  "sequence": 1,               // Position in route
  "time": "0 min"              // Time from first stop
}
```

#### 💡 OPTIONAL (Nice to Have)
```json
{
  "tags": {
    "amenities": [...],
    "nearby": [...],
    // anything else!
  }
}
```

---

## 🔄 Smart Directional System

### Problem You Identified
Writing: `a→b→c→d→c→b→a` doubles the work!

### Smart Solution: Bidirectional by Default

#### Define Once (Forward Direction)
```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "bidirectional": true,  // DEFAULT: true (most routes go both ways)
  "stops": [
    {"name": "G-13 Markaz", "location": {"lat": 33.653, "lng": 73.033}},
    {"name": "G-11 Markaz", "location": {"lat": 33.657, "lng": 73.025}},
    {"name": "G-10 Markaz", "location": {"lat": 33.669, "lng": 73.028}},
    {"name": "F-9 Park", "location": {"lat": 33.714, "lng": 73.054}}
  ]
}
```

**System automatically generates**:
- Forward: G-13 → G-11 → G-10 → F-9
- Backward: F-9 → G-10 → G-11 → G-13

**No extra work needed!** ✨

---

#### Override When Routes Differ

Only specify both directions when the return path is different:

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park (Different Return)",
  "bidirectional": false,  // Routes differ, specify both
  
  "directions": {
    "forward": {
      "name": "To F-9 Park",
      "stops": [
        {"name": "G-13 Markaz", "location": {"lat": 33.653, "lng": 73.033}},
        {"name": "Via Jinnah Avenue", "location": {"lat": 33.660, "lng": 73.030}},
        {"name": "F-9 Park", "location": {"lat": 33.714, "lng": 73.054}}
      ]
    },
    "backward": {
      "name": "To G-13 Markaz",
      "stops": [
        {"name": "F-9 Park", "location": {"lat": 33.714, "lng": 73.054}},
        {"name": "Via Kashmir Highway", "location": {"lat": 33.700, "lng": 73.040}},
        {"name": "G-13 Markaz", "location": {"lat": 33.653, "lng": 73.033}}
      ]
    }
  }
}
```

---

#### Circular Routes (Loop)

For routes that end where they start:

```json
{
  "id": "ISB-CIRCULAR-01",
  "name": "Blue Area Circular",
  "circular": true,  // It's a loop
  "stops": [
    {"name": "Zero Point", "location": {"lat": 33.693, "lng": 73.064}},
    {"name": "Jinnah Avenue", "location": {"lat": 33.710, "lng": 73.070}},
    {"name": "Constitution Avenue", "location": {"lat": 33.720, "lng": 73.080}},
    {"name": "Kashmir Highway", "location": {"lat": 33.705, "lng": 73.075}},
    {"name": "Zero Point", "location": {"lat": 33.693, "lng": 73.064}}  // Back to start
  ]
}
```

---

## 📐 Tag Syntax Standards

### 1. Simple Tags (Flags)
Boolean attributes - just the tag name:
```json
"tags": ["ac", "wifi", "wheelchair", "24/7", "express"]
```

**Format**: `lowercase-with-hyphens`

### 2. Key-Value Tags
Tags with specific values:
```json
"tags": ["fare:20", "frequency:15min", "capacity:50"]
```

**Format**: `key:value`
- Key: lowercase, no spaces
- Value: alphanumeric, can include units
- Separator: colon `:`

**Examples**:
- `fare:20`, `fare:pkr-20`, `fare:20-30`
- `frequency:15min`, `frequency:10-20min`
- `capacity:50`, `speed:60kmh`

### 3. Namespaced Tags
Organized with prefixes:
```json
"tags": [
  "city:islamabad",
  "operator:cda",
  "type:metro",
  "feature:ac",
  "accessibility:wheelchair"
]
```

**Format**: `namespace:value`

### 4. Nested Tags (Objects)
For complex, related data:
```json
"tags": {
  "service": {
    "frequency": "15min",
    "hours": "6am-10pm",
    "fare": "pkr-20"
  },
  "vehicle": {
    "type": "bus",
    "capacity": 50,
    "features": ["ac", "wifi"]
  }
}
```

---

## 🏷️ Standard Tag Registry

### Core Tags (Always Use These)

#### Location Tags
```json
"city": "islamabad" | "lahore" | "karachi" | "rawalpindi" | "peshawar" | "quetta"
"province": "punjab" | "sindh" | "kpk" | "balochistan" | "icT" | "gb" | "ajk"
```

#### Operator Tags
```json
"operator": "cda" | "pmta" | "cmta" | "brt-peshawar" | "private"
```

#### Type Tags
```json
"type": "bus" | "metro" | "brt" | "minibus" | "coaster" | "wagon" | "van"
```

#### Service Pattern Tags
```json
"pattern": "local" | "express" | "limited-stop" | "rapid" | "shuttle"
```

#### Time Tags
```json
"schedule": "24/7" | "weekdays" | "weekends" | "peak-only" | "off-peak"
```

---

### Feature Tags (Common Amenities)

#### Vehicle Features
```json
["ac", "wifi", "usb-charging", "lcd-tv", "radio", "cctv", "gps"]
```

#### Accessibility Features
```json
["wheelchair", "low-floor", "ramp", "audio-announce", "visual-display", "braille"]
```

#### Passenger Features
```json
["seating-all", "standing-room", "luggage-space", "bicycle-rack"]
```

---

### Service Tags (Frequency & Fare)

#### Frequency Pattern
```json
"frequency:5min"       // Every 5 minutes
"frequency:5-10min"    // Between 5-10 minutes
"frequency:peak-5min"  // 5 min during peak
"frequency:variable"   // Irregular schedule
```

#### Fare Pattern
```json
"fare:20"              // 20 rupees
"fare:20-30"           // 20-30 rupees (distance-based)
"fare:pkr-20"          // Explicit currency
"fare:free"            // Free service
```

---

### Quality Tags (Data Status)

```json
["verified", "official-data", "field-survey", "community-verified", 
 "needs-update", "incomplete", "disputed"]
```

---

## 📍 Stop Tags (Required Structure)

### Minimal Stop
```json
{
  "name": "G-13 Markaz",
  "location": {
    "lat": 33.653,
    "lng": 73.033
  }
}
```

### Standard Stop
```json
{
  "name": "G-13 Markaz",
  "location": {
    "lat": 33.653,
    "lng": 73.033
  },
  "sequence": 1,
  "time": "0 min",
  "tags": {
    "amenities": ["shelter", "seating", "lighting"],
    "nearby": ["g13-market", "post-office"]
  }
}
```

### Complete Stop
```json
{
  "name": "G-13 Markaz",
  "name_urdu": "جی-13 مرکز",
  "code": "ISB-G13-01",
  
  "location": {
    "lat": 33.653,
    "lng": 73.033,
    "accuracy": "5m"
  },
  
  "sequence": 1,
  "time": "0 min",
  "distance": "0 km",
  
  "tags": {
    "amenities": {
      "shelter": true,
      "seating": true,
      "lighting": true,
      "restrooms": false,
      "ticket-booth": false
    },
    "accessibility": ["wheelchair", "tactile-paving"],
    "nearby": [
      {"name": "G-13 Market", "distance": "50m", "type": "shopping"},
      {"name": "Post Office", "distance": "100m", "type": "service"}
    ],
    "transfer": ["ISB-FR-10", "ISB-FR-15"]  // Other routes at this stop
  }
}
```

---

## 🔍 Search Patterns

### By Fixed Tags (Fast)
```javascript
// Find all routes in Islamabad
routes.filter(r => r.tags.city === "islamabad")

// Find all metro routes
routes.filter(r => r.tags.type === "metro")

// Find CDA operated routes
routes.filter(r => r.tags.operator === "cda")
```

### By Feature Tags (Flexible)
```javascript
// Find AC routes
routes.filter(r => 
  (Array.isArray(r.tags) && r.tags.includes("ac")) ||
  (r.tags.vehicle?.features?.includes("ac"))
)

// Find wheelchair accessible
routes.filter(r => 
  r.tags.includes("wheelchair") ||
  r.tags.accessibility?.includes("wheelchair")
)
```

### By Value Tags (Parsed)
```javascript
// Find routes under Rs. 25
routes.filter(r => {
  const fareTag = r.tags.find(t => t.startsWith("fare:"))
  if (!fareTag) return false
  const fare = parseInt(fareTag.split(":")[1])
  return fare < 25
})

// Find high-frequency routes (< 10 min)
routes.filter(r => {
  const freqTag = r.tags.find(t => t.startsWith("frequency:"))
  if (!freqTag) return false
  const minutes = parseInt(freqTag.split(":")[1])
  return minutes < 10
})
```

---

## 📊 Complete Example: Real Route

```json
{
  "id": "LHR-METRO-OL",
  "name": "Orange Line Metro",
  "name_urdu": "اورنج لائن میٹرو",
  
  "bidirectional": true,
  
  "tags": {
    "city": "lahore",
    "province": "punjab",
    "operator": "pmta",
    "type": "metro",
    "pattern": "rapid",
    
    "service": {
      "frequency": "peak:5min off-peak:10min",
      "hours": "6:15am-10pm",
      "days": "everyday",
      "fare": {
        "adult": "pkr-40",
        "student": "pkr-20",
        "senior": "pkr-20",
        "disabled": "free"
      }
    },
    
    "vehicle": {
      "type": "metro-train",
      "capacity": 200,
      "features": ["ac", "wifi", "usb-charging", "cctv", "gps"],
      "count": 27
    },
    
    "accessibility": ["wheelchair", "elevator", "escalator", "audio-announce", 
                      "visual-display", "braille", "tactile-paving"],
    
    "realtime": ["live-tracking", "eta", "crowding-info", "service-alerts"],
    
    "quality": ["verified", "official-data"]
  },
  
  "stops": [
    {
      "name": "Ali Town",
      "name_urdu": "علی ٹاؤن",
      "code": "LHR-OL-01",
      
      "location": {
        "lat": 31.5204,
        "lng": 74.3587
      },
      
      "sequence": 1,
      "time": "0 min",
      "distance": "0 km",
      
      "tags": {
        "amenities": {
          "elevator": true,
          "escalator": true,
          "restrooms": true,
          "parking": true,
          "ticket-machine": true,
          "help-desk": true
        },
        "accessibility": ["wheelchair", "audio-announce", "tactile-paving"],
        "nearby": [
          {"name": "Ali Town Market", "distance": "100m", "type": "shopping"},
          {"name": "Allied Hospital", "distance": "500m", "type": "hospital"}
        ]
      }
    },
    {
      "name": "Lakshmi Chowk",
      "name_urdu": "لکشمی چوک",
      "code": "LHR-OL-02",
      
      "location": {
        "lat": 31.5500,
        "lng": 74.3400
      },
      
      "sequence": 2,
      "time": "5 min",
      "distance": "3.2 km",
      
      "tags": {
        "amenities": {
          "elevator": true,
          "escalator": true,
          "ticket-machine": true
        },
        "accessibility": ["wheelchair"],
        "nearby": [
          {"name": "Lakshmi Market", "distance": "50m", "type": "shopping"}
        ],
        "transfer": ["LHR-BUS-12", "LHR-BUS-25"]
      }
    },
    {
      "name": "Dera Gujjran",
      "name_urdu": "ڈیرہ گجراں",
      "code": "LHR-OL-26",
      
      "location": {
        "lat": 31.5897,
        "lng": 74.2134
      },
      
      "sequence": 26,
      "time": "42 min",
      "distance": "27.1 km",
      
      "tags": {
        "amenities": {
          "elevator": true,
          "escalator": true,
          "parking": true
        },
        "accessibility": ["wheelchair"]
      }
    }
  ],
  
  "notes": "Pakistan's first metro train. Very crowded 8-10 AM and 5-7 PM.",
  
  "metadata": {
    "added_by": "sara_malik",
    "date_added": "2026-02-15",
    "last_updated": "2026-02-15",
    "verified": true,
    "verification_date": "2026-02-14",
    "source": "PMA Official Data"
  }
}
```

---

## ✅ Validation Rules

### Required Field Checks
```javascript
// Route validation
function validateRoute(route) {
  if (!route.id) return "Missing: route.id"
  if (!route.name) return "Missing: route.name"
  if (!route.stops || route.stops.length < 2) return "Need at least 2 stops"
  
  // Validate each stop
  for (let stop of route.stops) {
    if (!stop.name) return `Stop missing name`
    if (!stop.location?.lat) return `Stop ${stop.name} missing latitude`
    if (!stop.location?.lng) return `Stop ${stop.name} missing longitude`
  }
  
  return "Valid"
}
```

### Tag Syntax Checks
```javascript
function validateTagSyntax(tags) {
  if (Array.isArray(tags)) {
    // Check simple tags
    for (let tag of tags) {
      if (tag.includes(" ")) return `Tag "${tag}" has spaces (use hyphens)`
      if (tag !== tag.toLowerCase()) return `Tag "${tag}" not lowercase`
    }
  }
  return "Valid"
}
```

### Coordinate Checks
```javascript
function validateCoordinates(lat, lng) {
  // Pakistan bounds: 24° to 37° N, 61° to 77° E
  if (lat < 24 || lat > 37) return "Latitude outside Pakistan"
  if (lng < 61 || lng > 77) return "Longitude outside Pakistan"
  return "Valid"
}
```

---

## 🎯 Best Practices Summary

### DO ✅
1. **Always provide**: `id`, `name`, stop `location`
2. **Use standard tags**: Check registry first
3. **Be consistent**: Same spelling everywhere
4. **Default bidirectional**: Let system handle reverse
5. **Use lowercase**: All tags lowercase
6. **Use hyphens**: `multi-word-tags`
7. **Follow syntax**: `key:value` for values

### DON'T ❌
1. **Don't omit required**: `location` is essential
2. **Don't use spaces**: `my tag` → `my-tag`
3. **Don't use uppercase**: `AC` → `ac`
4. **Don't specify reverse**: Unless different route
5. **Don't duplicate data**: Use bidirectional
6. **Don't be cryptic**: `wc` → `wheelchair`

---

## 📚 Quick Reference Card

```json
{
  // REQUIRED ✅
  "id": "unique-id",
  "name": "Route Name",
  "stops": [
    {
      "name": "Stop Name",
      "location": {"lat": 33.0, "lng": 73.0}
    }
  ],
  
  // RECOMMENDED 🎯
  "bidirectional": true,  // or false if routes differ
  "tags": {
    "city": "islamabad",
    "operator": "cda",
    "type": "bus"
  },
  
  // OPTIONAL 💡
  "tags": {
    "service": {...},
    "features": [...],
    // anything you want!
  }
}
```

---

## 🔄 Migration from Previous Versions

All previous formats automatically convert:

### Simple Schema → Refined Tags
```json
// Before
{"frequency": "20 minutes", "fare": "Rs. 20"}

// Auto-converts to
{"tags": {"frequency": "20min", "fare": "pkr-20"}}
```

### Old Tags → Standardized
```json
// Before
{"tags": ["Air Conditioning", "Wi-Fi"]}

// Auto-converts to
{"tags": ["ac", "wifi"]}
```

---

**Perfect balance: Structure where needed, flexibility everywhere else!** 🎯
