import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Quest {
  title: string;
  thaiTitle: string;
  status: 'completed' | 'pending';
  date?: string;
  dueDate?: string;
  type: string;
  xp: number;
  isDue?: boolean;
}

@Component({
  selector: 'app-timeline',
  templateUrl: './timeline.html',
  styleUrls: ['./timeline.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class TimelineComponent {
  petName = 'Lola';
  guardianId = '0812345678';
  healthPercentage = 43;
  totalXp = 1650;

  quests: Quest[] = [
    {
      title: 'Flea & Tick Preventive',
      thaiTitle: 'ยาป้องกันเห็บหมัด',
      status: 'completed',
      date: '30/8/2568',
      type: 'Preventative',
      xp: 100
    },
    {
      title: 'Core Vaccination',
      thaiTitle: 'วัคซีนรวม',
      status: 'completed',
      date: '1/10/2567',
      type: 'Vaccine',
      xp: 500
    },
    {
      title: 'Rabies Vaccination',
      thaiTitle: 'วัคซีนพิษสุนัขบ้า',
      status: 'completed',
      date: '1/10/2567',
      type: 'Vaccine',
      xp: 150
    },
    {
      title: 'Deworming Medication',
      thaiTitle: 'ยาถ่ายพยาธิ',
      status: 'pending',
      dueDate: '1 ตุลาคม 2568',
      type: 'Preventative',
      xp: 100,
      isDue: true
    },
    {
      title: 'Annual Checkup',
      thaiTitle: 'ตรวจสุขภาพประจำปี',
      status: 'pending',
      dueDate: '1 ตุลาคม 2568',
      type: 'Checkup',
      xp: 500
    },
    {
      title: 'Flea & Tick Preventive',
      thaiTitle: 'ยาป้องกันเห็บหมัด',
      status: 'pending',
      dueDate: '30 ตุลาคม 2568',
      type: 'Preventative',
      xp: 100,
      isDue: true
    },
    {
      title: 'Dental Exam',
      thaiTitle: 'ตรวจสุขภาพช่องปาก',
      status: 'pending',
      dueDate: '1 มีนาคม 2569',
      type: 'Checkup',
      xp: 200
    }
  ];

  getQuestClass(quest: Quest): string {
    return `status-${quest.status}`;
  }

  getQuestIcon(quest: Quest): string {
    return quest.status === 'completed' ? '✓' : '⏳';
  }

  completeQuest(quest: Quest) {
    console.log(`Completing quest: ${quest.title}`);
    // Logic to update quest status would go here
    // For now, we just log the action
  }
}
