import { useState } from "react";
import { ACCENT_COLORS, CATEGORIES } from "../../data/entity/Subscription.js";
import { useCreateSubscription } from "../../data/hooks/useSubscriptions.js";
import { getTodayInputValue } from "../../utils/formatters.js";
import { Button } from "../common/Button.jsx";
import { Input } from "../common/Input.jsx";
import { Select } from "../common/Select.jsx";
import {
    BottomRow,
    ColorDot,
    ColorPicker,
    Field,
    FieldsGrid,
    FormCard,
    FormTitle,
} from "./CreateSubscriptionStyle.jsx";

export const CreateSubscription = () => {
    const createMutation = useCreateSubscription();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [cycle, setCycle] = useState("month");
    const [nextPaymentDate, setNextPaymentDate] = useState(getTodayInputValue());
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [accentColor, setAccentColor] = useState(ACCENT_COLORS[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || Number(price) <= 0 || !nextPaymentDate) return;

        createMutation.mutate(
            {
                name,
                price,
                cycle,
                nextPaymentDate,
                category,
                accentColor,
            },
            {
                onSuccess: () => {
                    setName("");
                    setPrice("");
                },
            }
        );
    };

    return (
        <FormCard onSubmit={handleSubmit}>
            <FormTitle>Добавить подписку</FormTitle>

            <FieldsGrid>
                <Field>
                    Название
                    <Input
                        type="text"
                        placeholder="Например, Яндекс Плюс"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </Field>

                <Field>
                    Стоимость (₽)
                    <Input
                        type="number"
                        min="1"
                        step="1"
                        placeholder="399"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </Field>

                <Field>
                    Период
                    <Select
                        value={cycle}
                        onChange={(e) => setCycle(e.target.value)}
                    >
                        <option value="month">Раз в месяц</option>
                        <option value="year">Раз в год</option>
                    </Select>
                </Field>

                <Field>
                    Дата списания
                    <Input
                        type="date"
                        value={nextPaymentDate}
                        onChange={(e) => setNextPaymentDate(e.target.value)}
                        required
                    />
                </Field>

                <Field>
                    Категория
                    <Select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {CATEGORIES.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </Select>
                </Field>
            </FieldsGrid>

            <BottomRow>
                <ColorPicker>
                    {ACCENT_COLORS.map((color) => (
                        <ColorDot
                            key={color}
                            type="button"
                            $color={color}
                            $selected={accentColor === color}
                            onClick={() => setAccentColor(color)}
                            aria-label={`Цвет ${color}`}
                        />
                    ))}
                </ColorPicker>

                <Button
                    type="submit"
                    $variant="primary"
                    disabled={createMutation.isPending}
                >
                    Добавить
                </Button>
            </BottomRow>
        </FormCard>
    );
};