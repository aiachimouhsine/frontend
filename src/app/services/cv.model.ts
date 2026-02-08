export interface Cv {
  id: number | null;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  adresse: string;
  photo: string; // ✅ This will hold the long Base64 string
  formations: any[];
  experiences: any[];
  stages: any[];
  langues: any[];
  competences: any[];
}