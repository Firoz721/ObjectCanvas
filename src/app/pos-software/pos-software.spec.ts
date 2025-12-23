import { ComponentFixture, TestBed } from '@angular/core/testing';

import { POSSoftware } from './pos-software';

describe('POSSoftware', () => {
  let component: POSSoftware;
  let fixture: ComponentFixture<POSSoftware>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [POSSoftware]
    })
    .compileComponents();

    fixture = TestBed.createComponent(POSSoftware);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
