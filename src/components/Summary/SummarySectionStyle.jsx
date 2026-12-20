import styled from "styled-components";
import { Button } from "../common/Button.jsx";

export const Section = styled.header`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

export const TitleRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
`;

export const Title = styled.h1`
    font-size: 26px;
    color: #0f172a;
`;

export const StatsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 14px;
`;

export const StatCard = styled.div`
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
`;

export const StatLabel = styled.span`
    font-size: 13px;
    color: #64748b;
`;

export const StatValue = styled.span`
    font-size: 22px;
    font-weight: 700;
    color: #0f172a;
`;

export const StatHint = styled.span`
    font-size: 12px;
    color: #475569;
`;

export const FilterBar = styled.div`
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
`;

export const FilterButton = styled(Button)`
    border-radius: 999px;
    padding: 7px 14px;
    font-size: 14px;
    font-weight: 500;
    border-color: ${({ $isActive }) => ($isActive ? "#0f172a" : "#cbd5e1")};
    background: ${({ $isActive }) => ($isActive ? "#0f172a" : "#ffffff")};
    color: ${({ $isActive }) => ($isActive ? "#ffffff" : "#334155")};

    &:hover:not(:disabled) {
        background: ${({ $isActive }) => ($isActive ? "#0f172a" : "#f1f5f9")};
        border-color: #0f172a;
    }
`;