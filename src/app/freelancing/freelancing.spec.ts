import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Freelancing } from './freelancing';

describe('Freelancing', () => {
  let component: Freelancing;
  let fixture: ComponentFixture<Freelancing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Freelancing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Freelancing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
