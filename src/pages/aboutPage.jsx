import React from "react";
import NavBar from "../components/NavBar";
import MottoCard from "../components/mottoCard";
import People1 from "../assets/imgs/aboutPeople.png";
import People2 from "../assets/imgs/people-2.png";
import FooterBar from "../components/FooterBar";
import Gif1 from "../assets/imgs/goal.gif";
import BlueArrow from "../assets/imgs/arrowBlueIcon.png";
import Graph from "../assets/imgs/graph.gif";
import FaqSection from "../components/About/Faq";
import './About.css';

const AboutPage = () => {
  return (
    <div style={{ backgroundColor: "#D9D9D9", width: '100vw' }}>
      <nav style={{ display: "flex", justifyContent: "center",paddingTop:'2rem' }}>
        <NavBar />
      </nav>  
      <div className="about-mainContainer">
        <div className=".about-content" style={{ flex: 0.6 }}>
          <div className="motto-sub-1">
            {/* <div className="motto-title">About us</div> */}
           
            <div className="motto-line-header">

              <div className="motto-line-img">
                  <img src={Graph} alt="motto-logo-rookiezzsolutions"/>
              </div>

              <div className="motto-line-div">
                <p className="motto-line line-1">Motto</p>
                <p className="motto-line line-2">"Ignite the Growth"</p>
              </div>

            </div>
          </div>
          <div className="motto-description">
           <p style={{textAlign: "justify"}} className="motto-para"> To help businesses thrive with customized 
            digital solutions while empowering students and youth with technical skills, 
            Rookiezz Solutions blends education, technology, and social impact to create a future 
            where both businesses and individuals flourish. Founded in 2024, Rookiezz Solutions began with a desire to simplify business management through our powerful and intuitive services.</p>

            <p style={{marginTop:"24px", textAlign: "justify"}}>
            At Rookiezz Solutions, vision is to help businesses thrive with customized digital 
            IT solutions while empowering students and youth with essential technical skills. We aim to blend education, technology, and social impact,
             creating a future where both businesses and individuals flourish.
                </p>
          </div>
        </div>
        <div className="about-goalContainer">
          <div>
            <MottoCard imgSrc={Gif1} />
          </div>
        </div>
      </div>

      {/* second section */}
      <section className="about-section-2">
        <div className="section2-img">
          <img src={People1} height="250px" width="200px" alt="rookiezzsolutions Team" />
        </div>
        <div className="section2-desc-container">
          <p className="section2-head">
            "In the world of business, those who dream big set the path for the
            rest to follow."
          </p>
          <p className="section2-desc">
          At Rookiezz Solutions, we aim to ignite growth in all aspects, including business expansion, 
          knowledge enhancement, lifestyle improvement, and societal progress, creating a comprehensive and positive impact for our clients and communities.
          </p>
        </div>
      </section>

      {/* section - 3 */}
      <section className="about-section-3">
        <div className="section3-img">
          <img src={People2} alt="Rookiezz Solutions Employees"/>
        </div>
        <div className="motto-card-data">
          <MottoCard
            title={"Why Choose Rookiezz Solutions?"}
            isButtonReq={true}
            imgSrc={BlueArrow}
          />
        </div>
      </section>
      <FaqSection/>

      {/* Footer */}
      <FooterBar />
    </div>
  );
};

export default AboutPage;
