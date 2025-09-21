import React from 'react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder: real implementation should send to API or email service
    alert('Thanks — your message was received (demo).');
  };

  return (
    <div className="container">
      <h1>Contact Us</h1>
      <p>If you have questions about orders, prescriptions, or deliveries, please use the form below and our team will get back to you within one business day.</p>

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="mb-3">
          <label className="form-label">Full name</label>
          <input type="text" className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Email or mobile</label>
          <input type="text" className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea className="form-control" rows="4" required></textarea>
        </div>

        <button className="btn btn-primary" type="submit">Send message</button>
      </form>
    </div>
  );
};

export default Contact;
