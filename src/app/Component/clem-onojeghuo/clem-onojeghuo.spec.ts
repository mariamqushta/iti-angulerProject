import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClemOnojeghuo } from './clem-onojeghuo';

describe('ClemOnojeghuo', () => {
  let component: ClemOnojeghuo;
  let fixture: ComponentFixture<ClemOnojeghuo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClemOnojeghuo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClemOnojeghuo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
