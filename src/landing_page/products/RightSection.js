import React from 'react';
function RightSection({    
    imgURL,
    pdtName,
    pdtDesc,
    LearnMore,
}) {
    return ( 
         <div className="container mb-5 mt-5">
            <div className="row mt-5">
                 <div className="col-5 mt-5  pe-2 ">
                    <h1 className='fs-2 mb-5 mt-5 pt-5'>{pdtName}</h1>
                    <p className='fs-4 text-muted pe-5 '>{pdtDesc}</p>
                    <div className="fs-5 mb-4">
                    <a href={LearnMore} style={{textDecoration:"none"}}>LearnMore  →</a>
                    </div>
                 </div>
                   <div className="col-7 ">
                    <img src={imgURL} style={{width:"100%"}}></img>
                </div>
            </div>
        </div>
     );
}

export default RightSection;