import React from 'react';
import {PortfolioSection,PortfolioTitle,Span,PortfolioList,PortfolioItem,Active,ImgWrapper,Img,Overlay,SpanImgWrapper} from './style.js'
const Portfolio = () => {
    return(
       <PortfolioSection>
            <PortfolioTitle><Span>My</Span> Portfolio</PortfolioTitle>
            <PortfolioList>
                <Active>All</Active>
                <PortfolioItem>HTML</PortfolioItem>
                <PortfolioItem>Photoshop</PortfolioItem>
                <PortfolioItem>Wordpress</PortfolioItem>
                <PortfolioItem>Mobile</PortfolioItem>
            </PortfolioList>
            
            <div class="box">
                
                <ImgWrapper>
                    <Img src="images/portfolio-img1.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
                <ImgWrapper>
                    <Img src="images/portfolio-img2.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
                <ImgWrapper>
                    <Img src="images/portfolio-img3.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
                <ImgWrapper>
                    <Img src="images/portfolio-img4.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
                <ImgWrapper>
                    <Img src="images/portfolio-img5.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
                <ImgWrapper>
                    <Img src="images/portfolio-img6.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
                <ImgWrapper>
                    <Img src="images/portfolio-img7.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
                <ImgWrapper>
                    <Img src="images/portfolio-img8.jpg" alt=""/>
                    <Overlay>
                        <SpanImgWrapper>
                            Show Image
                        </SpanImgWrapper>
                    </Overlay>
                </ImgWrapper>
                
            </div>
            
        </PortfolioSection>
    )
  }

export default Portfolio ;