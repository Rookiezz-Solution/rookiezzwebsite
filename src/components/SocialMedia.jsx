import React from 'react';
import './socialmedia.css';
import SocialMobile from '../assets/imgs/social-mobile.png'; 
import SocialLaptop from '../assets/imgs/social-laptop.png'
import LaptopGif from '../assets/imgs/comp-gif.gif'
import Icon from '../assets/imgs/icon1.png'
import ResultWomen from '../assets/imgs/result-women.png'
const SocialMedia= () => {
    const services = [
        {
          id: 1,
          title: "Social Media Calendar",
          description:
            "We plan your social media strategy with a customized calendar ensuring consistency, timely posts, and maximum audience engagement.",
          icon: Icon,
        },
        {
          id: 2,
          title: "Content Creation",
          description:
            "We handle content creation and scheduling, delivering engaging posts consistently while saving you time and boosting your online presence.",
          icon: Icon,
        },
        {
          id: 3,
          title: "Social Media Analytics",
          description:
            "We analyze your social media data to provide actionable insights, helping you optimize strategies and drive better results.",
          icon: Icon,
        },
      ];
  return (
    <div className="social-media">
      {/* Header Section */}
      <header 
      style={{
        backgroundImage: `url(${SocialMobile})`,
        height: '400px',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
       className="header">
        <div className="overlay">
          <h1>Social Media Management</h1>
          <p>HOME / SERVICES / Social Media Management</p>
        </div>
      </header>

      {/* Content Section */}
      <section className="content-section">
        <div className="content-text">
          <h4 className='content-heading'>Rookiezz Solutions</h4>
          <h3>Social Media Management</h3>

          <h1>
    Build 
    A Stronger Future For Your Brand.
  </h1>
          <p className='content-desc'>
            Social media is the beating heart of modern communication and connection. At Rookiezz
            Solutions, we craft personalized strategies that ensure real impact. Your brand deserves to
            shine brighter and stand taller than ever. We design captivating, creative content that
            sparks conversations and builds trust. From posts to stories, every detail is tailored to
            engage your audience.
          </p>
          <p className='content-desc'>
            With Rookiezz Solutions, your brand will thrive in a competitive marketplace. Unlock your
            potential and transform your social media into your biggest asset. Let’s build something
            extraordinary together starting with one impactful post. Our mission is simple, to turn your
            social media into a powerhouse for growth. With creative strategies and impactful content, we
            help your brand connect, engage, and thrive in the digital world. Let’s make every click count!
          </p>
        </div>
        <div className="content-image">
          <img
            src={SocialLaptop} // Replace with your image URL
            alt="Social Media Management"
          />
        </div>
      </section>
      <section>
      <div className="streamline-container">
      <h1 className="header-stream">Streamline Your Business</h1>
      </div>
      <div className="service-cards">
        {services.map((service) => (
          <div
            key={service.id}
            className={`service-card `}
          >
            <div className="icon-wrapper">
              <img src={service.icon} alt={service.title} className="icon" />
            </div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    
    </section>
    <section className="trust-brand-section">
  <div className="row">
    {/* Left Section */}
    <div className="content-block">
      <h2>Building Trust Matters</h2>
      <p>
        Building trust is key to forming lasting relationships, increasing
        engagement, fostering loyalty, boosting customer retention, and
        enhancing your brand’s reputation.
      </p>
    </div>
    <div className="illustration">
      <img
        src={LaptopGif} // Replace with actual image path
        alt="Building Trust Illustration"
      />
    </div>
  </div>

  <div className="row">
    {/* Right Section */}
    <div className="illustration">
      <img
        src={LaptopGif} // Replace with actual image path
        alt="Brand Awareness Illustration"
      />
    </div>
    <div className="content-block">
      <h2>Brand Awareness</h2>
      <p>
        Brand awareness is crucial as it helps establish trust, recognition,
        and credibility in the market. It’s the first step in building a loyal
        customer base and driving long-term success.
      </p>
    </div>
  </div>
</section>
            {/* New Section: Real Results */}
            <section className="real-results-section">
                <h1 className="section-title">Real Results, Real Stories</h1>
                    <section className="testimonial-section">
        <div className="testimonial-cards">
            <div className="testimonial-card card-hover">
            <img src={ResultWomen} alt="Bennitton" />
            <h2>Bennitton</h2>
            <span>Freelancer</span>
            <p>
                "Rookiezz Solutions transformed my social media presence. Their
                strategies helped me attract more clients, engage my audience, and
                boost my visibility. Truly a game-changer for my freelance
                business!"
            </p>
            </div>
            <div className="testimonial-card card-hover">
            <img src={ResultWomen} alt="Lisa Adams" />
            <h2>Lisa Adams</h2>
            <span>Marketing Director</span>
            <p>
                "Rookiezz Solutions has been a game-changer for our digital
                marketing efforts. Their strategic approach has significantly
                increased our engagement, brand awareness, and lead generation.
                Highly recommend!"
            </p>
            </div>
            <div className="testimonial-card card-hover">
            <img src={ResultWomen} alt="Josh Williams" />
            <h2>Josh Williams</h2>
            <span>Social Media Manager</span>
            <p>
                "Working with Rookiezz Solutions has been fantastic! Their social
                media strategies have elevated our brand's presence, increased
                audience engagement, and driven real growth in customer loyalty.
                Exceptional results!"
            </p>
            </div>
        </div>
        </section>
            </section>
                        {/* Why Choose Us Section */}
                        <section className="why-choose-us-section">
                <h1>Why Choose Rookiezz Solutions?</h1>
                <p>
                    At Rookiezz Solutions, we understand that every brand is unique, which is why we create personalized
                    social media strategies to meet your specific goals. Our team combines creativity, industry expertise,
                    and data-driven insights to craft compelling content that engages your audience and drives meaningful
                    results. We focus on increasing brand awareness, boosting engagement, and building long-term customer
                    loyalty. With consistent execution and measurable growth, we help your brand thrive in a competitive market.
                    Choose Rookiezz Solutions to elevate your online presence and unlock your brand’s full potential.
                </p>
                <div className="choose-us-cards">
                    <div className="card">
                        <h2>Customized Strategies</h2>
                        <p>We develop personalized social media plans that align with your specific goals, target audience, and business needs, ensuring maximum engagement and impact.</p>
                    </div>
                    <div className="card">
                        <h2>Expert Content Creation</h2>
                        <p>Our creative team produces high-quality, compelling content designed to engage your audience, boost brand visibility, and spark meaningful conversations.</p>
                    </div>
                    <div className="card">
                        <h2>Data-Driven Insights</h2>
                        <p>We use detailed analytics to monitor performance, refine strategies, and make data-backed decisions, ensuring continuous optimization and better results over time.</p>
                    </div>
                    <div className="card">
                        <h2>Consistent Execution</h2>
                        <p>We ensure your brand maintains a strong and consistent online presence by posting timely, relevant content that resonates with your audience.</p>
                    </div>
                    <div className="card">
                        <h2>Brand Growth</h2>
                        <p>Our approach is focused on increasing brand visibility, driving audience engagement, and fostering long-term customer loyalty to achieve measurable growth.</p>
                    </div>
                    <div className="card">
                        <h2>Dedicated Support</h2>
                        <p>Our team provides ongoing support and expert guidance, offering tailored recommendations to help you achieve your social media goals and maintain success.</p>
                    </div>
                </div>
            </section>



    </div>
  );
};

export default SocialMedia;
