import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ngos } from './ngos';

describe('Ngos', () => {
  let component: Ngos;
  let fixture: ComponentFixture<Ngos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ngos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ngos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
