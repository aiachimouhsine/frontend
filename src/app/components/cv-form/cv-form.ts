import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// 1. Import the Child Components
import { PersonnalInfoComponent } from '../personnal-info/personnal-info'; // Check path/extension
import { FormationComponent } from '../formation/formation'; // Check path/extension

// 2. Import the Service (Logic) correctly
import { CvStateService } from '../../services/cv-state.service';

@Component({
  selector: 'cv-form',
  standalone: true,
  // 3. Add the child components to the imports list so the HTML recognizes them
  imports: [
    FormationComponent, 
    PersonnalInfoComponent, 
    CommonModule, 
    FormsModule
  ],
  templateUrl: './cv-form.html'
})
export class CvFormComponent {
  
  // 4. Inject the Service as 'cvState' (not 'cv') to avoid naming confusion
  constructor(public cvState: CvStateService) {}

}