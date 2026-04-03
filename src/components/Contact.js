import React, { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container text-center">
        <h2>Contact</h2>

        <form onSubmit={handleSubmit}>
          <input className="form-control my-2" placeholder="Name" required />
          <input className="form-control my-2" placeholder="Email" required />
          <textarea className="form-control my-2" placeholder="Message" required />
          <button className="btn btn-primary">Submit</button>
        </form>

        {submitted && <p className="text-success mt-3">Message Sent</p>}
      </div>
    </section>
  );
}

export default Contact;