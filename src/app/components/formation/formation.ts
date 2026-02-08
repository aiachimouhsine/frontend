import { Component } from '@angular/core';
import { CvStateService } from '../../services/cv-state.service'; // ✅ UPDATED IMPORT
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formation',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formation.html',
})
export class FormationComponent {

  formation = {
    intitule: '',
    etablissement: '',
    anneeDebut: '',
    anneeFin: '',
    description: ''
  };

  constructor(private cvState: CvStateService) {} // ✅ Inject CvStateService

  addFormation() {
    // Basic validation
    if (!this.formation.intitule) {
      alert("Please enter a Title.");
      return;
    }

    // Send to service
    this.cvState.addFormation(this.formation);

    // Clear form
    this.formation = {
      intitule: '',
      etablissement: '',
      anneeDebut: '',
      anneeFin: '',
      description: ''
    };
  }
}