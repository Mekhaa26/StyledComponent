import React from 'react';
import  {Drop,
  Container,
  DropTitle,
  Span,
  Form,
  FormInput,
  Input,
  TextArea,
  Submit} from './style.js'
const Contact = () => {
    return(
       <Drop>
      <Container>

        <DropTitle>
          <Span>Drop </Span>Me A line
        </DropTitle>

        <Form>
          <FormInput>
            <Input type="text" placeholder="Your Name" />
            <Input type="email" placeholder="Your Email" />
          </FormInput>

          <Input full type="text" placeholder="Your Subject" />

          <TextArea rows="10" placeholder="Your Message" />

          <Submit type="submit" value="Send Message" />
        </Form>

      </Container>
    </Drop>
    )
  }

export default Contact ;