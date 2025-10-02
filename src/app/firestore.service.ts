import { Injectable, inject } from '@angular/core';
import { Firestore, collection, doc, getDocs, getDoc, query, where, addDoc, updateDoc, setDoc, serverTimestamp } from '@angular/fire/firestore';
import { Pet, Quest, PetQuest } from './models';
import { from, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {
  private firestore: Firestore = inject(Firestore);

  // === PETS ===

  findPet(ownerPhone: string, petName: string): Observable<Pet | null> {
    const petsCollection = collection(this.firestore, 'pets');
    const q = query(petsCollection, where('ownerId', '==', ownerPhone), where('name', '==', petName));
    return from(getDocs(q)).pipe(
      map(querySnapshot => {
        if (querySnapshot.empty) {
          return null;
        }
        const petDoc = querySnapshot.docs[0];
        return { id: petDoc.id, ...petDoc.data() } as Pet;
      })
    );
  }

  addPet(pet: Omit<Pet, 'id'>): Promise<any> {
    const petsCollection = collection(this.firestore, 'pets');
    return addDoc(petsCollection, pet);
  }

  updatePet(petId: string, data: Partial<Pet>): Promise<void> {
    const petDoc = doc(this.firestore, `pets/${petId}`);
    return updateDoc(petDoc, data);
  }

  // === QUESTS ===
  
  addQuest(quest: Omit<Quest, 'id'>): Promise<any> {
    const questsCollection = collection(this.firestore, 'quests');
    return addDoc(questsCollection, quest);
  }

  getAllQuests(): Observable<Quest[]> {
    const questsCollection = collection(this.firestore, 'quests');
    return from(getDocs(questsCollection)).pipe(
      map(snapshot => snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Quest)))
    );
  }

  // === PET QUESTS (Records) ===

  getAllPetQuests(petId: string): Observable<PetQuest[]> {
    const recordsCollection = collection(this.firestore, `pets/${petId}/quests`);
    return from(getDocs(recordsCollection)).pipe(
      map(snapshot => snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PetQuest)))
    );
  }

  addPetQuest(petId: string, petQuest: Omit<PetQuest, 'id'>): Promise<void> {
    const recordsCollection = collection(this.firestore, `pets/${petId}/quests`);
    const data = { ...petQuest, date_completed: serverTimestamp() };
    return addDoc(recordsCollection, data).then(() => {});
  }
  
  saveRecord(ownerPhone: string, petName: string, visitDate: string, recordData: any): Promise<void> {
    const recordPath = `records/${ownerPhone}/${petName}`;
    const recordDocRef = doc(this.firestore, recordPath, visitDate);
    return setDoc(recordDocRef, recordData, { merge: true });
  }
}
