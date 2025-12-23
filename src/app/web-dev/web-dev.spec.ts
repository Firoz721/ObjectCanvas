import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebDev } from './web-dev';

describe('WebDev', () => {
  let component: WebDev;
  let fixture: ComponentFixture<WebDev>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebDev]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WebDev);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
