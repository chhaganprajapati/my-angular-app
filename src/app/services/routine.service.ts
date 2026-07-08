import { Injectable, signal } from '@angular/core';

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
  private readonly storageKey = 'daily-routine-tracker';
  private readonly routines = signal<RoutineItem[]>([]);
  readonly items = this.routines.asReadonly();

  constructor() {
    this.loadFromStorage();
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
    this.persist();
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
      this.persist();
    }

    return updated;
  }

  removeRoutine(id: string): void {
    this.routines.update((current) => current.filter((item) => item.id !== id));
    this.persist();
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(this.storageKey);

      if (!raw) {
        this.routines.set([]);
        return;
      }

      const parsed = JSON.parse(raw) as RoutineItem[];
      this.routines.set(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error('Unable to read routines from storage.', error);
      this.routines.set([]);
    }
  }

  private persist(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.routines()));
    } catch (error) {
      console.error('Unable to persist routines to storage.', error);
    }
  }
}
