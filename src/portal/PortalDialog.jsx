import React, { useId, useLayoutEffect, useRef } from 'react';
import { BookOpen, Megaphone, X } from 'lucide-react';
import './portal-forms.css';

const subjects = ['Mathematics', 'Science', 'English', 'History', 'Computer Science'];

export default function PortalDialog({ kind, onClose, onSubmit, error }) {
  const dialogRef = useRef(null);
  const titleInput = useRef(null);
  const id = useId();
  const isHomework = kind === 'homework';
  const title = isHomework ? 'Add homework' : 'Publish announcement';
  const Icon = isHomework ? BookOpen : Megaphone;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;

    dialog.showModal();
    titleInput.current.focus();

    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      className="portal-dialog"
      ref={dialogRef}
      aria-labelledby={`${id}-heading`}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="portal-dialog-card">
        <header className="portal-dialog-header">
          <div className="portal-dialog-title">
            <span><Icon size={20} aria-hidden="true" /></span>
            <h2 id={`${id}-heading`}>{title}</h2>
          </div>
          <button className="portal-dialog-close" type="button" onClick={onClose} aria-label="Close dialog">
            <X size={21} aria-hidden="true" />
          </button>
        </header>

        <form className="portal-form" onSubmit={onSubmit}>
          <div className="portal-form-field">
            <label htmlFor={`${id}-title`}>{isHomework ? 'Homework title' : 'Announcement title'}</label>
            <input id={`${id}-title`} name="title" ref={titleInput} required />
          </div>

          {isHomework ? (
            <>
              <div className="portal-form-field">
                <label htmlFor={`${id}-subject`}>Subject</label>
                <select id={`${id}-subject`} name="subject" required>
                  {subjects.map(subject => <option key={subject}>{subject}</option>)}
                </select>
              </div>
              <div className="portal-form-field">
                <label htmlFor={`${id}-due`}>Due date</label>
                <input id={`${id}-due`} name="due" type="date" required />
              </div>
            </>
          ) : (
            <>
              <div className="portal-form-field">
                <label htmlFor={`${id}-type`}>Notice type</label>
                <select id={`${id}-type`} name="tag">
                  <option>Notice</option>
                  <option>Meeting</option>
                  <option>Event</option>
                  <option>Urgent</option>
                </select>
              </div>
              <div className="portal-form-field">
                <label htmlFor={`${id}-message`}>Message</label>
                <textarea id={`${id}-message`} name="body" rows="4" required />
              </div>
            </>
          )}

          {error && <p className="portal-form-error" role="alert">{error}</p>}
          <div className="portal-dialog-actions">
            <button className="portal-form-button portal-form-secondary" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="portal-form-button portal-form-primary" type="submit">
              {title}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
