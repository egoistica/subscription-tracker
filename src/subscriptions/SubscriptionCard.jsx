import {
    useDeleteSubscription,
    useToggleSubscription,
} from "../hooks/useSubscriptions.js";
import {
    formatDate,
    formatPrice,
    getDaysLabel,
    getDaysUntil,
} from "../utils/formatters.js";
import {
    ActionButton,
    ActionsRow,
    Card,
    CardTop,
    CategoryBadge,
    CycleLabel,
    DaysBadge,
    Name,
    PaymentRow,
    Price,
    PriceBlock,
    ServiceAvatar,
    ServiceInfo,
} from "./SubscriptionCardStyle.jsx";

export const SubscriptionCard = ({ subscription }) => {
    const toggleMutation = useToggleSubscription();
    const deleteMutation = useDeleteSubscription();

    const daysLeft = getDaysUntil(subscription.nextPaymentDate);
    const isUrgent = subscription.isActive && daysLeft <= 3;

    return (
        <Card
            $accentColor={subscription.accentColor}
            $isActive={subscription.isActive}
        >
            <CardTop>
                <ServiceInfo>
                    <ServiceAvatar $accentColor={subscription.accentColor}>
                        {subscription.name.charAt(0).toUpperCase()}
                    </ServiceAvatar>
                    <div>
                        <Name>{subscription.name}</Name>
                        <CategoryBadge>{subscription.category}</CategoryBadge>
                    </div>
                </ServiceInfo>

                <PriceBlock>
                    <Price>{formatPrice(subscription.price)}</Price>
                    <CycleLabel>
                        {subscription.cycle === "year" ? "в год" : "в месяц"}
                    </CycleLabel>
                </PriceBlock>
            </CardTop>

            <PaymentRow>
                <span>Списание: {formatDate(subscription.nextPaymentDate)}</span>
                {subscription.isActive ? (
                    <DaysBadge $urgent={isUrgent}>
                        {getDaysLabel(daysLeft)}
                    </DaysBadge>
                ) : (
                    <span>На паузе</span>
                )}
            </PaymentRow>

            <ActionsRow>
                <ActionButton
                    type="button"
                    onClick={() => toggleMutation.mutate(subscription.id)}
                >
                    {subscription.isActive ? "На паузу" : "Возобновить"}
                </ActionButton>
                <ActionButton
                    type="button"
                    $danger={true}
                    onClick={() => deleteMutation.mutate(subscription.id)}
                >
                    Удалить
                </ActionButton>
            </ActionsRow>
        </Card>
    );
};