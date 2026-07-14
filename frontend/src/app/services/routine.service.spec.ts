import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { RoutineService } from './routine.service';

describe('RoutineService', () => {
  let service: RoutineService;
  let httpClient: Partial<HttpClient>;

  beforeEach(() => {
    httpClient = {
      get: vi.fn().mockReturnValue(of([])),
      post: vi.fn().mockReturnValue(of(null)),
      put: vi.fn().mockReturnValue(of(null)),
      delete: vi.fn().mockReturnValue(of({ success: true })),
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: HttpClient, useValue: httpClient }
      ]
    });

    service = TestBed.inject(RoutineService);
  });

  it('adds, updates, and removes routines', () => {
    service.addRoutine({ title: 'Morning stretch', notes: '5 mins' });
    expect(service.getAll()).toHaveSize(1);

    service.updateRoutine(service.getAll()[0].id, { completed: true, notes: '10 mins' });
    expect(service.getAll()[0].completed).toBeTrue();
    expect(service.getAll()[0].notes).toBe('10 mins');

    service.removeRoutine(service.getAll()[0].id);
    expect(service.getAll()).toHaveSize(0);
  });

  it('does not add duplicate routines', () => {
    service.addRoutine({ title: 'Hydrate' });
    const duplicate = service.addRoutine({ title: 'hydrate' });

    expect(service.getAll()).toHaveSize(1);
    expect(duplicate).toBeUndefined();
  });

  it('persists routines via API', () => {
    service.addRoutine({ title: 'Hydrate' });
    expect(httpClient.post).toHaveBeenCalledWith('/api/routines', expect.any(Object));
  });
});
