export interface StatusCount {
    status: string;
    count: number;
}

export interface AvgScores {
    shortlisting: number;
    ai: number;
    screening: number;
}

export interface Summary {
    totalCandidates: number;
    statusCounts: StatusCount[];
    avgScores: AvgScores;
}

export interface JobBreakdown {
    jobId: string;
    totalCandidates: number;
    statusCounts: StatusCount[];
}

export interface DashboardSummary {
    summary: Summary;
    jobs: JobBreakdown[];
}

export interface TimelineData {
    date: string;
    status: string;
    count: number;
}

export interface CandidateData {
    candidateId: string;
    jobId: string;
    status: string;
    orgId?: string;
    wsId?: string;
    agentId?: string;
    shortlistingScore?: number;
    shortlistingComments?: string;
    shortlistedAt?: number;
    aiScore?: number;
    aiComments?: string;
    aiScoredAt?: number;
    screeningScore?: number;
    screeningComments?: string;
    screenedAt?: number;
    updatedAt?: number;
    createdAt?: number;
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    primarySkills?: string[];
    secondarySkills?: string[];
    tools?: string[];
    frameworks?: string[];
    currentCompany?: string;
    currentRole?: string;
    totalExperience?: number;
    fullProfile?: any;
}

export interface CandidatesResponse {
    candidates: CandidateData[];
}

export interface TimelineResponse {
    timeline: TimelineData[];
}
