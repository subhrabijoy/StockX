import React from 'react';
function LeftSection({
    imgURL,
    pdtName,
    pdtDesc,
    Trydemo,
    LearnMore,
    google,
    appStore,
}
) {
    return ( 
        <div className="container mb-3 mt-5">
            <div className="row mt-5 mb-5">
                <div className="col-8 mt-4  mb-5">
                    <img src={imgURL} style={{width:"80%"}}></img>
                </div>
                 <div className="col-4 mt-5 p-4 mb-5 ">
                    <h1 className='fs-2 mb-5'>{pdtName}</h1>
                    <p className='fs-4 text-muted'>{pdtDesc}</p>
                    <div className="fs-5 mb-5">
                    <a href={Trydemo}style={{textDecoration:"none"}}>Trydemo  →</a>
                    <a href={LearnMore} style={{marginLeft:"100px",textDecoration:"none"}}>LearnMore  →</a>
                    </div>
                    <div>
                    <a href={google} ><img src="/Zerodha images/googlePlayBadge.svg"style={{width:"45%"}}></img></a>
                    <a href={appStore} style={{marginLeft:"40px"}}><img src="/Zerodha images/appStoreBadge.svg"style={{width:"40%"}}></img></a>
                    </div>
                 </div>
            </div>
        </div>
     );
}

export default LeftSection;