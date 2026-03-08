import React from 'react';
import { Link } from 'react-router-dom';
import {NavbarSection ,Logo ,LogoText ,UlList ,ListItem ,Anchor ,LinkItem} from './style.js'



const Navbar = () => {
    return(
      <NavbarSection>
        <div className='container'>

          <Logo>
            <LogoText>ULTRA PROFILE</LogoText>
          </Logo>

          <UlList>
            <ListItem><LinkItem to = '/' >Home</LinkItem></ListItem>
            <ListItem ><LinkItem to='/work'>work</LinkItem></ListItem>
            <ListItem ><LinkItem to='/portfolio'>portfolio</LinkItem></ListItem>
            <ListItem ><LinkItem to='/About'>About</LinkItem></ListItem>
            <ListItem ><LinkItem to = '/contact' >contact</LinkItem></ListItem>
          </UlList>

        </div>

      </NavbarSection>
    )
  }

export default Navbar ;