import styled from "styled-components";

export const Section = styled.main`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

export const CardsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 14px;
`;

export const EmptyState = styled.div`
    background: #ffffff;
    border: 1px dashed #cbd5e1;
    border-radius: 14px;
    padding: 36px 20px;
    text-align: center;
    color: #64748b;
    font-size: 14px;
`;