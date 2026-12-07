import React from 'react';
function Hero() {
    return ( 
       <div className='container p-5 mb-5'>
        <div className='row text-center'>
            <img src='/Zerodha images/homeHero.png' alt='Hero Image' className='mb-5' style={{marginBottom:"120px"}}></img>
            <h1 className='mt-3'>Invest in Everything</h1>
            <p className='mt-2 fs-5 '>Online platform to invest in stocks,derivatives,mutual funds,and more</p>
            <button className='p-2 btn btn-primary fs-5 mt-3 mb-5'style={{width:"20%",margin:"0 auto"}}>Signup now</button>
        </div>
       </div>
     );
}
export default Hero;