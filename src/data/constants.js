import { Sprout, ClipboardList, Stethoscope, FlaskConical, Landmark } from "lucide-react";

export const DISTRICTS = {
  Begusarai: ["Teghra", "Bakhri", "Barauni", "Matihani", "Sadar"],
  Patna: ["Patna Sadar", "Danapur", "Phulwari Sharif", "Masaurhi"],
  Nalanda: ["Biharsharif", "Rajgir", "Hilsa", "Islampur"],
  Muzaffarpur: ["Sadar", "Kanti", "Sakra", "Minapur"],
};

export const SPECIES_BREEDS = {
  Cow: ["Sahiwal", "Gir", "Red Sindhi", "Tharparkar", "Crossbred", "Other"],
  Buffalo: ["Murrah", "Jaffarabadi", "Mehsana", "Nili-Ravi", "Other"],
  Goat: ["Black Bengal", "Jamunapari", "Beetal", "Sirohi", "Other"],
  Sheep: ["Deccani", "Nellore", "Marwari", "Other"],
  Poultry: ["Broiler", "Layer", "Desi / Backyard", "Other"],
  Pig: ["Desi", "Yorkshire cross", "Other"],
  Other: ["Not listed"],
};
export const SPECIES = Object.keys(SPECIES_BREEDS);
export const VACCINE_STATUS = ["Up to date", "Due soon", "Overdue"];
export const DISEASE_OPTIONS = [
  "Not sure — let AI assess",
  "Foot and Mouth Disease",
  "Lumpy Skin Disease",
  "Anthrax",
  "Brucellosis",
  "Newcastle Disease",
  "Other / unknown",
];

export const ROLES = [
  { id: "farmer", label: "Farmer", desc: "Report symptoms & manage your animals", icon: Sprout },
  { id: "fieldworker", label: "Field Worker", desc: "Village inspections & data collection", icon: ClipboardList },
  { id: "vet", label: "Veterinarian", desc: "Diagnose, consult & prescribe", icon: Stethoscope },
  { id: "lab", label: "Lab Technician", desc: "Sample intake & test reports", icon: FlaskConical },
  { id: "officer", label: "Government Officer", desc: "Monitor, evaluate & respond", icon: Landmark },
];

export const AI_HOTSPOTS = [
  { id: 1, name: "Rampur", top: "28%", left: "34%", risk: "Outbreak", confidence: 91, disease: "Lumpy Skin Disease" },
  { id: 2, name: "Haripur", top: "46%", left: "58%", risk: "High", confidence: 74, disease: "Foot and Mouth Disease" },
  { id: 3, name: "Teghra", top: "62%", left: "22%", risk: "Medium", confidence: 52, disease: "Watching cluster" },
  { id: 4, name: "Bakhri", top: "20%", left: "68%", risk: "Low", confidence: 18, disease: "No active signal" },
  { id: 5, name: "Sadar", top: "72%", left: "60%", risk: "Low", confidence: 12, disease: "No active signal" },
];

export const RISK_STYLE = {
  Outbreak: { bg: "var(--danger)", ring: "rgba(181,67,45,0.25)", text: "var(--danger)", label: "Outbreak" },
  High: { bg: "var(--amber)", ring: "rgba(184,134,46,0.22)", text: "var(--amber)", label: "High risk" },
  Medium: { bg: "var(--accent)", ring: "rgba(201,138,59,0.18)", text: "var(--accent)", label: "Medium risk" },
  Low: { bg: "#5C8A6E", ring: "rgba(92,138,110,0.15)", text: "#3E6B50", label: "Low risk" },
};

export const DISEASE_GUIDANCE = {
  "Lumpy Skin Disease": {
    dos: [
      "Isolate the affected animal and any new animals for at least 2 weeks",
      "Disinfect sheds, vehicles and shared equipment daily",
      "Control flies, ticks and mosquitoes — they spread the virus between animals",
      "Report skin nodules or fever to your vet within 24 hours",
      "Vaccinate healthy animals if vaccine is available in your block",
    ],
    donts: [
      "Don't move animals in or out of the affected village",
      "Don't share needles, water troughs or equipment between herds",
      "Don't apply home remedies or unapproved medicine without vet advice",
      "Don't wait to see if symptoms improve on their own",
    ],
  },
  "Foot and Mouth Disease": {
    dos: [
      "Keep the animal in a separate shed, away from healthy livestock",
      "Disinfect footwear and vehicle tyres before entering or leaving the farm",
      "Offer soft feed — mouth ulcers make chewing painful",
      "Report fever, drooling or limping to the vet the same day",
      "Vaccinate the rest of the herd if a vet confirms it's safe to do so",
    ],
    donts: [
      "Don't take the animal to a market, mela or shared grazing ground",
      "Don't let visitors from other farms handle your animals",
      "Don't sell milk from a sick animal without checking with your vet",
      "Don't delay reporting — FMD spreads fast between herds",
    ],
  },
  "Watching cluster": {
    dos: [
      "Check each animal daily for fever, appetite loss or skin changes",
      "Keep vaccination and treatment records up to date",
      "Tell your field worker immediately if you notice anything unusual",
      "Keep new or purchased animals separated for a short observation period",
    ],
    donts: [
      "Don't ignore mild symptoms — early reports are what confirm or rule out an outbreak",
      "Don't mix animals from different herds at water points right now",
    ],
  },
  "No active signal": {
    dos: [
      "Continue routine vaccination as per the schedule",
      "Keep sheds clean and well ventilated",
      "Do a quick daily health check on each animal",
      "Report anything unusual even if it seems minor",
    ],
    donts: [
      "Don't skip a scheduled vaccination because things look fine",
      "Don't bring in new animals without a short quarantine period",
    ],
  },
};
export const getGuidance = (disease) => DISEASE_GUIDANCE[disease] || DISEASE_GUIDANCE["No active signal"];

export const pickHotspotFor = (subDistrict) => {
  const match = AI_HOTSPOTS.find((h) => h.name.toLowerCase() === (subDistrict || "").toLowerCase());
  if (match) return match;
  return [...AI_HOTSPOTS].sort((a, b) => b.confidence - a.confidence)[0];
};

export const SAMPLE_FARMER = {
  aadhaar: "483920175601", name: "Ram Kumar", gender: "Male", mobile: "9876543210",
  address: "Ward 4, near Shiv Mandir, Rampur", district: "Begusarai", subDistrict: "Rampur",
};
export const SAMPLE_ANIMALS = [
  { id: 1, name: "Ganga", species: "Cow", breed: "Sahiwal", age: "4", gender: "Female", vaccine: "Up to date" },
  { id: 2, name: "Shyama", species: "Buffalo", breed: "Murrah", age: "6", gender: "Female", vaccine: "Due soon" },
  { id: 3, name: "Kalu", species: "Goat", breed: "Black Bengal", age: "2", gender: "Male", vaccine: "Overdue" },
];

export const SAMPLE_REPORTS = [
  { id: 1, farmerName: "Ram Kumar", village: "Rampur", animalName: "Shyama", breed: "Murrah", disease: "Lumpy Skin Disease", symptom: "Skin nodules, fever", status: "Pending AI triage", prescription: null, date: "Today" },
  { id: 2, farmerName: "Sita Devi", village: "Haripur", animalName: "Kalu", breed: "Black Bengal", disease: "Not sure — let AI assess", symptom: "Fever and lethargy", status: "Vet assigned", prescription: null, date: "Today" },
];
