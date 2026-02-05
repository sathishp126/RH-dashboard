import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { JobSummary, JobData } from '../models/job.model';

@Injectable({
    providedIn: 'root'
})
export class JobService {
    private apiUrl = environment.apiUrl + '/jobs'; // Adjust endpoint as needed

    constructor(private http: HttpClient) { }

    /**
     * Get all jobs with optional filters
     */
    getJobs(filters?: any): Observable<JobSummary> {
        // Real API call
        return this.http.get<JobSummary>(this.apiUrl, { params: filters }).pipe(
            catchError(this.handleError)
        );
    }

    private getMockJobSummary(): JobSummary {
        return {
            insights: {
                totalJobs: 100,
                totalPositions: 259,
                activeJobs: 6,
                activeJobsPercentage: 6,
                remoteJobs: 5,
                remoteJobsPercentage: 5
            },
            jobTypes: [
                { type: 'Permanent', count: 99 },
                { type: 'Contract', count: 1 }
            ],
            workModes: [
                { mode: 'Hybrid (Office + Home)', count: 81 },
                { mode: 'Hybrid (Office + Field)', count: 11 },
                { mode: 'Always Remote', count: 5 },
                { mode: 'Office only', count: 3 }
            ],
            topSectors: [
                { sector: 'Not specified', count: 52 },
                { sector: 'IT, Software, Analytics', count: 48 }
            ],
            jobs: [
                {
                    id: '118',
                    jobId: '#118',
                    title: 'Python developer - new test',
                    company: 'Haiva',
                    location: 'Chennai, India',
                    type: 'Permanent',
                    workMode: 'Hybrid (Office + Home)',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 2,
                    experience: '2-5 yrs',
                    salaryRange: '4-7',
                    postedDate: 'Feb 02, 2026',
                    closingDate: 'Feb 19, 2026',
                    status: 'Active'
                },
                {
                    id: '116',
                    jobId: '#116',
                    title: 'Python developer - Fresher',
                    company: 'Haiva',
                    location: 'Chennai, India',
                    type: 'Permanent',
                    workMode: 'Hybrid (Office + Home)',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 1,
                    experience: '2-5 yrs',
                    salaryRange: '5-9',
                    postedDate: 'Feb 02, 2026',
                    closingDate: 'Feb 25, 2026',
                    status: 'Active'
                },
                {
                    id: '114',
                    jobId: '#114',
                    title: 'Python developer - Fresher',
                    company: 'Haiva',
                    location: 'Chennai, India',
                    type: 'Permanent',
                    workMode: 'Hybrid (Office + Home)',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 1,
                    experience: '2-5 yrs',
                    salaryRange: '6-12',
                    postedDate: 'Feb 02, 2026',
                    closingDate: 'Feb 19, 2026',
                    status: 'Active'
                },
                {
                    id: '112',
                    jobId: '#112',
                    title: 'Prompt Engineering - Fresher',
                    company: 'Haiva',
                    location: 'Chennai, India',
                    type: 'Permanent',
                    workMode: 'Hybrid (Office + Home)',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 2,
                    experience: '2-5 yrs',
                    salaryRange: '5-8',
                    postedDate: 'Feb 02, 2026',
                    closingDate: 'Feb 28, 2026',
                    status: 'Active'
                },
                {
                    id: '109',
                    jobId: '#109',
                    title: 'Prompt Eng',
                    company: 'Haiva',
                    location: 'Chennai, India',
                    type: 'Permanent',
                    workMode: 'Hybrid (Office + Field)',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: 'Online',
                    openings: 2,
                    experience: '2-5 yrs',
                    salaryRange: '6-13',
                    postedDate: 'Jan 29, 2026',
                    closingDate: 'Jan 31, 2026',
                    status: 'Closed'
                },
                // Duplicates for scrolling
                {
                    id: '118-dup',
                    jobId: '#118',
                    title: 'Sr. Python Developer',
                    company: 'Haiva',
                    location: 'Bangalore, India',
                    type: 'Permanent',
                    workMode: 'Remote',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 5,
                    experience: '5-8 yrs',
                    salaryRange: '15-25',
                    postedDate: 'Feb 01, 2026',
                    closingDate: 'Feb 20, 2026',
                    status: 'Active'
                },
                {
                    id: '116-dup',
                    jobId: '#116',
                    title: 'Java Backend Eng',
                    company: 'Haiva',
                    location: 'Hyderabad, India',
                    type: 'Contract',
                    workMode: 'Onsite',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 3,
                    experience: '3-6 yrs',
                    salaryRange: '12-18',
                    postedDate: 'Jan 30, 2026',
                    closingDate: 'Feb 15, 2026',
                    status: 'Active'
                },
                {
                    id: '114-dup',
                    jobId: '#114',
                    title: 'Frontend React Dev',
                    company: 'Haiva',
                    location: 'Pune, India',
                    type: 'Permanent',
                    workMode: 'Hybrid',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 4,
                    experience: '2-4 yrs',
                    salaryRange: '8-15',
                    postedDate: 'Jan 28, 2026',
                    closingDate: 'Feb 14, 2026',
                    status: 'Active'
                },
                {
                    id: '112-dup',
                    jobId: '#112',
                    title: 'DevOps Engineer',
                    company: 'Haiva',
                    location: 'Delhi, India',
                    type: 'Permanent',
                    workMode: 'Remote',
                    sector: 'IT, Software, Analytics',
                    interviewStatus: '—',
                    openings: 1,
                    experience: '4-7 yrs',
                    salaryRange: '18-28',
                    postedDate: 'Jan 25, 2026',
                    closingDate: 'Feb 10, 2026',
                    status: 'Active'
                },
                {
                    id: '109-dup',
                    jobId: '#109',
                    title: 'UI/UX Designer',
                    company: 'Haiva',
                    location: 'Mumbai, India',
                    type: 'Permanent',
                    workMode: 'Hybrid',
                    sector: 'Design',
                    interviewStatus: 'Completed',
                    openings: 1,
                    experience: '1-3 yrs',
                    salaryRange: '6-10',
                    postedDate: 'Jan 20, 2026',
                    closingDate: 'Feb 05, 2026',
                    status: 'Closed'
                }
            ]
        };
    }

    private handleError(error: any): Observable<never> {
        console.error('JobService Error:', error);
        return throwError(() => new Error('Failed to fetch job data'));
    }
}
