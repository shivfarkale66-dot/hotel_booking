// import React, { createContext, useContext, useState } from "react";

// const translations = {
//   en: {
//     home: "Home",
//     about: "About",
//     information: "Information",
//     feedback: "Feedback",
//     language: "English / Hindi",
//     login: "Login",
//     signup: "Sign Up",
//     logout: "Logout",
//     myDashboard: "My Dashboard",
//     myProfile: "My Profile",
//     heroTag: "★ Luxury Hotel & Resort",
//     heroTitle: "Enjoy A Luxury Experience",
//     heroDesc:
//       "Discover comfortable rooms, world-class facilities, and unforgettable experiences for your perfect vacation.",
//     bookNow: "Book Now",
//     premiumRooms: "Premium Rooms",
//     destination: "Destination",
//     destinationPh: "Where are you going?",
//     checkIn: "Check-in",
//     checkOut: "Check-out",
//     guestsRooms: "Guests & Rooms",
//     searchHotels: "Search Hotels",
//     ourRooms: "OUR ROOMS & SUITES",
//     discoverRooms: "Discover Our Best Rooms",
//     quickLinks: "Quick Links",
//     contactUs: "Contact Us",
//     followUs: "Follow Us",
//   },
//   hi: {
//     home: "होम",
//     about: "हमारे बारे में",
//     information: "जानकारी",
//     feedback: "प्रतिक्रिया",
//     language: "English / Hindi",
//     login: "लॉगिन",
//     signup: "साइन अप",
//     logout: "लॉगआउट",
//     myDashboard: "मेरा डैशबोर्ड",
//     myProfile: "मेरी प्रोफ़ाइल",
//     heroTag: "★ लक्ज़री होटल & रिसॉर्ट",
//     heroTitle: "एक शानदार अनुभव का आनंद लें",
//     heroDesc:
//       "अपनी बेहतरीन छुट्टियों के लिए आरामदायक कमरे, विश्व स्तरीय सुविधाएं और यादगार अनुभव खोजें।",
//     bookNow: "अभी बुक करें",
//     premiumRooms: "प्रीमियम रूम्स",
//     destination: "गंतव्य",
//     destinationPh: "आप कहाँ जा रहे हैं?",
//     checkIn: "चेक-इन",
//     checkOut: "चेक-आउट",
//     guestsRooms: "मेहमान और कमरे",
//     searchHotels: "होटल खोजें",
//     ourRooms: "हमारे कमरे और सुइट्स",
//     discoverRooms: "हमारे बेहतरीन कमरे देखें",
//     quickLinks: "क्विक लिंक्स",
//     contactUs: "संपर्क करें",
//     followUs: "हमें फॉलो करें",
//   },
// };

// const LanguageContext = createContext(null);

// export function LanguageProvider({ children }) {
//   const [language, setLanguage] = useState(
//     localStorage.getItem("nexus_language") || "en"
//   );

//   const toggleLanguage = () => {
//     const next = language === "en" ? "hi" : "en";
//     localStorage.setItem("nexus_language", next);
//     setLanguage(next);
//   };

//   const t = (key) => translations[language]?.[key] ?? translations.en[key] ?? key;

//   return (
//     <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// }

// export function useLanguage() {
//   const ctx = useContext(LanguageContext);
//   if (!ctx) {
//     // Fallback so components never crash if used outside the provider by mistake
//     return { language: "en", toggleLanguage: () => {}, t: (k) => k };
//   }
//   return ctx;
// }