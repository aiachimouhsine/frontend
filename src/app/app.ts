import { Component, OnInit } from '@angular/core'; // 1. Import OnInit
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CvFormComponent } from './components/cv-form/cv-form';
import { CvStateService } from './services/cv-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CvFormComponent, 
    CommonModule, 
    HttpClientModule
  ],
  templateUrl: './app.html' 
})
// 2. Add 'implements OnInit'
export class AppComponent implements OnInit {
  
  constructor(public cvState: CvStateService) {}

  // 3. Add this function to load data when the app starts
  ngOnInit() {
    console.log("🚀 App Started. Fetching data...");
    this.cvState.loadLatestCv();
  }
}

