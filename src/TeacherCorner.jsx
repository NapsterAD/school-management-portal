import React from 'react';
import { GraduationCap, Mail, BookOpen, Award, ArrowLeft } from 'lucide-react';
import './corners.css';

const teachers = [
  { name: 'Teacher 1', subject: 'Mathematics', qualification: 'M.Sc., B.Ed.', experience: '8 Years', email: 'teacher1@school.com' },
  { name: 'Teacher 2', subject: 'English', qualification: 'M.A., B.Ed.', experience: '6 Years', email: 'teacher2@school.com' },
  { name: 'Teacher 3', subject: 'Science', qualification: 'M.Sc., B.Ed.', experience: '7 Years', email: 'teacher3@school.com' },
  { name: 'Teacher 4', subject: 'Hindi', qualification: 'M.A., B.Ed.', experience: '5 Years', email: 'teacher4@school.com' },
  { name: 'Teacher 5', subject: 'Social Studies', qualification: 'M.A., B.Ed.', experience: '9 Years', email: 'teacher5@school.com' },
  { name: 'Teacher 6', subject: 'Computer Science', qualification: 'MCA', experience: '4 Years', email: 'teacher6@school.com' },
  { name: 'Teacher 7', subject: 'Physics', qualification: 'M.Sc., B.Ed.', experience: '10 Years', email: 'teacher7@school.com' },
  { name: 'Teacher 8', subject: 'Chemistry', qualification: 'M.Sc., B.Ed.', experience: '6 Years', email: 'teacher8@school.com' },
  { name: 'Teacher 9', subject: 'Biology', qualification: 'M.Sc., B.Ed.', experience: '5 Years', email: 'teacher9@school.com' },
  { name: 'Teacher 10', subject: 'Physical Education', qualification: 'B.P.Ed.', experience: '7 Years', email: 'teacher10@school.com' },
];

export default function TeacherCorner() {
  return (
    <div className="directory-page">
      <header className="directory-header">
        <a href="/" className="directory-back"><ArrowLeft size={18} /> Back to Home</a>
        <div className="directory-brand"><GraduationCap size={30} /> YOUR SCHOOL NAME</div>
      </header>

      <section className="directory-hero teacher-hero">
        <span>OUR FACULTY</span>
        <h1>Teacher Corner</h1>
        <p>Meet our dedicated teachers who guide, support and inspire our students every day.</p>
        <strong>{teachers.length} Faculty Members</strong>
      </section>

      <main className="directory-content">
        <div className="directory-title">
          <h2>Meet Our Teachers</h2>
          <p>Teacher profiles and academic information</p>
        </div>

        <div className="directory-grid">
          {teachers.map((teacher, index) => (
            <article className="directory-card" key={teacher.name}>
              <div className="directory-avatar"><GraduationCap size={30} /></div>
              <span className="directory-number">FACULTY MEMBER {index + 1}</span>
              <h3>{teacher.name}</h3>
              <p className="directory-role">{teacher.subject} Teacher</p>
              <div className="directory-details">
                <p><BookOpen size={16} /> {teacher.qualification}</p>
                <p><Award size={16} /> {teacher.experience} Experience</p>
                <p><Mail size={16} /> {teacher.email}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}