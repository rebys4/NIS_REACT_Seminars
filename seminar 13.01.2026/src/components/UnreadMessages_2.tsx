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

export default function UnreadMessages_2() {
    const { t } = useTranslation();
    const [count] = useState(() => Math.floor(Math.random() * 10) + 1);
    const date = formatDate(new Date());

    return (
        <div>
            {t("unreadMessages", {
                count,
                date,
            })}
        </div>
    );
}
