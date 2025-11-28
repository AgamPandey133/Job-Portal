import React from 'react';
import { Link } from 'react-router-dom';

// I'm using styled-components pattern but with raw CSS modules or just inline styles/global css for now as I didn't install styled-components.
// Wait, I didn't install styled-components. I should stick to the plan: Vanilla CSS.
// I'll use a wrapper div with a class.

const Landing = () => {
  return (
    <div className='container page'>
      <nav>
        {/* <Logo /> */}
        <h2 style={{color: 'var(--primary-500)', fontWeight: '700'}}>Jobify</h2>
      </nav>
      <div className='info'>
        <h1>
          job <span>tracking</span> app
        </h1>
        <p>
          I'm baby wayfarers hoodie next level taiyaki brooklyn cliche blue
          bottle single-origin coffee chia. Aesthetic post-ironic venmo,
          quinoa lo-fi tote bag adaptogen everyday carry meggings +1 brunch
          narwhal.
        </p>
        <Link to='/register' className='btn btn-hero'>
          Login/Register
        </Link>
      </div>
      {/* <img src={main} alt='job hunt' className='img main-img' /> */}
    </div>
  );
};

export default Landing;
