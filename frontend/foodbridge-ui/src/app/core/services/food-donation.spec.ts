import { TestBed } from '@angular/core/testing';

import { FoodDonation } from './food-donation';

describe('FoodDonation', () => {
  let service: FoodDonation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoodDonation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
