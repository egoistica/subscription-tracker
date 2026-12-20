import styled from "styled-components";

const TONE_STYLES = {
    neutral: {
        bg: "#f1f5f9",
        color: "#475569",
    },
    info: {
        bg: "#e0f2fe",
        color: "#0369a1",
    },
    danger: {
        bg: "#fee2e2",
        color: "#b91c1c",
    },
};

const getTone = ($tone = "neutral") =>
    TONE_STYLES[$tone] ?? TONE_STYLES.neutral;

export const Badge = styled.span`
    display: inline-block;
    font-size: 12px;
    font-weight: ${({ $tone = "neutral" }) => ($tone === "neutral" ? 500 : 600)};
    padding: 3px 8px;
    border-radius: 999px;
    background: ${({ $tone }) => getTone($tone).bg};
    color: ${({ $tone }) => getTone($tone).color};
`;