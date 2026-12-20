export const CATEGORIES = [
    "Музыка",
    "Видео",
    "Нейросети",
    "Связь",
    "Облако",
    "Игры",
    "Другое",
];

export const ACCENT_COLORS = [
    "#2563eb",
    "#7c3aed",
    "#db2777",
    "#ea580c",
    "#059669",
    "#0f172a",
];

export class Subscription {
    id = "";
    name = "";
    price = 0;
    cycle = "month"; // "month" | "year"
    nextPaymentDate = "";
    category = "Другое";
    isActive = true;
    accentColor = "#2563eb";

    constructor({
                    id,
                    name,
                    price,
                    cycle,
                    nextPaymentDate,
                    category,
                    isActive = true,
                    accentColor = "#2563eb",
                }) {
        this.id =
            id ??
            (crypto.randomUUID ? crypto.randomUUID() : "sub_" + Date.now());
        this.name = name.trim();
        this.price = Number(price);
        this.cycle = cycle;
        this.nextPaymentDate = nextPaymentDate;
        this.category = category;
        this.isActive = isActive;
        this.accentColor = accentColor;
    }

    get monthlyPrice() {
        return this.cycle === "year" ? this.price / 12 : this.price;
    }
}