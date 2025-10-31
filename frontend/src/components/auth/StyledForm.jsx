import styled from "styled-components"

export const StyledForm = styled.form`
    
    max-width: 350px;
    width: 100%;
    margin: 6rem auto;
        
    h2{
        margin-bottom: 1rem;
    }

    button, input{
        height: 35px;
        width: 100%;
        padding: 0.5rem;
        outline: none;
        border-radius: 5px;
        border: 1px solid rgb(220,220,220);
        margin-bottom: 1rem;
        &:focus{
         border: 1px solid rgb(0,208,255);  
        }

    }
    button{
        cursor: pointer;
        &:focus{
         border: none;
        }
    }

    p{
        font-size: 0.9rem;
        color: red;
    }

` ;