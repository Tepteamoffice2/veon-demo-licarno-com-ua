// Licarno homepage content. Every fact comes from veon/client.json (ids in comments); nothing invented.
import maccura from "../assets/products/maccura-f560.jpg";
import cm100 from "../assets/products/kompresor-cm100.jpg";
import q7 from "../assets/products/monitor-q7.jpg";
import ms37 from "../assets/products/nasos-ms37-tci.jpg";

export const NOTE_SECTION = "Розділ у розробці";
export const NOTE_FORM = "Онлайн-заявка з'явиться в повній версії сайту";

export interface Phone { label: string; href: string; }

// company.contacts.phones[1..3] — відділ продажу; phones[0] — сервісна служба
export const salesPhones: Phone[] = [
  { label: "+38 (044) 350 50 11", href: "tel:+380443505011" },
  { label: "+38 (067) 158 85 85", href: "tel:+380671588585" },
  { label: "+38 (075) 112 61 80", href: "tel:+380751126180" },
];
export const mainPhone = salesPhones[0]!;
export const servicePhone: Phone = { label: "+38 (044) 350 78 01", href: "tel:+380443507801" };

// company.contacts.emails
export const salesEmail = "sales@licarno.com.ua";
export const infoEmail = "info@licarno.com.ua";
export const salesMailto = `mailto:${salesEmail}?subject=${encodeURIComponent("Запит комерційної пропозиції")}`;

// socials[] with status "confirmed" only
export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/Licarno" },
  { label: "Instagram", href: "https://www.instagram.com/licarno_ua" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCH3YYMZZOorJ-KeWg8yBBlA" },
];

export const nav = [
  { label: "Напрями", href: "#napryamy" },
  { label: "Ціни", href: "#obladnannya" },
  { label: "Умови", href: "#umovy" },
  { label: "Сервіс", href: "#servis" },
  { label: "Контакти", href: "#kontakty" },
];

// company.products_services + business_lines[1]; rooms — concept.md 5.6
export interface Room { room: string; category: string; items: string; span: number; }
export const rooms: Room[] = [
  { room: "Операційна", category: "Ендоскопія та хірургія", items: "Лапароскопічні інструменти", span: 4 },
  { room: "Рентген-кабінет", category: "Рентген-обладнання", items: "Цифрові детектори, цифровий рентген Vision U", span: 3 },
  { room: "Кабінет УЗД", category: "Ультразвукове обладнання", items: "Портативні УЗД-апарати", span: 2 },
  { room: "Лабораторія", category: "Лабораторна діагностика", items: "Гематологія, коагулометрія", span: 3 },
  { room: "Інтенсивна терапія", category: "Реанімація та життєзабезпечення", items: "Монітори пацієнта, шприцеві насоси, медичні компресори", span: 4 },
  { room: "Функціональна діагностика", category: "Кардіологія та функціональна діагностика", items: "ЕЕГ, реографи, міографи", span: 3 },
  { room: "Пологова зала", category: "Акушерство й гінекологія", items: "Ліжка для пологів, гінекологічні ліжка", span: 2 },
  { room: "Палата", category: "Медичні меблі та ліжка", items: "Функціональні ліжка та медичні меблі", span: 3 },
];

// W-F002
export const products = [
  { room: "Лабораторія", category: "Гематологічний аналізатор", model: "Maccura F560", price: "660 000", image: maccura, alt: "Гематологічний аналізатор Maccura F560" },
  { room: "Інтенсивна терапія", category: "Компресор повітряний медичний", model: "CM100", price: "190 000", image: cm100, alt: "Компресор повітряний медичний CM100" },
  { room: "Інтенсивна терапія", category: "Модульний монітор пацієнта", model: "Q7", price: "140 000", image: q7, alt: "Модульний монітор пацієнта Q7" },
  { room: "Інтенсивна терапія", category: "Шприцевий насос", model: "MS37 TCI", price: "100 000", image: ms37, alt: "Шприцевий насос MS37 TCI" },
];

// C-013
export const makers = ["MDK Med", "Fujifilm", "Biolight", "Ecotron", "Visaris", "Mia med"];

// C-015, W-F006
export const articles = [
  "Вибір світильника для операційної для амбулаторії",
  "Як вибрати операційний стіл для амбулаторії",
  "Вибір наркозно-дихального апарату",
];

export const footerPages = [
  "Каталог", "Доставка та оплата", "Лізинг і оплата частинами", "Сервіс та гарантія",
  "Про компанію", "Співпраця", "Блог", "Політика конфіденційності",
];
