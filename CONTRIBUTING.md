# Contributing to OpenSafar

Thank you for your interest in contributing to OpenSafar! This guide will help you get started.

## 🎯 Ways to Contribute

### 1. Adding New Routes
The easiest way to contribute! Add transit routes for any Pakistani city.

### 2. Updating Stop Coordinates
Help us map Pakistan's transit network with accurate GPS coordinates.

### 3. Adding Schedule Information
Contribute timings, frequencies, and operational details.

### 4. Improving the App
Enhance the user interface, fix bugs, or add features.

### 5. Documentation
Help others by improving guides and examples.

## 📝 Quick Start Guide

### Adding a New Route

1. **Fork the Repository**
2. **Navigate to** `/data/cities/[city-name]/routes/`
3. **Create a new JSON file**: `route-[id].json`
4. **Follow the schema** (see below)
5. **Submit a Pull Request**

### Example: Adding a Route

```json
{
  "route_id": "ISB-FR-25",
  "route_name": "G-13 to F-9 Park",
  "city": "islamabad",
  "operator": "CDA",
  "type": "feeder",
  "status": "active",
  "frequency": {
    "weekday_minutes": 15,
    "weekend_minutes": 20,
    "peak_minutes": 10
  },
  "service_hours": {
    "start": "06:00",
    "end": "22:00"
  },
  "stops": [
    {
      "stop_id": "ISB-STOP-1234",
      "sequence": 1,
      "arrival_offset_minutes": 0
    },
    {
      "stop_id": "ISB-STOP-5678",
      "sequence": 2,
      "arrival_offset_minutes": 5
    }
  ],
  "fare": {
    "currency": "PKR",
    "base_fare": 20,
    "distance_based": false
  },
  "vehicles": [
    {
      "type": "bus",
      "capacity": 50,
      "accessible": false,
      "ac": true
    }
  ],
  "metadata": {
    "added_by": "contributor_name",
    "added_date": "2026-02-15",
    "source": "CDA Official",
    "verified": true,
    "last_updated": "2026-02-15"
  }
}
```

### Adding a New Stop

Create file in `/data/cities/[city-name]/stops/stop-[id].json`:

```json
{
  "stop_id": "ISB-STOP-1234",
  "stop_name": "F-9 Park Main Gate",
  "stop_name_urdu": "ایف-9 پارک مین گیٹ",
  "city": "islamabad",
  "location": {
    "latitude": 33.7123,
    "longitude": 73.0456,
    "accuracy_meters": 5
  },
  "address": {
    "street": "Khayaban-e-Iqbal",
    "sector": "F-9",
    "city": "Islamabad",
    "postal_code": "44000"
  },
  "amenities": {
    "shelter": true,
    "seating": true,
    "lighting": true,
    "real_time_display": false
  },
  "accessibility": {
    "wheelchair_accessible": false,
    "tactile_paving": false
  },
  "nearby_landmarks": [
    {
      "name": "F-9 Park",
      "type": "park",
      "distance_meters": 50
    }
  ],
  "routes": ["ISB-FR-25", "ISB-FR-06"],
  "metadata": {
    "added_by": "contributor_name",
    "added_date": "2026-02-15",
    "photo_url": "https://...",
    "verified": true
  }
}
```

## 🎨 Data Quality Guidelines

### Required Information
- Route ID and name
- At least 2 stops with coordinates
- Basic service frequency
- Operator name

### Highly Recommended
- Accurate GPS coordinates (±10 meters)
- Service hours
- Stop amenities
- Fare information

### Optional but Valuable
- Real-time schedules
- Vehicle details
- Photos of stops
- Accessibility information
- Urdu translations

## ✅ Validation Checklist

Before submitting your contribution:

- [ ] JSON is valid (use JSONLint)
- [ ] All coordinates are in decimal degrees format
- [ ] Route IDs follow naming convention: `[CITY]-[TYPE]-[NUMBER]`
- [ ] Stop IDs follow naming convention: `[CITY]-STOP-[NUMBER]`
- [ ] All required fields are filled
- [ ] Dates use ISO 8601 format (YYYY-MM-DD)
- [ ] Times use 24-hour format (HH:MM)
- [ ] Currency codes follow ISO 4217 (PKR, USD, etc.)

## 🔍 Verification Process

### Self-Verification
1. Test route in the app
2. Verify coordinates on Google Maps
3. Check stop names for accuracy
4. Validate schedule information

### Community Verification
- Contributors can mark routes as `verified: true` after field verification
- Include source of information in metadata
- Add photos when possible

## 📸 Contributing Photos

Photos help users identify stops:
1. Take clear photos of stops/stations
2. Upload to `/data/cities/[city]/photos/`
3. Name: `[stop-id]-[angle].jpg`
4. Include in stop metadata

## 🌍 Translation Guidelines

Help make OpenSafar accessible:

### Urdu Translations
- Use standard Urdu script
- Avoid transliteration
- Keep original English names in `stop_name` field
- Add Urdu in `stop_name_urdu` field

### Example
```json
{
  "stop_name": "PIMS Hospital",
  "stop_name_urdu": "پمز ہسپتال"
}
```

## 🐛 Reporting Issues

### Bug Reports
Use the GitHub issue template:
- **Title**: Brief description
- **Description**: Detailed explanation
- **Steps to Reproduce**: How to recreate the bug
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Screenshots**: If applicable

### Data Corrections
- Clearly state incorrect information
- Provide correct information with source
- Include location details

## 💡 Feature Requests

We welcome ideas! When suggesting features:
1. Check existing issues first
2. Explain the use case
3. Describe expected behavior
4. Consider mobile and desktop users

## 🔄 Pull Request Process

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/route-lahore-metro`
3. **Commit** your changes: `git commit -am 'Add Lahore Metro Orange Line'`
4. **Push** to branch: `git push origin feature/route-lahore-metro`
5. **Submit** a Pull Request with description

### PR Guidelines
- One feature/route per PR
- Include tests if applicable
- Update documentation
- Add yourself to CONTRIBUTORS.md

## 📊 Data Sources

Acceptable sources:
- ✅ Official transit authority websites
- ✅ Government publications
- ✅ Personal GPS tracking and verification
- ✅ OpenStreetMap (with attribution)
- ✅ Community surveys
- ❌ Copyrighted commercial maps
- ❌ Unverified social media posts

Always cite your sources in metadata!

## 🏆 Recognition

Contributors are recognized in:
- CONTRIBUTORS.md file
- Monthly contributor highlights
- Project credits page in app

Top contributors may be invited to join the core team!

## 📧 Questions?

- **General**: Open a [GitHub Discussion](https://github.com/opensafar/opensafar/discussions)
- **Private**: Email contribute@opensafar.org
- **Urgent**: Tag maintainers in your issue

## 📜 Code of Conduct

We follow the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). Be respectful, inclusive, and constructive.

---

**Thank you for helping make public transit in Pakistan more accessible! 🚌🇵🇰**
