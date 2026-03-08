import React from 'react';
import {ProfileSkills,Profilee,ProfileTitle,ProfileList,ProfileItem,Span,Web,Skills,SkillsTitle,SkillsDesc,Bar,Title,Perc,Parent,Sp1,Sp2,Sp3} from './style.js'
const Profile = () => {
    return(
       <ProfileSkills>
            <div class="container">
                <Profilee>
                    <ProfileTitle><Span>My </Span>Profile</ProfileTitle>
                    <ProfileList>
                        <ProfileItem>
                            <Span>Name</Span>
                            Hamza Nabil
                        </ProfileItem>
                        <ProfileItem>
                            <Span>Birthday</Span>
                            21/1/1996
                        </ProfileItem>
                        <ProfileItem >
                            <Span>Address</Span>
                            Ain shams
                        </ProfileItem>
                        <ProfileItem >
                            <Span>Phone</Span>
                            4444 5555 6666
                        </ProfileItem>
                        <ProfileItem >
                            <Span>Email</Span>
                            hamza@hamza.com
                        </ProfileItem>
                        <ProfileItem >
                            <Span>Website</Span>
                            <Web>www.google.com</Web>
                        </ProfileItem>
                    </ProfileList>
                </Profilee>
                
                <Skills>
                    <SkillsTitle>Some <Span>skills</Span></SkillsTitle>
                    <SkillsDesc>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos praesentium blanditiis esse cupiditate, omnis similique.
                    </SkillsDesc>
                    <Bar>
                        <Title>Bootstrap</Title>
                        <Perc>100%</Perc>
                        <Parent>
                            <Sp1></Sp1>
                        </Parent>
                    </Bar>
                    
                    <Bar>
                        <Title>CSS3</Title>
                        <Perc>90%</Perc>
                        <Parent>
                            <Sp2></Sp2>
                        </Parent>
                    </Bar>
                    
                    <Bar>
                        <Title>Photoshop</Title>
                        <Perc>80%</Perc>
                        <Parent>
                            <Sp3></Sp3>
                        </Parent>
                    </Bar>
                </Skills>
                
            </div>
        </ProfileSkills>
    )
  }

export default Profile ;