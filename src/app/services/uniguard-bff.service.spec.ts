import { TestBed } from '@angular/core/testing';

import { UniguardBffService } from './uniguard-bff.service';

describe('UniguardBffService', () => {
  let service: UniguardBffService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UniguardBffService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
