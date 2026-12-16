# 🚌 OpenSafar - Open Source Transit Navigation for Pakistan

**Safar** (سفر) means "journey" in Urdu/Hindi - Making every journey in Pakistan easier!

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## 🌟 Vision

OpenSafar is an open-source, community-driven project to map and digitize Pakistan's public transportation networks. Starting with Islamabad/Rawalpindi, we aim to expand to all major cities including Lahore, Karachi, Peshawar, and Quetta.

## ✨ Features

- 🗺️ **Interactive Transit Maps** - Navigate with ease
- 📍 **GPS Coordinates** - Exact locations for every stop
- 🔄 **Route Planning** - Find the best path from A to B
- ⏰ **Live Schedules** - Real-time service information
- 🚍 **Multi-Modal** - Buses, Metro, BRT, and more
- 🌍 **Offline First** - Works without internet
- 🔓 **Open Data** - Free for everyone to use and improve

## 🚀 Quick Start

1. **Open Locally**: Open `app/index.html` in any modern browser, or run `npm start` and visit `http://localhost:8000`
2. **Validate & Build**: Run `npm run validate` and `npm run build` to verify data and generate the `dist/` site bundle
3. **Search Routes**: Enter your start and destination to view stops, timings, and GPS coordinates

## 📊 Current Coverage

- **Islamabad/Rawalpindi**: 24+ routes, 350+ stops
- **Coming Soon**: Lahore Metro, Karachi BRT, Peshawar BRT

## 🤝 Contributing

We welcome contributions from everyone! Whether you're:
- 🗺️ Adding new routes or stops
- 📝 Improving documentation
- 🐛 Fixing bugs
- 💡 Suggesting features
- 🌍 Translating to new languages

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [CONTRIBUTORS.md](CONTRIBUTORS.md) for detailed guidelines.

## 📂 Project Structure

```
opensafar/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report, feature request, and route/stop templates
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/              # GitHub Actions CI & GitHub Pages deployment
├── app/
│   └── index.html              # Interactive transit web application
├── data/
│   └── islamabad/              # Islamabad transit JSON & CSV datasets
├── docs/
│   ├── 5-MINUTE-GUIDE.md
│   ├── DEVELOPER-GUIDE.md
│   ├── DIRECTIONAL-ROUTING.md
│   ├── EXAMPLES.md
│   ├── PROJECT-OVERVIEW.md
│   ├── QUICK-REFERENCE.md
│   ├── QUICKSTART.md
│   ├── REFINED-TAG-SCHEMA.md
│   ├── ROADMAP.md
│   └── archive/                # Historical schema documentation
├── scripts/
│   └── build.js                # Static site build script for GitHub Pages (dist/)
├── templates/                  # Tag-based JSON route templates (+ archive/)
├── tools/
│   └── validators/
│       └── validate-all.js     # Data & app validation script
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── CONTRIBUTORS.md
├── DATA_LICENSE.md
├── LICENSE
├── SECURITY.md
└── package.json
```

## 🛠️ Tech Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Data Format**: Tag-based JSON (infinitely flexible!)
- **Maps**: Google Maps API, OpenStreetMap compatible
- **Storage**: LocalStorage for offline capability
- **CI/CD**: GitHub Actions (automated validation & GitHub Pages deployment)

## 🏷️ Revolutionary Tag-Based Schema

OpenSafar uses an innovative tag-based system that makes contributing incredibly easy:

```json
{
  "id": "ISB-FR-99",
  "name": "G-13 to F-9 Park",
  "tags": ["islamabad", "cda", "bus", "ac", "wifi", "fare:20"],
  "stops": ["G-13 Markaz", "F-9 Park"]
}
```

- ✨ **Just add tags!** No rigid structure
- ✨ **Plain language**: `"ac"` not `"features.air_conditioning": true`
- ✨ **Infinitely flexible**: Create new tags anytime
- ✨ **5-minute contributions**: Fastest in the industry
- ✨ **Community-driven**: Users define what matters

## 📜 License

OpenSafar software is released under the [MIT License](LICENSE). All transit data in `data/` is licensed under the [Open Database License (ODbL) v1.0](DATA_LICENSE.md).

## 🙏 Acknowledgments

- Capital Development Authority (CDA) for transit map data
- Pakistan Mass Transit Authority (PMTA)
- All community contributors

## 📞 Contact

- **Issues**: [GitHub Issues](https://github.com/opensafar/opensafar/issues)
- **Discussions**: [GitHub Discussions](https://github.com/opensafar/opensafar/discussions)
- **Email**: contribute@opensafar.org

---

**Made with ❤️ by the Pakistani tech community**

*Empowering travelers, one route at a time.*
