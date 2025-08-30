export type Campaign = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Food' | 'Shelter' | 'Medical' | 'Water' | 'Education';
  goal: number;
  raised: number;
  donors: number;
  image: string;
  status: 'active' | 'completed';
  ngo: {
    name: string;
    logo: string;
  };
};
