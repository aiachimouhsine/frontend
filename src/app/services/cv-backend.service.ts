import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cv } from './cv.model'; // Import the interface we just made

@Injectable({
  providedIn: 'root'
})
export class CvBackendService {

  // Matches your Spring Boot Controller @RequestMapping("/cvs")
  private apiUrl = 'http://localhost:8080/cvs';

  constructor(private http: HttpClient) {}

  // GET all CVs
  getAllCvs(): Observable<Cv[]> {
    return this.http.get<Cv[]>(this.apiUrl);
  }

  // POST (Create new CV - used for Personal Info)
  createCv(cv: Cv): Observable<Cv> {
    return this.http.post<Cv>(this.apiUrl, cv);
  }

  // POST (Add Formation to a specific CV ID)
  addFormation(cvId: number, formation: any): Observable<Cv> {
    return this.http.post<Cv>(
      `${this.apiUrl}/${cvId}/formations`, 
      formation
    );
  }
}