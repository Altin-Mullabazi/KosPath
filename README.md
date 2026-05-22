# KosPath: Kosovo Education-to-Employment Platform

**HackJunction 2026 | Prizren, Kosovo**

## Overview

KosPath is a rapid-deployment education-to-employment matching platform designed to solve Kosovo's critical brain drain problem. The platform connects young graduates' verified skills with real local job opportunities, keeping talent in Kosovo while solving critical labor market mismatches.

### The Problem
- **Brain Drain**: Since visa liberalization, Kosovo's youth (one of Europe's youngest populations) are emigrating in search of opportunities
- **Skills Mismatch**: Education systems and labor market demands exist in separate silos
- **Lost Potential**: Young graduates can't find local jobs; employers can't find local talent

### The Solution
A lightweight, data-driven platform that:
1. **Creates Verified KosPath Profiles** - Pull academic credentials directly from schools (no CV inflation)
2. **Performs Real-Time Matching** - Connect student skills to actual municipal job openings
3. **Provides Municipal Insights** - Show local talent supply vs. market demand in real-time

---

## Project Structure

```
skills-passport-hackathon/
├── pages/
│   ├── _app.tsx                 # Next.js app wrapper
│   ├── _document.tsx            # HTML document setup
│   ├── index.tsx                # Landing page + demo selector
│   ├── student/
│   │   ├── dashboard.tsx        # KosPath profile view
│   │   └── opportunities.tsx    # Job recommendations
│   └── institution/
│       └── dashboard.tsx        # Municipality analytics
├── components/
│   ├── Layout.tsx               # Main layout wrapper
│   ├── SkillBadge.tsx          # Skill badge component
│   └── JobCard.tsx             # Job listing card
├── lib/
│   ├── mockData.ts             # Hardcoded Kosovo schools/students/jobs
│   └── matchingEngine.ts       # Skill matching algorithm
├── styles/
│   └── globals.css             # Tailwind + custom styles
├── package.json
├── next.config.js
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

---

## Demo Data

### Students (3 Demo Profiles)
1. **Arjeta Morina** (Prizren) - CS graduate with Web Dev + UI/UX skills
2. **Driton Kelmendi** (Pristina) - IT graduate with Java + Cloud skills
3. **Selina Gashi** (Prizren) - High school student with IT fundamentals

### Job Openings (6 Real Scenarios)
- Junior Web Developer (Prizren)
- UI/UX Design Intern (Prizren)
- IT Support Specialist (Prizren Municipality)
- Java Backend Developer (Pristina)
- Digital Marketing Assistant (Prizren)
- Cloud DevOps Engineer (Pristina)

### Municipalities (2 Profiles)
- **Prizren**: 15 graduates, 5 job openings, strong Web/Design demand
- **Pristina**: 25 graduates, 4 job openings, critical Java/Cloud demand

---

## How the Matching Works

The system uses a **simple tag-matching algorithm** (no complex ML needed):

```typescript
// Student: Arjeta (Web Development + Python + UI/UX)
// Job: Junior Web Developer (requires: Web Dev, Python, Database Design)
// Match Score: 75% (3 out of 4 required skills matched)
```

This approach:
- ✅ Runs instantly (no ML models to load)
- ✅ Transparent to users (they see exactly why they match)
- ✅ Easy to explain to judges (no black-box AI)
- ✅ Scales to thousands of students without infrastructure

---

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Demo Flow (For Judges)

### Part 1: Landing Page (30 seconds)
- **URL**: http://localhost:3000
- **Show**: Problem statement, solution overview, 3 demo students
- **Action**: Click "Select Student" → "View KosPath Profile"

### Part 2: Student Dashboard (1 minute)
- **URL**: http://localhost:3000/student/dashboard?student=student-001
- **Show**: Arjeta's verified skills (Python, Web Dev, UI/UX, Database) from University of Prizren
- **Highlight**: "Verified Skills" section - This proves education integration works
- **Insight**: "Why this matters" callouts explain the value

### Part 3: Job Recommendations (1.5 minutes)
- **URL**: http://localhost:3000/student/opportunities?student=student-001
- **Show**: 3-4 matching jobs with percentage scores
- **Highlight**: Green checkmarks for matched skills, amber boxes for skills to learn
- **Key Message**: "She matches 75% of the Junior Web Developer role - one-click apply keeps her local"

### Part 4: Municipality Dashboard (1.5 minutes)
- **URL**: http://localhost:3000/institution/dashboard
- **Show**: Supply vs. Demand charts for Prizren and Pristina
- **Highlight**: "25 graduates in Pristina, only 4 jobs posted - this is the market gap"
- **Key Message**: "With KosPath, municipalities see real talent and can create targeted policies"

### Total Pitch: 5 minutes

---

## Judges' Talking Points

### 🎯 Why It Wins

1. **Immediate Macroeconomic Impact**
   - Kosovo's youth unemployment: ~20%
   - Brain drain: accelerating post-visa liberalization
   - This solves a top-3 policy priority

2. **Proven Simplicity**
   - No AI/ML hype (uses transparent matching)
   - Works with existing government data
   - Can deploy in weeks, not months

3. **Institutional Backing**
   - Ministry of Education has school records
   - Employment Agency of Kosovo (APRK) has job data
   - Municipalities have local demand
   - **Real deployment path exists**

4. **Clear ROI**
   - Pilot in Prizren: Match 10 graduates → 70% local employment
   - Scale nationally: Retain 500+ graduates/year
   - Measurable impact on unemployment + brain drain metrics

### 🚀 Deployment (Post-Hackathon)

**Week 1-2**: Connect live data from Ministry of Education (schools)  
**Week 3-4**: Integrate APRK job database and employment data  
**Week 5-8**: Pilot launch in Prizren Municipality  
**Month 3+**: Scale to all municipalities, measure retention impact

---

## Technical Details

### Tech Stack
- **Frontend**: Next.js 14 + React 18 + TypeScript
- **Styling**: Tailwind CSS (modern, eKosova-compliant design)
- **Charts**: Recharts (beautiful data visualization)
- **Icons**: Lucide React (clean UI iconography)
- **Data**: Hardcoded mock data (no database needed for hackathon)

### Why This Stack?
- ✅ **Zero DevOps**: Deploys with `npm run build` → runs anywhere
- ✅ **Fast**: No server latency, matches compute instantly
- ✅ **Modern UI**: Looks like a government platform (not a hobby project)
- ✅ **Hackathon-Friendly**: Full demo in one weekend

### Performance
- Landing page: <500ms
- Student dashboard: <100ms
- Job recommendations: <50ms (matching algorithm is O(n²) but n=6 jobs)

---

## What's NOT Included (Save Time)

❌ User authentication (demo profiles are hardcoded)  
❌ Real database (mock JSON data only)  
❌ Admin panel (out of scope for hackathon)  
❌ Email notifications (UX demo only)  
❌ Mobile app (web-first for this weekend)  

---

## File Walkthrough for Judges

1. **[lib/mockData.ts](lib/mockData.ts)** - All demo data (schools, students, jobs)
2. **[lib/matchingEngine.ts](lib/matchingEngine.ts)** - The matching algorithm (50 lines!)
3. **[pages/index.tsx](pages/index.tsx)** - Landing page pitch
4. **[pages/student/dashboard.tsx](pages/student/dashboard.tsx)** - KosPath profile view
5. **[pages/student/opportunities.tsx](pages/student/opportunities.tsx)** - Job recommendations
6. **[pages/institution/dashboard.tsx](pages/institution/dashboard.tsx)** - Municipality analytics

---

## Next Steps

### This Weekend (Hackathon)
- ✅ Build working prototype
- ✅ Deploy to vercel.app for live demo
- ✅ Prepare 5-minute pitch

### Next Month (Post-Hackathon)
- Connect to real Ministry of Education API (for school records)
- Integrate APRK job database
- Beta launch in Prizren with 3 pilot schools
- Measure first placements

### Q4 2026
- Scale to all Kosovo municipalities
- Integrate with eKosova portal
- Target: 100 verified placements, 70% local retention

---

## Contact & Credits

**Team**: HackJunction 2026 Hackathon Participants  
**Location**: Prizren, Kosovo  
**Mission**: Keep Kosovo's talent at home  

---

## License

MIT - Open for government adoption
#   K o s P a t h  
 