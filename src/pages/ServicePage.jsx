import Home from '../components/Home/Home';
import Home1 from '../components/Home/Home1';
import Home2 from '../components/Home/Home2';
import FooterBar from '../components/FooterBar';
import HomeImage from '../components/Home/HomeImage';
import NavBar from "../components/NavBar";


function ServicePage() {

    return (

        <div>
            <div style={{ display: "flex", justifyContent: "center", position: 'absolute', paddingLeft: '50%', paddingTop: '2%'}}>
                <NavBar />
            </div>
            <HomeImage />
            <Home />
            <Home1 />
            <Home2 />
            <FooterBar />
        </div>
    )
}

export default ServicePage
