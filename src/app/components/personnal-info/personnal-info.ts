import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CvStateService } from '../../services/cv-state.service';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-personnal-info',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './personnal-info.html',
})
export class PersonnalInfoComponent {

  saved = false;

  personalInfo = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    photo: '' // Stores the Base64 String
  };

  constructor(private cvState: CvStateService) {}

  // ✅ MAGIC FUNCTION: Converts File -> Base64 String
  onFileSelected(event: any) {
    const file = event.target.files[0];
    
    if (file) {
      // Optional: Check size (Limit to 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert("File is too big! Please choose an image under 2MB.");
        return;
      }

      const reader = new FileReader();
      
      reader.onload = (e: any) => {
        // e.target.result contains the massive string
        this.personalInfo.photo = e.target.result;
        console.log("✅ Image converted successfully!");
      };

      reader.readAsDataURL(file); // Triggers the conversion
    }
  }

  save() {
    if (!this.personalInfo.nom || !this.personalInfo.email) {
      alert('Name is required!');
      return;
    }

    this.cvState.savePersonalInfo(this.personalInfo);
    
    this.saved = true;
    setTimeout(() => { this.saved = false; }, 3000);
  }
}