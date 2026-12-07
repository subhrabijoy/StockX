import React from 'react';
function Awards() {
    return ( 
        <div className="container mt-5 mb-5">
            <div className='row'>
                <div className="col-6 p-5">
                    <img src='/Zerodha images/largestBroker.svg' style={{width:"90%"}}/>
                </div>
                <div className="col-6 p-5">
                    <h1 className='mt-4'>Largest Stock Broker In India</h1>
                    <p className='mb-5'>2+ million Zerodha Clients Contribute to over 15% of all retail
                        order volumes in India daily by trading and investing in:
                    </p>
                    <div className='row'>
                        <div className='col-6'>
                        <ul>
                        <li>
                            <p>Futures and options</p>
                        </li>
                         <li>
                            <p>Commodity and Derivatives</p>
                        </li>
                         <li>
                            <p>Currency Derivatives</p>
                        </li>
                    </ul>
                        </div>
                          <div className='col-6'>
                            <ul>
                        <li>
                            <p>Stock &IPO's</p>
                        </li>
                         <li>
                            <p>Direct Mutual Funds</p>
                        </li>
                         <li>
                            <p>Bonds & Govt.securities</p>
                        </li>
                    </ul>
                        </div>
                    </div>
                    <img src='Zerodha images\pressLogos.png' style={{width:"90%"}}/>
                </div>
            </div>
        </div>
     );
}

export default Awards;