import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
    DashboardSummary,
    TimelineResponse,
    CandidatesResponse
} from '../models/dashboard.model';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {
    private apiUrl = environment.apiUrl + '/dashboard';

    constructor(private http: HttpClient) { }

    /**
     * Get dashboard summary
     */
    getSummary(orgId?: string, jobIds?: string): Observable<DashboardSummary> {
        let params = new HttpParams();
        if (orgId) params = params.set('org_id', orgId);
        if (jobIds) params = params.set('job_ids', jobIds);

        return this.http.get<DashboardSummary>(`${this.apiUrl}/summary`, { params })
            .pipe(
                catchError(this.handleError)
            );
    }

    /**
     * Get timeline data
     */
    getTimeline(orgId?: string, jobIds?: string): Observable<TimelineResponse> {
        let params = new HttpParams();
        if (orgId) params = params.set('org_id', orgId);
        if (jobIds) params = params.set('job_ids', jobIds);

        return this.http.get<TimelineResponse>(`${this.apiUrl}/timeline`, { params })
            .pipe(
                catchError(this.handleError)
            );
    }

    /**
     * Get candidates data
     */
    getCandidates(orgId?: string, jobIds?: string): Observable<CandidatesResponse> {
        let params = new HttpParams();
        if (orgId) params = params.set('org_id', orgId);
        if (jobIds) params = params.set('job_ids', jobIds);

        return this.http.get<CandidatesResponse>(`${this.apiUrl}/candidates`, { params })
            .pipe(
                catchError(this.handleError)
            );
    }

    /**
     * Handle HTTP errors
     */
    private handleError(error: any): Observable<never> {
        let errorMessage = 'An error occurred';

        if (error.error instanceof ErrorEvent) {
            // Client-side error
            errorMessage = `Error: ${error.error.message}`;
        } else {
            // Server-side error
            errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
        }

        console.error(errorMessage);
        return throwError(() => new Error(errorMessage));
    }
}
