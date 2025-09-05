import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetaTorphy } from './reta-torphy';

describe('RetaTorphy', () => {
  let component: RetaTorphy;
  let fixture: ComponentFixture<RetaTorphy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetaTorphy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetaTorphy);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
