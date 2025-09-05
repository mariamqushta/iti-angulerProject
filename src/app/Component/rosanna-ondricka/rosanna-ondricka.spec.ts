import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RosannaOndricka } from './rosanna-ondricka';

describe('RosannaOndricka', () => {
  let component: RosannaOndricka;
  let fixture: ComponentFixture<RosannaOndricka>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RosannaOndricka]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RosannaOndricka);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
