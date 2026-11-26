# School Website + Teacher/Parent Portal

A React + Vite school website built around the uploaded `teacher-student-portal.zip` project.

## Pages
- `/` — public school homepage with About, Academics, Teacher Corner, Student Corner, notices, achievements and contact sections.
- `/portal?role=teacher` — existing teacher dashboard from the uploaded project.
- `/portal` — existing parent dashboard from the uploaded project.
- `/student-corner` — student-facing starter page with resource and notice sections.

## Run locally
1. Install Node.js 18+.
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Demo portal credentials
**Parent**
- Email: `parent@northstar.edu`
- Password: `parent123`

**Teacher**
- Email: `teacher@northstar.edu`
- Password: `teacher123`

## Important notes
The uploaded ZIP contained a Parent and Teacher demo portal (including attendance, homework, results, fees, announcements and a student directory). It did not contain a separate student login/dashboard. The Student Corner added here is therefore a starter information page, not a student-authenticated dashboard.

The portal is a front-end prototype. Authentication is demo-only, data is stored in the current browser using localStorage, and no production database, cloud sync, payment gateway, or production security is connected. Replace demo authentication and localStorage with a secure backend before using real student information.

Replace `YOUR SCHOOL NAME`, sample names, contact details, statistics and sample notices with your school's actual information.
