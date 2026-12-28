import Banner from "../../components/banner/Banner.tsx";
import Advise from "../../components/advise/Advise.tsx";
import Robot from "../../components/robot/Robot.tsx";
import Feedback from "../../components/feedback/Feedback.tsx";
import Footer from "../../components/footer/Footer.tsx";
import HowItWorks from "../../components/hiw/HowItWorks.tsx";
import Payments from "../../components/payments/Payments.tsx";
import Demo from "../../components/demo/Demo.tsx";
import HomeFaq from "../../components/faq/HomeFaq.tsx";
import {useSeo} from "../../seo/useSeo.ts";

const Home = () => {
    useSeo('/');

    return (
        <div className='container'>
            <Banner/>
            <Advise/>
            <Demo/>
            <Robot/>
            <HowItWorks/>
            <Payments/>
            <HomeFaq/>
            <Feedback/>
            <Footer/>
        </div>
    );
};

export default Home;
