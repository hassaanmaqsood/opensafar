# OpenSafar Developer Guide

## 🚀 Quick Start for Developers

### Project Architecture

```
OpenSafar/
│
├── Frontend (Web App)
│   ├── HTML5 + CSS3 + Vanilla JS
│   ├── Offline-first with LocalStorage
│   └── Mobile-responsive design
│
├── Data Layer
│   ├── JSON files (human-readable)
│   ├── Schema validation
│   └── Version control with Git
│
├── API Layer (Future)
│   ├── REST API for data access
│   ├── Real-time updates
│   └── User contributions
│
└── Tools
    ├── Data validators
    ├── Import/export utilities
    └── Testing framework
```

## 📦 Setting Up Development Environment

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code, Sublime, Atom)
- Git for version control
- Optional: Node.js for running validators

### Clone and Run
```bash
# Clone the repository
git clone https://github.com/opensafar/opensafar.git
cd opensafar

# Open in browser
# Simply open app/index.html in your browser
# Or use a local server:
python -m http.server 8000
# Then visit: http://localhost:8000/app/
```

## 📂 Project Structure Explained

```
opensafar/
│
├── app/                          # Web application
│   ├── index.html               # Main HTML file
│   ├── css/
│   │   ├── main.css            # Main styles
│   │   ├── mobile.css          # Mobile-specific styles
│   │   └── print.css           # Print styles
│   ├── js/
│   │   ├── app.js              # Main application logic
│   │   ├── data-loader.js      # Data loading and parsing
│   │   ├── route-finder.js     # Route planning algorithm
│   │   ├── map-handler.js      # Map integration
│   │   └── offline.js          # Offline functionality
│   └── assets/
│       ├── icons/              # App icons
│       ├── logos/              # Logos and branding
│       └── fonts/              # Custom fonts
│
├── data/                        # Transit data
│   ├── cities/                 # Per-city data
│   │   ├── islamabad/
│   │   │   ├── routes/        # Route definitions
│   │   │   ├── stops/         # Stop information
│   │   │   ├── schedules/     # Timetables
│   │   │   ├── photos/        # Stop/route photos
│   │   │   └── city-metadata.json
│   │   ├── lahore/
│   │   ├── karachi/
│   │   └── ...
│   └── schema/                 # JSON schemas
│       ├── route-schema.json
│       ├── stop-schema.json
│       └── schedule-schema.json
│
├── tools/                       # Development tools
│   ├── validators/
│   │   ├── validate-json.js   # JSON syntax validator
│   │   ├── validate-schema.js # Schema compliance
│   │   └── validate-coords.js # Coordinate bounds
│   ├── converters/
│   │   ├── gtfs-to-opensafar.js
│   │   ├── csv-to-json.js
│   │   └── kml-to-json.js
│   └── generators/
│       ├── generate-ids.js    # Auto-generate IDs
│       └── generate-stats.js  # Generate statistics
│
├── docs/                        # Documentation
│   ├── API.md                  # API documentation
│   ├── SCHEMA.md               # Schema reference
│   ├── EXAMPLES.md             # Usage examples
│   ├── CONTRIBUTING.md         # Contribution guide
│   └── ARCHITECTURE.md         # Architecture overview
│
├── tests/                       # Test suite
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .github/                     # GitHub specific
│   ├── workflows/              # CI/CD workflows
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── README.md                    # Project readme
├── LICENSE                      # MIT License
├── CHANGELOG.md                 # Version history
└── package.json                 # Node.js dependencies
```

## 🛠️ Core Components

### 1. Data Loader (`data-loader.js`)

Loads and parses JSON data files:

```javascript
class DataLoader {
  constructor() {
    this.cities = {};
    this.routes = {};
    this.stops = {};
  }
  
  async loadCity(cityCode) {
    const cityData = await fetch(`/data/cities/${cityCode}/city-metadata.json`);
    this.cities[cityCode] = await cityData.json();
    await this.loadRoutes(cityCode);
    await this.loadStops(cityCode);
  }
  
  async loadRoutes(cityCode) {
    // Load all route files
    const routeFiles = this.cities[cityCode].routes;
    for (const routeFile of routeFiles) {
      const route = await fetch(`/data/cities/${cityCode}/routes/${routeFile}`);
      this.routes[routeFile] = await route.json();
    }
  }
  
  // ... more methods
}
```

### 2. Route Finder (`route-finder.js`)

Implements route planning algorithms:

```javascript
class RouteFinder {
  constructor(stops, routes) {
    this.stops = stops;
    this.routes = routes;
    this.graph = this.buildGraph();
  }
  
  buildGraph() {
    // Build a graph of stop connections
    const graph = {};
    // Implementation...
    return graph;
  }
  
  findRoute(fromStopId, toStopId) {
    // Dijkstra's algorithm or A* for route finding
    return this.dijkstra(fromStopId, toStopId);
  }
  
  findRouteWithTransfers(fromStopId, toStopId, maxTransfers = 2) {
    // Multi-modal route planning
    return this.multiModalSearch(fromStopId, toStopId, maxTransfers);
  }
}
```

### 3. Map Handler (`map-handler.js`)

Integrates with mapping services:

```javascript
class MapHandler {
  constructor(mapElement) {
    this.map = this.initMap(mapElement);
    this.markers = [];
    this.polylines = [];
  }
  
  initMap(element) {
    // Initialize Google Maps or OpenStreetMap
    return new google.maps.Map(element, {
      center: { lat: 33.6844, lng: 73.0479 },
      zoom: 11
    });
  }
  
  addStopMarker(stop) {
    const marker = new google.maps.Marker({
      position: { lat: stop.location.latitude, lng: stop.location.longitude },
      map: this.map,
      title: stop.stop_name
    });
    this.markers.push(marker);
  }
  
  drawRoute(route) {
    // Draw route polyline on map
  }
}
```

### 4. Offline Manager (`offline.js`)

Handles offline functionality:

```javascript
class OfflineManager {
  constructor() {
    this.storage = window.localStorage;
    this.cacheVersion = '2.0';
  }
  
  cacheData(key, data) {
    const cached = {
      version: this.cacheVersion,
      timestamp: Date.now(),
      data: data
    };
    this.storage.setItem(key, JSON.stringify(cached));
  }
  
  getCachedData(key) {
    const item = this.storage.getItem(key);
    if (!item) return null;
    
    const cached = JSON.parse(item);
    if (cached.version !== this.cacheVersion) {
      this.storage.removeItem(key);
      return null;
    }
    
    return cached.data;
  }
  
  syncWhenOnline() {
    if (navigator.onLine) {
      // Sync with server when online
    }
  }
}
```

## 🔌 API Endpoints (Planned)

### Public API

```
GET  /api/v2/cities                    # List all cities
GET  /api/v2/cities/{city}/routes      # Get all routes
GET  /api/v2/cities/{city}/stops       # Get all stops
GET  /api/v2/routes/{route_id}         # Get route details
GET  /api/v2/stops/{stop_id}           # Get stop details
GET  /api/v2/search?q={query}          # Search stops/routes
POST /api/v2/route-plan                # Plan a route
GET  /api/v2/nearby?lat={}&lng={}      # Find nearby stops
GET  /api/v2/realtime/{route_id}       # Get real-time data
```

### Response Format

```json
{
  "status": "success",
  "data": {
    // Response data
  },
  "meta": {
    "version": "2.0",
    "timestamp": "2026-02-15T10:30:00Z"
  }
}
```

## 🧪 Testing

### Running Tests

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run specific tests
npm test -- route-finder
npm test -- data-validation

# Run linter
npm run lint
```

### Writing Tests

```javascript
// tests/unit/route-finder.test.js
describe('RouteFinder', () => {
  test('finds direct route', () => {
    const finder = new RouteFinder(stops, routes);
    const result = finder.findRoute('ISB-STOP-0001', 'ISB-STOP-0010');
    
    expect(result).toBeDefined();
    expect(result.routes.length).toBeGreaterThan(0);
  });
  
  test('finds route with transfer', () => {
    const finder = new RouteFinder(stops, routes);
    const result = finder.findRouteWithTransfers('ISB-STOP-0001', 'ISB-STOP-9999');
    
    expect(result.transfers).toBeLessThanOrEqual(2);
  });
});
```

## 🔧 Data Validation

### Running Validators

```bash
# Validate all data
npm run validate

# Validate specific city
npm run validate -- --city islamabad

# Validate specific route
npm run validate -- --route ISB-FR-01
```

### Custom Validation Rules

```javascript
// tools/validators/custom-rules.js
const customRules = {
  // Ensure stops are in correct order
  validateStopSequence: (route) => {
    const sequences = route.stops.map(s => s.sequence);
    const sorted = [...sequences].sort((a, b) => a - b);
    return JSON.stringify(sequences) === JSON.stringify(sorted);
  },
  
  // Ensure coordinates are within Pakistan
  validateCoordinates: (stop) => {
    const lat = stop.location.latitude;
    const lng = stop.location.longitude;
    return lat >= 24 && lat <= 37 && lng >= 61 && lng <= 77;
  }
};
```

## 🚀 Deployment

### GitHub Pages
```bash
# Build production version
npm run build

# Deploy to GitHub Pages
npm run deploy
```

### Custom Server
```bash
# Build Docker image
docker build -t opensafar:latest .

# Run container
docker run -p 80:80 opensafar:latest
```

## 📱 Progressive Web App (PWA)

OpenSafar is designed as a PWA:

```javascript
// Service Worker (sw.js)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('opensafar-v2.0').then((cache) => {
      return cache.addAll([
        '/',
        '/app/index.html',
        '/app/css/main.css',
        '/app/js/app.js',
        '/data/cities/islamabad/routes/',
        // ... more resources
      ]);
    })
  );
});
```

## 🤝 Contributing Code

1. **Fork** the repository
2. **Create** a feature branch
3. **Write** tests for new features
4. **Ensure** all tests pass
5. **Submit** a pull request

### Code Style
- Use ES6+ features
- Follow Airbnb JavaScript Style Guide
- Comment complex logic
- Keep functions small and focused

## 📚 Resources

- [OpenSafar Documentation](https://docs.opensafar.org)
- [API Reference](https://api.opensafar.org/docs)
- [Community Forum](https://community.opensafar.org)
- [Developer Chat](https://chat.opensafar.org)

## 📧 Support

- **Technical Issues**: GitHub Issues
- **Development Questions**: developer@opensafar.org
- **Community**: Join our Discord server

---

**Happy coding! 🚀**
