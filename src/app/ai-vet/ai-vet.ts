import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ai-vet',
  imports: [CommonModule],
  templateUrl: './ai-vet.html',
  styleUrls: ['./ai-vet.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AiVetComponent {

}
