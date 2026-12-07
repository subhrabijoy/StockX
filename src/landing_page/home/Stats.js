import React from 'react';
function Stats() {
    return ( 
       <div className='container mt-5 '>
        <div className='row my-5'>
            <div className='col-6 p-3 mt-3 mb-5'>
            <h1 className='fs-1 mb-5'>Trust with confidence</h1>
            <h2 className='fs-2'>Customer-first always</h2>
            <p className='text-muted fs-5'>That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores of equity investments, making us India’s largest broker; 
                contributing to 15% of daily retail exchange volumes in India.</p>
                <h2 className="fs-2 mb-2">No spam or gimmicks</h2>
    <p className="text-muted mb-4 fs-5">
        No gimmicks, spam, "gamification", or annoying push notifications.
        High quality apps that you use at your pace, the way you like.
        Our philosophies.
    </p>

    <h2 className="fs-2 mb-2">The Zerodha universe</h2>
    <p className="text-muted mb-4 fs-5">
        Not just an app, but a whole ecosystem. Our investments in 30+
        fintech startups offer you tailored services specific to your needs.
    </p>

    <h2 className="fs-2 mb-2">Do better with money</h2>
    <p className="text-muted mb-0 fs-5 ">
        With initiatives like Nudge and Kill Switch, we don't just facilitate
        transactions, but actively help you do better with your money.
    </p>
            </div>
            <div className='col-6 p-3 mb-5'>
                <img src='/Zerodha images/ecosystem.png'style={{width:"105%"}}/>
                <div className='text-center'>
                    <a href='' className='mx-5' style={{textDecoration:"none"}}>Explore our Products<i className="fa-solid fa-arrow-right-long"></i></a>
                    <a href=''  style={{textDecoration:"none"}}>Try Kite demo<i className="fa-solid fa-arrow-right-long"></i></a>
                </div>
            </div>
        </div>
       </div>
     );
}

export default Stats;