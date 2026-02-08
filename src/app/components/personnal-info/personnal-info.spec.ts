import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonnalInfoComponent } from './personnal-info';

describe('PersonnalInfo', () => {
  let component: PersonnalInfoComponent;
  let fixture: ComponentFixture<PersonnalInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonnalInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonnalInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
