import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import NavBar from "../components/NavBar";
import Summary from "../components/Summary";
import SpecializeCard from "../components/SpecializeCard";
import TestimonyCard from "../components/TestimonyCard";
import MotiveCard from "../components/MotiveCard";
import ClientCard from "../components/ClientCard";
import FooterBar from "../components/FooterBar";
import { Logo } from "../assets/imgs/logo.png";
import Icon1 from "../assets/imgs/icon1.png";
import Icon2 from "../assets/imgs/icon2.png";
import Icon3 from "../assets/imgs/icon3.png";
import Icon4 from "../assets/imgs/icon4.png";
import Person1 from "../assets/imgs/person1.png";
import Vision from "../assets/imgs/visioni.jpg";
import Mission from "../assets/imgs/mission.jpg";
import Eye from "../assets/imgs/eye.png";
import Pad from "../assets/imgs/dartpad.png";
import LeftCorner from "../assets/imgs/corner_left.png";
import RightCorner from "../assets/imgs/cornet_right.png";
import Client1 from "../assets/imgs/client1.png";
import Client2 from "../assets/imgs/client2.png";
import Client3 from "../assets/imgs/client3.png";
import Client4 from "../assets/imgs/pdf-client-card.jpeg";
import Client5 from "../assets/imgs/client5.png";
import Banner from "../assets/imgs/meeting.png";
import Gif1 from "../assets/imgs/gif1.gif";
import Gif2 from "../assets/imgs/gif2.gif";
import Gif3 from "../assets/imgs/gif3.gif";
import Gif4 from "../assets/imgs/gif4.gif";
import "./HomePage.css";

export default function HomePage() {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  // Define the variables before using them
  const specializeCards = [
    {
      name: Icon1,
      heading: "Web Design and Development",
      text: "As one of the leading web solutions companies in Chennai, Rookiezz Solutions services are designed to meet industry standards and align perfectly with your business requirements. ",
    },
    {
      name: Icon2,
      heading: "Mobile Application Development",
      text: "We specialize in creating innovative mobile applications for both academic and commercial purposes, exceeding expectations with every project. ",
    },
    {
      name: Icon3,
      heading: "Digital Marketing",
      text: "At Rookiezz Solutions, our expert digital marketing team in Chennai helps grow your business, customer base, brand identity, and overall production through proven strategies. ",
    },
    {
      name: Icon4,
      heading: "Education and Training Support",
      text: "Committed to empowering the next generation, we offer academic project support and programming courses to help individuals meet the demands of today’s digital world and transform their careers. ",
    },
  ];

  const boxItems = [
    {
      index: "box1",
      gif: Gif1,
      content:
        "Craft premium websites at affordable costs to excel in the competitive business landscape with our Web Design and Development solutions. ",
    },
    {
      index: "box2",
      gif: Gif2,
      content:
        "Stay ahead in the digital world with functional, user-friendly, and visually appealing mobile apps through our Mobile App Development services. ",
    },
    {
      index: "box3",
      gif: Gif3,
      content:
        "Stand out in the digital landscape and showcase the value of your brand, products, and services with our Digital Marketing expertise. ",
    },
    {
      index: "box4",
      gif: Gif4,
      content:
        "Enhance your skills, perform better, and secure a bright future with our Academic Project Building and Programming Courses. ",
    },
  ];

  const clients = [
    {
      name: "Kutty Nadar Jewellers",
      image: Client1,
      text: "Developing a comprehensive ERP system with custom inventory management and billing solutions to streamline their operations.",
    },
    {
      name: "Vebas Crafts",
      image: Client2,
      text: "Created a user-friendly website to enhance their online presence, showcasing their craftsmanship and boosting their business.",
    },
    {
      name: "Xpressify",
      image: Client3,
      text: "Developed a drop-shipping e-commerce platform specializing in selling gifts, gadgets, and home decor.",
    },
    {
      name: "PDF Whisper",
      image: Client4,
      text: "A tool that processes and analyzes PDF documents using language models and embeddings to enhance data extraction.",
    },
    {
      name: "Exam Management System",
      image: Client5,
      text: "Supported a student with their Exam Management System project, simplifying and explaining every detail.",
    },
  ];

  const motives = [
    {
      image: Eye,
      text: <b>At Rookiezz Solutions, vision is to help businesses thrive with customized digital IT solutions while empowering students and youth with essential technical skills. We aim to blend education, technology, and social impact, creating a future where both businesses and individuals flourish</b>,
      bg: Vision,
    },
    {
      image: Pad,
      text: <b>At Rookiezz Solutions, we are dedicated to enabling business success by delivering meaningful, customized solutions. We empower students and youth through skill-building initiatives and workshops, fostering learning and growth, while giving back to society and contributing to positive social impact</b>,
      bg: Mission,
    },
  ];

  return (
    <div className="homepage">
      <div style={{ display: "flex", justifyContent: "center" }}>
        <NavBar />
      </div>

      <div
        className="registernow-container"
        style={{ marginTop: "100px", paddingLeft: "1100px" }}
        data-aos="fade-down"
      >
        <button className="register-now">Lets Talk</button>
      </div>

      <div className="gif-image-container1 " style={{ width: '100%', position: 'relative'}}>
        {boxItems.map((box, i) => (
          <div
            className={`section-container ${box.index}`}
            data-aos="fade-up"
            key={box}
          >
            <p className="section-text">{box.content}</p>
            <img className="home-gif" src={box.gif} alt={`Gif ${i}`} />
          </div>
        ))}
      </div>

      <div
        className="book-a-container"
        data-aos="zoom-in"
      >
        <button className="book-a-call">
          <span className="btn-text-one">Book A Call</span>
          <span className="btn-text-two">Book A Call</span>
        </button>
      </div>
      <Summary />
      <div className="sp-text">
        <h2>We Specialize</h2>
      </div>
      <div className="specialize-container" data-aos="fade-right">
        {specializeCards.map((item, idx) => (
          <SpecializeCard
            key={idx}
            image={item.name}
            heading={item.heading}
            text={item.text}
          />
        ))}
      </div>


      <div className="motives-container">
        {motives.map((motive, idx) => (
          <div
            key={idx}
            className="motive-card card-hover"
            style={{
              backgroundImage: `url(${motive.bg})`,
              backgroundSize: "cover",
            }}
            data-aos="fade-up"
          >
            <img src={motive.image} alt={`Motive ${idx}`} />
            <p style={{paddingBottom: '20%', textAlign: "justify", paddingLeft: '5%', paddingRight: '5%' }}>{motive.text}</p>
          </div>
        ))}
      </div>

      <div className="query-card" data-aos="fade-up">
        <h3 className="innovtext"> Innovating Solutions, Redefining Standards</h3>
        <p className="query-text">
          Driven by innovation and a passion for excellence, we focus on
          creating impactful solutions that address real-world challenges. With
          a dedicated team of experts and a forward-thinking approach, we strive
          to redefine standards and make a lasting difference.We specialize in
          designing and developing products that address modern-day challenges,
          from idea to launch. Our process ensures quality, efficiency, and
          scalability.
        </p>
        <div className="input-container">
          <input
            className="query-input"
            type="text"
            placeholder="Any Queries?"
          />
          <button className="query-button">Register Free Demo</button>
        </div>
        <img className="left-corner" src={LeftCorner} alt="Rookiezz" />
        <img className="right-corner" src={RightCorner} alt="Solutions" />
      </div>

      <div className="sp-text">
        <h2 style={{ fontSize: "32px" }}>Key Client and Projects</h2>
      </div>
      <div className="clients-container" data-aos="zoom-in">
        {clients.map((client, idx) => (
          <ClientCard
            key={idx}
            name={client.name}
            image={client.image}
            text={client.text}
          />
        ))}
      </div>
      {/* Motives Section */}

      <div
        className="banner"
        style={{
          backgroundImage: `url(${Banner})`,
          backgroundSize: "cover",
          boxShadow: "inset 0 0 0 1000px rgba(0,0,0,.6)",
        }}
        data-aos="fade-up"

      >
        <div className="banner-container1"><div className="banner-container">
          <h3 className="banner-title">Academic and Research Projects</h3>
          <p className="banner-text text-1">
          At Rookiezz Solutions, we empower students with innovative solutions for 
          their academic and research pursuits. We specialize in AI and machine learning projects,
           tailored to support IEEE research papers, theses, and advanced academic work for BE, ME, and MCA students. 
          </p>
          <p className="banner-text text-2">
          We also create customized mobile and software development projects,
           offering a unique opportunity for students to gain hands on experience,
            enhance practical skills, and prepare for real world challenges.
             Unlock your potential with projects that make a difference! 
          </p>
        </div>

      </div></div>
      <h3 className="section-heading" data-aos="flip-down">
        Our Client Says
      </h3>
      <TestimonyCard data-aos="fade-left" />


      <div style={{width: '100%'}}><FooterBar /></div>
    </div>
  );
}
