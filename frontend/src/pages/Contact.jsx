import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/contact.css";

const Contact = () => {
  return (
    <>
      
      {/* Hero Section */}
   

           <section
  className="hero-contact"
  style={{
    backgroundImage: `url(${require("../assets/img20.jpg")})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    padding: "80px 0",
    textAlign: "center",
  }}
>
  <div className="container">
    <h1>Contact Us</h1>
    <p>
     Get in touch with the University   
    </p>
  </div>
</section>

      {/* Contact Section */}
      <section className="container">
        <h2 className="section-title text-center">Send Us a Message</h2>
        <div className="row">
          {/* Contact Form */}
          <div className="col-md-6 mb-4">
            <form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Your Message
                </label>
                <textarea
                  id="message"
                  className="form-control"
                  rows="4"
                  placeholder="Enter your message"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="col-md-6 mb-4">
            <h4>Department Address</h4>
            <p>
              Department of Computer Science,
              <br />
              Your College Name,
              <br />
              Your College Address,
              <br />
              City, State, PINCODE.
            </p>
            <p>
              <strong>Email:</strong> csdept@yourcollege.edu
            </p>
            <p>
              <strong>Phone:</strong> +91-12345-67890
            </p>

            {/* Google Map */}
            <div className="mt-3">
              <iframe
                title="Department Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.8391898171!2d77.06889947774078!3d28.52728034385627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce30f5b47479f%3A0x8a0f760be7967cbe!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-3 bg-light mt-4">
        <p>&copy; 2025 Department of Computer Science, Your College Name</p>
        <p>Contact: csdept@yourcollege.edu | +91-12345-67890</p>
      </footer>
    </>
  );
};

export default Contact;
