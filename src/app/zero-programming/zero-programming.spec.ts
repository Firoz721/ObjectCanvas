import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZeroProgramming } from './zero-programming';

describe('ZeroProgramming', () => {
  let component: ZeroProgramming;
  let fixture: ComponentFixture<ZeroProgramming>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZeroProgramming]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZeroProgramming);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
