import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "ru" | "en" | "kk";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  ru: {
    // Header
    "header.admin": "Админка",
    "header.home": "На главную",
    "header.join": "Присоединиться",
    
    // Hero Section
    "hero.title": "Забудьте о сканировании штрихкодов",
    "hero.description": "AI-система распознавания товаров для киосков самообслуживания. Ускорьте обслуживание на 73% и сократите очереди до нуля.",
    "hero.cta": "Присоединиться к списку ожидания",
    "hero.demo.camera": "Камера",
    "hero.demo.ai": "AI распознавание",
    "hero.demo.result": "Товар определен: Яблоки",
    "hero.demo.accuracy": "99.8% точность",
    
    // Problem/Solution
    "problem.title": "Проблема",
    "problem.subtitle": "Традиционный метод",
    "problem.point1.title": "Длительные очереди",
    "problem.point1.desc": "Покупатели тратят в среднем 8 минут в очереди на кассе",
    "problem.point2.title": "Ошибки сканирования",
    "problem.point2.desc": "15% товаров требуют повторного сканирования или ручного ввода",
    "problem.point3.title": "Потери выручки",
    "problem.point3.desc": "Клиенты уходят из-за долгого ожидания",
    
    "solution.title": "Решение",
    "solution.subtitle": "AI-распознавание",
    "solution.point1.title": "Мгновенное распознавание",
    "solution.point1.desc": "Система определяет товар за 0.3 секунды - в 10 раз быстрее",
    "solution.point2.title": "99.8% точность",
    "solution.point2.desc": "Нейросеть обучена на миллионах изображений товаров",
    "solution.point3.title": "Рост выручки",
    "solution.point3.desc": "Увеличение оборота на 23% благодаря сокращению очередей",
    
    // Benefits
    "benefits.title": "Преимущества для вашего бизнеса",
    "benefits.speed.title": "Скорость обслуживания +73%",
    "benefits.speed.desc": "Покупатели проходят кассу в 3 раза быстрее",
    "benefits.accuracy.title": "Точность 99.8%",
    "benefits.accuracy.desc": "Минимум ошибок при распознавании товаров",
    "benefits.roi.title": "Окупаемость за 6 месяцев",
    "benefits.roi.desc": "Быстрый возврат инвестиций за счет роста оборота",
    "benefits.integration.title": "Простая интеграция",
    "benefits.integration.desc": "Работает с вашей текущей кассовой системой",
    
    // How It Works
    "how.title": "Как это работает",
    "how.step1.title": "Покупатель подходит к киоску",
    "how.step1.desc": "Кладет товар перед камерой",
    "how.step2.title": "AI распознает товар",
    "how.step2.desc": "Нейросеть анализирует изображение за 0.3 сек",
    "how.step3.title": "Товар добавлен в чек",
    "how.step3.desc": "Система автоматически добавляет цену",
    "how.step4.title": "Оплата",
    "how.step4.desc": "Покупатель оплачивает картой или наличными",
    
    // Use Cases
    "usecases.title": "Для кого это решение",
    "usecases.food.title": "Продукты питания",
    "usecases.food.desc": "Идеально для супермаркетов, магазинов у дома и фермерских рынков. Распознавание овощей, фруктов, выпечки без упаковки.",
    "usecases.food.benefit1": "Взвешивание + распознавание в одном устройстве",
    "usecases.food.benefit2": "База из 50,000+ наименований продуктов",
    "usecases.food.benefit3": "Обучение на ваших товарах за 1 день",
    
    "usecases.construction.title": "Стройматериалы",
    "usecases.construction.desc": "Решение для строительных магазинов и торговых баз. Распознавание крепежа, инструментов, материалов.",
    "usecases.construction.benefit1": "Работает с товарами без штрихкодов",
    "usecases.construction.benefit2": "Распознавание даже грязных/поврежденных товаров",
    "usecases.construction.benefit3": "Интеграция с системами учета",
    
    // Stats
    "stats.title": "Впечатляющие результаты",
    "stats.speed": "быстрее обслуживание",
    "stats.accuracy": "точность распознавания",
    "stats.roi": "окупаемость",
    "stats.satisfaction": "довольных клиентов",
    
    // Waitlist Form
    "form.title": "Присоединяйтесь к списку ожидания",
    "form.subtitle": "Получите ранний доступ к нашей AI-системе распознавания товаров",
    "form.email": "Email",
    "form.email.placeholder": "your@email.com",
    "form.company": "Название компании",
    "form.company.placeholder": "ООО 'Ваша компания'",
    "form.businessType": "Тип бизнеса",
    "form.businessType.placeholder": "Выберите тип бизнеса",
    "form.businessType.food": "Продукты питания",
    "form.businessType.construction": "Стройматериалы",
    "form.businessType.other": "Другое",
    "form.submit": "Присоединиться к списку ожидания",
    "form.success": "Вы в списке!",
    "form.privacy": "Мы уважаем вашу конфиденциальность. Ваши данные не будут переданы третьим лицам.",
    "form.toast.success.title": "Спасибо за регистрацию!",
    "form.toast.success.desc": "Мы свяжемся с вами в ближайшее время.",
    "form.toast.error.title": "Ошибка",
    "form.toast.error.desc": "Не удалось отправить форму. Попробуйте еще раз.",
    
    // Footer
    "footer.tagline": "AI-распознавание товаров для бизнеса",
    "footer.rights": "Все права защищены.",
  },
  
  en: {
    // Header
    "header.admin": "Admin",
    "header.home": "Home",
    "header.join": "Join Now",
    
    // Hero Section
    "hero.title": "Forget About Barcode Scanning",
    "hero.description": "AI-powered product recognition system for self-service kiosks. Speed up service by 73% and eliminate queues.",
    "hero.cta": "Join the Waitlist",
    "hero.demo.camera": "Camera",
    "hero.demo.ai": "AI Recognition",
    "hero.demo.result": "Product Identified: Apples",
    "hero.demo.accuracy": "99.8% accuracy",
    
    // Problem/Solution
    "problem.title": "Problem",
    "problem.subtitle": "Traditional Method",
    "problem.point1.title": "Long Queues",
    "problem.point1.desc": "Customers spend an average of 8 minutes waiting in checkout lines",
    "problem.point2.title": "Scanning Errors",
    "problem.point2.desc": "15% of products require re-scanning or manual entry",
    "problem.point3.title": "Lost Revenue",
    "problem.point3.desc": "Customers leave due to long wait times",
    
    "solution.title": "Solution",
    "solution.subtitle": "AI Recognition",
    "solution.point1.title": "Instant Recognition",
    "solution.point1.desc": "System identifies products in 0.3 seconds - 10x faster",
    "solution.point2.title": "99.8% Accuracy",
    "solution.point2.desc": "Neural network trained on millions of product images",
    "solution.point3.title": "Revenue Growth",
    "solution.point3.desc": "23% increase in turnover by reducing queues",
    
    // Benefits
    "benefits.title": "Benefits for Your Business",
    "benefits.speed.title": "Service Speed +73%",
    "benefits.speed.desc": "Customers checkout 3x faster",
    "benefits.accuracy.title": "99.8% Accuracy",
    "benefits.accuracy.desc": "Minimal errors in product recognition",
    "benefits.roi.title": "6-Month ROI",
    "benefits.roi.desc": "Fast return on investment through increased turnover",
    "benefits.integration.title": "Easy Integration",
    "benefits.integration.desc": "Works with your current POS system",
    
    // How It Works
    "how.title": "How It Works",
    "how.step1.title": "Customer Approaches Kiosk",
    "how.step1.desc": "Places product in front of camera",
    "how.step2.title": "AI Recognizes Product",
    "how.step2.desc": "Neural network analyzes image in 0.3 sec",
    "how.step3.title": "Product Added to Receipt",
    "how.step3.desc": "System automatically adds price",
    "how.step4.title": "Payment",
    "how.step4.desc": "Customer pays with card or cash",
    
    // Use Cases
    "usecases.title": "Who Is This For",
    "usecases.food.title": "Food Retail",
    "usecases.food.desc": "Perfect for supermarkets, convenience stores, and farmers markets. Recognition of vegetables, fruits, bakery without packaging.",
    "usecases.food.benefit1": "Weighing + recognition in one device",
    "usecases.food.benefit2": "Database of 50,000+ food items",
    "usecases.food.benefit3": "Training on your products in 1 day",
    
    "usecases.construction.title": "Construction Materials",
    "usecases.construction.desc": "Solution for hardware stores and trade bases. Recognition of fasteners, tools, materials.",
    "usecases.construction.benefit1": "Works with products without barcodes",
    "usecases.construction.benefit2": "Recognition even of dirty/damaged items",
    "usecases.construction.benefit3": "Integration with inventory systems",
    
    // Stats
    "stats.title": "Impressive Results",
    "stats.speed": "faster service",
    "stats.accuracy": "recognition accuracy",
    "stats.roi": "payback",
    "stats.satisfaction": "satisfied customers",
    
    // Waitlist Form
    "form.title": "Join the Waitlist",
    "form.subtitle": "Get early access to our AI product recognition system",
    "form.email": "Email",
    "form.email.placeholder": "your@email.com",
    "form.company": "Company Name",
    "form.company.placeholder": "Your Company LLC",
    "form.businessType": "Business Type",
    "form.businessType.placeholder": "Select business type",
    "form.businessType.food": "Food Retail",
    "form.businessType.construction": "Construction Materials",
    "form.businessType.other": "Other",
    "form.submit": "Join the Waitlist",
    "form.success": "You're on the list!",
    "form.privacy": "We respect your privacy. Your data will not be shared with third parties.",
    "form.toast.success.title": "Thank you for signing up!",
    "form.toast.success.desc": "We'll contact you soon.",
    "form.toast.error.title": "Error",
    "form.toast.error.desc": "Failed to submit form. Please try again.",
    
    // Footer
    "footer.tagline": "AI product recognition for business",
    "footer.rights": "All rights reserved.",
  },
  
  kk: {
    // Header
    "header.admin": "Әкімші",
    "header.home": "Басты бетке",
    "header.join": "Қосылу",
    
    // Hero Section
    "hero.title": "Штрих-кодты сканерлеуді ұмытыңыз",
    "hero.description": "Өзіне-өзі қызмет көрсету киосктеріне арналған AI-тауарларды тану жүйесі. Қызметті 73% жылдамдатыңыз және кезекті нөлге дейін азайтыңыз.",
    "hero.cta": "Күту тізіміне қосылу",
    "hero.demo.camera": "Камера",
    "hero.demo.ai": "AI тану",
    "hero.demo.result": "Тауар анықталды: Алмалар",
    "hero.demo.accuracy": "99.8% дәлдік",
    
    // Problem/Solution
    "problem.title": "Мәселе",
    "problem.subtitle": "Дәстүрлі әдіс",
    "problem.point1.title": "Ұзақ кезектер",
    "problem.point1.desc": "Тұтынушылар кассада орташа 8 минут кезекте тұрады",
    "problem.point2.title": "Сканерлеу қателері",
    "problem.point2.desc": "Тауарлардың 15% қайта сканерлеуді немесе қолмен енгізуді талап етеді",
    "problem.point3.title": "Кіріс жоғалтулары",
    "problem.point3.desc": "Клиенттер ұзақ күтуге байланысты кетеді",
    
    "solution.title": "Шешім",
    "solution.subtitle": "AI-тану",
    "solution.point1.title": "Лезде тану",
    "solution.point1.desc": "Жүйе тауарды 0.3 секундта анықтайды - 10 есе жылдам",
    "solution.point2.title": "99.8% дәлдік",
    "solution.point2.desc": "Нейрожелі миллиондаған тауар суреттерінде оқытылған",
    "solution.point3.title": "Кіріс өсімі",
    "solution.point3.desc": "Кезектерді қысқарту арқылы айналымның 23% өсуі",
    
    // Benefits
    "benefits.title": "Сіздің бизнесіңізге артықшылықтар",
    "benefits.speed.title": "Қызмет жылдамдығы +73%",
    "benefits.speed.desc": "Тұтынушылар кассадан 3 есе жылдам өтеді",
    "benefits.accuracy.title": "99.8% дәлдік",
    "benefits.accuracy.desc": "Тауарларды тану кезінде ең аз қателер",
    "benefits.roi.title": "6 айда өтеледі",
    "benefits.roi.desc": "Айналымның өсуі арқылы инвестицияларды жылдам қайтару",
    "benefits.integration.title": "Оңай интеграция",
    "benefits.integration.desc": "Сіздің қазіргі касса жүйеңізбен жұмыс істейді",
    
    // How It Works
    "how.title": "Қалай жұмыс істейді",
    "how.step1.title": "Тұтынушы киоскқа жақындайды",
    "how.step1.desc": "Тауарды камера алдына қояды",
    "how.step2.title": "AI тауарды танып алады",
    "how.step2.desc": "Нейрожелі суретті 0.3 сек ішінде талдайды",
    "how.step3.title": "Тауар чекке қосылды",
    "how.step3.desc": "Жүйе автоматты түрде бағаны қосады",
    "how.step4.title": "Төлем",
    "how.step4.desc": "Тұтынушы картамен немесе қолма-қол ақшамен төлейді",
    
    // Use Cases
    "usecases.title": "Бұл кімге арналған",
    "usecases.food.title": "Азық-түлік",
    "usecases.food.desc": "Супермаркеттер, үй дүкендері және фермерлік базарларға тамаша. Орамасыз көкөністерді, жемістерді, нан-тоқаштарды тану.",
    "usecases.food.benefit1": "Өлшеу + тану бір құрылғыда",
    "usecases.food.benefit2": "50,000+ тамақ өнімдерінің базасы",
    "usecases.food.benefit3": "Сіздің тауарларыңызда 1 күнде оқыту",
    
    "usecases.construction.title": "Құрылыс материалдары",
    "usecases.construction.desc": "Құрылыс дүкендері мен сауда базаларына шешім. Бекіткіштерді, құралдарды, материалдарды тану.",
    "usecases.construction.benefit1": "Штрих-кодсыз тауарлармен жұмыс істейді",
    "usecases.construction.benefit2": "Тіпті кір/зақымдалған заттарды тану",
    "usecases.construction.benefit3": "Есеп жүйелерімен интеграция",
    
    // Stats
    "stats.title": "Таңқаларлық нәтижелер",
    "stats.speed": "жылдам қызмет",
    "stats.accuracy": "тану дәлдігі",
    "stats.roi": "өтелу",
    "stats.satisfaction": "қанағаттанған клиенттер",
    
    // Waitlist Form
    "form.title": "Күту тізіміне қосылыңыз",
    "form.subtitle": "Біздің AI тауарларды тану жүйесіне ерте қол жеткізу алыңыз",
    "form.email": "Email",
    "form.email.placeholder": "your@email.com",
    "form.company": "Компания атауы",
    "form.company.placeholder": "Сіздің Компанияңыз ЖШС",
    "form.businessType": "Бизнес түрі",
    "form.businessType.placeholder": "Бизнес түрін таңдаңыз",
    "form.businessType.food": "Азық-түлік",
    "form.businessType.construction": "Құрылыс материалдары",
    "form.businessType.other": "Басқа",
    "form.submit": "Күту тізіміне қосылу",
    "form.success": "Сіз тізімдесіз!",
    "form.privacy": "Біз сіздің құпиялылығыңызды құрметтейміз. Сіздің деректеріңіз үшінші тұлғаларға берілмейді.",
    "form.toast.success.title": "Тіркелгеніңіз үшін рахмет!",
    "form.toast.success.desc": "Біз сізбен жақын арада байланысамыз.",
    "form.toast.error.title": "Қате",
    "form.toast.error.desc": "Форманы жіберу мүмкін болмады. Қайталап көріңіз.",
    
    // Footer
    "footer.tagline": "Бизнеске арналған AI-тауарларды тану",
    "footer.rights": "Барлық құқықтар қорғалған.",
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "ru";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
    // Update HTML lang attribute
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
