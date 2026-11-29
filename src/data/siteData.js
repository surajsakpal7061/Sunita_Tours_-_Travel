import {
  Plane,
  FileCheck,
  BookOpen,
  ShieldCheck,
  Car,
  Mountain,
  BedDouble,
  Banknote,
  Layers,
  SlidersHorizontal,
  MessageCircle,
} from 'lucide-react';

import airport from '../assets/images/hero-airport.jpg';
import train from '../assets/images/hero-train.jpg';
import bus from '../assets/images/hero-bus.jpg';
import road from '../assets/images/hero-car.jpg';
import kochi from '../assets/images/kochi.jpg';
import goa from '../assets/images/goa.jpg';
import agra from '../assets/images/agra.jpg';
import jaipur from '../assets/images/jaipur.jpg';
import delhi from '../assets/images/delhi.jpg';
import mumbai from '../assets/images/mumbai.jpg';

export const BUSINESS = {
  name: 'Sunita Tours and Travel',
  owner: 'Vilas Golate',
  phones: ['+91 9222111483', '+91 8767584870'],
  phoneLink: 'tel:+919222111483',
  whatsapp: '919222111483',
  email: 'sunitatoursntravel@gmail.com',
  address:
    'Sai Proviso County CHS, Bldg No: 5, Wing B, Flat No. 5B-305, Village Shirdon, Mumbai-Goa Highway, Beside Mahanagar Gas station, Panvel-410221',
  shortAddress: 'Flat 5B-305, Wing B, Sai Proviso County CHS, Mumbai-Goa Highway, Panvel-410221',
};

export const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/services', label: 'Services', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export const SERVICES = [
  { icon: Plane, title: 'Domestic and International Air Tickets', text: 'Best-fit flights for your dates.' },
  { icon: FileCheck, title: 'Visa Services', text: 'Visas for any country, with guided paperwork.' },
  { icon: BookOpen, title: 'Passport', text: 'Fresh applications and renewals.' },
  { icon: ShieldCheck, title: 'Travel Insurance', text: 'Cover for medical and trip troubles.' },
  { icon: Car, title: 'Motor Insurance', text: 'Simple cover and renewals for your vehicle.' },
  { icon: Mountain, title: 'Adventure Tours', text: 'Treks, water sports and active holidays.' },
  { icon: BedDouble, title: 'Hotel Reservation', text: 'Stays that match your budget.' },
  { icon: Banknote, title: 'Foreign Exchange', text: 'Currency for your trip abroad.' },
];

export const HERO_SLIDES = [
  { image: airport, label: 'Flights', alt: 'Traveller watching a plane take off from an airport window' },
  { image: train, label: 'Rail journeys', alt: 'Indian Railways train at a platform' },
  { image: bus, label: 'City travel', alt: 'City bus picking up passengers' },
  { image: road, label: 'Road trips', alt: 'Car on a mountain road' },
];

export const DESTINATIONS = [
  { name: 'Kochi', tag: 'Backwaters', text: 'Houseboats and calm green water', image: kochi, alt: 'Houseboats on the Kochi backwaters' },
  { name: 'Goa', tag: 'Beaches', text: 'Sun, sand and slow evenings', image: goa, alt: 'Palm-lined beach in Goa' },
  { name: 'Agra', tag: 'Heritage', text: 'Home of the Taj Mahal', image: agra, alt: 'The Taj Mahal in Agra' },
  { name: 'Jaipur', tag: 'Royal', text: 'The pink city and Hawa Mahal', image: jaipur, alt: 'Hawa Mahal in Jaipur' },
  { name: 'Delhi', tag: 'Capital', text: 'History, food and India Gate', image: delhi, alt: 'India Gate in Delhi' },
  { name: 'Mumbai', tag: 'City', text: 'The Gateway and the sea front', image: mumbai, alt: 'Gateway of India in Mumbai' },
];

export const CRAWLER_ITEMS = [
  ...HERO_SLIDES.map((s) => ({ image: s.image, label: s.label })),
  ...DESTINATIONS.map((d) => ({ image: d.image, label: d.name })),
];

export const VALUES = [
  { icon: FileCheck, title: 'Clear paperwork', text: 'Visas, passports and insurance explained in plain words.' },
  { icon: Layers, title: 'One desk', text: 'Flights, hotels and forex arranged together.' },
  { icon: SlidersHorizontal, title: 'Made for you', text: 'Trips shaped around your dates and budget.' },
  { icon: MessageCircle, title: 'Easy to reach', text: 'Call or message on WhatsApp any time.' },
];

export const ENQUIRY_OPTIONS = [
  'Air tickets',
  'Visa services',
  'Passport',
  'Hotel reservation',
  'Adventure tour',
  'Travel or motor insurance',
  'Foreign exchange',
];
