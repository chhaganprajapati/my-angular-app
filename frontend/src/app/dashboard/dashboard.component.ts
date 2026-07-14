import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivityItemComponent } from '../activity-item/activity-item.component';
import { PopupComponent } from '../popup/popup.component';
import { RoutineService, type RoutineDraft } from '../services/routine.service';

@Component({
  selector: 'app-dashboard',
  imports: [ActivityItemComponent, PopupComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private readonly routineService = inject(RoutineService);
  readonly routineItems = this.routineService.items;
  readonly completedCount = computed(() => this.routineItems().filter((item) => item.completed).length);
  readonly pendingCount = computed(() => this.routineItems().length - this.completedCount());
  readonly draft = signal<RoutineDraft>({ title: '', notes: '' });
  readonly popupOpen = signal(false);
  readonly pendingDeletionId = signal<string | null>(null);

  addRoutine(): void {
    const title = this.draft().title.trim();

    if (!title) {
      return;
    }

    const notes = this.draft().notes?.trim() || '';
    const created = this.routineService.addRoutine({ title, notes });

    if (created) {
      this.draft.set({ title: '', notes: '' });
    }
  }

  toggleComplete(id: string): void {
    const item = this.routineItems().find((entry) => entry.id === id);

    if (item) {
      this.routineService.updateRoutine(id, { completed: !item.completed });
    }
  }

  requestRemoval(id: string): void {
    this.pendingDeletionId.set(id);
    this.popupOpen.set(true);
  }

  confirmRemoval(): void {
    const id = this.pendingDeletionId();

    if (id) {
      this.routineService.removeRoutine(id);
    }

    this.cancelRemoval();
  }

  cancelRemoval(): void {
    this.popupOpen.set(false);
    this.pendingDeletionId.set(null);
  }
}
