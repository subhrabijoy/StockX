import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';
function ProductsPage() {
    return ( 
        <>
        <Hero />
        <LeftSection 
    imgURL="/Zerodha images/kite.png"
    pdtName="Kite"
    pdtDesc="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. 
    Enjoy the Kite experience seamlessly on your Android and iOS devices."
    Trydemo=""
    LearnMore=""
    google=""
    appStore=""
    />
    <RightSection
    imgURL="/Zerodha images/console.png"
    pdtName="Console"
    pdtDesc="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
    LearnMore=""
 />

            <LeftSection 
    imgURL="/Zerodha images/coin.png"
    pdtName="Coin"
    pdtDesc="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
    Trydemo=""
    LearnMore=""
    google=""
    appStore=""
    />
    <RightSection 
    imgURL="/Zerodha images/kiteconnect.png"
    pdtName="Kite Connect API"
    pdtDesc="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
    LearnMore=""/>
     <LeftSection 
    imgURL="/Zerodha images/varsity.png"
    pdtName="Varsity Mobile"
    pdtDesc="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
    Trydemo=""
    LearnMore=""
    google=""
    appStore=""
    />
    <div className="my-5 p-5">
        <p className='fs-3 text-center mb-5'>
        Want to know more about our technology stack? Check out the Zerodha.tech blog.
    </p>
    </div>

        <Universe />
        </>
     );
}

export default ProductsPage;