import { useSubscriptions } from "../../data/hooks/useSubscriptions.js";
import { CreateSubscription } from "./CreateSubscription.jsx";
import { SubscriptionCard } from "./SubscriptionCard.jsx";
import {
    CardsGrid,
    EmptyState,
    Section,
} from "./SubscriptionsSectionStyle.jsx";

export const SubscriptionsSection = ({ filter }) => {
    const { data: subscriptions = [], isLoading } = useSubscriptions();

    const filtered = subscriptions
        .filter((sub) => {
            if (filter === "active") return sub.isActive;
            if (filter === "paused") return !sub.isActive;
            return true;
        })
        .sort((a, b) => a.nextPaymentDate.localeCompare(b.nextPaymentDate));

    return (
        <Section>
            <CreateSubscription />

            {isLoading ? (
                <EmptyState>Загрузка...</EmptyState>
            ) : filtered.length === 0 ? (
                <EmptyState>
                    Подписок пока нет — добавь первую через форму выше.
                </EmptyState>
            ) : (
                <CardsGrid>
                    {filtered.map((sub) => (
                        <SubscriptionCard key={sub.id} subscription={sub} />
                    ))}
                </CardsGrid>
            )}
        </Section>
    );
};