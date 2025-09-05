import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnieLueilwitz } from './annie-lueilwitz';

describe('AnnieLueilwitz', () => {
  let component: AnnieLueilwitz;
  let fixture: ComponentFixture<AnnieLueilwitz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnieLueilwitz]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnnieLueilwitz);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
