import { Injectable, inject } from '@angular/core';
import {
  Auth,
  signInAnonymously,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  user,
} from '@angular/fire/auth';
import {
  Firestore,
  doc,
  setDoc,
  docData,
} from '@angular/fire/firestore';
import { EMPTY, Observable, from } from 'rxjs';
import { switchMap } from 'rxjs/operators';

export interface User {
  uid: string;
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  isGuest: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private auth: Auth = inject(Auth);
  private firestore: Firestore = inject(Firestore);

  readonly user$ = user(this.auth).pipe(
    switchMap((user) => {
      if (user) {
        return docData(doc(this.firestore, 'users', user.uid)) as Observable<User | null>;
      }
      return EMPTY;
    })
  );


  async signInWithGoogle(): Promise<void> {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(this.auth, provider);
    await this.updateUserData(userCredential.user);
  }

  async signInAnonymously(): Promise<void> {
    const userCredential = await signInAnonymously(this.auth);
    await this.updateUserData(userCredential.user, { isGuest: true });
  }

  async signOut(): Promise<void> {
    await signOut(this.auth);
  }

  private async updateUserData(
    user: any,
    additionalData?: { [key: string]: any }
  ): Promise<void> {
    const userRef = doc(this.firestore, `users/${user.uid}`);
    const data: User = {
      uid: user.uid,
      email: user.email || null,
      displayName: user.displayName || 'Guest',
      photoURL: user.photoURL || null,
      isGuest: additionalData?.['isGuest'] || false,
    };
    await setDoc(userRef, data, { merge: true });
  }
}
