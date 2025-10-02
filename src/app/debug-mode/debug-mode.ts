import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { routes } from '../app.routes';
import { FirestoreService } from '../../firestore.service';


@Component({
  selector: 'app-debug-mode',
  imports: [RouterLink],
  templateUrl: './debug-mode.html',
  styleUrl: './debug-mode.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DebugModeComponent {
    public allRoutes = routes.filter(route => route.path !== 'debug_mode' && route.path !== '**');
    private firestoreService = inject(FirestoreService);

    addTestData(inputElement: HTMLInputElement) {
      const data = inputElement.value;
      if (data) {
        this.firestoreService.addDebugData({ data: data });
        inputElement.value = '';
      }
  }

}
