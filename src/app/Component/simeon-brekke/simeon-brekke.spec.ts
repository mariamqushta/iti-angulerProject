import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimeonBrekke } from './simeon-brekke';

describe('SimeonBrekke', () => {
  let component: SimeonBrekke;
  let fixture: ComponentFixture<SimeonBrekke>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimeonBrekke]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimeonBrekke);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
