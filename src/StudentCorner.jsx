
import React from 'react';
import { GraduationCap, BookOpen, Hash, Award, ArrowLeft } from 'lucide-react';
import './corners.css';

const students = [
  { name: 'Student 1', className: 'Class 10', section: 'A', roll: '101', house: 'Red House' },
  { name: 'Student 2', className: 'Class 10', section: 'A', roll: '102', house: 'Blue House' },
  { name: 'Student 3', className: 'Class 9', section: 'B', roll: '103', house: 'Green House' },
  { name: 'Student 4', className: 'Class 9', section: 'A', roll: '104', house: 'Yellow House' },
  { name: 'Student 5', className: 'Class 8', section: 'A', roll: '105', house: 'Red House' },
  { name: 'Student 6', className: 'Class 8', section: 'B', roll: '106', house: 'Blue House' },
  { name: 'Student 7', className: 'Class 7', section: 'A', roll: '107', house: 'Green House' },
  { name: 'Student 8', className: 'Class 7', section: 'B', roll: '108', house: 'Yellow House' },
  { name: 'Student 9', className: 'Class 6', section: 'A', roll: '109', house: 'Red House' },
  { name: 'Student 10', className: 'Class 6', section: 'B', roll: '110', house: 'Blue House' },
];

export default function StudentCorner() {
  return (
    <div className="directory-page">
      <header className="directory-header">
        <a href="/" className="directory-back"><ArrowLeft size={18} /> Back to Home</a>
        <div className="directory-brand"><GraduationCap size={30} /> YOUR SCHOOL NAME</div>
      </header>

      <section className="directory-hero student-hero">
        <span>OUR STUDENTS</span>
        <h1>Student Corner</h1>
        <p>Discover our student community and explore their class and school information.</p>
        <strong>{students.length} Student Profiles</strong>
      </section>

      <main className="directory-content">
        <nav className="student-tabs">
          <a href="/student-corner" className="student-tab active">
            <GraduationCap size={19} /> Students
          </a>
          <a href="/learning" className="student-tab">
            <BookOpen size={19} /> Learning
          </a>
        </nav>

        <div className="directory-title">
          <h2>Our Students</h2>
          <p>Student profiles and class information</p>
        </div>

        <div className="directory-grid">
          {students.map((student, index) => (
            <article className="directory-card" key={student.name}>
              <div className="directory-avatar student-avatar"><BookOpen size={30} /></div>
              <span className="directory-number">STUDENT {index + 1}</span>
              <h3>{student.name}</h3>
              <p className="directory-role">{student.className} - Section {student.section}</p>
              <div className="directory-details">
                <p><Hash size={16} /> Roll Number: {student.roll}</p>
                <p><BookOpen size={16} /> {student.className}</p>
                <p><Award size={16} /> {student.house}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
