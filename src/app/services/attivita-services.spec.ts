import { TestBed } from '@angular/core/testing';
import { AttivitaServices } from './attivita-services';

describe('AttivitaServices', () => {
  let service: AttivitaServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AttivitaServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
