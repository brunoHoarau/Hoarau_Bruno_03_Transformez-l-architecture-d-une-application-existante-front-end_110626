import styled from "styled-components";

export const UlTag = styled.ul`
	display: flex;
    flex-wrap: wrap;
    list-style-type: none;
    gap: 1rem;
    
    &>li{
        padding: 0.25rem;
        border: 1px solid;

        &>button{
            margin-left: 5px
        }
    }

`;