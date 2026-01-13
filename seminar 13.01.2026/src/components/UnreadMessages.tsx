import { useState } from "react";
import { useTranslation } from "react-i18next";
import "../i18";

function formatDate(date: Date): string {
    return date.toLocaleString("ru-RU", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
}

function randomInt1to10(): number {
    return Math.floor(Math.random() * 10) + 1;
}

export default function UnreadMessages() {
    const { t } = useTranslation();
    const [count] = useState<number>(() => randomInt1to10());
    const lastMessage = formatDate(new Date());

    return (
        <div>
            {t("unreadMessages", { count })} ({lastMessage})
        </div>
    );
}
