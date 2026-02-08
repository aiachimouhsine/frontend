import { TestBed } from '@angular/core/testing';
// We need this module because your service uses HttpClient
import { HttpClientTestingModule } from '@angular/common/http/testing'; 

// Import the correct class name we defined earlier
import { CvStateService } from './cv-state.service';

describe('CvStateService', () => {
  let service: CvStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // Import the testing module for HTTP so we don't need a real backend for this test
      imports: [HttpClientTestingModule], 
      providers: [CvStateService]
    });
    service = TestBed.inject(CvStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});