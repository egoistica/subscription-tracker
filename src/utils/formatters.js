export const formatPrice = (value) => {
    return (
        new Intl.NumberFormat("ru-RU", {
            maximumFractionDigits: 0,
        }).format(value) + " ₽"
    );
};

export const getDaysUntil = (dateStr) => {
    if (!dateStr) return 0;
    const [year, month, day] = dateStr.split("-").map(Number);
    const target = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
};

export const getDaysLabel = (days) => {
    if (days < 0) return `Просрочено (${Math.abs(days)} дн.)`;
    if (days === 0) return "Сегодня";
    if (days === 1) return "Завтра";
    return `Через ${days} дн.`;
};

export const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "short",
    });
};

export const getTodayInputValue = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
};