import React from 'react';
function Team() {
    return (
          <div className="container mt-3">
            <div className="row p-2">
                <h1 className="text-center text-muted fs-2">People</h1>
            </div>
                        <div className="row p-5 "style={{
                            lineHeight:"1.8",fontSize:"1.2em"
                        }}>
                <div className="col-6 p-5 text-center">
                   <img src="/Zerodha images/nithinKamath.jpg" style={{
                    borderRadius:"100%", width:"70%"
                   }}></img>
                   <h4 className="mt-3 text-muted">Nithin Kamath</h4>
                   <h5 className="text-muted p-1">Founder,CEO</h5>
                </div>
                <div className="col-6 p-2 mt-5">
                  <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

<p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

<p>Playing basketball is his zen.</p>

<p>Connect on <a href="/" style={{textDecoration:"none"}}>Homepage</a> / <a href="/" style={{textDecoration:"none"}}>TradingQnA</a> / <a href="/" style={{textDecoration:"none"}}>Twitter</a></p>
                </div>
            </div>
        </div>
      );
}

export default Team;