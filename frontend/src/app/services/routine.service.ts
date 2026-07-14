import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';

export interface RoutineItem {
  id: string;
  title: string;
  notes?: string;
  completed: boolean;
  createdAt: string;
}

export interface RoutineDraft {
  title: string;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class RoutineService {
  private readonly routines = signal<RoutineItem[]>([]);
  readonly items = this.routines.asReadonly();

  constructor(private readonly http: HttpClient) {
    this.loadAll();
  }

  getAll(): RoutineItem[] {
    return this.routines();
  }

  addRoutine(draft: RoutineDraft): RoutineItem | undefined {
    const normalizedTitle = draft.title.trim().toLowerCase();

    if (!normalizedTitle) {
      return undefined;
    }

    const exists = this.routines().some((item) => item.title.trim().toLowerCase() === normalizedTitle);

    if (exists) {
      return undefined;
    }

    const item: RoutineItem = {
      id: crypto.randomUUID(),
      title: draft.title.trim(),
      notes: draft.notes?.trim() || '',
      completed: false,
      createdAt: new Date().toISOString()
    };

    this.routines.update((current) => [...current, item]);
    this.http.post<RoutineItem>('/api/routines', item).subscribe({
      next: () => {},
      error: (error) => console.error('Unable to persist new routine.', error)
    });

    return item;
  }

  updateRoutine(id: string, patch: Partial<RoutineItem>): RoutineItem | undefined {
    let updated: RoutineItem | undefined;

    this.routines.update((current) =>
      current.map((item) => {
        if (item.id !== id) {
          return item;
        }

        updated = { ...item, ...patch };
        return updated;
      })
    );

    if (updated) {
      this.http.put<RoutineItem>(`/api/routines/${id}`, updated).subscribe({
        next: () => {},
        error: (error) => console.error('Unable to persist routine update.', error)
      });
    }

    return updated;
  }

  removeRoutine(id: string): void {
    this.routines.update((current) => current.filter((item) => item.id !== id));

    this.http.delete(`/api/routines/${id}`).subscribe({
      next: () => {},
      error: (error) => console.error('Unable to persist routine removal.', error)
    });
  }

  private loadAll(): void {
    this.http.get<RoutineItem[]>('/api/routines').subscribe({
      next: (routines) => this.routines.set(Array.isArray(routines) ? routines : []),
      error: () => this.routines.set([])
    });
  }
}
