import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlessandraOrtiz } from './alessandra-ortiz';

describe('AlessandraOrtiz', () => {
  let component: AlessandraOrtiz;
  let fixture: ComponentFixture<AlessandraOrtiz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlessandraOrtiz]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlessandraOrtiz);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
