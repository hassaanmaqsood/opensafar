# OpenSafar Tag-Based Schema

## 🏷️ Philosophy: Everything is a Tag

Tags are simple, flexible, and infinitely extensible. No rigid structure - just add tags!

---

## 🎯 Core Concept

Instead of strict fields, use **tags** to describe everything:
- Tags can be simple: `"ac"` or `"wifi"`
- Tags can have values: `"fare:20"` or `"frequency:15min"`
- Tags can be nested: Group related tags together
- Tags can be anything: Community defines them!

---

## 🚀 Level 1: Ultra Simple (3 minutes)

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "tags": ["islamabad", "cda", "bus"],
  "stops": ["G-13 Markaz", "F-9 Park"]
}
```

**Just add tags!** No rules, no structure.

---

## 📍 Level 2: With Coordinates (10 minutes)

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "tags": [
    "islamabad",
    "cda",
    "bus",
    "fare:20",
    "frequency:20min"
  ],
  "stops": [
    {
      "name": "G-13 Markaz",
      "tags": ["lat:33.653", "lng:73.033"]
    },
    {
      "name": "F-9 Park",
      "tags": ["lat:33.714", "lng:73.054"]
    }
  ]
}
```

**Tags with values!** Super readable.

---

## 🎨 Level 3: Nested Tags (15 minutes)

Group related tags for better organization:

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "tags": {
    "location": ["islamabad", "rawalpindi"],
    "operator": "cda",
    "service": {
      "frequency": "20 minutes",
      "hours": "6am-10pm",
      "fare": "pkr-20"
    },
    "vehicle": {
      "type": "bus",
      "features": ["ac", "wifi", "usb-charging"]
    },
    "accessibility": ["wheelchair", "low-floor"]
  },
  "stops": [
    {
      "name": "G-13 Markaz",
      "tags": {
        "location": {"lat": 33.653, "lng": 73.033},
        "amenities": ["shelter", "seating", "lighting"],
        "nearby": ["g13-market", "post-office"]
      }
    }
  ]
}
```

**Organized tags!** Group by category.

---

## 🌟 Complete Example: Real Route

```json
{
  "id": "LHR-METRO-OL",
  "name": "Orange Line Metro",
  "name_urdu": "اورنج لائن میٹرو",
  
  "tags": {
    "city": "lahore",
    "operator": "pmta",
    "type": ["metro", "rail", "rapid-transit"],
    
    "service": {
      "frequency": "5min peak / 10min off-peak",
      "hours": "6:15am-10pm",
      "days": ["everyday"],
      "fare": {
        "adult": "pkr-40",
        "student": "pkr-20",
        "senior": "pkr-20"
      }
    },
    
    "vehicle": {
      "type": "metro-train",
      "capacity": 200,
      "features": ["ac", "wifi", "usb-charging", "cctv"],
      "accessibility": ["wheelchair", "elevator", "audio-announce", "braille"]
    },
    
    "realtime": ["live-tracking", "crowding-info", "eta"],
    "quality": ["verified", "official-data"]
  },
  
  "stops": [
    {
      "name": "Ali Town",
      "name_urdu": "علی ٹاؤن",
      "tags": {
        "location": {"lat": 31.5204, "lng": 74.3587},
        "amenities": ["elevator", "escalator", "restrooms", "parking", "ticket-machine"],
        "accessibility": ["wheelchair", "tactile-paving", "audio-announce"],
        "nearby": ["ali-town-market", "hospital"],
        "transfer": []
      }
    },
    {
      "name": "Dera Gujjran", 
      "name_urdu": "ڈیرہ گجراں",
      "tags": {
        "location": {"lat": 31.5897, "lng": 74.2134},
        "amenities": ["elevator", "escalator", "parking"],
        "accessibility": ["wheelchair"],
        "nearby": ["dera-gujjran-market"]
      }
    }
  ],
  
  "notes": "Very crowded 8-10 AM and 5-7 PM. Best metro in Pakistan!"
}
```

---

## 🏷️ Common Tag Patterns

### Location Tags
```json
"tags": ["islamabad", "rawalpindi", "sector-g13"]
// or nested:
"tags": {
  "city": "islamabad",
  "area": "g-13",
  "sector": "markaz"
}
```

### Service Tags
```json
"tags": ["frequency:20min", "fare:20", "hours:6am-10pm"]
// or nested:
"tags": {
  "service": {
    "frequency": "20 minutes",
    "fare": "pkr-20",
    "hours": "6am-10pm"
  }
}
```

### Feature Tags
```json
"tags": ["ac", "wifi", "usb", "wheelchair", "low-floor"]
// or nested:
"tags": {
  "features": ["ac", "wifi", "usb"],
  "accessibility": ["wheelchair", "low-floor"]
}
```

### Vehicle Tags
```json
"tags": ["bus", "50-capacity", "ac-bus"]
// or nested:
"tags": {
  "vehicle": {
    "type": "bus",
    "capacity": 50,
    "features": ["ac"]
  }
}
```

### Stop Tags
```json
"tags": ["shelter", "seating", "lighting", "restrooms"]
// or nested:
"tags": {
  "amenities": ["shelter", "seating"],
  "services": ["restrooms", "ticket-booth"]
}
```

---

## 🎨 Tag Naming Conventions

### Simple Tags (Flags)
Single word tags for yes/no attributes:
- `"ac"` - Has air conditioning
- `"wifi"` - Has WiFi
- `"wheelchair"` - Wheelchair accessible
- `"verified"` - Data is verified

### Value Tags (Key:Value)
Tags with specific values:
- `"fare:20"` - Fare is 20 rupees
- `"frequency:15min"` - Runs every 15 minutes
- `"capacity:50"` - Capacity of 50 passengers
- `"lat:33.7028"` - Latitude coordinate

### Namespaced Tags
Use prefixes for organization:
- `"city:islamabad"` - City tag
- `"operator:cda"` - Operator tag
- `"type:metro"` - Type tag
- `"feature:ac"` - Feature tag

### Nested Tags (Objects)
Group related tags:
```json
"service": {
  "frequency": "20min",
  "hours": "6am-10pm"
}
```

---

## 🔍 Tag Search & Filtering

Tags make searching super easy!

### Find all AC routes:
```javascript
routes.filter(r => r.tags.includes("ac"))
// or
routes.filter(r => r.tags.features?.includes("ac"))
```

### Find routes by fare:
```javascript
routes.filter(r => r.tags.includes("fare:20"))
// or
routes.filter(r => r.tags.service?.fare === "pkr-20")
```

### Find wheelchair accessible routes:
```javascript
routes.filter(r => r.tags.includes("wheelchair"))
// or  
routes.filter(r => r.tags.accessibility?.includes("wheelchair"))
```

### Find routes in Islamabad:
```javascript
routes.filter(r => r.tags.includes("islamabad"))
// or
routes.filter(r => r.tags.city === "islamabad")
```

---

## 🌐 Community-Defined Tags

**Anyone can create new tags!** The community decides what's useful.

### Standard Tags (Recommended)
Common tags everyone uses:
- `"ac"`, `"wifi"`, `"wheelchair"`
- `"frequency:Xmin"`, `"fare:X"`
- `"bus"`, `"metro"`, `"brt"`

### Custom Tags (Your Innovation!)
Create tags for your needs:
- `"ramadan-schedule"` - Special Ramadan timings
- `"student-discount"` - Student discount available
- `"scenic-route"` - Scenic/tourist route
- `"rush-hour-express"` - Express during rush hour
- `"night-service"` - Operates at night
- `"festival-special"` - Special festival service

### Local Tags (City-Specific)
Tags unique to your city:
- `"dhaba-stop"` - Stops near dhabas
- `"bazaar-route"` - Goes through bazaars
- `"mall-route"` - Connects malls
- `"hospital-route"` - Serves hospitals
- `"university-shuttle"` - University service

---

## 💡 Why Tags Are Awesome

### 1. **Infinitely Flexible**
Add any tag anytime. No schema updates needed!

### 2. **Human Readable**
`"ac"` beats `"vehicle_features_air_conditioning": true`

### 3. **Easy to Search**
Just filter by tags. Simple!

### 4. **Community Driven**
Users create tags they need, not what we predict.

### 5. **Backwards Compatible**
Old data still works. New tags are additive.

### 6. **Multi-Lingual**
```json
"tags": {
  "name": "Islamabad",
  "name_urdu": "اسلام آباد",
  "name_local": "Islamabad"
}
```

### 7. **Gradual Enhancement**
Start simple, add tags over time:
```json
// Day 1
"tags": ["bus"]

// Week 1
"tags": ["bus", "ac"]

// Month 1
"tags": {
  "vehicle": ["bus", "ac"],
  "service": ["frequent"]
}
```

---

## 🔄 Migration from Simple Schema

Converting is automatic:

### Before (Simple Schema)
```json
{
  "id": "ISB-FR-01",
  "name": "Route Name",
  "city": "islamabad",
  "operator": "CDA",
  "frequency": "20 minutes",
  "fare": "Rs. 20",
  "vehicle": "AC bus",
  "accessible": true
}
```

### After (Tag Schema)
```json
{
  "id": "ISB-FR-01",
  "name": "Route Name",
  "tags": {
    "city": "islamabad",
    "operator": "cda",
    "service": {
      "frequency": "20 minutes",
      "fare": "pkr-20"
    },
    "vehicle": "bus",
    "features": ["ac"],
    "accessibility": ["wheelchair"]
  }
}
```

**Both formats work!** The system accepts everything.

---

## 📚 Tag Registry (Growing List)

### Location Tags
- `islamabad`, `lahore`, `karachi`, `rawalpindi`, `peshawar`
- `sector:g13`, `area:gulberg`, `zone:cantt`

### Operator Tags
- `cda`, `pmta`, `cmta`, `brt-peshawar`

### Service Tags
- `frequency:Xmin`, `hours:Xam-Ypm`, `fare:pkr-X`
- `everyday`, `weekdays`, `weekends`, `ramadan-schedule`

### Vehicle Tags
- `bus`, `metro`, `brt`, `minibus`, `coaster`, `wagon`
- `standard-bus`, `articulated-bus`, `double-decker`
- `capacity:X`

### Feature Tags
- `ac`, `wifi`, `usb-charging`, `lcd-tv`, `radio`
- `cctv`, `gps-tracking`, `realtime-info`

### Accessibility Tags
- `wheelchair`, `low-floor`, `ramp`, `elevator`, `escalator`
- `audio-announce`, `visual-display`, `braille`, `tactile-paving`

### Amenity Tags (Stops)
- `shelter`, `seating`, `lighting`, `restrooms`
- `ticket-machine`, `ticket-booth`, `parking`
- `bicycle-parking`, `motorcycle-parking`

### Quality Tags
- `verified`, `official-data`, `field-survey`, `community-verified`
- `needs-update`, `incomplete`, `disputed`

### Special Service Tags
- `express`, `limited-stop`, `local`, `rapid`
- `peak-only`, `off-peak`, `night-service`
- `tourist-route`, `airport-shuttle`, `university-shuttle`

---

## 🎯 Tag Best Practices

### DO ✅
- Use lowercase: `"ac"` not `"AC"`
- Be consistent: `"wifi"` everywhere, not sometimes `"wi-fi"`
- Use hyphens for multi-word: `"usb-charging"` not `"usb_charging"`
- Keep it simple: `"wheelchair"` not `"wheelchair-accessible-yes"`
- Add new tags freely: Innovation is good!

### DON'T ❌
- Don't use spaces: `"air conditioning"` → `"ac"` or `"air-conditioning"`
- Don't use special chars: `"fare:$20"` → `"fare:pkr-20"`
- Don't duplicate: Both `"ac"` and `"air-conditioning"` → pick one
- Don't be cryptic: `"wc"` → `"wheelchair"` (be clear!)

---

## 🚀 Quick Start

### Copy This Template
```json
{
  "id": "",
  "name": "",
  "tags": [],
  "stops": []
}
```

### Fill It In
```json
{
  "id": "ISB-FR-99",
  "name": "My Route",
  "tags": ["islamabad", "cda", "bus", "ac", "fare:20"],
  "stops": [
    {
      "name": "Stop 1",
      "tags": ["lat:33.0", "lng:73.0"]
    },
    {
      "name": "Stop 2", 
      "tags": ["lat:33.1", "lng:73.1"]
    }
  ]
}
```

**Done!** That's it!

---

## 📊 Tag Statistics (Auto-Generated)

The app automatically generates:
- Most used tags
- Tag combinations
- Tag coverage by city
- Emerging new tags

This helps standardize popular tags while allowing innovation!

---

## 🤝 Tag Proposals

Want to add a new tag? Just use it!

The community will see it and:
1. If useful → Others adopt it
2. If unclear → Someone suggests better name
3. If duplicate → Gets merged with existing tag

**Democracy in action!** 🗳️

---

## 💬 Tag Examples in Plain English

### "I want an AC bus"
```json
"tags": ["ac"]
```

### "Route runs every 20 minutes"
```json
"tags": ["frequency:20min"]
```

### "Wheelchair accessible"
```json
"tags": ["wheelchair"]
```

### "Only on weekends"
```json
"tags": ["weekends-only"]
```

### "Express service during rush hour"
```json
"tags": ["rush-hour-express"]
```

---

## 🎨 Visual Tag Cloud

Imagine the app showing:

```
🏙️ Cities: islamabad lahore karachi peshawar
🚌 Types: bus metro brt minibus
⭐ Features: ac wifi wheelchair usb-charging
💰 Fare: pkr-10 pkr-20 pkr-30 pkr-40
⏰ Service: frequent limited-stop express
```

Click any tag → filter routes! Beautiful UX! ✨

---

## 🔮 Future: AI Tag Suggestions

As the system learns:
- "Route goes to airport" → Suggests: `"airport-shuttle"`
- "Stops at 3 hospitals" → Suggests: `"hospital-route"`
- "Runs 5min frequency" → Suggests: `"high-frequency"`

The system gets smarter!

---

**Tags = Freedom + Flexibility + Fun!** 🏷️🎉
