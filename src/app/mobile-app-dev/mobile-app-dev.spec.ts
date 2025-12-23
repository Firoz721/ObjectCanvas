import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileAppDev } from './mobile-app-dev';

describe('MobileAppDev', () => {
  let component: MobileAppDev;
  let fixture: ComponentFixture<MobileAppDev>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileAppDev]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MobileAppDev);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
