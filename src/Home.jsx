
import React from 'react';

import {
  GraduationCap,
  BookOpen,
  Users,
  CalendarDays,
  Trophy,
  ArrowRight,
  School,
  Bell,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

import './home.css';

// Sample teacher and student names
const teachers = [
  'Mrs. Anjali Sharma',
  'Mr. Rahul Verma',
  'Mrs. Priya Singh'
];

const students = [
  'Aarav Kumar',
  'Ananya Sharma',
  'Rohan Singh'
];

export default function Home() {
  return (
    <div className="school-site">

      {/* ================= NAVIGATION ================= */}

      <header className="site-nav">

        <a className="site-brand" href="/">
          <span className="brand-mark">
            <GraduationCap size={27} />
          </span>

          <span>
            <b>YOUR SCHOOL NAME</b>
            <small>LEARN · GROW · SUCCEED</small>
          </span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#academics">Academics</a>
          <a href="/teacher-corner">Teacher Corner</a>
          <a href="/student-corner">Student Corner</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="site-portal-btn" href="/portal">
          School Portal <ArrowRight size={15} />
        </a>

      </header>


      <main>

        {/* ================= HERO SECTION ================= */}

        <section className="site-hero" id="home">

          <div className="hero-copy">

            <span className="site-eyebrow">
              WELCOME TO OUR SCHOOL
            </span>

            <h1>
              Building Bright Futures Through Education
            </h1>

            <p>
              A place where students learn, teachers inspire,
              and dreams become reality. Explore our school
              community and discover opportunities to grow.
            </p>

            <div className="hero-actions">
              <a className="site-primary" href="#about">
                Discover Our School
              </a>

              <a className="site-outline" href="/portal">
                Explore Portal
              </a>
            </div>

          </div>

        </section>


        {/* ================= SCHOOL STATISTICS ================= */}

        <section className="site-stats">

          <div>
            <b>500+</b>
            <span>Students</span>
          </div>

          <div>
            <b>35+</b>
            <span>Teachers</span>
          </div>

          <div>
            <b>20+</b>
            <span>Years of Excellence</span>
          </div>

          <div>
            <b>100%</b>
            <span>Dedication</span>
          </div>

        </section>


        {/* ================= ABOUT SCHOOL ================= */}

        <section className="site-section" id="about">

          <div className="site-section-head">
            <span>ABOUT US</span>
            <h2>Welcome to Our School</h2>
            <p>
              Education is the foundation of a successful future.
            </p>
          </div>

          <div className="site-about">

            <div className="about-art">
              <School size={100} />
            </div>

            <div>
              <h3>A Place to Learn and Grow</h3>

              <p>
                Our school is committed to providing quality
                education, developing creativity, encouraging
                discipline and building strong values among students.
              </p>

              <p>
                We aim to create an environment where every
                student feels motivated to learn and achieve
                their dreams.
              </p>
            </div>

          </div>

        </section>


        {/* ================= ACADEMICS ================= */}

        <section className="site-section soft-section" id="academics">

          <div className="site-section-head">
            <span>OUR ACADEMICS</span>
            <h2>Education for Everyone</h2>
            <p>Learning opportunities for every stage.</p>
          </div>

          <div className="site-card-grid">

            {[
              'Primary Education',
              'Secondary Education',
              'Senior Secondary'
            ].map((course) => (

              <article className="site-card" key={course}>
                <BookOpen />

                <h3>{course}</h3>

                <p>
                  Developing knowledge, confidence and skills
                  for tomorrow.
                </p>
              </article>

            ))}

          </div>

        </section>


        {/* ================= QUICK ACCESS ================= */}

        <section className="site-section" id="corners">

          <div className="site-section-head">
            <span>QUICK ACCESS</span>
            <h2>Explore Our Corners</h2>
            <p>Dedicated spaces for our school community.</p>
          </div>

          <div className="site-card-grid four">

            <a
              className="site-card portal-card"
              href="/teacher-corner"
            >
              <Users />

              <h3>Teacher Corner</h3>

              <p>
                Access teacher profiles, faculty information
                and academic details.
              </p>

              <strong>
                Visit Teacher Corner <ArrowRight size={15} />
              </strong>
            </a>


            <a
              className="site-card portal-card"
              href="/student-corner"
            >
              <BookOpen />

              <h3>Student Corner</h3>

              <p>
                Explore student profiles, class information
                and school resources.
              </p>

              <strong>
                Visit Student Corner <ArrowRight size={15} />
              </strong>
            </a>


            <a
              className="site-card portal-card"
              href="#events"
            >
              <CalendarDays />

              <h3>Events & Notices</h3>

              <p>
                Stay updated with school events and announcements.
              </p>

              <strong>
                Explore Notices <ArrowRight size={15} />
              </strong>
            </a>


            <a
              className="site-card portal-card"
              href="#achievements"
            >
              <Trophy />

              <h3>Achievements</h3>

              <p>
                Celebrate the success of students and teachers.
              </p>

              <strong>
                Explore Achievements <ArrowRight size={15} />
              </strong>
            </a>

          </div>

        </section>


        {/* ================= OUR TEACHERS ================= */}

        <section className="site-section soft-section">

          <div className="site-section-head">
            <span>OUR TEAM</span>
            <h2>Meet Our Teachers</h2>
            <p>Dedicated educators who inspire success.</p>
          </div>

          <div className="site-card-grid">

            {teachers.map((teacher) => (

              <article className="site-card person-card" key={teacher}>

                <div className="person-icon">
                  <Users />
                </div>

                <h3>{teacher}</h3>
                <p>Faculty Member</p>

              </article>

            ))}

          </div>

        </section>


        {/* ================= OUR STUDENTS ================= */}

        <section className="site-section">

          <div className="site-section-head">
            <span>OUR STUDENTS</span>
            <h2>Our Young Achievers</h2>
            <p>Tomorrow's leaders start learning today.</p>
          </div>

          <div className="site-card-grid">

            {students.map((student) => (

              <article className="site-card person-card" key={student}>

                <div className="person-icon student">
                  <GraduationCap />
                </div>

                <h3>{student}</h3>
                <p>Student</p>

              </article>

            ))}

          </div>

        </section>


        {/* ================= NEWS & ANNOUNCEMENTS ================= */}

        <section className="site-section soft-section" id="events">

          <div className="site-section-head">
            <span>WHAT'S HAPPENING</span>
            <h2>Latest News & Announcements</h2>
          </div>

          <div className="notice-row">

            <Bell />

            <div>
              <b>Annual Sports Day</b>
              <p>
                Get ready for our annual sports celebrations!
              </p>
            </div>

            <span>Upcoming</span>

          </div>


          <div className="notice-row">

            <Bell />

            <div>
              <b>Parent-Teacher Meeting</b>
              <p>
                Meet our teachers to discuss student progress.
              </p>
            </div>

            <span>Notice</span>

          </div>

        </section>


        {/* ================= ACHIEVEMENTS ================= */}

        <section className="site-section" id="achievements">

          <div className="achievement-callout">

            <Trophy />

            <h2>Every Achievement Matters!</h2>

            <p>
              Our students continue to shine in academics,
              sports and beyond.
            </p>

          </div>

        </section>


        {/* ================= CONTACT ================= */}

        <section className="site-contact" id="contact">

          <div className="site-section-head">
            <span>GET IN TOUCH</span>
            <h2>Contact Our School</h2>
          </div>

          <div className="contact-items">

            <div>
              <MapPin />
              <p>School Address, Your City, India</p>
            </div>

            <div>
              <Phone />
              <p>+91 98765 43210</p>
            </div>

            <div>
              <Mail />
              <p>school@example.com</p>
            </div>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="site-footer">

        <div>
          <b>
            <GraduationCap /> YOUR SCHOOL NAME
          </b>

          <p>
            Inspiring young minds for a brighter tomorrow.
          </p>
        </div>

        <span>
          © 2026 Your School Name. All Rights Reserved.
        </span>

      </footer>

    </div>
  );
}
