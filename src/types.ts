export interface Candidate {
  id: number;
  name: string;
  email: string;
  phone: string;
  position: string;
  experience: number;
  status: string;
  created_at: string;
}

export type NewCandidate = Omit<Candidate, 'id' | 'status' | 'created_at'>;
