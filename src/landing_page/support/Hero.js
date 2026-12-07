import React from 'react';

function Hero() {
  return (
    <section className="container-fluid p-5 mb-5" id="supportHero">

      <div id="supportp">
        <h1>Support Portal</h1>
        <button>My tickets</button>
      </div>

      <div className="input-container mb-5">
        <input
          placeholder="Eg: How do I open my account, How do I activate F&O..."
        />
      </div>

    </section>
  );
}

export default Hero;