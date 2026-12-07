import React from 'react';
function Pricing() {
    return ( 
       <div className='container my-5'>
        <div className='row mt-5 mb-5'>
            <div className='col-4 mb-5'>
             <h1 className='mb-3'>Unbeatable Pricing</h1>
             <p className='fs-5 text-muted'>We pioneered the concept of discount 
                broking and price transparency in India. Flat fees and no hidden charges.

</p>
<a href='' style={{textDecoration:"none"}}>See Pricing<i className="fa-solid fa-arrow-right-long"></i></a>
            </div>
             <div className='col-2 mb-5'></div>
              <div className='col-6 mb-5'>
                <div className='row text-center'>
                <div className='col border p-4'>
                    <h1 className='mb-3'>₹0</h1>
                    <p1>free equity delivery and<br /> mutual funds</p1>
                </div>
                <div className='col border p-4'>
                    <h1  className='mb-3'>₹20</h1>
                    <p1>Intraday and F&O</p1>
                </div>
                </div>
              </div>
        </div>
       </div>
     );
}

export default Pricing;