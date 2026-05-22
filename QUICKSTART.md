# KosPath - Quick Start Guide

## 🚀 Get Up and Running in 2 Minutes

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
cd "Career Path as a Life Event"
npm install
```

**Expected output**: ~300 packages installed (mainly Next.js, React, Tailwind, Recharts)

### Step 2: Start Development Server
```bash
npm run dev
```

**Expected output**:
```
> skills-passport-hackathon@1.0.0 dev
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
  ✓ Ready in 1234ms
```

### Step 3: Open in Browser
Click [http://localhost:3000](http://localhost:3000) or paste into your browser

---

## 🎬 Demo Walkthrough (5 Minutes)

### Page 1: Landing Page
**URL**: http://localhost:3000

What you'll see:
- Hero banner: "KosPath" title + problem/solution
- 3 student cards (Arjeta, Driton, Selina)
- Click one → reveals "View KosPath Profile" and "See Job Matches" buttons

**What to say to judges**:
> "We have three demo students from different cities and education levels. Each one's skills are verified directly from their school records."

### Page 2: Student Dashboard (KosPath Profile)
**URL**: http://localhost:3000/student/dashboard?student=student-001

Click "View KosPath Profile" to see Arjeta's profile

What you'll see:
- Large hero banner with name, city, major
- 4 stat cards (Verified Skills: 4, Education: CS, Courses: 6, Ready for: Jobs)
- **LEFT COLUMN**: Verified Skills badges (green checkmark icons) + Additional Skills (blue icons)
- **RIGHT COLUMN**: Education info, job status, courses list

**What to say to judges**:
> "This is Arjeta's KosPath profile. See the green 'Verified' badges? These come directly from her university records - no fake skills, no CV inflation. The blue badges are self-reported skills from online courses. Employers trust the green ones more."

**Key sections to highlight**:
- "Verified Skills" - Python, Web Development, UI/UX Design, Database Design
- "Why this matters" callout - explains trust
- Courses taken section - shows what she actually learned

### Page 3: Job Recommendations
**URL**: http://localhost:3000/student/opportunities?student=student-001

Click "Find Matching Jobs" to see the matching algorithm in action

What you'll see:
- 4 stat cards at top: Matching Jobs (3), Avg Match Score (75%), Best Match (100%), Skills to Learn (3)
- Yellow alert box: "Skills to Learn" - shows missing skills across all recommendations
- 3 job cards with:
  - Match score (big number, color-coded: green=100%, blue=80%+, yellow=60%+)
  - Green badges: ✓ Matched Skills
  - Amber badges: Skills to Learn
  - Salary, "Apply Now" button

**What to say to judges**:
> "Our matching algorithm is beautifully simple: Arjeta's 4 verified skills are compared against each job's requirements. She matches 100% with the Junior Web Developer role - both have Python and Web Development. She matches 75% with the UI/UX role - she has UI/UX but not Figma (which she could learn in a week). The system shows her exactly what skills to develop to unlock more opportunities."

**Key sections to highlight**:
- "Junior Web Developer" card - perfect match (100%), all green
- "UI/UX Design Intern" card - good match (75%), some amber
- "IT Support Specialist" card - lower match, but still relevant
- "How KosPath Matching Works" explanation at bottom

### Page 4: Municipality Dashboard (Institutional View)
**URL**: http://localhost:3000/institution/dashboard

Click "View Municipality Dashboard" from the home page (or navigate directly)

What you'll see:
- 4 stat cards: Available Graduates (25), Open Positions (6), Potential Fill Rate (x%), Retention Risk (High)
- Two bar charts: "Prizren: Skill Supply vs. Demand" and "Pristina: Skill Supply vs. Demand"
  - Red bars = Market demand
  - Green bars = Graduate supply
  - Clear visual: demand > supply (gap exists)
- Two municipality profile cards (Prizren + Pristina)
  - Available graduates
  - Open positions
  - Status summary
- "Key Takeaways for Policy" section with 3 insights
- Final CTA: "Ready to Deploy KosPath?"

**What to say to judges**:
> "This is for municipalities and employment agencies. They see real-time labor market data. In Pristina, there are 25 graduates but only 4 jobs posted. That's the retention crisis. With KosPath, the municipality can:
> 1. See their talent pool instantly
> 2. Understand which skills are in surplus (Java, Cloud)
> 3. Create targeted training programs for skills in demand
> 4. Market local opportunities to graduates before they leave"

**Key sections to highlight**:
- Pristina demand vs. supply charts - Java demand is high, supply is low
- Pristina municipality card - "25 graduates... URGENT: Match graduates to prevent emigration"
- "Key Takeaways" - especially the red "Urgent Issue" box

---

## 🎯 Pitch Template (Fit to 5 Minutes)

```
[30 sec] Problem Statement:
"Kosovo has one of Europe's youngest populations, but 20% are unemployed. 
Since visa liberalization, they're leaving. Education and job market data 
are in separate silos. Nobody sees the full picture."

[1 min] Solution:
"KosPath is a matching platform. We pull verified skills directly 
from schools - no BS. We match those skills to real municipal jobs. Students 
see local opportunities. Employers see verified talent. Municipalities see 
supply vs. demand. One platform. One source of truth."

[2 min] Live Demo:
"Let me show you. This is Arjeta, a graduate in Prizren. 
[Click: Student Dashboard] 
Her skills are verified from her university. 
[Click: Job Opportunities]
Our algorithm matches her to 3 local jobs. 100% match with the Web Dev role. 
[Click: Institution Dashboard]
From the municipality's view, Prizren has 15 graduates and 5 jobs. 
We're closing that gap."

[1 min] Impact:
"This is already a top priority for Kosovo's government. We're not building 
complex AI - just clean data matching. Deployment path: 2 weeks to connect 
school records, 4 weeks to pilot in Prizren. Within 3 months, we can measure 
job placements and local retention. 

Kosovo's future depends on keeping its talent. KosPath does that."

[30 sec] Call to Action:
"We're ready to deploy. We have institutional backing (schools, APRK, 
municipalities). We have the data. We have the solution. Let's keep Kosovo's 
talent at home."
```

---

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```
Then visit http://localhost:3001

### Styles not loading?
```bash
rm -rf .next
npm run dev
```

### Build errors?
```bash
npm install
npm run build
```

---

## 📊 Key Files to Show Judges (if they ask about code)

1. **[lib/matchingEngine.ts](lib/matchingEngine.ts)**
   - Show the `calculateSkillMatch` function
   - Point out: "Simple tag matching. No neural networks. Instant results."

2. **[lib/mockData.ts](lib/mockData.ts)**
   - Show real Kosovo data (schools, students, jobs)
   - Point out: "We can replace this with live API calls to Ministry of Education"

3. **[pages/student/dashboard.tsx](pages/student/dashboard.tsx)**
   - Show the layout
   - Point out: "This would integrate with eKosova portal"

---

## 🌐 Deploying to the Internet (Optional)

If you want judges to see it live:

```bash
npm run build
npm run start
```

Or deploy to Vercel (one-click deployment of Next.js apps):

```bash
npm install -g vercel
vercel
```

Then share the `.vercel.app` URL with judges.

---

## ✅ Pre-Demo Checklist

- [ ] `npm install` completed (no errors)
- [ ] `npm run dev` running locally (no errors)
- [ ] Localhost:3000 loads (landing page visible)
- [ ] Clicked through all 4 pages (no broken links)
- [ ] Pitch script memorized
- [ ] Demo walkthrough practiced (under 5 min)
- [ ] Know the 3 student names + their key skills

---

## 🚀 You're Ready!

Start with:
```bash
npm install && npm run dev
```

Then visit http://localhost:3000 and demo away.

Good luck! 🇽🇰 Keep Kosovo's talent at home.
