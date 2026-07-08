import { TestBed } from '@angular/core/testing';
import { RoutineService } from './routine.service';

describe('RoutineService', () => {
  let service: RoutineService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(RoutineService);
  });

  it('adds, updates, and removes routines', () => {
    const created = service.addRoutine({ title: 'Morning stretch', notes: '5 mins' });

    expect(service.getAll()).toHaveSize(1);
    expect(created.completed).toBeFalse();

    const updated = service.updateRoutine(created.id, { completed: true, notes: '10 mins' });
    expect(updated?.completed).toBeTrue();
    expect(updated?.notes).toBe('10 mins');

    service.removeRoutine(created.id);
    expect(service.getAll()).toHaveSize(0);
  });

  it('does not add duplicate routines', () => {
    service.addRoutine({ title: 'Hydrate' });
    const duplicate = service.addRoutine({ title: 'hydrate' });

    expect(service.getAll()).toHaveSize(1);
    expect(duplicate).toBeUndefined();
  });

  it('persists routines in localStorage', () => {
    service.addRoutine({ title: 'Hydrate' });
    const serialized = localStorage.getItem('daily-routine-tracker');

    expect(serialized).toContain('Hydrate');
  });
});
