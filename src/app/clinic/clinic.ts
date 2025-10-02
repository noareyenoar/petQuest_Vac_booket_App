import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth, onAuthStateChanged, User } from '@angular/fire/auth';
import { FirestoreService } from '../firestore.service';
import { QuestService } from '../quest.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-clinic',
  templateUrl: './clinic.html',
  styleUrls: ['./clinic.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, CommonModule]
})
export class ClinicComponent implements OnInit {
  private auth = inject(Auth);
  private firestoreService = inject(FirestoreService);
  private questService = inject(QuestService);

  clinicName: string = '';
  clinicPhone: string = '';
  private currentUserId: string | null = null;

  formData = {
    ownerPhone: '',
    petName: '',
    careItems: {
      vaccine: false,
      rabies: false,
      deworm: false,
      fleaTick: false,
      other: ''
    },
    visitDate: '' as any,
    nextDueDate: '' as any,
    additionalInfo: ''
  };

  ngOnInit(): void {
    this.clinicName = localStorage.getItem('clinicName') || '';
    this.clinicPhone = localStorage.getItem('clinicPhone') || '';

    onAuthStateChanged(this.auth, (user: User | null) => {
      if (user) {
        this.currentUserId = user.uid;
      }
    });
  }

  onVerifyClinic() {
    if (this.clinicName) {
      localStorage.setItem('clinicName', this.clinicName);
    }
    if (this.clinicPhone) {
      localStorage.setItem('clinicPhone', this.clinicPhone);
    }
    alert(`ตรวจสอบคลินิก: ${this.clinicName}`);
  }

  async onSubmit() {
    if (!this.currentUserId) {
      alert('กรุณายืนยันตัวตนก่อนบันทึกข้อมูล');
      return;
    }

    if (!this.clinicName || !this.clinicPhone) {
      alert('กรุณากรอกข้อมูลคลินิกและทำการตรวจสอบก่อน');
      return;
    }
    
    localStorage.setItem('clinicName', this.clinicName);
    localStorage.setItem('clinicPhone', this.clinicPhone);

    const { ownerPhone, petName, visitDate, careItems, nextDueDate, additionalInfo } = this.formData;

    const recordData = {
      visitDate,
      careItems,
      nextDueDate,
      additionalInfo,
      clinicName: this.clinicName,
      clinicPhone: this.clinicPhone,
    };

    try {
      await this.firestoreService.saveRecord(ownerPhone, petName, visitDate, recordData);
      
      const pet = await firstValueFrom(this.firestoreService.findPet(ownerPhone, petName));
      if (pet && pet.id) {
        const allQuests = await firstValueFrom(this.firestoreService.getAllQuests());
        let totalXpGained = 0;

        const careItemToQuestMap: { [key: string]: { name_en: string; priority: 'สูง' | 'ปกติ' | 'ต่ำ' } } = {
          vaccine: { name_en: 'Combined Vaccine', priority: 'สูง' },
          rabies: { name_en: 'Rabies Vaccine', priority: 'สูง' },
          deworm: { name_en: 'Deworming', priority: 'ปกติ' },
          fleaTick: { name_en: 'Flea & Tick Prevention', priority: 'ปกติ' }
        };

        for (const [item, isChecked] of Object.entries(careItems)) {
          if (isChecked && careItemToQuestMap[item]) {
            const questInfo = careItemToQuestMap[item];
            const quest = allQuests.find(q => q.name_en === questInfo.name_en);

            if (quest && quest.id) {
              const xpGained = this.questService.calculateXp(quest, questInfo.priority);
              totalXpGained += xpGained;
              await this.firestoreService.addPetQuest(pet.id, { quest_id: quest.id, status: 'completed' });
            }
          }
        }

        if (totalXpGained > 0) {
          const newXp = (pet.xp || 0) + totalXpGained;
          await this.firestoreService.updatePet(pet.id, { xp: newXp });
        }
        alert('ข้อมูลสัตว์เลี้ยงถูกบันทึกและ XP ได้รับการอัพเดทเรียบร้อยแล้ว');
      } else {
        alert('ข้อมูลการเยี่ยมชมถูกบันทึกเรียบร้อยแล้ว (แต่ไม่สามารถอัพเดท XP ได้เนื่องจากไม่พบสัตว์เลี้ยง)');
      }

      this.resetForm();

    } catch (error) {
      console.error("Error writing document or updating XP: ", error);
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    }
  }

  resetForm() {
    this.formData = {
      ownerPhone: '',
      petName: '',
      careItems: {
        vaccine: false,
        rabies: false,
        deworm: false,
        fleaTick: false,
        other: ''
      },
      visitDate: '' as any,
      nextDueDate: '' as any,
      additionalInfo: ''
    };
  }
}
