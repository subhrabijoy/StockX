import React from 'react';
function Hero() {
    return (  
        <div className='container mt-5 p-5'>
            <div className='row mt-5  border-bottom text-center mb-5'>
            <h1>Charges</h1>
            <p className='text-muted fs-4 mb-5'>List of all charges and taxes</p>
            </div>
            <div className='row mt-5 pt-5 text-center'>
            <div className='col-4 p-2 '>
                <img src='/Zerodha images/PricingEquity.svg'></img>
                <h1>Free equity delivery</h1>
                <p className='text-muted fs-5'>All equity delivery 
                    investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
            </div>
            <div className='col-4 p-2'>
                <img src='/Zerodha images/intradayTrades.svg'></img>
                <h1>Intraday and F&O trades</h1>
                <p className='text-muted fs-5'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, 
                    and commodity trades. Flat ₹20 on all option trades.</p>
            </div>
                <div className='col-4 p-2'>
                <img src='/Zerodha images/PricingEquity.svg'></img>
                <h1>Free direct MF</h1>
                <p className='text-muted fs-5'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
            </div>
            </div>
        </div>
    );
}

export default Hero;