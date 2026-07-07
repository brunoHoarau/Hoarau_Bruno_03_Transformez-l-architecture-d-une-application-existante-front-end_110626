import styled from "styled-components";

export const Nav = styled.nav`
		display: flex;
		justify-content: space-between;
		align-items: center;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 16px;
    transition: background-color 0.2s ease;
		height: 3rem;

    &:disabled {
        background-color: #cccccc;
        cursor: not-allowed;
    }
		
		&>button {
			background-color: #FF6B35;
			color: white;
			border: none;
			height: 2rem;
			cursor: pointer;
			
			
			&:hover{
			background-color: #E55A2B
			}

		}
`;