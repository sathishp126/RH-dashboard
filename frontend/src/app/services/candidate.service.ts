import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CandidateProfile } from '../models/tracking.model';

@Injectable({
    providedIn: 'root'
})
export class CandidateService {
    private baseUrl = environment.apiPlatformUrl;

    constructor(private http: HttpClient) { }

    private getHeaders(): HttpHeaders {
        return new HttpHeaders({
            'pkey': environment.auth.pkey,
            'apikey': environment.auth.apikey
        });
    }

    getCandidatesByIds(ids: (string | number)[]): Observable<CandidateProfile[]> {
        const idString = ids.join(',');
        const params = new HttpParams().set('id', idString);

        return this.http.get<CandidateProfile[]>(`${this.baseUrl}/candidates`, {
            headers: this.getHeaders(),
            params: params
        });
    }
}
