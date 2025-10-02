import { Injectable } from '@angular/core';
import { Pet, PetQuest, Quest } from './models';

export interface RecommendedQuest {
  quest_id: string;
  quest_name_th: string;
  due_date: Date;
  description_th: string;
  priority: 'สูง' | 'ปกติ' | 'ต่ำ';
  xp: number;
}

@Injectable({
  providedIn: 'root'
})
export class QuestService {

  getRecommendedQuests(pet: Pet, completedQuests: PetQuest[], allQuests: Quest[]): RecommendedQuest[] {
    const recommendedQuests: RecommendedQuest[] = [];
    const now = new Date();

    const hasCompletedQuest = (questName: string) => {
      const quest = allQuests.find(q => q.name_en === questName);
      return quest && completedQuests.some(cq => cq.quest_id === quest.id);
    };

    const addRecommendation = (questName: string, quest_name_th: string, due_date: Date, description_th: string, priority: 'สูง' | 'ปกติ' | 'ต่ำ') => {
        const quest = allQuests.find(q => q.name_en === questName);
        if (quest) {
            recommendedQuests.push({
                quest_id: quest.id!,
                quest_name_th,
                due_date,
                description_th,
                priority,
                xp: quest.xp
            });
        }
    };

    // Rule 1: Core Vaccinations for Puppies/Kittens (first year)
    if (pet.age < 1) {
      if (!hasCompletedQuest('Combined Vaccine')) {
        const dueDate = new Date(now);
        dueDate.setMonth(now.getMonth() + 1);
        addRecommendation('Combined Vaccine', 'วัคซีนรวม (เข็มแรก)', dueDate, 'จำเป็นสำหรับลูกสุนัขและลูกแมวเพื่อป้องกันโรคที่พบบ่อย', 'สูง');
      }
      if (!hasCompletedQuest('Rabies Vaccine')) {
        const dueDate = new Date(now);
        dueDate.setMonth(now.getMonth() + 3);
        addRecommendation('Rabies Vaccine', 'วัคซีนพิษสุนัขบ้า (เข็มแรก)', dueDate, 'กฎหมายบังคับและจำเป็นอย่างยิ่งต่อสุขภาพ', 'สูง');
      }
    }

    // Rule 2: Annual Boosters for Adult Pets
    if (pet.age >= 1) {
      if (!hasCompletedQuest('Combined Vaccine')) {
        const dueDate = new Date(now);
        dueDate.setFullYear(now.getFullYear() + 1);
        addRecommendation('Combined Vaccine', 'วัคซีนรวม (กระตุ้นประจำปี)', dueDate, 'เพื่อรักษาระดับภูมิคุ้มกันของสัตว์เลี้ยง', 'สูง');
      }
      if (!hasCompletedQuest('Rabies Vaccine')) {
        const dueDate = new Date(now);
        dueDate.setFullYear(now.getFullYear() + 1);
        addRecommendation('Rabies Vaccine', 'วัคซีนพิษสุนัขบ้า (กระตุ้นประจำปี)', dueDate, 'เพื่อรักษาระดับภูมิคุ้มกันอย่างต่อเนื่อง', 'สูง');
      }
    }

    // Rule 3: Parasite Control (monthly/quarterly)
    if (!hasCompletedQuest('Deworming')) {
      const dueDate = new Date(now);
      dueDate.setMonth(now.getMonth() + 3);
      addRecommendation('Deworming', 'ถ่ายพยาธิ', dueDate, 'แนะนำทุก 3 เดือนเพื่อควบคุมพยาธิภายใน', 'ปกติ');
    }
    if (!hasCompletedQuest('Flea & Tick Prevention')) {
      const dueDate = new Date(now);
      dueDate.setMonth(now.getMonth() + 1);
      addRecommendation('Flea & Tick Prevention', 'ป้องกันเห็บหมัด', dueDate, 'แนะนำทุกเดือนเพื่อป้องกันปรสิตภายนอก', 'ปกติ');
    }

    // Rule 4: Feline-specific vaccine (optional)
    if (pet.type === 'cat' && !hasCompletedQuest('Feline Leukemia Vaccine')) {
        const dueDate = new Date();
        dueDate.setMonth(dueDate.getMonth() + 2);
        addRecommendation('Feline Leukemia Vaccine', 'วัคซีนลิวคีเมียแมว', dueDate, 'แนะนำสำหรับแมวที่ออกไปข้างนอกหรือสัมผัสกับแมวตัวอื่น', 'ต่ำ');
    }
    
    return recommendedQuests.sort((a, b) => a.due_date.getTime() - b.due_date.getTime());
  }

  calculateXp(quest: Quest, priority: 'สูง' | 'ปกติ' | 'ต่ำ'): number {
    let xp = 0;
    switch (priority) {
      case 'สูง':
        xp = 100;
        break;
      case 'ปกติ':
        xp = 50;
        break;
      case 'ต่ำ':
        xp = 20;
        break;
    }

    const now = new Date();
    const currentMonth = now.getMonth(); // 0-11
    const isRainySeason = currentMonth >= 5 && currentMonth <= 9; // June to October

    if (quest.name_en === 'Flea & Tick Prevention' && isRainySeason) {
      xp += 30;
    }

    return xp;
  }
}
