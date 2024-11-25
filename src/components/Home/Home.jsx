import './Home.css';
import imgup from '../../assets/Service/imgup.png';
import imgdown from '../../assets/Service/imgdown.png';
import seo from '../../assets/Service/SEO.png';
import smm from '../../assets/Service/SOCIALMEDIA.png';
import graphic from '../../assets/Service/GRAPH.png';
import ecom from '../../assets/Service/E-COM.png';
import epa from '../../assets/Service/zondicons_education.png';
import progc from '../../assets/Service/progc.png';
import erpcrm from '../../assets/Service/Vector.png';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate()
    return (
        <section className='home' id='home'>
            <div className="grid-container">
                <div className="grid-item images">
                    <img src={imgup} alt="website development at rookiezz solutions" className="grid-image1" />
                    <img src={imgdown} alt="web development" className="grid-image1" />
                    <div className='ppp'>
                      <p className="image-text1">Web </p>
                      <p className="image-text1">& </p>
                      <p className="image-text1">Re Web Building </p>
                    </div>
                    
                </div>
                <div className="grid-item">
                    <img src={seo} alt="best seo service by rookiezz solutions" className="grid-image2" />
                    <div className='ppp'>
                      <p className="image-text">SEO</p>
                      <p className="image-text">(Search Engine Optimization) </p>

                    </div>

                </div>
                <div className="grid-item"  onClick={()=>{navigate('/socialMedia')}}>
                    <img src={smm} alt="social media marketing by rookiezz solutions" className="grid-image3" />
                    <div className='ppp'>
                      <p className="image-text2">Social Media Management</p>

                    </div>
                </div>
                <div className="grid-item" onClick={()=>{navigate('/graphicDesign')}}>
                    <img src={graphic} alt="graphic designing by rookiezz solutions" className="grid-image3" />
                    <div className='ppp'>

                      <p className="image-text2"  >Graphic Design</p>

                    </div>
                </div>
                <div className="grid">
                    <img src={ecom} alt="E commerce by rookiezz solutions" className="grid-image3" />
                    <div className='ppp'>
                      <p className="image-text2"> E Commerce solution</p>


                    </div>
                </div>
                <div className="grid">
                    <img src={epa} alt="college project by rookiezz solutions" className="grid-image3" />
                    <div className='ppp'>
                      <p className="image-text2"> Educational Project </p><br/>
                      <p className="image-text2"> Assistance </p>

                      
                    </div>
                </div>
                <div className="grid">
                    <img src={progc} alt="Programming courses by rookiezz solutions" className="grid-image3" />
                    <div className='ppp'>
                      <p className="image-text">Programming Courses</p>

                    </div>
                </div>
                <div className="grid">
                    <img src={erpcrm} alt="Odoo ERP and CRM by rookiezz solutions" className="grid-image2" />
                    <div className='ppp'>
                      <p className="image-text">ERP </p>
                      <p className="image-text">& </p>
                      <p className="image-text">CRM </p>
                    </div>
                </div>
                
            </div>
        </section>
    );
};

export default Home;
