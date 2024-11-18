import React, { useState } from "react";
import NavBar from "../components/NavBar";
import FooterBar from "../components/FooterBar";
import mailIcon from "../assets/imgs/mail-icon.png";
import callIcon from "../assets/imgs/phone-call-icon.png";
import map from "../assets/imgs/gmap.png";
import instaIcon from "../assets/imgs/con-insta.png";
import fbIcon from "../assets/imgs/con-fb.png";
import xIcon from "../assets/imgs/con-x.png";
import LinkedInIcon from "../assets/imgs/con-linkedin.png";
import './Contact.css'
const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contactNumber: "",
    projectType: "",
    message: "",
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const requestData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        contactNumber: formData.contactNumber,
        projectType: formData.projectType,
        message: formData.message,
      };
    
      try {
        const response = await fetch("https://www.rookiezzsolutions.com/contact/contactForm", {
          method: "POST",
          headers: {
            "Content-Type": "application/json", 
            "Authorization":"Basic Z2lnYWNoYWQ6aWRrVGhlUGFzc3dvcmQ="
          },
          body: JSON.stringify(requestData),
        });
    
        if (response.ok) {
          const result = await response.json();
          console.log("Form submitted successfully:", result);
        } else {
          console.error("Error submitting form:", response.status);
        }
      } catch (error) {
        console.error("Error submitting form:", error);
      }
    console.log(formData);
  };

  const contactForm = (
    <div className="contact-form-container">
      <p className="contact-form-title">Get In Touch</p>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="name-group">
          <div className="form-group">
            <input
              type="text"
              id="firstName"
              name="firstName"
              placeholder="First Name*"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              id="lastName"
              name="lastName"
              placeholder="Last Name*"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <input
            type="email"
            id="email"
            name="email"
            placeholder="E-mail Id*"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <input
            type="tel"
            id="contactNumber"
            name="contactNumber"
            placeholder="Contact Number*"
            value={formData.contactNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <input
            id="projectType"
            name="projectType"
            placeholder="Type of Service"
            value={formData.projectType}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <textarea
            id="message"
            name="message"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group form-group-btn">
          <button type="submit" className="submit-btn">
            Submit{" "}
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="contact-main-container">
      <nav style={{ display: "flex", justifyContent: "center" }}>
        <NavBar />
      </nav>

      <div className="registernow-container" style={{ marginTop: "100px" }}>
        <button className="register-now">Let's Talk</button>
      </div>
      {/* section 1  */}
      <section className="contact-section-1">
        <div className="contact-subSection-1">
          {/* <p className="contactUs-text">Contact Us</p> */}
          <h1 className="contactUs-title">
            Get in touch: We’re here to answer your questions
          </h1>

          <div className="desc-container">
            <div className="desc-sub-container">
               <div className="centrealignmentcontact info mail-cont " >
              <div style={{display:'flex', alignItems:'center',paddingLeft:'5px'}}>
                <img src={mailIcon} width="20px" height="20px" alt="mail id of rookiezz solutions"/>
              </div>
              <p
                style={{
                  color: "white",
                  fontSize: "10px",
                  textAlign: "center",
                }}
              >
                <a style={{color: "white", textDecoration: "none"}} href="mailto:contact@rookiezzsolutions.com">
                    contact@rookiezzsolutions.com
                </a>
              </p>
            </div>
              <p className="contact-desc desc-title">Customer Support</p>
              <p className="contact-desc desc-description  desc-description1 ">
                Our support team is available around the clock to help you with
                any queries
              </p>
            </div>

            <div className="desc-sub-container">

                <div className="info phone-cont">
              <div style={{display:'flex', alignItems:'center',paddingLeft:'5px'}}>
                <img src={callIcon} width="20px" height="20px" alt="contact number of Rookiezz Solutions"/>
              </div>
              <p
                style={{
                  color: "white",
                  fontSize: "10px",
                  textAlign: "center",
                }}
              >
                <a style={{color: "white", textDecoration: "none"}} href="tel:+919894501379">+91-98945 01379</a>
              </p>
            </div>

              <p className="contact-desc desc-title">
                Feedback and Suggestions
              </p>
              <p className="contact-desc desc-description">
                We value your important feedbacks and are continuously working
                towards improving ourselves to help you better.
              </p>
            </div>
          </div>
        </div>
        <div className="contact-card-hover contact-subSection-2">{contactForm} </div>
      </section>
      {/* section 2 */}
      <section className="section-2">
        <div className="sec-2-sub sec-2-sub-1">
          {/* <a href=""><img src={map} /></a> */}
          <iframe style={{borderRadius: '5%'}} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d486.23332544462244!2d80.21213683355087!3d12.851891290409334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525bfbb8dbe88d%3A0xd2738c505887a814!2sSri%20Sai%20Avenue%20Annexe!5e0!3m2!1sen!2sin!4v1731855657412!5m2!1sen!2sin" width="600" height="550" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <div className="contact-card-hover sec-2-sub sec-2-sub-2">
          <div>
            <div>
              <p style={{ fontSize: "25px", margin: "1rem 0" }}>
                You can find us at
              </p>
            </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            
            <p>Headquarters</p>
            <div style={{ fontSize: "14px" }}>
              Sri Sai Avenue Annexue,
              <br />
              Navalur, Chennai-600130, 
              <br />
              Tamil Nadu, India
              <br />
            </div>
            <p style={{ margin: "1.5rem 0" }}>+91-9894501379</p>
            <p style={{ fontSize: "22px" }}>Our socials</p>
            {/* <p style={{ fontSize: "22px",marginBottom:"0.5rem" }}>You Can Follow Us </p> */}
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                <a href="https://www.instagram.com/rookiezz_solutions?igsh=MTkzMHJsbWF2eHNxcQ=="><img src={instaIcon} width="30px" height="30px" alt="rookiezz solutions Instagram" /></a>
                <a href="https://www.facebook.com/profile.php?id=61567927510136&mibextid=ZbWKwL"><img src={fbIcon} width="30px" height="30px" alt="rookiezz solutions Facebook"/></a>
                <a href="https://x.com/RookiezzSol"><img src={xIcon} width="30px" height="30px" alt="rookiezz solutions X Page"/></a>
                <a href="https://www.linkedin.com/company/rookiezz-solutions/"><img src={LinkedInIcon} width="30px" height="30px" alt="rookiezz solutions LinkedIn" /></a>
              </div>
          </div>
          </div>
        </div>
      </section>

      <FooterBar />
    </div>
  );
};

export default ContactPage;
