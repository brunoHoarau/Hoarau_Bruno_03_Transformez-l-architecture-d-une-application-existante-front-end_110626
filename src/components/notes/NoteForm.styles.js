import styled from "styled-components";

export const Form = styled.form`
	display: flex;
    flex-direction: column;
    justify-self: center;
    gap: 1rem;
    align-items: center;
`;

export const FormRow = styled.div`
	display: flex;
	flex-direction: column;
	gap: 1rem;
`;

export const Textarea = styled.textarea`
    resize: none;
    width: 30vw;
    height: 150px;
`;

export const Button = styled.button`
    background-color: green;
    color: white;
    border: none;
    padding: 0.5rem 1rem;

    &:hover{
    cursor: pointer;
    }
`;

