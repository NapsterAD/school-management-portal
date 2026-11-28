
import React from 'react';
import {
  GraduationCap,
  BookOpen,
  ArrowLeft,
  FileText,
  ClipboardList,
  Video,
  Calculator,
  FlaskConical,
  Languages
} from 'lucide-react';
import './corners.css';

const learningResources = [
  {
    title: 'Class-wise Notes',
    description: 'Study notes and important topics organized according to class and subject.',
    icon: BookOpen,
    items: ['Class 6 – Class 10', 'Subject-wise notes', 'Important questions']
  },
  {
    title: 'Study Materials',
    description: 'Useful learning materials to help students understand their subjects.',
    icon: FileText,
    items: ['Mathematics', 'Science', 'English and Social Studies']
  },
  {
    title: 'Assignments',
    description: 'Practice questions and assignments to improve your learning.',
    icon: ClipboardList,
    items: ['Homework', 'Practice worksheets', 'Revision exercises']
  },
  {
    title: 'Educational Videos',
    description: 'A place for educational videos and visual explanations of lessons.',
    icon: Video,
    items: ['Science lessons', 'Mathematics tutorials', 'General learning']
  }
];

export default function Learning() {
  return (
    <div className="directory-page">
      <header className="directory-header">
        <a href="/" className="directory-back"><ArrowLeft size={18} /> Back to Home</a>
        <div className="directory-brand"><GraduationCap size={30} /> YOUR SCHOOL NAME</div>
      </header>

      <section className="directory-hero student-hero learning-hero">
        <span>LEARN AND GROW</span>
        <h1>Learning Hub</h1>
        <p>Explore study materials, class notes, assignments and educational resources.</p>
        <strong>Your learning journey starts here</strong>
      </section>

      <main className="directory-content">
        <nav className="student-tabs">
          <a href="/student-corner" className="student-tab">
            <GraduationCap size={19} /> Students
          </a>
          <a href="/learning" className="student-tab active">
            <BookOpen size={19} /> Learning
          </a>
        </nav>

        <div className="directory-title">
          <h2>Explore Learning Resources</h2>
          <p>Everything students need to learn, practise and improve.</p>
        </div>

        <div className="learning-grid">
          {learningResources.map((resource) => {
            const Icon = resource.icon;

            return (
              <article className="learning-card" key={resource.title}>
                <div className="learning-icon">
                  <Icon size={30} />
                </div>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <ul>
                  {resource.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <section className="learning-note">
          <h2>Keep Learning, Keep Growing!</h2>
          <p>
            Visit this page regularly for learning resources and study updates.
            More materials can be added here as they become available.
          </p>
        </section>
      </main>
    </div>
  );
}
