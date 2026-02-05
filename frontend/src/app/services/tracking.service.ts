import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { TrackingRecord, TrackingParams } from '../models/tracking.model';

@Injectable({
    providedIn: 'root'
})
export class TrackingService {
    private baseUrl = environment.apiPlatformUrl;

    constructor(private http: HttpClient) { }

    private getHeaders(): HttpHeaders {
        return new HttpHeaders({
            'pkey': environment.auth.pkey,
            'apikey': environment.auth.apikey
        });
    }

    getTracking(params: TrackingParams = {}): Observable<TrackingRecord[]> {
        let httpParams = new HttpParams();

        if (params.job_id) httpParams = httpParams.set('job_id', params.job_id);
        if (params.candidate_id) httpParams = httpParams.set('candidate_id', params.candidate_id);
        if (params.status) httpParams = httpParams.set('status', params.status);
        if (params.org_id) httpParams = httpParams.set('org_id', params.org_id);

        return this.http.get<TrackingRecord[]>(`${this.baseUrl}/tracking`, {
            headers: this.getHeaders(),
            params: httpParams
        });
    }
}
