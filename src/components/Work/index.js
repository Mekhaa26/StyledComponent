import React from 'react';
import {WorkContainer , WorkTitle , Span , Part , First , Icon , PartTitle , Line , PartDesc} from './style.js';

const Work = () => {
  return(
    <WorkContainer>
      <div className="container">
        <WorkTitle><Span>My</Span> Work</WorkTitle>

        <Part>
          <Icon className=" icon fas fa-bolt"></Icon>
          <PartTitle>Mobile Ux</PartTitle>
          <Line/>
          <PartDesc>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus quos omnis voluptas ea ipsam! Voluptas.
          </PartDesc>
        </Part>

        <Part>
          <Icon className="icon fas fa-bolt"></Icon>
          <PartTitle>Mobile Ux</PartTitle>
          <Line/>
          <PartDesc>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus quos omnis voluptas ea ipsam! Voluptas.
          </PartDesc>
        </Part>

        <Part>
          <Icon className=" icon fas fa-bolt"></Icon>
          <PartTitle>Mobile Ux</PartTitle>
          <Line/>
          <PartDesc>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus quos omnis voluptas ea ipsam! Voluptas.
          </PartDesc>
        </Part>
      </div>
    </WorkContainer>
  )
}

export default Work;