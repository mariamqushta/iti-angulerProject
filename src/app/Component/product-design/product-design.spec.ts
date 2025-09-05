import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDesign } from './product-design';

describe('ProductDesign', () => {
  let component: ProductDesign;
  let fixture: ComponentFixture<ProductDesign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDesign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDesign);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
