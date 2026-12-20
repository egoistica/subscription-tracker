import { useSubscriptions } from "../hooks/useSubscriptions.js";
import { formatPrice, getDaysLabel, getDaysUntil } from "../utils/formatters.js";
import {
    FilterBar,
    FilterButton,
    Section,
    StatCard,
    StatHint,
    StatLabel,
    StatsGrid,
    StatValue,
    Title,
    TitleRow,
} from "./SummarySectionStyle.jsx";

const FILTERS = [
    { key: "all", label: "Все" },
    { key: "active", label: "Активные" },
    { key: "paused", label: "На паузе" },
];

export const SummarySection = ({ filter, onFilterChange }) => {
    const { data: subscriptions = [] } = useSubscriptions();

    const activeItems = subscriptions.filter((sub) => sub.isActive);

    const monthlyTotal = activeItems.reduce((sum, sub) => {
        const monthly = sub.cycle === "year" ? sub.price / 12 : sub.price;
        return sum + monthly;
    }, 0);

    const yearlyTotal = monthlyTotal * 12;

    const sortedActive = [...activeItems]
        .map((sub) => ({ ...sub, daysLeft: getDaysUntil(sub.nextPaymentDate) }))
        .sort((a, b) => a.daysLeft - b.daysLeft);

    const nearest =
        sortedActive.find((sub) => sub.daysLeft >= 0) ?? sortedActive[0] ?? null;

    return (
        <Section>
            <TitleRow>
                <Title>Трекер подписок</Title>
                <FilterBar>
                    {FILTERS.map((item) => (
                        <FilterButton
                            key={item.key}
                            type="button"
                            $isActive={filter === item.key}
                            onClick={() => onFilterChange(item.key)}
                        >
                            {item.label}
                        </FilterButton>
                    ))}
                </FilterBar>
            </TitleRow>

            <StatsGrid>
                <StatCard>
                    <StatLabel>Траты в месяц</StatLabel>
                    <StatValue>{formatPrice(monthlyTotal)}</StatValue>
                    <StatHint>Активных подписок: {activeItems.length}</StatHint>
                </StatCard>

                <StatCard>
                    <StatLabel>Траты в год</StatLabel>
                    <StatValue>{formatPrice(yearlyTotal)}</StatValue>
                    <StatHint>С учётом годовых тарифов</StatHint>
                </StatCard>

                <StatCard>
                    <StatLabel>Ближайшее списание</StatLabel>
                    <StatValue>{nearest ? nearest.name : "—"}</StatValue>
                    <StatHint>
                        {nearest
                            ? `${formatPrice(nearest.price)} · ${getDaysLabel(nearest.daysLeft)}`
                            : "Нет активных подписок"}
                    </StatHint>
                </StatCard>
            </StatsGrid>
        </Section>
    );
};