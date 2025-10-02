import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: string; // Added icon property
}

interface CareProgram {
  id: string;
  icon: string;
  title: string;
  description: string;
  details: {
    intro: string;
    image?: string; // Image is now optional
    recommendations: TimelineEvent[];
  };
}

@Component({
  selector: 'app-knowledge',
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './knowledge.html',
  styleUrl: './knowledge.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KnowledgeComponent {
  public selectedProgram = signal<CareProgram | null>(null);

  public carePrograms: CareProgram[] = [
    {
      id: 'vaccine',
      icon: '/assets/icons/vaccine.svg',
      title: 'โปรแกรมวัคซีน',
      description: 'ปกป้องสัตว์เลี้ยงของคุณจากโรคร้ายต่างๆ ด้วยโปรแกรมวัคซีนที่ครบถ้วนและทันสมัย',
      details: {
        intro: 'การฉีดวัคซีนเป็นวิธีที่ดีที่สุดในการป้องกันโรคติดต่อร้ายแรงในสัตว์เลี้ยง ควรเริ่มต้นโปรแกรมวัคซีนตั้งแต่ยังเด็กและฉีดกระตุ้นตามกำหนดเวลาที่คุณหมอนัดหมาย',
        recommendations: [
          { time: '6-8 สัปดาห์', title: 'เข็มที่ 1', description: '<b>สุนัข:</b> วัคซีนรวม 5 โรค<br><b>แมว:</b> วัคซีนรวมไข้หัด-หวัดแมว', icon: '/assets/icons/injection.svg' },
          { time: '9-11 สัปดาห์', title: 'เข็มที่ 2 (กระตุ้น)', description: '<b>สุนัข:</b> วัคซีนรวม 5 โรค<br><b>แมว:</b> วัคซีนรวมไข้หัด-หวัดแมว', icon: '/assets/icons/injection.svg' },
          { time: '12 สัปดาห์ขึ้นไป', title: 'เข็มป้องกันโรคสำคัญ', description: '<b>สุนัข:</b> วัคซีนป้องกันโรคพิษสุนัขบ้า<br><b>แมว:</b> วัคซีนป้องกันโรคพิษสุนัขบ้า, วัคซีนลิวคีเมีย (ถ้าเลี้ยงระบบเปิด)', icon: '/assets/icons/injection.svg' },
          { time: 'ทุกปี', title: 'ฉีดกระตุ้นประจำปี', description: '<b>สุนัข:</b> ฉีดกระตุ้นวัคซีนรวมและพิษสุนัขบ้า<br><b>แมว:</b> ฉีดกระตุ้นวัคซีนรวม, พิษสุนัขบ้า และลิวคีเมีย', icon: '/assets/icons/injection.svg' }
        ]
      }
    },
    {
      id: 'parasite',
      icon: '/assets/icons/parasite.svg',
      title: 'โปรแกรมควบคุมพยาธิ',
      description: 'ดูแลให้สัตว์เลี้ยงของคุณปลอดภัยจากพยาธิภายในและภายนอก เช่น เห็บ หมัด และพยาธิหนอนหัวใจ',
      details: {
        intro: 'พยาธิเป็นภัยเงียบที่คุกคามสุขภาพสัตว์เลี้ยง การป้องกันอย่างสม่ำเสมอเป็นสิ่งจำเป็นเพื่อปกป้องพวกเขาจากปรสิตทั้งภายในและภายนอก',
        recommendations: [
          { time: 'ทุกเดือน', title: 'ป้องกันปรสิตภายนอก', description: 'ใช้ยาหยอดหลังหรือยาเม็ดเพื่อป้องกัน <b>เห็บ, หมัด</b> และ <b>พยาธิหนอนหัวใจ</b> อย่างสม่ำเสมอ', icon: '/assets/icons/pills.svg' },
          { time: 'ทุก 3-6 เดือน', title: 'ถ่ายพยาธิภายใน', description: 'กำจัดพยาธิในทางเดินอาหาร เช่น พยาธิตัวกลม, พยาธิตัวตืด', icon: '/assets/icons/pills.svg' },
          { time: 'สม่ำเสมอ', title: 'ทำความสะอาด', description: 'ทำความสะอาดที่อยู่อาศัยและตรวจดูบนตัวสัตว์เลี้ยงเป็นประจำเพื่อลดความเสี่ยง', icon: '/assets/icons/health-check.svg' }
        ]
      }
    },
    {
      id: 'health-check',
      icon: '/assets/icons/health-check.svg',
      title: 'โปรแกรมตรวจสุขภาพ',
      description: 'ตรวจเช็คสุขภาพประจำปีเพื่อค้นหาความเสี่ยงและดูแลสุขภาพของสัตว์เลี้ยงของคุณตั้งแต่เนิ่นๆ',
      details: {
        intro: 'การตรวจสุขภาพประจำปีช่วยให้สามารถตรวจพบปัญหาสุขภาพที่อาจซ่อนอยู่ได้ตั้งแต่เนิ่นๆ และวางแผนการดูแลที่เหมาะสมเพื่อยืดอายุขัยของพวกเขาให้ยืนยาว',
        recommendations: [
          { time: 'เริ่มต้น (ครั้งแรก)', title: 'ตรวจสุขภาพพื้นฐาน', description: 'ประเมินสุขภาพโดยรวม, ถ่ายพยาธิ และเริ่มโปรแกรมวัคซีน', icon: '/assets/icons/first-aid-kit.svg' },
          { time: 'ทุกปี (อายุ 1-7 ปี)', title: 'ตรวจสุขภาพประจำปี', description: 'ตรวจร่างกาย, ตรวจเลือดพื้นฐาน, ตรวจสุขภาพช่องปากและฟัน', icon: '/assets/icons/first-aid-kit.svg' },
          { time: 'ทุก 6 เดือน (อายุ 7 ปีขึ้นไป)', title: 'ตรวจสุขภาพสำหรับสัตว์เลี้ยงสูงวัย', description: 'ตรวจร่างกายอย่างละเอียด, ตรวจเลือด (เคมีเลือด, ความสมบูรณ์ของเม็ดเลือด), ตรวจปัสสาวะ', icon: '/assets/icons/first-aid-kit.svg' }
        ]
      }
    },
    {
      id: 'nutrition',
      icon: '/assets/icons/nutrition.svg',
      title: 'โปรแกรมโภชนาการ',
      description: 'เลือกสรรอาหารที่เหมาะสมและสมดุลเพื่อเสริมสร้างสุขภาพที่แข็งแรงและพลังงานให้กับสัตว์เลี้ยงของคุณ',
      details: {
        intro: 'อาหารคือรากฐานของสุขภาพที่ดี โภชนาการที่เหมาะสมในแต่ละช่วงวัยจะช่วยเสริมสร้างพัฒนาการที่สมบูรณ์ เสริมภูมิคุ้มกัน และให้พลังงานที่จำเป็น',
        recommendations: [
          { time: 'ทุกวัน', title: 'อาหารหลักและน้ำ', description: 'เลือกอาหารเม็ดหรืออาหารเปียกคุณภาพสูงที่เหมาะสมกับวัย, สายพันธุ์ และกิจกรรม พร้อมตั้งน้ำสะอาดไว้เสมอ', icon: '/assets/icons/nutrition.svg' },
          { time: 'เป็นครั้งคราว', title: 'ขนมและของว่าง', description: 'ให้ในปริมาณที่จำกัดเพื่อไม่ให้กระทบต่อมื้ออาหารหลัก หลีกเลี่ยงอาหารของคน', icon: '/assets/icons/pills.svg' },
          { time: 'ตามความจำเป็น', title: 'อาหารเสริมและอาหารเฉพาะโรค', description: 'ปรึกษาสัตวแพทย์เกี่ยวกับการใช้อาหารเสริมหรืออาหารสูตรเฉพาะสำหรับปัญหาสุขภาพ เช่น โรคไต, ภูมิแพ้', icon: '/assets/icons/health-check.svg' }
        ]
      }
    }
  ];

  selectProgram(program: CareProgram): void {
    this.selectedProgram.set(program);
  }

  closeModal(): void {
    this.selectedProgram.set(null);
  }
}
