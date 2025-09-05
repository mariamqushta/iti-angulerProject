import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimeonPeterson } from './simeon-peterson';

describe('SimeonPeterson', () => {
  let component: SimeonPeterson;
  let fixture: ComponentFixture<SimeonPeterson>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimeonPeterson]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimeonPeterson);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
