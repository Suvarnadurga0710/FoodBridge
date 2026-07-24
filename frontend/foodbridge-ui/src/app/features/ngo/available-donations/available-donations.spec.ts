import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvailableDonations } from './available-donations';

describe('AvailableDonations', () => {
  let component: AvailableDonations;
  let fixture: ComponentFixture<AvailableDonations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvailableDonations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvailableDonations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
