export interface Project {
  id: number;
  client: string;
  sector: string;
  platforms: string[];
  description: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  color: string;
  accentColor: string;
  postColors: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    client: "Origines Be Holistic",
    sector: "Art de vivre · Slow Living",
    platforms: ["Instagram"],
    description:
      "Gestion du compte Instagram d'un lieu holistique unique — chambres d'hôtes, cuisine bio locale, yoga et massage. Contenu photo authentique, storytelling slow living et fidélisation d'une communauté engagée.",
    metrics: [
      { label: "Publications", value: "182" },
      { label: "Abonnés", value: "815" },
      { label: "Taux engagement", value: "6.2%" },
      { label: "Portée mensuelle", value: "+12k" },
    ],
    tags: ["Instagram", "Slow Living", "Food Photo", "Storytelling", "Bio"],
    color: "#F7F3EE",
    accentColor: "#B5967A",
    postColors: ["#C8B49A", "#8FAF7E", "#D4C4A8"],
  },
  {
    id: 2,
    client: "Maison Nomade",
    sector: "Décoration & Lifestyle",
    platforms: ["Instagram"],
    description:
      "Gestion éditoriale complète d'un compte lifestyle — identité visuelle cohérente, captions engageantes et optimisation du profil pour maximiser la portée organique.",
    metrics: [
      { label: "Portée non-abonnés", value: "93%" },
      { label: "Abonnés gérés", value: "85.2k" },
      { label: "Likes post", value: "4 563" },
      { label: "Commentaires", value: "62" },
    ],
    tags: ["Instagram", "Contenu", "Optimisation profil", "UGC"],
    color: "#F5F0EA",
    accentColor: "#A89070",
    postColors: ["#E8DDD0", "#D4C5B0", "#EAE0D0"],
  },
  {
    id: 3,
    client: "Studio Kinō",
    sector: "Photographie",
    platforms: ["Instagram", "LinkedIn"],
    description:
      "Stratégie de croissance sur 3 mois — refonte du feed, série de contenus coulisses et campagne de personal branding pour attirer une clientèle premium.",
    metrics: [
      { label: "Croissance", value: "+40%" },
      { label: "Nouveaux abonnés", value: "2.1k" },
      { label: "Portée cumul.", value: "166k" },
      { label: "Taux rétention", value: "91%" },
    ],
    tags: ["Instagram", "LinkedIn", "Personal Branding", "Croissance"],
    color: "#F0EDF5",
    accentColor: "#8070A0",
    postColors: ["#DDD5EC", "#C8BCDF", "#E8E0F0"],
  },
];
