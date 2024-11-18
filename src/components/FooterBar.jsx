import Logo from '../assets/imgs/logo.png';
import Insta from '../assets/imgs/instagram.png';
import Fb from '../assets/imgs/facebook.png';
import LinkedIn from '../assets/imgs/linkedin.png';
import X from '../assets/imgs/x.png';
import Phone from '../assets/imgs/call.png';
import Mail from '../assets/imgs/mail.png';
import Location from '../assets/imgs/locationpin.png';
import { Link } from 'react-router-dom';



export default function FooterBar() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="useful-links">
                    <div className='footer-logo'>
                        <img src={Logo} height="60px" />
                    </div>
                    <div className="quick-links-container">
                        <p className="f-heading">Quick Links</p>
                        <div className="section-o-line"></div>
                        <ul className="list">
                            <li className="list-item">
                                <Link style={{ color: "white", textDecoration: "none" }} to="/" className="list-link">Home</Link>

                            </li>
                            <li className="list-item">
                                <Link style={{ color: "white", textDecoration: "none" }} to="/about" className="list-link">About Us</Link>
                            </li>
                            <li className="list-item">
                                <Link style={{ color: "white", textDecoration: "none" }} to="/service" className="list-link">Services</Link>

                            </li>
                            <li className="list-item">
                                <Link style={{ color: "white", textDecoration: "none" }} to="/contactUs" className="list-link">Contact Us</Link>
                            </li>
                            {/* <li className="list-item">
                            <Link to="/blogs" className="list-link">Blogs</Link>
                            </li> */}
                        </ul>
                    </div>
                    <div className="section-t">
                        <div className="keepintouch-container">
                            <p className="f-heading">Keep in Touch</p>
                            <div className="section-t-line"></div>
                            <ul className="second-list list">
                                <li className="list-item">
                                    <a href="tel:9894501379" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <img style={{ margin: '0 7px' }} src={Phone} alt="contact number of rookiezz solutions" />9894501379
                                    </a>
                                </li>
                                <li className="list-item">
                                    <a href="mailto:contact@rookiezzsolutions.com" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <img style={{ margin: '0 7px' }} src={Mail} alt=" mail of rookiezz solutions" />contact@rookiezzsolutions.com
                                    </a>
                                </li>
                                <li className="list-item">
                                    <a href="https://maps.app.goo.gl/gW36FYiMTUGKpYfp8" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <img style={{ margin: '0 7px' }} src={Location} alt="" />Navalur, Chennai.
                                    </a>
                                </li>

                            </ul>

                        </div>
                        <div className="followus-container">
                            <div className="followus">
                                <p className='f-heading' style={{ textAlign: 'center' }} >Follow Us</p>
                                <ul className="social-links">
                                    <li className="social-item">
                                        <a href='https://www.instagram.com/rookiezz_solutions?igsh=MTkzMHJsbWF2eHNxcQ==' target='_blank'><img src={Insta} alt="Rookiezz Solutions Instagram" ></img></a>
                                    </li>
                                    <li className="social-item">
                                        <a href='https://www.facebook.com/profile.php?id=61567927510136&mibextid=ZbWKwL' target='_blank'><img src={Fb} alt="Rookiezz Solutions Facebook" ></img></a>
                                    </li>
                                    <li className="social-item">
                                        <a href='https://www.linkedin.com/company/rookiezz-solutions/' target='_blank'><img src={LinkedIn} alt="Rookiezz Solutions LinkedIn" ></img></a>
                                    </li>
                                    <li className="social-item">
                                        <a href='https://x.com/RookiezzSol'><img src={X} alt="Rookiezz Solutions X page" ></img></a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="serperator-line"></div>

                <div className="bottom-data">
                    <p className='little-text'>copyrights@2024</p>
                    <p className='little-text'>All Rights Reserved-Rookiezz Solutions</p>
                </div>
            </div>
        </footer>
    );
}