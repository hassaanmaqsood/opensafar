# OpenSafar Quick Reference Card

## ✅ Required Fields

### Route
```json
{
  "id": "unique-id",           // Required
  "name": "Route Name",        // Required
  "stops": [...]               // Required (min 2)
}
```

### Stop
```json
{
  "name": "Stop Name",         // Required
  "location": {                // Required
    "lat": 33.000,             // Required
    "lng": 73.000              // Required
  }
}
```

---

## 🎯 Standard Tags (Use These)

### Fixed Tags
```json
"tags": {
  "city": "islamabad",         // For filtering
  "operator": "cda",           // Who runs it
  "type": "bus"                // Vehicle type
}
```

### Common Values
- **city**: `islamabad`, `lahore`, `karachi`, `rawalpindi`, `peshawar`, `quetta`
- **operator**: `cda`, `pmta`, `cmta`, `brt-peshawar`, `private`
- **type**: `bus`, `metro`, `brt`, `minibus`, `coaster`, `wagon`

---

## 🏷️ Tag Syntax

### Simple (Flags)
```json
["ac", "wifi", "wheelchair"]
```

### Key:Value
```json
["fare:20", "frequency:15min"]
```

### Nested
```json
{
  "service": {
    "frequency": "15min",
    "fare": "pkr-20"
  },
  "features": ["ac", "wifi"]
}
```

---

## 🔄 Directional Options

### 95% of Routes (Same Both Ways)
```json
{
  "stops": [...]  // Just list once!
}
```
System auto-generates reverse.

### Different Paths
```json
{
  "bidirectional": false,
  "directions": {
    "forward": {"stops": [...]},
    "backward": {"stops": [...]}
  }
}
```

### Circular (Loop)
```json
{
  "circular": true,
  "stops": [
    {"name": "Start", ...},
    // ... stops ...
    {"name": "Start", ...}  // Same as first
  ]
}
```

---

## 📊 Complete Example

```json
{
  "id": "ISB-FR-25",
  "name": "G-13 to F-9 Park",
  
  "tags": {
    "city": "islamabad",
    "operator": "cda",
    "type": "bus",
    "service": {
      "frequency": "20min",
      "hours": "6am-10pm",
      "fare": "pkr-20"
    },
    "features": ["ac", "wifi"]
  },
  
  "stops": [
    {
      "name": "G-13 Markaz",
      "location": {"lat": 33.653, "lng": 73.033},
      "sequence": 1,
      "time": "0 min"
    },
    {
      "name": "F-9 Park",
      "location": {"lat": 33.714, "lng": 73.054},
      "sequence": 2,
      "time": "18 min"
    }
  ]
}
```

---

## ✅ Validation Checklist

- [ ] Has `id`, `name`, `stops`
- [ ] Each stop has `name` and `location`
- [ ] Coordinates in Pakistan (24-37°N, 61-77°E)
- [ ] JSON is valid (test at jsonlint.com)
- [ ] Tags are lowercase
- [ ] No spaces in tag names

---

## 💡 Pro Tips

1. **Start minimal**: Just required fields
2. **Use standard tags**: Check registry first
3. **Default bidirectional**: Don't specify if same both ways
4. **Add gradually**: Start simple, enhance later
5. **Be consistent**: Same spelling throughout

---

## 📚 Full Docs

- **REFINED-TAG-SCHEMA.md**: Complete reference
- **DIRECTIONAL-ROUTING.md**: Route direction guide
- **TAG-SCHEMA.md**: Tag philosophy
- **EXAMPLES.md**: Real examples

---

**Keep this card handy while contributing!** 📋
