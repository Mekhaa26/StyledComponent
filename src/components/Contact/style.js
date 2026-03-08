import styled from "styled-components";

export const Drop = styled.div`
  padding: 50px 0;
`;

export const Container = styled.div`
  width: 80%;
  margin: auto;
`;

export const DropTitle = styled.h2`
  font-size: 60px;
  margin-bottom: 30px;
  text-align: center;
`;

export const Span = styled.span`
  font-weight: normal;
`;

export const Form = styled.form``;

export const FormInput = styled.div`
  display: flex;
  gap: 2%;
  margin-bottom: 10px;
`;

export const Input = styled.input`
  width: ${props => (props.full ? "100%" : "49%")};
  padding: 10px;
  box-sizing: border-box;
  outline: none;
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  outline: none;
  background: #ccc;
  margin-bottom: 10px;
`;

export const Submit = styled.input`
  width: 60%;
  padding: 10px;
  background: #fff;
  border: 1px solid #ccc;
  color: #888;
  cursor: pointer;
  display: block;
  margin: auto;
`;
