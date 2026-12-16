# 5-Minute Contribution Guide

## 🎯 Add Your First Route in 5 Minutes!

No coding skills needed. Just copy, paste, and fill in the blanks!

---

## Step 1: Copy the Template (30 seconds)

```json
{
  "id": "",
  "name": "",
  "stops": []
}
```

---

## Step 2: Give It a Unique ID (30 seconds)

Format: `CITY-TYPE-NUMBER`

Examples:
- Islamabad Feeder Route 99: `ISB-FR-99`
- Lahore Metro: `LHR-METRO-BLUE`
- Karachi BRT: `KHI-BRT-GREEN`

```json
{
  "id": "ISB-FR-99",
  "name": "",
  "stops": []
}
```

---

## Step 3: Name Your Route (30 seconds)

Just write what people call it!

```json
{
  "id": "ISB-FR-99",
  "name": "G-13 to F-9 Park",
  "stops": []
}
```

---

## Step 4: List the Stops (3 minutes)

Write stop names in order:

```json
{
  "id": "ISB-FR-99",
  "name": "G-13 to F-9 Park",
  "stops": [
    "G-13 Markaz",
    "G-11 Markaz",
    "G-10 Markaz",
    "G-9 Markaz",
    "F-9 Park Main Gate"
  ]
}
```

---

## Step 5: Test Your JSON (30 seconds)

1. Go to https://jsonlint.com
2. Paste your JSON
3. Click "Validate JSON"
4. Fix any errors (usually missing comma or quote)

---

## Step 6: Submit! (30 seconds)

Three ways:
1. **GitHub**: Create pull request
2. **Email**: Send to contribute@opensafar.org
3. **Discord**: Post in #contributions channel

---

## ✅ Done! You're a Contributor! 🎉

---

## 🌟 Level Up: Add Coordinates (Optional +10 minutes)

Make your route navigable with GPS!

### How to Get Coordinates:

**Method 1: Google Maps** (Easiest)
1. Go to Google Maps
2. Right-click on the stop location
3. Click the coordinates that appear
4. They're now copied!

**Method 2: Your Phone GPS**
1. Stand at the stop
2. Open Google Maps
3. Tap your location dot
4. Coordinates shown at bottom

### Add Them to Your Route:

```json
{
  "id": "ISB-FR-99",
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
      "name": "G-9 Markaz",
      "lat": 33.682,
      "lng": 73.040
    },
    {
      "name": "F-9 Park Main Gate",
      "lat": 33.714,
      "lng": 73.054
    }
  ]
}
```

---

## 🚀 Level Up: Add Everything! (Optional +15 minutes)

Make your contribution awesome with all details:

```json
{
  "id": "ISB-FR-99",
  "name": "G-13 to F-9 Park Express",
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
      "name": "G-9 Markaz",
      "lat": 33.682,
      "lng": 73.040,
      "time": "15 min"
    },
    {
      "name": "F-9 Park Main Gate",
      "lat": 33.714,
      "lng": 73.054,
      "time": "22 min"
    }
  ]
}
```

---

## 🎨 Visual Checklist

### Minimum Contribution ✅
- [ ] Unique ID
- [ ] Route name
- [ ] At least 2 stops
- [ ] Valid JSON

**Time**: 5 minutes | **Value**: High! 🌟

### Standard Contribution ✅✅
- [ ] Everything above, plus:
- [ ] GPS coordinates for all stops
- [ ] City name
- [ ] Operator name
- [ ] Frequency
- [ ] Operating hours

**Time**: 15 minutes | **Value**: Excellent! 🌟🌟

### Complete Contribution ✅✅✅
- [ ] Everything above, plus:
- [ ] Fare information
- [ ] Vehicle details
- [ ] Accessibility info
- [ ] Time between stops
- [ ] Helpful notes

**Time**: 30 minutes | **Value**: Amazing! 🌟🌟🌟

---

## 💡 Pro Tips

### Tip 1: Start Small
Don't worry about perfection. Add what you know now!

### Tip 2: Use Your Phone
Google Maps on your phone has GPS coordinates built-in.

### Tip 3: Take Photos
Take photos of stops while you're there. Upload later!

### Tip 4: Ask Locals
Bus drivers and conductors know the routes best.

### Tip 5: Check Twice
Validate your JSON before submitting. Saves time!

---

## 🚫 Common Mistakes (And How to Avoid Them)

### Mistake 1: Invalid JSON
**Problem**: `{"id": "ISB-01" "name": "Route"}`
**Fix**: Missing comma! `{"id": "ISB-01", "name": "Route"}`
**Tool**: Always validate at jsonlint.com

### Mistake 2: Duplicate ID
**Problem**: Two routes with same ID
**Fix**: Check existing routes first, or use next number

### Mistake 3: Wrong Coordinate Order
**Problem**: `"lat": 73.053, "lng": 33.702` (swapped!)
**Fix**: Latitude first (33.xx), Longitude second (73.xx)
**Tip**: Latitude is the bigger number for Pakistan

### Mistake 4: Single Quotes
**Problem**: `{'id': 'ISB-01'}`
**Fix**: Use double quotes: `{"id": "ISB-01"}`

### Mistake 5: Trailing Comma
**Problem**: `"stops": ["A", "B", "C",]`
**Fix**: No comma after last item: `"stops": ["A", "B", "C"]`

---

## 📞 Need Help?

### Quick Help
💬 **Discord**: #help channel (fastest!)
📧 **Email**: help@opensafar.org
🐛 **Bug?**: Create GitHub issue

### Common Questions

**Q: I don't know the exact coordinates**
A: That's OK! Just list the stop names. Someone else can add coordinates.

**Q: The route frequency varies**
A: Write it in plain English: "Every 10 min peak, 20 min off-peak"

**Q: What if I make a mistake?**
A: Don't worry! We review everything. We'll help fix issues.

**Q: Can I contribute if I'm not in Pakistan?**
A: Yes! You can use Google Maps to find coordinates.

**Q: How do I take photos of stops?**
A: Just use your phone camera. We'll add them later.

---

## 🎉 After Your First Contribution

1. **Celebrate!** You're now an OpenSafar contributor!
2. **Share**: Tell friends about the project
3. **Add More**: Try adding another route
4. **Level Up**: Learn advanced features
5. **Help Others**: Answer questions in Discord

---

## 📊 Track Your Impact

Every contribution helps travelers:
- ✅ 1 route = ~100 people helped/month
- ✅ 10 routes = ~1,000 people helped/month
- ✅ City complete = ~50,000 people helped/month

**Your 5 minutes makes a difference!** 🌟

---

## 🎯 Challenge: 30 Minutes, Big Impact

Can you add 3 routes in 30 minutes?

**10 min each**:
1. Find a local route
2. Copy template
3. Fill in basics
4. Add coordinates (Google Maps)
5. Submit!

Do this and you're in the **Top Contributors** list! 🏆

---

## 🌈 What Happens Next?

1. **We Review** (1-2 days)
   - Check JSON is valid
   - Verify information makes sense
   - May ask questions

2. **We Merge** (instant)
   - Your route goes live
   - Shows up in the app
   - Helps real travelers!

3. **You're Recognized**
   - Added to contributors list
   - Get contributor badge
   - Invited to community events

---

## 🚀 Ready? Let's Go!

Pick one:

### 🟢 Easy Start
"I'll add 1 route with just names"
→ Use 3-field template above

### 🟡 Standard Start  
"I'll add 1 route with coordinates"
→ Use template + Google Maps

### 🔴 Challenge Mode
"I'll add 3 complete routes"
→ Use full template for each

---

**Remember: Done is better than perfect!**

Start now. Make it better later. Help travelers today! 🚌

---

## 📚 More Resources

- **SIMPLE-SCHEMA.md**: Full reference
- **SIMPLE-EXAMPLES.md**: Real examples
- **QUICKSTART.md**: Detailed guide
- **Discord #help**: Live assistance

---

**You've got this! Make your first contribution now!** 💪
