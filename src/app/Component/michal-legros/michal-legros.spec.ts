import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MichalLegros } from './michal-legros';

describe('MichalLegros', () => {
  let component: MichalLegros;
  let fixture: ComponentFixture<MichalLegros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MichalLegros]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MichalLegros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
