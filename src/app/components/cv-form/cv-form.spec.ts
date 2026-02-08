import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvFormComponent } from './cv-form';

describe('CvForm', () => {
  let component: CvFormComponent;
  let fixture: ComponentFixture<CvFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
