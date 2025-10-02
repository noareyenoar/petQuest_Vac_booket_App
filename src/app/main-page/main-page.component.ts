import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FirestoreService } from '../firestore.service';
import { Pet, Quest, PetQuest } from '../models';
import { firstValueFrom } from 'rxjs';
import { QuestService, RecommendedQuest } from '../quest.service';
import { Timestamp, FieldValue } from '@angular/fire/firestore';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, RouterModule, DatePipe],
  providers: [DatePipe]
})
export class MainPageComponent {
  private router = inject(Router);
  private firestoreService = inject(FirestoreService);
  private questService = inject(QuestService);

  ownerPhone = signal('');
  petName = signal('');
  petType = signal<'dog' | 'cat'>('dog');
  petAge = signal(0);
  completedVaccines = signal<string[]>([]);

  records = signal<PetQuest[]>([]);
  nextQuest = signal<RecommendedQuest[] | null>(null);
  error = signal<string | null>(null);
  searchPerformed = signal(false);
  petNotFound = signal(false);
  currentPet = signal<Pet | null>(null);

  availableVaccines = signal<Quest[]>([]);

  constructor() {
    this.seedVaccineQuests();
    this.loadAvailableVaccines();
  }

  async seedVaccineQuests() {
    const quests = await firstValueFrom(this.firestoreService.getAllQuests());
    if (quests.length === 0) {
      const vaccineQuests: Omit<Quest, 'id'>[] = [
        { name_th: 'วัคซีนรวม', name_en: 'Combined Vaccine', description_th: 'วัคซีนป้องกันโรคหัด, ลำไส้อักเสบ, และตับอักเสบ', description_en: 'Vaccine for distemper, parvovirus, and hepatitis', xp: 50, category: 'health' },
        { name_th: 'วัคซีนพิษสุนัขบ้า', name_en: 'Rabies Vaccine', description_th: 'วัคซีนป้องกันโรคพิษสุนัขบ้า', description_en: 'Vaccine for rabies', xp: 50, category: 'health' },
        { name_th: 'ยาถ่ายพยาธิ', name_en: 'Deworming', description_th: 'ยาสำหรับกำจัดพยาธิภายใน', description_en: 'Medication to eliminate internal parasites', xp: 20, category: 'health' },
        { name_th: 'ป้องกันเห็บหมัด', name_en: 'Flea & Tick Prevention', description_th: 'ยาสำหรับป้องกันเห็บและหมัด', description_en: 'Medication to prevent fleas and ticks', xp: 20, category: 'health' },
        { name_th: 'วัคซีนลิวคีเมียแมว', name_en: 'Feline Leukemia Vaccine', description_th: 'วัคซีนป้องกันโรคมะเร็งเม็ดเลือดขาวในแมว', description_en: 'Vaccine for feline leukemia', xp: 30, category: 'health' }
      ];

      for (const quest of vaccineQuests) {
        this.firestoreService.addQuest(quest as Quest);
      }
    }
  }

  async loadAvailableVaccines() {
    const quests = await firstValueFrom(this.firestoreService.getAllQuests());
    this.availableVaccines.set(quests);
  }

  onVaccineChange(vaccineId: string, isChecked: boolean) {
    this.completedVaccines.update(current => {
      if (isChecked) {
        return [...current, vaccineId];
      } else {
        return current.filter(id => id !== vaccineId);
      }
    });
  }

  getQuestName(questId: string): string {
    const quest = this.availableVaccines().find(q => q.id === questId);
    if (quest) {
      return quest.name_th;
    }
    const recommendedQuest = this.nextQuest()?.find(q => q.quest_id === questId);
    return recommendedQuest ? recommendedQuest.quest_name_th : 'ไม่พบภารกิจ';
  }
  
  getQuestXp(questId: string): number {
    const quest = this.availableVaccines().find(q => q.id === questId);
    if (quest) {
      return quest.xp;
    }
    const recommendedQuest = this.nextQuest()?.find(q => q.quest_id === questId);
    return recommendedQuest ? recommendedQuest.xp : 0;
  }

  getCompletedDate(date: Timestamp | FieldValue | undefined): Date | null {
    if (date instanceof Timestamp) {
      return date.toDate();
    }    
    return new Date(); // Return current date as a fallback for FieldValue
  }

  async onSearch() {
    this.searchPerformed.set(true);
    this.error.set(null);
    this.records.set([]);
    this.nextQuest.set(null);
    this.petNotFound.set(false);

    if (!this.ownerPhone() || !this.petName()) {
      this.error.set('กรุณากรอกเบอร์โทรศัพท์และชื่อสัตว์เลี้ยงให้ครบถ้วน');
      return;
    }

    try {
      const pet = await firstValueFrom(this.firestoreService.findPet(this.ownerPhone(), this.petName()));

      if (!pet) {
        this.petNotFound.set(true);
        this.error.set('ไม่พบสัตว์เลี้ยงนี้ในระบบ กรุณาลงทะเบียน');
        return;
      }

      this.currentPet.set(pet);

      const petQuests = await firstValueFrom(this.firestoreService.getAllPetQuests(pet.id!));
      this.records.set(petQuests);

      const recommendedQuests = this.questService.getRecommendedQuests(pet, petQuests, this.availableVaccines());
      this.nextQuest.set(recommendedQuests);

    } catch (e) {
      console.error('Error fetching records:', e);
      this.error.set('เกิดข้อผิดพลาดในการดึงข้อมูล โปรดลองอีกครั้ง');
    }
  }

  async registerPet() {
    if (!this.ownerPhone() || !this.petName() || !this.petType() || this.petAge() <= 0) {
        this.error.set('กรุณากรอกข้อมูลสัตว์เลี้ยงให้ครบถ้วน');
        return;
    }

    try {
        let initialXp = 0;
        const allQuests = this.availableVaccines();

        for (const questId of this.completedVaccines()) {
            const quest = allQuests.find(q => q.id === questId);
            if (quest) {
                let priority: 'สูง' | 'ปกติ' | 'ต่ำ' = 'ต่ำ';
                if (quest.name_en === 'Combined Vaccine' || quest.name_en === 'Rabies Vaccine') {
                    priority = 'สูง';
                } else if (quest.name_en === 'Deworming' || quest.name_en === 'Flea & Tick Prevention') {
                    priority = 'ปกติ';
                }
                initialXp += this.questService.calculateXp(quest, priority);
            }
        }

        const newPet: Omit<Pet, 'id'> = {
            name: this.petName(),
            type: this.petType(),
            breed: '', // Breed is not collected in this form
            age: this.petAge(),
            ownerId: this.ownerPhone(),
            xp: initialXp
        };

        const petRef = await this.firestoreService.addPet(newPet as Pet);

        for (const questId of this.completedVaccines()) {
            await this.firestoreService.addPetQuest(petRef.id, {
                quest_id: questId,
                status: 'completed'
            });
        }

        this.petNotFound.set(false);
        this.onSearch(); // Refresh data after registration

    } catch (e) {
        console.error('Error registering pet:', e);
        this.error.set('เกิดข้อผิดพลาดในการลงทะเบียนสัตว์เลี้ยง');
    }
  }

  resetSearch() {
    this.ownerPhone.set('');
    this.petName.set('');
    this.searchPerformed.set(false);
    this.records.set([]);
    this.nextQuest.set(null);
    this.error.set(null);
    this.petNotFound.set(false);
    this.currentPet.set(null);
  }

  navigateToClinic() {
    this.router.navigate(['/clinic']);
  }
}
