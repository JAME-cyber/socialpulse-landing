export interface Sector {
  id: string
  name: string
  icon: string
  count: string
  signals: string[]
  companyPrefixes: string[]
  companySuffixes: string[]
}

export const SECTORS: Sector[] = [
  { id: 'comptable', name: 'Comptabilité', icon: '📊', count: '2 400+ cabinets FR-CH', signals: ['Embauche comptable senior', 'Migration outil comptable', 'Fusion cabinet en cours', 'Expansion régionale'], companyPrefixes: ['Fiduciaire', 'Comptabilité', 'Gestio', 'Expert Compta', 'FinGest'], companySuffixes: [' du Lac SA', ' Lémanique', ' Finance SA', ' Montreux', ' Riviera'] },
  { id: 'avocat', name: 'Avocats', icon: '⚖️', count: '1 800+ cabinets', signals: ['Recrutement associé droit des sociétés', 'Ouverture nouveau bureau', 'Spécialisation M&A', 'Croissance équipe contentieux'], companyPrefixes: ['Schellenberg', 'Juris', 'Droit', 'Avocats du', 'Perrin'], companySuffixes: [' & Associés', ' Consult', ' Conseil SA', ' SARL', ' & Partner'] },
  { id: 'sante', name: 'Santé', icon: '🏥', count: '3 200+ cliniques', signals: ['Extension cabinet médical', 'Nouveau scanner IRM', 'Recrutement médecin spécialiste', 'Déménagement'], companyPrefixes: ['Polyclinique', 'Centre Médical', 'Cabinet Médical', 'MediSante', 'Clinique'], companySuffixes: [' SA', ' SARL', ' - Centre', ' & Partners', ' du Lac'] },
  { id: 'finance', name: 'Finance', icon: '🏦', count: '900+ établissements', signals: ['Recrutement analyste senior', 'Migration ERP bancaire', 'Nouvelle licence FINMA', 'Expansion cross-border'], companyPrefixes: ['Banque', 'Gestion', 'Capital', 'Patrimoine', 'Financière'], companySuffixes: [' Privée SA', ' & Cie', ' Partners', ' Léman', ' Conseil'] },
  { id: 'btp', name: 'BTP / Construction', icon: '🏗️', count: '4 500+ entreprises', signals: ['Chantier grand projet', 'Recrutement chef de projet', 'Extension zone intervention', 'Certification ISO'], companyPrefixes: ['BâtiPlus', 'Construct', 'LemanBTP', 'EdiBati', 'BricoPro'], companySuffixes: [' SA', ' Construction', ' & Fils', ' BTP', ' Génie'] },
  { id: 'immobilier', name: 'Immobilier', icon: '🏠', count: '3 100+ agences', signals: ['Ouverture agence', 'Recrutement négociateur senior', 'Développement portefeuille mandats', 'Expansion zone couverture'], companyPrefixes: ['Immo', 'Proprieté', 'Domicim', 'Résidence', 'Habitat'], companySuffixes: [' Plus SA', ' Immobilier', ' & Cie', ' Group', ' Properties'] },
  { id: 'tech', name: 'SaaS / Tech', icon: '🚀', count: '6 000+ startups', signals: ['Levant de fonds Seed', 'Recrutement CTO', 'Lancement nouveau produit', 'Expansion marché CH'], companyPrefixes: ['TechVision', 'StartupLéman', 'InnovateCH', 'DigitalPlus', 'SwissApp'], companySuffixes: [' SA', ' Tech', ' Digital', ' Lab', ' Innovation'] },
  { id: 'rh', name: 'RH / Recrutement', icon: '👥', count: '1 500+ cabinets', signals: ['Recrutement consultant senior', 'Ouverture antenne', 'Digitalisation process', 'Nouveau client corporate'], companyPrefixes: ['RHPro', 'TalentLéman', 'RecrutPlus', 'PeopleFirst', 'HRSolutions'], companySuffixes: [' SARL', ' SA', ' Consulting', ' Group', ' Solutions'] },
  { id: 'formation', name: 'Formation', icon: '🎓', count: '2 200+ organismes', signals: ['Accréditation nouvelle formation', 'Recrutement formateur expert', 'Lancement e-learning', 'Expansion catalogue'], companyPrefixes: ['FormaPlus', 'EduLéman', 'SkillCH', 'ProFormation', 'LearnCenter'], companySuffixes: [' ', ' Académie', ' Institute', ' Campus', ' School'] },
  { id: 'restaurant', name: 'Restauration', icon: '🍽️', count: '8 000+ établissements', signals: ['Ouverture nouvelle adresse', 'Michelin en vue', 'Extension terrasse', 'Recrutement chef étoilé'], companyPrefixes: ['Le Comptoir', 'BrasserieLac', 'BistrotCH', 'TableLéman', 'CaféPulse'], companySuffixes: [' ', ' Bistrot', ' Brasserie', ' Restaurant', ' & Wine'] },
  { id: 'industrie', name: 'Industrie', icon: '🔧', count: '5 400+ PME', signals: ['Nouveau contrat industriel', 'Automatisation ligne', 'Certification ISO 9001', 'Recrutement ingénieur'], companyPrefixes: ['Alpes', 'Precision', 'MecaPro', 'IndustriTech', 'Fabric'], companySuffixes: [' SA', ' Industrie', ' & Fils', ' Mécanique', ' Precision'] },
  { id: 'marketing', name: 'Agences Marketing', icon: '🎯', count: '2 800+ agences', signals: ['Nouveau client corporate', 'Recrutement chef de projet', 'Spécialisation sectorielle', 'Lancement offre vidéo'], companyPrefixes: ['AgenceVolt', 'PulseMedia', 'KreaCH', 'DigitalEdge', 'CommStrategy'], companySuffixes: [' ', ' Agency', ' Studio', ' & Co', ' Communications'] },
]

export const REGIONS = [
  { id: 'geneve', name: 'Genève' },
  { id: 'lausanne', name: 'Lausanne' },
  { id: 'montreux', name: 'Montreux' },
  { id: 'annecy', name: 'Annecy (74)' },
  { id: 'lyon', name: 'Lyon (69)' },
  { id: 'paris', name: 'Paris (75)' },
  { id: 'neuchatel', name: 'Neuchâtel' },
  { id: 'fribourg', name: 'Fribourg' },
]

export const ADDRESSES = [
  'Rue du Rhône 42, Genève', 'Av. de la Gare 18, Lausanne', 'Rue du Commerce 7, Genève',
  'Grand-Rue 55, Montreux', 'Av. Grammont 12, Montreux', 'Rue de la Paix 3, Annecy',
  "Av. d'Annecy 24, Annemasse", 'Bahnhofstrasse 10, Genève', 'Pl. de la Palud 9, Lausanne',
  'Rue du Seyon 28, Neuchâtel', 'Rue de Lausanne 88, Genève', 'Av. du Léman 15, Lausanne',
  'Rue Sommeiller 6, Annecy', 'Rue du Valais 22, Genève', 'Rue de Romont 14, Fribourg',
  'Quai du Mont-Blanc 3, Genève', 'Rue du Grand-Pont 11, Lausanne', 'Pl. du Marché 4, Neuchâtel',
  "Av. de Brogny 9, Annecy", 'Rue du Nord 33, Genève', 'Av. de Cour 17, Lausanne',
  'Rue Sainte-Claire 8, Annecy', 'Rue du Stand 56, Genève', 'Rue du Pont 21, Montreux',
  "Rue de l'Écluse 5, Neuchâtel",
]

export const CONTACTS = [
  'Marie Dupont', 'Jean-Luc Bernard', 'Sophie Favre', 'Pierre-André Martin', 'Claire Roux',
  'Antoine Lecomte', 'Isabelle Morel', 'Laurent Perrin', 'Nathalie Gaillard', 'François Mercier',
  'Véronique Dumont', 'Thomas Rey', 'Catherine Blanc', 'Marc Huguenin', 'Anne-Laure Chapuis',
  'Denis Fontannaz', 'Julie Borlat', 'Lucas Oddy', 'Émilie Carrard', 'Nicolas Besson',
  'Aurélie Pernet', 'Benoît Dufour', 'Christiane Morand', 'Alain Besse', 'Sandrine Perret',
]

export const TITLES = [
  'Directrice', 'Associé', 'Gérante', 'Expert-comptable', 'Responsable Finance',
  'Directeur Général', 'Associée fondatrice', 'Directeur', 'Chef de mission', 'Président',
  'Associée', 'Directeur financier', 'Gérante', 'Expert-comptable associé', 'Directrice générale',
  'Fondateur', 'Responsable clientèle', 'Expert-comptable', 'Associée', 'Directeur adjoint',
  'Consultante senior', 'Associé gérant', 'Directrice administrative', 'Expert-comptable diplômé', 'Responsable mission',
]

export interface PipelineStep {
  id: string
  num: string
  icon: string
  title: string
  description: string
  tags: { label: string; type: string }[]
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: 'plan', num: 'ÉTAPE 1', icon: '🎯', title: 'PLAN — Définition de la cible',
    description: "Identification du secteur, mapping des décideurs, définition du message d'approche.",
    tags: [{ label: 'AI Planner', type: 'ai' }],
  },
  {
    id: 'scrap', num: 'ÉTAPE 2', icon: '🔍', title: 'SCRAP — Extraction ciblée',
    description: 'Google Maps + annuaires professionnels + sites web. Uniquement les champs nécessaires.',
    tags: [{ label: 'Google Maps', type: 'scraper' }, { label: 'Annuaires', type: 'scraper' }, { label: 'Web Scraper', type: 'scraper' }],
  },
  {
    id: 'exploit', num: 'ÉTAPE 3', icon: '⚙️', title: 'EXPLOIT — Enrichissement & Scoring',
    description: "Contacts vérifiés, détection décideurs, scoring 0-100, signaux d'achat détectés.",
    tags: [{ label: 'Contact Enricher', type: 'enrich' }, { label: 'LinkedIn', type: 'enrich' }, { label: 'AI Scoring', type: 'ai' }],
  },
  {
    id: 'facture', num: 'ÉTAPE 4', icon: '💰', title: 'FACTURE — Livrables prêts',
    description: "Lead cards avec email personnalisé, prêts pour votre séquence outreach.",
    tags: [{ label: 'AI Writer', type: 'ai' }, { label: 'Email Outreach', type: 'outreach' }],
  },
]
