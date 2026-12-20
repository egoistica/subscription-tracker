import styled from "styled-components";

export const Select = styled.select`
    width: 100%;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 8px 10px;
    font-size: 14px;
    color: #0f172a;
    background: #ffffff;
    cursor: pointer;

    &:focus {
        outline: none;
        border-color: #0f172a;
    }
`;