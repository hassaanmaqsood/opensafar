# OpenSafar Quick Start Checklist

Welcome to OpenSafar! Here's everything you need to get started contributing.

## ✅ Getting Started (5 minutes)

### Step 1: Set Up Your Environment
- [ ] Install Git on your computer
- [ ] Create a GitHub account (if you don't have one)
- [ ] Install a code editor (VS Code recommended)
- [ ] Install a modern web browser

### Step 2: Get the Code
```bash
# Fork the repository on GitHub (click the Fork button)

# Clone your fork
git clone https://github.com/YOUR-USERNAME/opensafar.git
cd opensafar

# Add upstream remote
git remote add upstream https://github.com/opensafar/opensafar.git
```

### Step 3: Run Locally
```bash
# Option 1: Simple HTTP server
python -m http.server 8000

# Option 2: Using Node.js
npx http-server -p 8000

# Then visit: http://localhost:8000/app/
```

### Step 4: Read the Docs
- [ ] Read README.md
- [ ] Read CONTRIBUTING.md
- [ ] Check SCHEMA.md for data structure
- [ ] Browse EXAMPLES.md for guidance

---

## 📝 Your First Contribution (30 minutes)

### Choose Your Path

#### Path A: Add Your Local Route (Recommended for Beginners)
**Perfect if you:** Know a route in your city

1. **Find a route** near you that's not on the map yet
2. **Copy template** from `template-route.json`
3. **Fill in details**:
   ```json
   {
     "route_id": "ISB-FR-99",
     "route_short_name": "FR-99",
     "route_long_name": "Your Route Name",
     "city": "islamabad",
     "operator": "CDA",
     "type": "feeder",
     "status": "active",
     ...
   }
   ```
4. **Add stops** with GPS coordinates
5. **Test** by viewing in the app
6. **Submit** a pull request

**Time needed**: 30-60 minutes
**Impact**: Medium
**Difficulty**: Easy

---

#### Path B: Fix a Bug
**Perfect if you:** Like debugging

1. **Browse** [GitHub Issues](https://github.com/opensafar/opensafar/issues)
2. **Find** an issue labeled `good-first-issue`
3. **Comment** "I'd like to work on this"
4. **Fork and fix** the issue
5. **Test** your fix
6. **Submit** pull request

**Time needed**: 1-3 hours
**Impact**: High
**Difficulty**: Medium

---

#### Path C: Improve Documentation
**Perfect if you:** Like writing

1. **Find** documentation that's unclear
2. **Improve** it with better examples
3. **Add** screenshots if helpful
4. **Check** spelling and grammar
5. **Submit** pull request

**Time needed**: 30-60 minutes
**Impact**: Medium
**Difficulty**: Easy

---

#### Path D: Add GPS Coordinates
**Perfect if you:** Have a smartphone

1. **Visit** a transit stop
2. **Record** GPS coordinates (use phone GPS)
3. **Take** a photo of the stop
4. **Copy** `template-stop.json`
5. **Fill in** all details
6. **Submit** pull request

**Time needed**: 1-2 hours (including field work)
**Impact**: High
**Difficulty**: Easy

---

## 🛠️ Contribution Checklist

Before submitting your contribution:

### Code Quality
- [ ] Code follows style guide
- [ ] No console.log() statements left
- [ ] Comments explain complex logic
- [ ] Variable names are descriptive

### Data Quality
- [ ] JSON is valid (test with JSONLint)
- [ ] All required fields filled
- [ ] Coordinates within Pakistan bounds
- [ ] IDs follow naming convention
- [ ] Dates use YYYY-MM-DD format
- [ ] Times use HH:MM (24-hour) format

### Testing
- [ ] Tested in Chrome/Firefox
- [ ] Tested on mobile device
- [ ] No JavaScript errors
- [ ] App loads correctly
- [ ] New data appears in app

### Documentation
- [ ] Updated relevant docs
- [ ] Added source attribution
- [ ] Included your name in metadata
- [ ] Photos uploaded (if applicable)

### Git Workflow
- [ ] Committed with clear message
- [ ] Pushed to your fork
- [ ] Pull request has description
- [ ] Linked related issues

---

## 🎯 Contribution Types & Time Estimates

| Contribution Type | Time | Difficulty | Impact |
|------------------|------|------------|--------|
| Add 1 route | 30-60 min | ⭐ Easy | 🎯 Medium |
| Add 10 stops | 2-3 hours | ⭐ Easy | 🎯🎯 High |
| Fix a bug | 1-3 hours | ⭐⭐ Medium | 🎯🎯🎯 Very High |
| Add feature | 5-10 hours | ⭐⭐⭐ Hard | 🎯🎯🎯 Very High |
| Write docs | 1-2 hours | ⭐ Easy | 🎯🎯 High |
| Translate UI | 3-5 hours | ⭐⭐ Medium | 🎯🎯🎯 Very High |
| Field survey | 4-8 hours | ⭐ Easy | 🎯🎯 High |

---

## 📋 Common Tasks

### Task 1: Add a New Stop
```bash
# 1. Copy template
cp template-stop.json data/cities/islamabad/stops/stop-ISB-STOP-NEW.json

# 2. Edit with your favorite editor
code data/cities/islamabad/stops/stop-ISB-STOP-NEW.json

# 3. Fill in all required fields
# 4. Save and test

# 5. Commit
git add data/cities/islamabad/stops/stop-ISB-STOP-NEW.json
git commit -m "Add new stop: [Stop Name]"

# 6. Push and create PR
git push origin feature/add-stop-name
```

### Task 2: Update Route Information
```bash
# 1. Find the route file
cd data/cities/islamabad/routes

# 2. Edit the file
code route-ISB-FR-01.json

# 3. Update frequency, stops, or other info
# 4. Save and test

# 5. Commit with descriptive message
git commit -am "Update FR-01: Add new stop and adjust frequency"

# 6. Push and create PR
```

### Task 3: Fix a Typo
```bash
# 1. Make the fix in your editor

# 2. Commit
git commit -am "Fix: Correct stop name spelling"

# 3. Push
git push origin bugfix/stop-name-typo

# 4. Create PR with "Fixes #[issue-number]"
```

---

## 🚫 Common Mistakes to Avoid

### Data Mistakes
- ❌ Invalid JSON syntax
- ❌ Missing required fields
- ❌ Incorrect coordinate format
- ❌ Duplicate IDs
- ❌ Wrong date/time format
- ❌ Coordinates outside Pakistan

### Git Mistakes
- ❌ Committing to main branch
- ❌ Vague commit messages
- ❌ Not syncing with upstream
- ❌ Large binary files in commits
- ❌ Mixing unrelated changes

### Process Mistakes
- ❌ Not reading docs first
- ❌ Not testing changes
- ❌ Not responding to PR feedback
- ❌ Submitting incomplete work
- ❌ Not attributing sources

---

## 💡 Pro Tips

### For Efficiency
✅ Use code editor with JSON validation
✅ Keep a GPS tracking app handy
✅ Take photos while collecting data
✅ Work on one city/route at a time
✅ Save frequently and commit often

### For Quality
✅ Verify coordinates on Google Maps
✅ Cross-check with official sources
✅ Test on mobile before submitting
✅ Ask for review from local contributors
✅ Document your data sources

### For Community
✅ Be respectful and patient
✅ Help other contributors
✅ Share your local knowledge
✅ Celebrate others' contributions
✅ Spread the word about OpenSafar

---

## 🎓 Learning Resources

### Git & GitHub
- [GitHub Hello World Tutorial](https://guides.github.com/activities/hello-world/)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [How to Fork](https://docs.github.com/en/get-started/quickstart/fork-a-repo)

### JSON
- [JSON Introduction](https://www.json.org/)
- [JSONLint Validator](https://jsonlint.com/)
- [JSON Tutorial](https://www.w3schools.com/js/js_json_intro.asp)

### GPS & Mapping
- [GPS Coordinates Formats](https://en.wikipedia.org/wiki/Geographic_coordinate_system)
- [Google Maps Help](https://support.google.com/maps/)
- [OpenStreetMap Guide](https://learnosm.org/)

---

## 🤝 Getting Help

Stuck? We're here to help!

### Quick Questions
- **Discord**: Join #help channel
- **Issues**: Create a question issue
- **Discussions**: Start a discussion thread

### Detailed Help
- **Email**: help@opensafar.org
- **Documentation**: Check docs/ folder
- **Examples**: Review EXAMPLES.md

### Mentorship
- Request a mentor in Discord
- Pair with experienced contributor
- Join weekly office hours

---

## 🎉 After Your First Contribution

### Celebrate!
- You're now a contributor! 🎊
- Add yourself to CONTRIBUTORS.md
- Share on social media
- Get contributor badge

### Keep Going!
- Try a harder contribution
- Help review others' PRs
- Mentor new contributors
- Become a regular contributor

### Level Up
- Maintain a city's data
- Become a code reviewer
- Lead a feature
- Join the core team

---

## 📊 Track Your Progress

Keep track of your contributions:

- [ ] First issue comment
- [ ] First data contribution
- [ ] First code contribution
- [ ] First documentation update
- [ ] First photo uploaded
- [ ] First PR merged
- [ ] 5 PRs merged
- [ ] 10 PRs merged
- [ ] Helped another contributor
- [ ] Became a maintainer

---

## 🌟 Recognition

Contributors are recognized:
- In CONTRIBUTORS.md
- On website contributors page
- Monthly newsletter highlights
- Annual contributor awards
- Special badges for milestones

---

## 📞 Stay Connected

- ⭐ Star the repository
- 👁️ Watch for updates
- 🐦 Follow @opensafar
- 💬 Join Discord server
- 📧 Subscribe to newsletter

---

**Ready to start? Pick a task above and make your first contribution!**

**Questions? Don't hesitate to ask! We're a friendly community. 😊**

---

*Pro tip: Bookmark this checklist and refer back to it for every contribution!*
