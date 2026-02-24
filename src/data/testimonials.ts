export interface AdminTestimonial {
  id: string;
  clientName: string;
  clientRole?: string;
  quote: string;
  rating: number;
  projectType: string;
  date: string;
}

export const testimonials: AdminTestimonial[] = [
  {
    id: "1",
    clientName: "Sophie Martin",
    clientRole: "Propriétaire à Chasse-sur-Rhône",
    quote: "Intervention très rapide pour une fuite sous l'évier. Okan est arrivé en moins d'une heure, travail propre et efficace. Je recommande vivement !",
    rating: 5,
    projectType: "Dépannage urgent",
    date: "2025-11",
  },
  {
    id: "2",
    clientName: "Pierre Durand",
    clientRole: "Propriétaire à Chasse-sur-Rhône",
    quote: "Rénovation complète de notre salle de bain. Travail impeccable, respect des délais et du budget. Très professionnel.",
    rating: 5,
    projectType: "Salle de bain",
    date: "2025-12",
  },
  {
    id: "3",
    clientName: "Marie Leclerc",
    clientRole: "Propriétaire à Givors",
    quote: "Remplacement de notre vieux chauffe-eau par un thermodynamique. Okan a été de très bon conseil et l'installation est parfaite.",
    rating: 5,
    projectType: "Chauffe-eau",
    date: "2026-01",
  },
  {
    id: "4",
    clientName: "Laurent Faure",
    clientRole: "Propriétaire à Vienne",
    quote: "Bon travail pour le débouchage de nos canalisations. Intervention rapide un samedi matin. Tarif correct.",
    rating: 4,
    projectType: "Dépannage urgent",
    date: "2025-10",
  },
  {
    id: "5",
    clientName: "Isabelle Perrin",
    clientRole: "Propriétaire à Pont-Évêque",
    quote: "Okan a installé notre nouvelle chaudière gaz. Très compétent, explique bien ce qu'il fait et pourquoi. Chantier laissé propre.",
    rating: 5,
    projectType: "Chauffage",
    date: "2025-12",
  },
];
