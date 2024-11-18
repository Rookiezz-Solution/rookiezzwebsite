import React, { useState } from "react";
import arrowUpIcon from "../../assets/imgs/arrow-up.png";
import arrowDownIcon from "../../assets/imgs/arrow-down.png";

const FaqSection = () => {
  const [visibleFAQIndices, setVisibleFAQIndices] = useState([0, 1, 2]); // Initially show 3 FAQs
  const [activeQuestion, setActiveQuestion] = useState(null);

  const handleFAQClick = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);

    // When 6 FAQs are visible and the user clicks, add 2 more and remove the first 2
    if (visibleFAQIndices.length >= 6) {
      setVisibleFAQIndices((prev) => {
        const nextFAQs = [...prev.slice(2), prev[prev.length - 1] + 1, prev[prev.length - 1] + 2];
        return nextFAQs.slice(0, 6); // Keep the visible list to 6
      });
    } else {
      // Add 2 more FAQs when there are fewer than 6 FAQs visible
      if (visibleFAQIndices.length < faqs.length) {
        setVisibleFAQIndices((prev) => {
          const lastIndex = prev[prev.length - 1];
          const additionalFAQs = [lastIndex + 1, lastIndex + 2].filter((i) => i < faqs.length);
          return [...prev, ...additionalFAQs].slice(0, 6); // Keep the visible list to 6
        });
      }
    }
  };

  const faqs = [
    {
      question: "What services does Rookiezz Solutions offer?",
      answer:
        "We specialize in software and web development, ERP and CRM solutions, mobile app development, AI integration, e-commerce platforms, graphic design, and programming training with 24/7 support.",
    },
    {
      question: "Who can benefit from your services?",
      answer:
        "Our services cater to businesses looking for tailored software solutions, as well as students and aspiring developers seeking to improve their technical skills through practical courses and project support.",
    },
    {
      question: "How does Rookiezz Solutions help businesses?",
      answer:
        "We provide businesses with customized digital solutions such as website development, ERP and CRM systems, e-commerce support, and branding, helping them grow and optimize their operations effectively.",
    },
    {
      question: "How can I get in touch with Rookiezz Solutions?",
      answer:
        "You can contact us via phone at 9894501379, email us at sales@rookiezzsolutions.com, or reach out through our website for inquiries, support, or to get started with a new project.",
    },
    {
      question: "What makes Rookiezz Solutions unique?",
      answer:
        "We focus on delivering cost-effective solutions with a team of experienced developers who prioritize innovation and quality.",
    },
    {
      question: "Do you offer support after project completion?",
      answer:
        "Yes, we provide post-project support and maintenance to ensure your solutions remain functional and up-to-date.",
    },
    {
      question: "What programming languages do you specialize in?",
      answer:
        "Our team is proficient in Python, Java, C, JavaScript, and frameworks like Flask, Django, React, and Spring Boot to deliver robust solutions.",
    },
    {
      question: "Do you offer training for aspiring developers?",
      answer:
        "Yes, we offer training programs in programming languages, web development, and project-building, including government-registered certification upon course completion.",
    },
    {
      question: "Can Rookiezz Solutions handle e-commerce website development?",
      answer:
        "Absolutely! We design and develop customized e-commerce platforms, integrate payment gateways, and offer product listing support to enhance your online store.",
    },
    {
      question: "What industries does Rookiezz Solutions cater to?",
      answer:
        "We serve a variety of industries including retail, healthcare, education, and startups, providing tailored solutions for their unique needs.",
    },
    {
      question: "Do you provide mobile app development services?",
      answer:
        "Yes, we develop intuitive and user-friendly mobile applications for both Android and iOS platforms, customized to your requirements.",
    },
    {
      question: "How does Rookiezz Solutions ensure quality in its projects?",
      answer:
        "We follow a robust project management approach, including requirement analysis, testing, and iterative development to deliver high-quality results.",
    },
    {
      question: "Can you help integrate AI into business processes?",
      answer:
        "Yes, we offer AI solutions to enhance business processes, including chatbot integration, data analysis, and workflow optimization.",
    },
    {
      question: "What is your approach to web development?",
      answer:
        "Our web development process involves understanding your business needs, creating responsive and SEO-friendly designs, and delivering feature-rich websites.",
    },
    {
      question: "Do you offer cloud-based solutions?",
      answer:
        "Yes, we develop and deploy cloud applications that are scalable and secure, ensuring seamless accessibility for your business.",
    },
    {
      question: "How long does it take to complete a project?",
      answer:
        "Project timelines vary based on the scope and complexity, but we provide clear deadlines and regular updates to ensure transparency.",
    },
    {
      question: "Can you customize ERP or CRM software for my business?",
      answer:
        "Yes, we specialize in developing and customizing ERP and CRM solutions to meet the specific needs of your business.",
    },
    {
      question: "What types of certifications do you provide for your training programs?",
      answer:
        "We provide government-registered certifications upon successful completion of our training programs, along with project-based assignments.",
    },
    {
      question: "Do you offer support for college projects?",
      answer:
        "Yes, we assist students in developing innovative college projects, including guidance on IEEE papers and thesis writing.",
    },
    {
      question: "What are your payment options for services?",
      answer:
        "We offer flexible payment options including online transfers, UPI, and COD for specific cases, ensuring convenience for our clients.",
    },
  ];

  return (
    <section className="faq-section">
      <p className="faq-title">Got questions? Here’s what others are asking:</p>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className={`faq-item ${visibleFAQIndices.includes(index) ? "visible" : "hidden"}`}
        >
          <button
            className="contact-card-hover faq-question"
            onClick={() => handleFAQClick(index)}
          >
            {faq.question}
            <span className="arrow">
              {activeQuestion === index ? (
                <img src={arrowDownIcon} width="20px" height="20px" alt="arrow-down" />
              ) : (
                <img src={arrowUpIcon} width="20px" height="20px" alt="arrow-up" />
              )}
            </span>
          </button>
          {activeQuestion === index && (
            <div className="contact-card-hover faq-answer">
              <p>{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default FaqSection;
