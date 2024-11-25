import React from 'react';
import { useState } from 'react';
import './socialmedia.css';
import './graphicDesign.css';
import GraphicOverlay from '../assets/imgs/graphic-overlay.png'; 
import GraphicGridman from '../assets/imgs/graphic-grid-man.png'; 
import GraphicGridBanner from '../assets/imgs/graphic-grid-banner.png'; 
import GraphicGridBusinesscard from '../assets/imgs/graphic-grid-businesscard.png'; 
import GraphicGridMagazine from '../assets/imgs/graphic-grid-magazine.png'; 
import GraphicGridLogo from '../assets/imgs/graphic-grid-logo.png'; 
import GraphicGridSocialmedia from '../assets/imgs/graphic-grid-socialmedia.png'; 
import GraphicGridGalaxy from '../assets/imgs/graphic-grid-galaxy.png'; 
import GraphicGridInfographicFirst from '../assets/imgs/graphic-grid-infographicfirst.png'; 

import GraphicCup from '../assets/imgs/graphic-cup.png';
import GraphicSky from '../assets/imgs/graphic-sky.png'; 
import Icon from '../assets/imgs/icon1.png';
import ResultWomen from '../assets/imgs/result-women.png';

const GraphicDesign = () => {




  const skills = [
    { name: "Marketing", percentage: 95 },
    { name: "Communication", percentage: 90 },
    { name: "Design", percentage: 78 },
    { name: "Execution", percentage: 99 },
  ];

  const services = [
    "Logos and Branding Designs",
    "Advertisement and Marketing Designs",
    "UI/UX Graphic Designs",
    "Annual Report Designs",
    "Presentation Designs",
    "Marketing Graphic Designs",
    "Web Designs",
    "Google Web Stories Designs",
    "And Other Graphic Designer Services",
  ];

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
    <div className="graphic-design">
      {/* Header Section */}
      <header
        style={{
          backgroundImage: `url(${GraphicOverlay})`,
          height: '400px',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        className="header"
      >
        <div className="overlay">
          <h1>Graphic Design Service</h1>
          <p>HOME / SERVICES / Graphic Design Services</p>
        </div>
      </header>

      {/* About Section */}
      <section className="about-section">
  <div className="content-left">
    <h4 className="content-heading">Rookiezz Solutions</h4>
    <h3>Graphic Design</h3>
    <div className="content-gradient">
      <h1>Design Will Make Everything Possible!</h1>
    </div>
    <p>
      At Rookiezz Solutions, we understand that visual appeal plays a crucial role in brand success.
      Our expert graphic design services are crafted to make your brand stand out, ensuring your
      message resonates with your audience. Whether it's creating eye-catching social media posts,
      compelling infographics, or customized banners, we focus on delivering designs that capture
      attention and spark engagement. Every design we create reflects your brand's unique identity 
      and communicates your story effectively. We work closely with you to understand your goals and 
      bring your vision to life through innovative and impactful visuals. With our design expertise, 
      we help you build a strong, cohesive online presence that leaves a lasting impression. Partner 
      with Rookiezz Solutions and elevate your brand’s visual identity to new heights.
    </p>
    {/* Skills Section */}

    {skills.map((skill, index) => (
      <div key={index} className="skill">
        <div className="progress-bar">
          <div className="progress" style={{ width: `${skill.percentage}%` }}>
            <span className="progress-name">{skill.name}</span>
            <span className="progress-percentage">{skill.percentage}%</span>
          </div>
        </div>
      </div>
    ))}
  </div>

  <div className="content-right">
    <img src={GraphicCup} alt="Infographic Design" className="graphic-img" />

    {/* Services Section */}
    <h3 className="services-title">We Provide Services For:</h3>
    <div className="services-container">
      <ul className="services-list">
        <li>Logos and Branding Designs</li>
        <li>Advertisement and Marketing Designs</li>
        <li>UI/UX Graphic Designs</li>
        <li>Annual Report Designs</li>
        <li>Presentation Designs</li>
        <li>Marketing Graphic Designs</li>
        <li>Web Designs</li>
        <li>Google Web Stories Designs</li>
        <li>And Other Graphic Designer Services</li>
      </ul>
    </div>
  </div>
</section>


  
      {/* Call-to-Action Section */}
      <footer className="cta-section"         style={{
          backgroundImage: `url(${GraphicSky})`,
          height: '400px',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}>
       
        <h2>We Create Designs You Remember</h2>
        <p>
          Please take a moment to explore our diverse graphic design projects, including report design,
          presentation design, Google Web Stories, and more. Highlighting our expertise and creativity in
          various design domains.
        </p>
      </footer>
      {/* Image grid section */}
      <section className="image-grid-section">
 
  <div className="image-grid">
    {/* Row 1 */}
    <div className="grid-item-graphic small">
      <img src={GraphicGridInfographicFirst} alt="Infographic Design" />
      <p>Infographic Designs</p>
    </div>

    <div className="grid-item-graphic large">
      <img src={GraphicGridBanner} alt="Banner Design" />
      <p>Banner Designs</p>
    </div>

    {/* Row 2 */}
    <div className="grid-item-graphic medium">
      <img src={GraphicGridBusinesscard} alt="Business Card Design" />
      <p>Business Card Designs</p>
    </div>
    <div className="grid-item-graphic medium">
      <img src={GraphicGridman} alt="Brochure Design" />
      <p>Brochure Designs</p>
    </div>

    {/* Row 3 */}
    <div className="grid-item-graphic medium">
      <img src={GraphicGridMagazine} alt="Magazine Design" />
      <p>Magazine Designs</p>
    </div>
    <div className="grid-item-graphic medium">
      <img src={GraphicGridLogo} alt="Logo Design" />
      <p>Logo Designs</p>
    </div>

    {/* Row 4 */}
    <div className="grid-item-graphic large">
      <img src={GraphicGridSocialmedia} alt="Custom Design" />
      <p>Custom Designs</p>
    </div>
    <div className="grid-item-graphic small">
      <img src={GraphicGridGalaxy} alt="Creative Design" />
      <p>Creative Designs</p>
    </div>
  </div>
</section>

<section         style={{
          backgroundImage: `url(${GraphicSky})`        
        }} className="brand-definition-section">
  <h1 className="brand-title">
    Unforgettable Designs That Define Your Brand.
  </h1>
  <p className="brand-description">
    At Rookiezz Solutions, we specialize in creating unforgettable designs
    that bring your brand’s vision to life. Our creative approach ensures
    captivating visuals that leave a lasting impression, elevate your brand’s
    identity, and help you stand out effortlessly.
  </p>
  <div className="brand-features">
    <div className="brand-feature">
      <h3 className="feature-title">Top-Notch Quality</h3>
      <p className="feature-description">
        We provide high-quality graphic design services for marketers, SMEs, 
        and enterprise clients to help them promote their brands.
      </p>
    </div>
    <div className="brand-feature">
      <h3 className="feature-title">Super Responsive</h3>
      <p className="feature-description">
        Visual Best aligns highly responsive project managers dedicated to
        fostering prompt and transparent communication with our clients.
      </p>
    </div>
    <div className="brand-feature">
      <h3 className="feature-title">Higher Expertise</h3>
      <p className="feature-description">
        Visual Best brings exceptional expertise to expedite and enhance your
        projects. We deliver quick and professional results and provide
        valuable guidance for projects.
      </p>
    </div>
    <div className="brand-feature">
      <h3 className="feature-title">Higher Expertise</h3>
      <p className="feature-description">
        Visual Best brings exceptional expertise to expedite and enhance your
        projects. We deliver quick and professional results and provide
        valuable guidance for projects.
      </p>
    </div>
  </div>
</section>


<div className="graphic-contact-section">
  <div className="graphic-contact-text">
    <h2>Let's Talk About Your Project</h2>
    <p>
      We are here to provide a quality of works with pure satisfaction spirit
      with our secret spices. Why us? We are the professionals for your
      business to take to the next level.
    </p>
  </div>
  <div className="contact-card-hover contact-subSection-2">{contactForm}</div>
</div>

    </div>
  );
};

export default GraphicDesign;
