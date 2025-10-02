import { Timestamp, FieldValue } from 'firebase/firestore';

export interface Pet {
  id?: string;
  name: string;
  type: 'dog' | 'cat';
  breed: string;
  age: number; // Age in years
  ownerId: string;
  xp: number;
}

export interface Vet {
  id?: string;
  name: string;
  specialty: string;
  clinicId: string;
}

export interface Clinic {
  id?: string;
  name: string;
  address: string;
  phoneNumber: string;
}

export interface Appointment {
  id?: string;
  petId: string;
  vetId: string;
  clinicId: string;
  date: Date;
  reason: string;
}

export interface MedicalRecord {
  id?: string;
  petId: string;
  date: Date;
  vetId: string;
  diagnosis: string;
  treatment: string;
}

// NEW an improved interfaces for quests

export interface Quest {
  id?: string;
  name_th: string;
  name_en: string;
  description_th: string;
  description_en: string;
  xp: number;
  category: 'health' | 'nutrition' | 'activity';
}

export interface PetQuest {
  id?: string;
  quest_id: string;
  status: 'recommended' | 'completed';
  date_completed?: Timestamp | FieldValue;
}
