import React from 'react';
import {HomeSection ,HomeInformation ,HomeTitle ,HomeInfo ,HomeDesc ,Span ,HomeBtn} from './style.js'
const Home = () => {
    return(
      <HomeSection>
        <div className='container'>
          <HomeInformation>
            <HomeTitle>Mohamed Mokhtar</HomeTitle>
            <HomeInfo>Creative director</HomeInfo>
            <HomeDesc>A <Span>front-end developer</Span> builds the user-facing, interactive components of websites and applications using HTML, CSS, and JavaScript. They bridge the gap between design and technology, converting wireframes into responsive, accessible code. Key duties include enhancing user experience (UX), ensuring cross-browser compatibility, and optimizing performance for speed and usability</HomeDesc>
            <HomeBtn>Let's Begin</HomeBtn>
          </HomeInformation>
        </div>
      </HomeSection>
    )
  }

export default Home ;