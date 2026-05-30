import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaUser
} from "react-icons/fa";

import contactImage from "../assets/contact.png";

function Contact() {
  return (
    <section className="contact" id="contact">
      


      
      <h2>Contact</h2>

      <div className="contact-container">

        {/* Left Side */}

        <div className="contact-left">

          <p>
            Feel free to contact me for internships,
            projects and collaboration opportunities.
          </p>

          <div className="contact-info">

            <p>
              <FaUser className="icon" />
              Veerepalli Praveen
            </p>

            <p>
              <FaEnvelope className="icon" />
              praveenveerepalli729@gmail.com
            </p>

            <p>
              <FaMapMarkerAlt className="icon" />
              Andhra Pradesh, India
            </p>

          </div>

          <div className="social-icons">

            <a
              href="https://github.com/praveen-vereepalli"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        {/* Right Side */}

        <div className="contact-right">

          <img
            src={contactImage}
            alt="contact"
          />

        </div>

      </div>

    </section>
  );
}


export default Contact;