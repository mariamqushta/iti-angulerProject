import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CobyGottlieb } from './coby-gottlieb';

describe('CobyGottlieb', () => {
  let component: CobyGottlieb;
  let fixture: ComponentFixture<CobyGottlieb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CobyGottlieb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CobyGottlieb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
