import type { StaticImageData } from "next/image";

import aerial from "@/public/images/aerial.jpg";
import balineseDance from "@/public/images/balinese-dance.jpg";
import bathroomGarden from "@/public/images/bathroom-garden.jpg";
import bathroomStone from "@/public/images/bathroom-stone.jpg";
import diningPavilion from "@/public/images/dining-pavilion.jpg";
import floatingBreakfast from "@/public/images/floating-breakfast.jpg";
import flowerCeremony from "@/public/images/flower-ceremony.jpg";
import foodDuck from "@/public/images/food-duck.jpg";
import foodRolls from "@/public/images/food-rolls.jpg";
import foodSoup from "@/public/images/food-soup.jpg";
import foodSoupRattan from "@/public/images/food-soup-rattan.jpg";
import gardenEntrance from "@/public/images/garden-entrance.jpg";
import group from "@/public/images/group.jpg";
import lounge from "@/public/images/lounge.jpg";
import massage from "@/public/images/massage.jpg";
import poolBreakfastGuests from "@/public/images/pool-breakfast-guests.jpg";
import poolGarden from "@/public/images/pool-garden.jpg";
import poolLoungers from "@/public/images/pool-loungers.jpg";
import reception from "@/public/images/reception.jpg";
import receptionWelcome from "@/public/images/reception-welcome.jpg";
import riceField from "@/public/images/rice-field.jpg";
import roomCanopy from "@/public/images/room-canopy.jpg";
import roomDouble from "@/public/images/room-double.jpg";
import roomEvening from "@/public/images/room-evening.jpg";
import roomTwin from "@/public/images/room-twin.jpg";
import shalaCircle from "@/public/images/shala-circle.jpg";
import shalaClass from "@/public/images/shala-class.jpg";
import shalaEmpty from "@/public/images/shala-empty.jpg";
import shalaHammock from "@/public/images/shala-hammock.jpg";
import shalaRest from "@/public/images/shala-rest.jpg";
import shalaView from "@/public/images/shala-view.jpg";
import shalaYoga from "@/public/images/shala-yoga.jpg";
import sign from "@/public/images/sign.jpg";
import temple from "@/public/images/temple.jpg";
import villa from "@/public/images/villa.jpg";

export type Photo = { src: StaticImageData; alt: string };

export const contact = {
  name: "Tulus Hati Ubud Retreat",
  address: ["Banjar Panglan, Pejeng", "Tampaksiring, Gianyar, Bali"],
  email: "tulushatiubudretreat@gmail.com",
  phone: "+62 812 3697 3939",
  phoneRaw: "6281236973939",
  whatsapp: "http://wa.link/z3nxhz",
  whatsappRetreat: "http://wa.link/ndqnj6",
  maps: "https://www.google.com/maps/search/?api=1&query=Tulus+Hati+Ubud+Retreat+Pejeng+Bali",
  facebook: "https://www.facebook.com/tulushatiubud",
  instagram: "https://www.instagram.com/tulushatiretreat/",
};

export const nav = [
  { id: "stay", label: "Stay" },
  { id: "about", label: "About" },
  { id: "retreats", label: "Retreats" },
  { id: "offers", label: "Offers" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
] as const;

export const hero: (Photo & { label: string })[] = [
  { src: poolGarden, label: "The pool garden", alt: "Swimming pool with sun loungers and parasols among palms at Tulus Hati" },
  { src: shalaView, label: "The shala", alt: "Open yoga shala looking out over coconut palms and rice fields" },
  { src: aerial, label: "From above", alt: "Aerial view of the Tulus Hati buildings surrounded by green rice fields" },
  { src: floatingBreakfast, label: "Floating breakfast", alt: "Floating breakfast tray on the turquoise pool" },
  { src: riceField, label: "The rice fields", alt: "Bright green rice terraces and palms beside the resort" },
];

export const intro = {
  statement:
    "A tranquil yoga retreat in the rice fields of Ubud, made for reconnecting with yourself and finding inner peace.",
  note: "Banjar Panglan, Pejeng. Ten minutes from the centre of Ubud.",
  photo: { src: receptionWelcome, alt: "Smiling host greeting guests at the Tulus Hati reception" } as Photo,
  pair: [
    { src: diningPavilion, alt: "Open dining pavilion beside the tropical garden", caption: "Meals in the open pavilion" },
    { src: shalaHammock, alt: "Hammock in the shala above the rice fields", caption: "The shala above the fields" },
  ] as (Photo & { caption: string })[],
  facts: [
    { value: "8", label: "Garden rooms" },
    { value: "10", label: "Minutes to Ubud" },
    { value: "1", label: "Yoga shala above the fields" },
  ],
};

export const rooms: (Photo & { title: string; text: string })[] = [
  { src: roomDouble, title: "Deluxe rooms", text: "Calm, light rooms set in a tropical garden.", alt: "Deluxe double room with leaf-print bedding" },
  { src: bathroomGarden, title: "Garden bathrooms", text: "Large open-plan bathrooms, each with its own garden.", alt: "Open-air stone bathroom with plants" },
  { src: roomTwin, title: "Twin & family", text: "Interconnecting rooms for families and groups.", alt: "Twin room with two beds and carved wooden door" },
  { src: poolLoungers, title: "The pool", text: "A garden pool with a separate section for children.", alt: "Pool lined with loungers and parasols" },
  { src: lounge, title: "Quiet terraces", text: "Rest between programmes, tours and treatments.", alt: "Shaded lounge terrace with colourful cushions" },
];

export const about = {
  title: "Sincere, pure heart",
  overlay:
    "Our buildings are round, shaped like a mother’s womb: a place where something new is born, and where everyone feels safe to grow.",
  photo: { src: aerial, alt: "Aerial view of the round Tulus Hati buildings among rice fields" } as Photo,
};

export const retreat = {
  title: "Host your own retreat",
  rows: [
    { title: "Yoga shala", text: "A large open shala looking over the rice paddies.", src: shalaYoga, alt: "Group practising yoga in the shala" },
    { title: "Meditation garden", text: "Quiet corners for sitting, breathing and slowing down.", src: gardenEntrance, alt: "Garden path with tropical plants" },
    { title: "Pool & spa", text: "A swimming pool, floating breakfasts and Balinese massage.", src: poolBreakfastGuests, alt: "Guests enjoying floating breakfast in the pool" },
    { title: "Eight deluxe rooms", text: "Space for your whole group, from couples to families.", src: roomCanopy, alt: "Canopy bed in a white deluxe room" },
    { title: "Planned with you", text: "Classes, transport and excursions, arranged by our team.", src: group, alt: "Retreat group smiling together in the garden" },
  ] as (Photo & { title: string; text: string })[],
};

export const offers: (Photo & { title: string; text: string })[] = [
  { title: "Yoga & meditation", text: "Daily practice in the open shala.", src: shalaCircle, alt: "Meditation circle with flower mandala in the shala" },
  { title: "Balinese cuisine", text: "Fresh, local and made to share.", src: foodSoupRattan, alt: "Pumpkin soup served on a rattan placemat" },
  { title: "Floating breakfast", text: "Breakfast served on the pool.", src: floatingBreakfast, alt: "Floating breakfast tray in the pool" },
  { title: "Spa & massage", text: "Traditional Balinese treatments.", src: massage, alt: "Guests receiving Balinese massage" },
  { title: "Culture & ceremony", text: "Dance, offerings and temple visits.", src: temple, alt: "Balinese women carrying offerings to a temple" },
];

export type GalleryCat = "Rooms" | "Shala" | "Pool" | "Food" | "Moments";
export const galleryCats: ("All" | GalleryCat)[] = ["All", "Rooms", "Shala", "Pool", "Food", "Moments"];

export const gallery: (Photo & { cat: GalleryCat })[] = [
  { src: shalaView, cat: "Shala", alt: "Empty shala with views to palms and fields" },
  { src: roomEvening, cat: "Rooms", alt: "Deluxe room lit warmly in the evening" },
  { src: floatingBreakfast, cat: "Pool", alt: "Floating breakfast on the pool" },
  { src: sign, cat: "Moments", alt: "Carved Tulus Hati sign on a white wall" },
  { src: foodDuck, cat: "Food", alt: "Balinese crispy duck with sambal" },
  { src: shalaClass, cat: "Shala", alt: "Yoga class in the open shala" },
  { src: villa, cat: "Rooms", alt: "Round villa with tiled roof in the garden" },
  { src: balineseDance, cat: "Moments", alt: "Guests learning Balinese dance" },
  { src: poolGarden, cat: "Pool", alt: "Garden pool with parasols" },
  { src: bathroomStone, cat: "Rooms", alt: "Stone bathroom with bamboo ladder" },
  { src: foodRolls, cat: "Food", alt: "Spring rolls with butterfly pea flower" },
  { src: shalaHammock, cat: "Shala", alt: "Hammock in the shala above the rice fields" },
  { src: flowerCeremony, cat: "Moments", alt: "Guests around a flower carpet at dusk" },
  { src: diningPavilion, cat: "Food", alt: "Open dining pavilion beside the garden" },
  { src: roomCanopy, cat: "Rooms", alt: "Canopy bed in a white room" },
  { src: shalaRest, cat: "Shala", alt: "Guests resting on mats in the shala" },
  { src: poolBreakfastGuests, cat: "Pool", alt: "Guests with floating breakfasts" },
  { src: foodSoup, cat: "Food", alt: "Pumpkin soup in a white bowl" },
  { src: reception, cat: "Moments", alt: "Host at the reception desk" },
  { src: shalaEmpty, cat: "Shala", alt: "Polished floor of the empty shala" },
  { src: group, cat: "Moments", alt: "Retreat group in the garden" },
  { src: roomTwin, cat: "Rooms", alt: "Twin room with leaf-print bedding" },
  { src: lounge, cat: "Pool", alt: "Lounge terrace with cushions" },
  { src: shalaCircle, cat: "Shala", alt: "Meditation circle in the shala" },
];

export const contactPhoto: Photo = { src: villa, alt: "Round villa with a tiled roof framed by tropical plants" };
export const footerBg: Photo = { src: riceField, alt: "" };

export const strip: Photo[] = [
  { src: poolGarden, alt: "Garden pool with parasols" },
  { src: shalaYoga, alt: "Yoga in the shala" },
  { src: foodRolls, alt: "Spring rolls on a rattan mat" },
  { src: roomEvening, alt: "Deluxe room in the evening" },
  { src: balineseDance, alt: "Guests learning Balinese dance" },
  { src: riceField, alt: "Rice fields beside the resort" },
  { src: floatingBreakfast, alt: "Floating breakfast" },
  { src: temple, alt: "Offerings carried to a temple" },
  { src: villa, alt: "Round villa in the garden" },
  { src: massage, alt: "Balinese massage" },
];
