import styled from "styled-components";

const VARIANT_STYLES = {
    primary: {
        bg: "#0f172a",
        color: "#ffffff",
        border: "#0f172a",
        hoverBg: "#1e293b",
        hoverBorder: "#1e293b",
    },
    secondary: {
        bg: "#ffffff",
        color: "#0f172a",
        border: "#cbd5e1",
        hoverBg: "#f1f5f9",
        hoverBorder: "#94a3b8",
    },
    danger: {
        bg: "#ffffff",
        color: "#b91c1c",
        border: "#cbd5e1",
        hoverBg: "#fef2f2",
        hoverBorder: "#fca5a5",
    },
};

const getVariant = ($variant = "secondary") =>
    VARIANT_STYLES[$variant] ?? VARIANT_STYLES.secondary;

export const Button = styled.button`
    border: 1px solid ${({ $variant }) => getVariant($variant).border};
    background: ${({ $variant }) => getVariant($variant).bg};
    color: ${({ $variant }) => getVariant($variant).color};
    border-radius: 10px;
    padding: 10px 18px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;

    &:hover:not(:disabled) {
        background: ${({ $variant }) => getVariant($variant).hoverBg};
        border-color: ${({ $variant }) => getVariant($variant).hoverBorder};
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;