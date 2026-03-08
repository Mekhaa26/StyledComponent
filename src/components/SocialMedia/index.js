import React from 'react';
import {SocialMediaa, Social, Icon, Paragraph, Span, SpanInfo2} from './style.js';

const SocialMedia = () => {
    return(
      <SocialMediaa>
            <Social item={1}>
                <Icon className="fab fa-facebook"></Icon>
                <Paragraph>
                    <Span>Follow Me on</Span>
                    <SpanInfo2>Social Facebook</SpanInfo2>
                </Paragraph>
            </Social>
            
            <Social item={2}>
                <Icon className="fab fa-twitter"></Icon>
                <Paragraph>
                    <Span>Tweet Me on</Span>
                    <SpanInfo2>Social twitter</SpanInfo2>
                </Paragraph>
            </Social>
            
            <Social item={3}>
                <Icon className="fab fa-pinterest"></Icon>
                <Paragraph>
                    <Span>Pin Me on</Span>
                    <SpanInfo2>Social Pinterest</SpanInfo2>
                </Paragraph>
            </Social>
        </SocialMediaa>
    )
  }

export default SocialMedia ;