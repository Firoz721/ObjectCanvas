import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EcommerceWebsite } from './ecommerce-website';

describe('EcommerceWebsite', () => {
  let component: EcommerceWebsite;
  let fixture: ComponentFixture<EcommerceWebsite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EcommerceWebsite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EcommerceWebsite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
