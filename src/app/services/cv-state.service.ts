import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CvBackendService } from './cv-backend.service';
import { Cv } from './cv.model';

@Injectable({
  providedIn: 'root'
})
export class CvStateService {

  // 1. Initial State
  private initialState: Cv = {
    id: null,
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    photo: '', // ✅ Initialize as empty
    formations: [],
    experiences: [],
    stages: [],
    langues: [],
    competences: []
  };

  private cvSubject = new BehaviorSubject<Cv>(this.initialState);
  cv$ = this.cvSubject.asObservable();

  constructor(private backend: CvBackendService) {}

  // --- HELPER METHODS ---
  getCvSnapshot(): Cv {
    return this.cvSubject.value;
  }

  private updateLocalState(newData: Cv) {
    this.cvSubject.next(newData);
  }

  // --- LOAD DATA ---
  loadLatestCv() {
    this.backend.getAllCvs().subscribe({
      next: (cvList) => {
        if (cvList && cvList.length > 0) {
          const lastCv = cvList[cvList.length - 1]; 
          console.log('🔄 Data loaded from DB:', lastCv);
          this.updateLocalState(lastCv);
        }
      },
      error: (err) => console.error('❌ Could not load CVs:', err)
    });
  }

  // --- ACTIONS ---
  savePersonalInfo(personalInfoData: any) {
    const currentCv = this.getCvSnapshot();
    const cvToSave = { ...currentCv, ...personalInfoData };

    this.backend.createCv(cvToSave).subscribe({
      next: (savedCvFromBackend) => {
        console.log('✅ CV Saved! ID:', savedCvFromBackend.id);
        this.updateLocalState(savedCvFromBackend);
      },
      error: (err) => console.error('❌ Error saving CV:', err)
    });
  }

  addFormation(formationData: any) {
    const currentCv = this.getCvSnapshot();

    if (!currentCv.id) {
      alert("⚠️ Please save Personal Info first!");
      return;
    }

    this.backend.addFormation(currentCv.id, formationData).subscribe({
      next: (updatedCvFromBackend) => {
        console.log('✅ Formation added!');
        this.updateLocalState(updatedCvFromBackend);
      },
      error: (err) => console.error('❌ Error adding formation:', err)
    });
  }
}