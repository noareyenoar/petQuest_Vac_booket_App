import { inject, Injectable } from '@angular/core';
import { addDoc, collection, collectionData, deleteDoc, doc, docData, Firestore, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Appointment, Clinic, MedicalRecord, Pet, Vet, Quest, PetQuest } from './app/models';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {
  private firestore = inject(Firestore);

  // Debug method
  addDebugData(data: any) {
    const debugCollection = collection(this.firestore, 'debug');
    return addDoc(debugCollection, data);
  }

  // Pet methods
  addPet(pet: Pet) {
    const petsCollection = collection(this.firestore, 'pets');
    return addDoc(petsCollection, pet);
  }

  getPet(id: string): Observable<Pet> {
    const petDoc = doc(this.firestore, `pets/${id}`);
    return docData(petDoc) as Observable<Pet>;
  }

  getAllPets(): Observable<Pet[]> {
    const petsCollection = collection(this.firestore, 'pets');
    return collectionData(petsCollection, { idField: 'id' }) as Observable<Pet[]>;
  }

  updatePet(id: string, pet: Partial<Pet>) {
    const petDoc = doc(this.firestore, `pets/${id}`);
    return updateDoc(petDoc, pet);
  }

  deletePet(id: string) {
    const petDoc = doc(this.firestore, `pets/${id}`);
    return deleteDoc(petDoc);
  }

  // Vet methods
  addVet(vet: Vet) {
    const vetsCollection = collection(this.firestore, 'vets');
    return addDoc(vetsCollection, vet);
  }

  getVet(id: string): Observable<Vet> {
    const vetDoc = doc(this.firestore, `vets/${id}`);
    return docData(vetDoc) as Observable<Vet>;
  }

  getAllVets(): Observable<Vet[]> {
    const vetsCollection = collection(this.firestore, 'vets');
    return collectionData(vetsCollection, { idField: 'id' }) as Observable<Vet[]>;
  }

  updateVet(id: string, vet: Partial<Vet>) {
    const vetDoc = doc(this.firestore, `vets/${id}`);
    return updateDoc(vetDoc, vet);
  }

  deleteVet(id: string) {
    const vetDoc = doc(this.firestore, `vets/${id}`);
    return deleteDoc(vetDoc);
  }

  // Clinic methods
  addClinic(clinic: Clinic) {
    const clinicsCollection = collection(this.firestore, 'clinics');
    return addDoc(clinicsCollection, clinic);
  }

  getClinic(id: string): Observable<Clinic> {
    const clinicDoc = doc(this.firestore, `clinics/${id}`);
    return docData(clinicDoc) as Observable<Clinic>;
  }

  getAllClinics(): Observable<Clinic[]> {
    const clinicsCollection = collection(this.firestore, 'clinics');
    return collectionData(clinicsCollection, { idField: 'id' }) as Observable<Clinic[]>;
  }

  updateClinic(id: string, clinic: Partial<Clinic>) {
    const clinicDoc = doc(this.firestore, `clinics/${id}`);
    return updateDoc(clinicDoc, clinic);
  }

  deleteClinic(id: string) {
    const clinicDoc = doc(this.firestore, `clinics/${id}`);
    return deleteDoc(clinicDoc);
  }

  // Appointment methods
  addAppointment(appointment: Appointment) {
    const appointmentsCollection = collection(this.firestore, 'appointments');
    return addDoc(appointmentsCollection, appointment);
  }

  getAppointment(id: string): Observable<Appointment> {
    const appointmentDoc = doc(this.firestore, `appointments/${id}`);
    return docData(appointmentDoc) as Observable<Appointment>;
  }

  getAllAppointments(): Observable<Appointment[]> {
    const appointmentsCollection = collection(this.firestore, 'appointments');
    return collectionData(appointmentsCollection, { idField: 'id' }) as Observable<Appointment[]>;
  }

  updateAppointment(id: string, appointment: Partial<Appointment>) {
    const appointmentDoc = doc(this.firestore, `appointments/${id}`);
    return updateDoc(appointmentDoc, appointment);
  }

  deleteAppointment(id: string) {
    const appointmentDoc = doc(this.firestore, `appointments/${id}`);
    return deleteDoc(appointmentDoc);
  }

  // Medical Record methods
  addMedicalRecord(medicalRecord: MedicalRecord) {
    const medicalRecordsCollection = collection(this.firestore, 'medicalRecords');
    return addDoc(medicalRecordsCollection, medicalRecord);
  }

  getMedicalRecord(id: string): Observable<MedicalRecord> {
    const medicalRecordDoc = doc(this.firestore, `medicalRecords/${id}`);
    return docData(medicalRecordDoc) as Observable<MedicalRecord>;
  }

  getAllMedicalRecords(): Observable<MedicalRecord[]> {
    const medicalRecordsCollection = collection(this.firestore, 'medicalRecords');
    return collectionData(medicalRecordsCollection, { idField: 'id' }) as Observable<MedicalRecord[]>;
  }

  updateMedicalRecord(id: string, medicalRecord: Partial<MedicalRecord>) {
    const medicalRecordDoc = doc(this.firestore, `medicalRecords/${id}`);
    return updateDoc(medicalRecordDoc, medicalRecord);
  }

  deleteMedicalRecord(id: string) {
    const medicalRecordDoc = doc(this.firestore, `medicalRecords/${id}`);
    return deleteDoc(medicalRecordDoc);
  }

  // Quest methods
  addQuest(quest: Quest) {
    const questsCollection = collection(this.firestore, 'quests');
    return addDoc(questsCollection, quest);
  }

  getQuest(id: string): Observable<Quest> {
    const questDoc = doc(this.firestore, `quests/${id}`);
    return docData(questDoc) as Observable<Quest>;
  }

  getAllQuests(): Observable<Quest[]> {
    const questsCollection = collection(this.firestore, 'quests');
    return collectionData(questsCollection, { idField: 'id' }) as Observable<Quest[]>;
  }

  updateQuest(id: string, quest: Partial<Quest>) {
    const questDoc = doc(this.firestore, `quests/${id}`);
    return updateDoc(questDoc, quest);
  }

  deleteQuest(id: string) {
    const questDoc = doc(this.firestore, `quests/${id}`);
    return deleteDoc(questDoc);
  }

  // Pet Quest methods
  addPetQuest(petId: string, petQuest: PetQuest) {
    const petQuestsCollection = collection(this.firestore, `pets/${petId}/pet_quests`);
    return addDoc(petQuestsCollection, petQuest);
  }

  getPetQuest(petId: string, id: string): Observable<PetQuest> {
    const petQuestDoc = doc(this.firestore, `pets/${petId}/pet_quests/${id}`);
    return docData(petQuestDoc) as Observable<PetQuest>;
  }

  getAllPetQuests(petId: string): Observable<PetQuest[]> {
    const petQuestsCollection = collection(this.firestore, `pets/${petId}/pet_quests`);
    return collectionData(petQuestsCollection, { idField: 'id' }) as Observable<PetQuest[]>;
  }

  updatePetQuest(petId: string, id: string, petQuest: Partial<PetQuest>) {
    const petQuestDoc = doc(this.firestore, `pets/${petId}/pet_quests/${id}`);
    return updateDoc(petQuestDoc, petQuest);
  }

  deletePetQuest(petId: string, id: string) {
    const petQuestDoc = doc(this.firestore, `pets/${petId}/pet_quests/${id}`);
    return deleteDoc(petQuestDoc);
  }
}
