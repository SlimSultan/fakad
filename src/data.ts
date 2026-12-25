import {
  Building2,
  ClipboardCheck,
  DraftingCompass,
  Droplets,
  Hammer,
  MapPinned,
  Route,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import logoImg from "@/assets/images/logo.jpg"
import heroImg from "@/assets/images/hero.jpg";
import aboutImg from "@/assets/images/about.jpg";
import storyImg from "@/assets/images/2story.jpg";
import reinforcingImg from "@/assets/images/reinforcing.jpg";
import estateImg from "@/assets/images/duplex.jpg";
import modelImg from "@/assets/images/3D-of road.jpg";
import bridgeImg from "@/assets/images/road-3D.jpg";
import bulldozerImg from "@/assets/images/bulldozer.jpg";
import houseImg from "@/assets/images/taking-soil-sample-for-testing.jpg";
import excavatorImg from "@/assets/images/roadworks.jpg";
import ppaImg from "@/assets/images/culvet.jpg";
import atmosphereImg from "@/assets/images/centre-for-atmospheric-soil.jpg";
import buildingImg from "@/assets/images/reinforcing.jpg";
import townhousesImg from "@/assets/images/duplex.jpg";
import culvertsImg from "@/assets/images/culverts.jpg";
import roadworksImg from "@/assets/images/hardcore.jpg";
import handshakeImg from "@/assets/images/handshake.jpg";
import ceoImg from "@/assets/images/ceo.jpg";

export const IMG = {
  logo: logoImg,
  hero: heroImg,
  about: aboutImg,
  story: storyImg,
  reinforce: reinforcingImg,
  estate: estateImg,
  model: modelImg,
  bridge: bridgeImg,
  bulldozer: bulldozerImg,
  house: houseImg,
  excavator: excavatorImg,
  ppa: ppaImg,
  atmosphere: atmosphereImg,
  building: buildingImg,
  townhouses: townhousesImg,
  culverts: culvertsImg,
  roadworks: roadworksImg,
  handshake: handshakeImg,
  ceo: ceoImg,
};

export const COMPANY = {
  name: "FAKAD Engineering Company Ltd",
  rc: "RC-8903054",
  motto: "Quality • Integrity • Professionalism",
  address: "Plot 351, Cadastral Zone B03, Wuye, Abuja, Nigeria",
  phones: ["+234 706 892 8350", "+234 901 157 8252", "0803 042 7314", "0813 341 7354"],
  emails: ["fakadengineeringcompany@gmail.com"],
  hours: "Mon – Sat: 8:00 AM – 6:00 PM",
  ceo: "Fatai Kazeem Drogba",
  ceoRole: "Managing Director",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Corporate", href: "#corporate" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "HSE", href: "#hse" },
  { label: "Contact", href: "#contact" },
];

export interface Stat {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
}

export const STATS: Stat[] = [
  { icon: Building2, value: 25, suffix: "+", label: "Projects Supervised" },
  { icon: Route, value: 20, suffix: "+", label: "Km of Roads Executed" },
  { icon: MapPinned, value: 5, suffix: "", label: "States of Operation" },
  { icon: ShieldCheck, value: 100, suffix: "%", label: "HSE Commitment" },
];

export interface Service {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const SERVICES: Service[] = [
  {
    icon: Route,
    title: "Highway & Road Infrastructure",
    text: "Design, construction, expansion and rehabilitation of urban roads, internal estate roads and inter-state expressways.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial Buildings",
    text: "Duplexes, bungalows, penthouses, estates and commercial complexes — from foundation to finishing, built to last.",
  },
  {
    icon: Droplets,
    title: "Drainage & Flood Protection",
    text: "Reinforced concrete drains, large-diameter culverts, channels and erosion control that keep roads and communities safe.",
  },
  {
    icon: DraftingCompass,
    title: "Structural Design & Supervision",
    text: "Structural analysis, design and on-site supervision ensuring every structure is safe, durable and code-compliant.",
  },
  {
    icon: ClipboardCheck,
    title: "Engineering Consultancy",
    text: "Bills of quantities, project planning, cost estimation, tendering and full project management support.",
  },
  {
    icon: Hammer,
    title: "Rehabilitation & Maintenance",
    text: "Restoration of existing roads, buildings and public infrastructure to full serviceability and beyond.",
  },
];

export interface Sector {
  icon: LucideIcon;
  label: string;
}

export const SECTORS: Sector[] = [
  { icon: Route, label: "Road & highway construction" },
  { icon: Building2, label: "Residential & commercial buildings" },
  { icon: Droplets, label: "Drainage, culverts & flood control" },
  { icon: Hammer, label: "Rehabilitation of infrastructure" },
  { icon: ClipboardCheck, label: "Consultancy & project planning" },
  { icon: ShieldCheck, label: "Water & borehole projects" },
];

export const CAPABILITIES = [
  "Road construction & expressway expansion",
  "Drainage systems & large-diameter culverts",
  "Bridge & water-crossing construction",
  "Residential, commercial & industrial buildings",
  "Water treatment & borehole projects",
  "Project supervision, QA/QC & consultancy",
];

export const EQUIPMENT = [
  "Excavators",
  "Bulldozers",
  "Road Rollers",
  "Motor Graders",
  "Tipper Trucks",
  "Concrete Mixers",
  "Cranes",
  "Survey Equipment",
];

export interface Project {
  img: string;
  title: string;
  location: string;
}

export const PROJECTS: Project[] = [
  {
    img: buildingImg,
    title: "Expansion of 4.5km Abuja–Keffi Expressway",
    location: "Lome Crescent, Wuse Zone 7, Abuja",
  },
  {
    img: townhousesImg,
    title: "4 Units of 2-Bedroom Semi-Detached Duplex",
    location: "Wuye District, Abuja",
  },
  {
    img: houseImg,
    title: "Soil testing",
    location: "NAF Valley Estate, Asokoro Extension, Abuja",
  },
  {
    img: aboutImg,
    title: "5-Bedroom Duplex",
    location: "Abonnema, Rivers State",
  },
  {
    img: culvertsImg,
    title: "Expansion of 4.5km Abuja–Keffi",
    location: "Abuja, FCT",
  },
  {
    img: roadworksImg,
    title: "Rehabilitation of Minna–Zungeru–Tegina Road",
    location: "Niger State",
  },
];

export const KEY_PROJECTS = [
  "Supervision of 2 Blocks of 4 Units of 2-Bedroom Semi-Detached Duplex, Wuye, Abuja",
  "Design & Supervision of 2-Bedroom Bungalow, No. 12B Lome Crescent, Wuse Zone 7, Abuja",
  "Supervision of 5-Bedroom Penthouse, Cluster 5, River Park Estate, Lugbe, Abuja",
  "Supervision of 2 Blocks of 4-Bedroom Duplex incl. Basement, NAF Valley Estate, Asokoro Extension, Abuja",
  "Supervision of Internal Road Network, Centre for Atmospheric Research, Kogi State University, Anyigba, Kogi State",
  "Supervision of 4.5 km Abuja–Keffi Expressway Expansion Project",
  "Supervision of Kungbo International Market Internal Road Network, Abuja",
  "Supervision of Rehabilitation of Minna–Zungeru–Tegina Road",
  "Supervision of 1.5 km Road Construction Project, Kwoi, Kaduna State",
  "Supervision of District Road Construction Project, Surulere LCDA, Lagos State",
];

export const CORE_VALUES = [
  "Integrity",
  "Quality",
  "Safety",
  "Innovation",
  "Teamwork",
  "Sustainability",
];

export const WHY_US = [
  "Experienced multidisciplinary team",
  "Uncompromising quality assurance",
  "On-time project delivery",
  "Competitive & transparent pricing",
  "Full HSE compliance on every site",
  "Client-focused aftercare & support",
];
