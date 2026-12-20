import {
    useDeleteSubscription,
    useToggleSubscription,
} from "../../data/hooks/useSubscriptions.js";
import {
    formatDate,
    formatPrice,
    getDaysLabel,
    getDaysUntil,
} from "../../utils/formatters.js";
import { Badge } from "../common/Badge.jsx";
import {
    ActionsRow,
    Card,
    CardButton,
    CardTop,
    CycleLabel,
    Name,
    PaymentRow,
    Price,
    PriceBlock,
    ServiceAvatar,
    ServiceInfo,
    ServiceMeta,
} from "./SubscriptionCardStyle.jsx";

export const SubscriptionCard = ({ subscription }) => {
    const toggleMutation = useToggleSubscription();
    const deleteMutation = useDeleteSubscription();

    const daysLeft = getDaysUntil(subscription.nextPaymentDate);
    const isUrgent = subscription.isActive && daysLeft <= 3;
    const isBusy = toggleMutation.isPending || deleteMutation.isPending;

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
                    <ServiceMeta>
                        <Name>{subscription.name}</Name>
                        <Badge $tone="neutral">{subscription.category}</Badge>
                    </ServiceMeta>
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
                    <Badge $tone={isUrgent ? "danger" : "info"}>
                        {getDaysLabel(daysLeft)}
                    </Badge>
                ) : (
                    <span>На паузе</span>
                )}
            </PaymentRow>

            <ActionsRow>
                <CardButton
                    type="button"
                    $variant="secondary"
                    disabled={isBusy}
                    onClick={() => toggleMutation.mutate(subscription.id)}
                >
                    {subscription.isActive ? "На паузу" : "Возобновить"}
                </CardButton>
                <CardButton
                    type="button"
                    $variant="danger"
                    disabled={isBusy}
                    onClick={() => deleteMutation.mutate(subscription.id)}
                >
                    Удалить
                </CardButton>
            </ActionsRow>
        </Card>
    );
};