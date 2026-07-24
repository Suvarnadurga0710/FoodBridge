import { TestBed } from '@angular/core/testing';

import { ResourceCenter } from './resource-center';

describe('ResourceCenter', () => {
  let service: ResourceCenter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResourceCenter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
