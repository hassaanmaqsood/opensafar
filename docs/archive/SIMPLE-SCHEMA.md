# OpenSafar Simple Schema Guide

## 🎯 Philosophy: Start Simple, Add More Later

You can contribute with just **3 required fields**! Everything else is optional and can be added gradually.

---

## 🚀 Level 1: Absolute Minimum (5 minutes)

This is all you need to add a route:

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "stops": [
    "G-13 Markaz",
    "G-11 Markaz", 
    "G-10 Markaz",
    "F-9 Park"
  ]
}
```

**That's it!** Just 3 fields:
- `id` - Unique route ID
- `name` - What the route is called
- `stops` - List of stop names in order

The system will auto-generate defaults for everything else.

---

## 📍 Level 2: Add Coordinates (10 minutes)

Add GPS coordinates so people can navigate:

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "stops": [
    {
      "name": "G-13 Markaz",
      "lat": 33.653,
      "lng": 73.033
    },
    {
      "name": "G-11 Markaz",
      "lat": 33.657,
      "lng": 73.025
    },
    {
      "name": "G-10 Markaz",
      "lat": 33.669,
      "lng": 73.028
    },
    {
      "name": "F-9 Park",
      "lat": 33.714,
      "lng": 73.054
    }
  ]
}
```

**Pro tip**: Get coordinates from Google Maps:
1. Right-click on location
2. Click the coordinates to copy
3. Paste into your JSON

---

## ⏰ Level 3: Add Basic Info (15 minutes)

Add frequency and hours so people know when buses run:

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "city": "islamabad",
  "operator": "CDA",
  
  "frequency": "Every 20 minutes",
  "hours": "6:00 AM - 10:00 PM",
  
  "stops": [
    {
      "name": "G-13 Markaz",
      "lat": 33.653,
      "lng": 73.033
    },
    {
      "name": "F-9 Park",
      "lat": 33.714,
      "lng": 73.054
    }
  ]
}
```

**New fields explained**:
- `city` - Which city (islamabad, lahore, karachi, etc.)
- `operator` - Who runs it (CDA, PMTA, etc.)
- `frequency` - How often it runs (in plain English!)
- `hours` - When it runs (in plain English!)

---

## 💰 Level 4: Add Helpful Details (20 minutes)

Add fare and useful info:

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  "city": "islamabad",
  "operator": "CDA",
  
  "frequency": "Every 20 minutes",
  "hours": "6:00 AM - 10:00 PM",
  "fare": "Rs. 20",
  
  "vehicle": "Standard bus with AC",
  "accessible": true,
  
  "notes": "Crowded during rush hours 8-10 AM and 5-7 PM",
  
  "stops": [
    {
      "name": "G-13 Markaz",
      "lat": 33.653,
      "lng": 73.033,
      "time": "0 min"
    },
    {
      "name": "G-11 Markaz",
      "lat": 33.657,
      "lng": 73.025,
      "time": "5 min"
    },
    {
      "name": "G-10 Markaz",
      "lat": 33.669,
      "lng": 73.028,
      "time": "10 min"
    },
    {
      "name": "F-9 Park",
      "lat": 33.714,
      "lng": 73.054,
      "time": "18 min"
    }
  ]
}
```

**New fields explained**:
- `fare` - How much it costs
- `vehicle` - What kind of bus/vehicle
- `accessible` - Wheelchair accessible? (true/false)
- `notes` - Any useful tips
- `time` - How long from first stop

---

## 🎨 Level 5: Add Rich Details (30+ minutes)

For power users who want to add everything:

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park Express",
  "name_urdu": "جی-13 سے ایف-9 پارک ایکسپریس",
  "city": "islamabad",
  "operator": "CDA",
  "type": "express",
  
  "frequency": "Every 20 minutes",
  "hours": "6:00 AM - 10:00 PM",
  "weekend_hours": "7:00 AM - 9:00 PM",
  "fare": "Rs. 20",
  
  "vehicle": {
    "type": "Standard bus",
    "features": ["AC", "WiFi", "USB charging"],
    "capacity": 50
  },
  
  "accessible": true,
  "features": ["AC", "WiFi", "Real-time tracking"],
  
  "route_map": "https://maps.google.com/...",
  "photos": ["https://example.com/photo1.jpg"],
  
  "notes": "Crowded during rush hours. Avoid 8-10 AM if possible.",
  
  "stops": [
    {
      "name": "G-13 Markaz",
      "name_urdu": "جی-13 مرکز",
      "lat": 33.653,
      "lng": 73.033,
      "time": "0 min",
      "amenities": ["shelter", "seating"],
      "landmarks": ["G-13 Market", "Post Office"]
    },
    {
      "name": "F-9 Park Main Gate",
      "name_urdu": "ایف-9 پارک مین گیٹ",
      "lat": 33.714,
      "lng": 73.054,
      "time": "18 min",
      "amenities": ["shelter", "seating", "lighting", "restrooms"],
      "landmarks": ["F-9 Park", "Khayaban-e-Iqbal"]
    }
  ],
  
  "metadata": {
    "added_by": "ahmad_khan",
    "date_added": "2026-02-15",
    "verified": true,
    "source": "Field survey"
  }
}
```

---

## 📝 Field Reference (All Optional Except ⭐)

### Route Fields

| Field | Type | Example | Description |
|-------|------|---------|-------------|
| `id` ⭐ | text | "ISB-FR-25" | Unique route ID |
| `name` ⭐ | text | "G-13 to F-9 Park" | Route name |
| `name_urdu` | text | "جی-13 سے ایف-9" | Urdu translation |
| `city` | text | "islamabad" | City name |
| `operator` | text | "CDA" | Who operates it |
| `type` | text | "express" | express, local, metro, brt |
| `frequency` | text | "Every 20 minutes" | How often (plain English) |
| `hours` | text | "6 AM - 10 PM" | Operating hours |
| `weekend_hours` | text | "7 AM - 9 PM" | Weekend hours if different |
| `fare` | text | "Rs. 20" | Ticket price |
| `vehicle` | text/object | "AC bus" | Vehicle description |
| `accessible` | true/false | true | Wheelchair accessible? |
| `features` | list | ["AC", "WiFi"] | Special features |
| `route_map` | url | "https://..." | Link to route map |
| `photos` | list | ["url1", "url2"] | Photo links |
| `notes` | text | "Crowded at 8 AM" | Helpful tips |
| `stops` ⭐ | list | [...] | List of stops (see below) |

### Stop Fields (within a route)

**Simple format** (just name):
```json
"stops": ["Stop 1", "Stop 2", "Stop 3"]
```

**Standard format** (with coordinates):
```json
"stops": [
  {
    "name": "Stop Name",
    "lat": 33.123,
    "lng": 73.456
  }
]
```

**Full format** (all details):
```json
"stops": [
  {
    "name": "Stop Name",
    "name_urdu": "سٹاپ کا نام",
    "lat": 33.123,
    "lng": 73.456,
    "time": "5 min",
    "amenities": ["shelter", "seating"],
    "landmarks": ["Mall", "Hospital"]
  }
]
```

| Field | Type | Example | Description |
|-------|------|---------|-------------|
| `name` ⭐ | text | "G-13 Markaz" | Stop name |
| `name_urdu` | text | "جی-13 مرکز" | Urdu name |
| `lat` | number | 33.653 | Latitude |
| `lng` | number | 73.033 | Longitude |
| `time` | text | "5 min" | Time from first stop |
| `amenities` | list | ["shelter"] | What's at the stop |
| `landmarks` | list | ["Mall"] | Nearby places |

---

## 🎯 Quick Start Guide

### Step 1: Copy This Template
```json
{
  "id": "",
  "name": "",
  "stops": []
}
```

### Step 2: Fill in the Blanks
```json
{
  "id": "ISB-FR-99",
  "name": "Your Route Name Here",
  "stops": [
    "First Stop",
    "Second Stop",
    "Third Stop"
  ]
}
```

### Step 3: Test Your JSON
1. Go to [JSONLint.com](https://jsonlint.com)
2. Paste your JSON
3. Click "Validate JSON"
4. Fix any errors (usually missing commas or quotes)

### Step 4: Submit!
Create a pull request or send us the file.

---

## ✅ Validation Rules (Keep It Simple!)

### Required (Must Have)
- ✅ `id` must be unique
- ✅ `name` must exist
- ✅ `stops` must have at least 2 stops

### Recommended (Should Have)
- 📍 Coordinates (`lat`, `lng`) for navigation
- ⏰ `frequency` so people know when buses run
- 💰 `fare` so people know the cost

### Optional (Nice to Have)
- Everything else! Add as much or as little as you want.

---

## 🔄 Migration from Old Schema

If you have data in the old complex schema, we'll convert it automatically. No worries!

---

## 💡 Tips & Tricks

### Getting Coordinates
1. **Google Maps**: Right-click → Copy coordinates
2. **Phone GPS**: Use "GPS Status" or similar app
3. **Visit the stop**: Most accurate method

### Naming Convention
- **Route IDs**: `CITY-TYPE-NUMBER`
  - `ISB-FR-01` (Islamabad Feeder Route 01)
  - `LHR-METRO-OL` (Lahore Metro Orange Line)
  - `KHI-BRT-RED` (Karachi BRT Red Line)

### JSON Basics
- Use double quotes: `"name"` not `'name'`
- Separate items with commas: `"a", "b", "c"`
- No comma after last item: `"a", "b", "c"` ✅ not `"a", "b", "c",` ❌
- Test at JSONLint.com before submitting

---

## 🤔 FAQ

**Q: I only know 2 stops on the route. Can I still add it?**
A: Yes! Add what you know. Others can add more stops later.

**Q: I don't have GPS coordinates. Can I still contribute?**
A: Yes! Just list the stop names. Someone else can add coordinates later.

**Q: What if the frequency varies throughout the day?**
A: Write it naturally: "Every 10 min (rush hour), 20 min (off-peak)"

**Q: Can I use plain English instead of codes?**
A: Yes! We prefer plain, readable text over cryptic codes.

**Q: What if I make a mistake?**
A: No worries! We review everything and help fix issues.

---

## 📞 Need Help?

- 💬 Ask in Discord: #help channel
- 📧 Email: help@opensafar.org
- 📝 Comment on GitHub: @mention a maintainer

---

**Remember: Perfect is the enemy of good. Start simple and improve over time!** 🚀
