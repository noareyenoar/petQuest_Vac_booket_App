import { Routes } from '@angular/router';
import { MainPageComponent } from './main-page/main-page.component';
import { DebugModeComponent } from './debug-mode/debug-mode';
import { KnowledgeComponent } from './knowledge/knowledge';
import { AiVetComponent } from './ai-vet/ai-vet';
import { ClinicComponent } from './clinic/clinic';
import { TimelineComponent } from './timeline/timeline';

export const routes: Routes = [
  { path: '', component: MainPageComponent },
  { path: 'debug_mode', component: DebugModeComponent },
  { path: 'knowledge', component: KnowledgeComponent },
  { path: 'ai-vet', component: AiVetComponent },
  { path: 'clinic', component: ClinicComponent },
  { path: 'timeline', component: TimelineComponent },
];
