import { useState } from 'react';
import './Modal.css';

function Modal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [message, setMessage] = useState('');
  const [selectedOption, setSelectedOption] = useState('');
  const [otherText, setOtherText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    confirmEmail: '',
    message: ''
  });

  const validateField = (field, value) => {
    switch (field) {
      case 'name':
        return value.trim() ? '' : 'Name is required';
      case 'email':
        return !value.trim() ? 'Email is required' :
          !value.includes('@') ? 'Email must contain @' : '';
      case 'confirmEmail':
        return !value.trim() ? 'Confirm email is required' :
          value !== email ? 'Emails must match' : '';
      case 'message':
        return !value.trim() ? 'Message is required' :
          value.length < 5 ? 'Message must be at least 5 characters long' : '';
      default:
        return '';
    }
  };

  const handleChange = (field, value) => {
    const error = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: error }));

    switch (field) {
      case 'name':
        setName(value);
        break;
      case 'email':
        setEmail(value);
        if (confirmEmail) {
          setErrors(prev => ({
            ...prev,
            confirmEmail: value === confirmEmail ? '' : 'Emails must match'
          }));
        }
        break;
      case 'confirmEmail':
        setConfirmEmail(value);
        break;
      case 'message':
        setMessage(value);
        break;
      case 'otherText':
        setOtherText(value);
        break;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameError = validateField('name', name);
    const emailError = validateField('email', email);
    const confirmError = validateField('confirmEmail', confirmEmail);
    const messageError = validateField('message', message);

    setErrors({
      name: nameError,
      email: emailError,
      confirmEmail: confirmError,
      message: messageError
    });

    if (!nameError && !emailError && !confirmError && !messageError && selectedOption) {
      setSubmitted(true);
    } else if (!selectedOption) {
      alert('Please select a reason for contact');
    }
  };

  if (!isOpen) return null;

  return (
    <main className="modal-overlay">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        aria-describedby="modalDescription"
      >
        {!submitted ? (
          <>
            <h2 id="modalTitle">Contact Me</h2>
            <p id="modalDescription">Please fill out the form below to get in touch.</p>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Name: <span className="required-fields">*</span></label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  required
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email: <span className="required-fields">*</span></label>
                <input
                  type="text"
                  id="email"
                  value={email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmEmail">Confirm Email: <span className="required-fields">*</span></label>
                <input
                  type="text"
                  id="confirmEmail"
                  value={confirmEmail}
                  onChange={(e) => handleChange('confirmEmail', e.target.value)}
                  required
                />
                {errors.confirmEmail && (
                  <span className="error-message">{errors.confirmEmail}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message: <span className="required-fields">*</span></label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  required
                />
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              <div className="dropdown-group form-group">
                <label htmlFor="reason">Reason for Contact:</label>
                <select
                  id="reason"
                  value={selectedOption}
                  onChange={(e) => {
                    setSelectedOption(e.target.value);
                    if (e.target.value !== "Other") {
                      setOtherText('');
                    }
                  }}
                >
                  <option value="">Select an option</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Project Collaboration">Project Collaboration</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Job Opportunity">Job Opportunity</option>
                  <option value="Other">Other</option>
                </select>

                {selectedOption === "Other" && (
                  <>
                    <label htmlFor="otherText">Please specify:</label>
                    <input
                      type="text"
                      id="otherText"
                      value={otherText}
                      onChange={(e) => handleChange('otherText', e.target.value)}
                    />
                  </>
                )}
              </div>

              <p className="required-fields">* indicates required fields</p>

              <div className="button-group">
                <button type="button" onClick={onClose}>Cancel</button>
                <button type="submit">Submit</button>
              </div>
            </form>
          </>
        ) : (
          <div className="submission-details">
            <h2>Submitted Details</h2>
            <div className="details-group">
              <p><strong>Name:</strong> {name}</p>
              <p><strong>Email:</strong> {email}</p>
              <p><strong>Confirm Email:</strong> {confirmEmail}</p>
              <p><strong>Message:</strong> {message}</p>
              {selectedOption && (
                <p><strong>Reason for Contact:</strong> {selectedOption}</p>
              )}
              {selectedOption === "Other" && otherText && (
                <p><strong>Other Reason:</strong> {otherText}</p>
              )}
            </div>
            <button onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Modal;