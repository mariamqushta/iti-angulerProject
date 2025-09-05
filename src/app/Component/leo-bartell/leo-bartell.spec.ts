import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeoBartell } from './leo-bartell';

describe('LeoBartell', () => {
  let component: LeoBartell;
  let fixture: ComponentFixture<LeoBartell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeoBartell]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeoBartell);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
