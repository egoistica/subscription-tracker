import styled from "styled-components";

export const Card = styled.article`
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-top: 4px solid ${({ $accentColor }) => $accentColor};
    border-radius: 14px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    opacity: ${({ $isActive }) => ($isActive ? 1 : 0.65)};
    transition: opacity 0.2s ease, transform 0.15s ease;

    &:hover {
        transform: translateY(-2px);
    }
`;

export const CardTop = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
`;

export const ServiceInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

export const ServiceAvatar = styled.div`
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: ${({ $accentColor }) => $accentColor};
    color: #ffffff;
    font-weight: 700;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
`;

export const Name = styled.h3`
    font-size: 16px;
    color: #0f172a;
`;

export const CategoryBadge = styled.span`
    display: inline-block;
    margin-top: 3px;
    font-size: 12px;
    color: #475569;
    background: #f1f5f9;
    padding: 2px 8px;
    border-radius: 999px;
`;

export const PriceBlock = styled.div`
    text-align: right;
    white-space: nowrap;
`;

export const Price = styled.div`
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
`;

export const CycleLabel = styled.div`
    font-size: 12px;
    color: #64748b;
`;

export const PaymentRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: #475569;
`;

export const DaysBadge = styled.span`
    font-weight: 600;
    font-size: 12px;
    padding: 3px 8px;
    border-radius: 999px;
    background: ${({ $urgent }) => ($urgent ? "#fee2e2" : "#e0f2fe")};
    color: ${({ $urgent }) => ($urgent ? "#b91c1c" : "#0369a1")};
`;

export const ActionsRow = styled.div`
    display: flex;
    gap: 8px;
    margin-top: auto;
`;

export const ActionButton = styled.button`
    flex: 1;
    border: 1px solid #cbd5e1;
    background: #ffffff;
    color: ${({ $danger }) => ($danger ? "#b91c1c" : "#0f172a")};
    border-radius: 8px;
    padding: 7px 10px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;

    &:hover {
        background: ${({ $danger }) => ($danger ? "#fef2f2" : "#f1f5f9")};
        border-color: ${({ $danger }) => ($danger ? "#fca5a5" : "#94a3b8")};
    }
`;