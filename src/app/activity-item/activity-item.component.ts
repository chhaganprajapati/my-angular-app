import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RoutineItem } from '../services/routine.service';

@Component({
  selector: 'app-activity-item',
  imports: [MatIconModule],
  templateUrl: './activity-item.component.html',
  styleUrl: './activity-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ActivityItemComponent {
  @Input() item!: RoutineItem;
  @Output() toggleComplete = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();

  onToggle(): void {
    this.toggleComplete.emit(this.item.id);
  }

  onRemove(): void {
    this.remove.emit(this.item.id);
  }
}
