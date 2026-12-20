import styled from "styled-components";

export const FormCard = styled.form`
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
`;

export const FormTitle = styled.h2`
    font-size: 16px;
    color: #0f172a;
`;

export const FieldsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 10px;
`;

export const Field = styled.label`
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
    color: #475569;
`;

export const Input = styled.input`
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 8px 10px;
    font-size: 14px;
    color: #0f172a;
`;

export const Select = styled.select`
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 8px 10px;
    font-size: 14px;
    color: #0f172a;
    background: #ffffff;
`;

export const BottomRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
`;

export const ColorPicker = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const ColorDot = styled.button`
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 2px solid ${({ $selected }) => ($selected ? "#0f172a" : "transparent")};
    background: ${({ $color }) => $color};
    cursor: pointer;
    box-shadow: ${({ $selected }) =>
    $selected ? "0 0 0 2px #ffffff inset" : "none"};
`;

export const SubmitButton = styled.button`
    background: #0f172a;
    color: #ffffff;
    border: none;
    border-radius: 10px;
    padding: 10px 18px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;

    &:hover {
        background: #1e293b;
    }
`;