import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonateFood } from './donate-food';

describe('DonateFood', () => {
  let component: DonateFood;
  let fixture: ComponentFixture<DonateFood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonateFood]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonateFood);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
