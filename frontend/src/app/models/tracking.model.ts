export interface TrackingRecord {
    id: number;
    job_id: string;
    candidate_id: string;
    status: string;
    org_id: string;
    ws_id: string;
    agent_id: string;
    updated_at: number;
    created_at: number;
    shortlisted_at?: number;
    shortlisting_comments?: string;
    shortlisting_score?: number; // 0 if not scored
    ai_comments?: string;
    ai_score?: number; // 0 if not scored
    ai_scored_at?: number;
    screened_at?: number;
    screening_comments?: string;
    screening_score?: number; // 0 if not scored
}

export interface CandidateProfile {
    id: number;
    personal_info: {
        full_name: string;
        email?: string;
        phone?: string;
    };
    location?: {
        current?: string;
    };
    skills?: {
        primary_skills?: string[];
    };
    experience?: any[];
    education?: any[];
    profiles?: any[];
    documents?: any[];
    status?: string;
    created_at?: string;
    updated_at?: string;
}

export interface TrackingParams {
    job_id?: string;
    candidate_id?: string;
    status?: string;
    org_id?: string;
    page?: number;
    pageSize?: number;
}
