import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
    lng: "ru",
    fallbackLng: "ru",
    interpolation: {
        escapeValue: false,
    },
    resources: {
        ru: {
            translation: {
                unreadMessages:
                    "У вас {{count}} непрочитанное сообщение ({{date}})",
                unreadMessages_plural:
                    "У вас {{count}} непрочитанных сообщения ({{date}})",
                unreadMessages_5:
                    "У вас {{count}} непрочитанных сообщений ({{date}})",
            },
        },
    },
});

export default i18n;
