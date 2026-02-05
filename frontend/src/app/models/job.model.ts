export interface JobType {
    type: string;
    count: number;
}

export interface WorkMode {
    mode: string;
    count: number;
}

export interface Sector {
    sector: string;
    count: number;
}

export interface JobInsight {
    totalJobs: number;
    totalPositions: number;
    activeJobs: number;
    activeJobsPercentage: number;
    remoteJobs: number;
    remoteJobsPercentage: number;
}

export interface JobData {
    id: string;
    jobId: string;
    title: string;
    company: string;
    location: string;
    type: string; // Permanent, Contract, etc.
    workMode: string; // Hybrid, Remote, etc.
    sector: string;
    interviewStatus: string;
    openings: number;
    experience: string;
    salaryRange: string;
    postedDate: string; // Date string or timestamp
    closingDate: string; // Date string or timestamp
    status: string; // Open, Closed, etc.
}

export interface JobSummary {
    insights: JobInsight;
    jobTypes: JobType[];
    workModes: WorkMode[];
    topSectors: Sector[];
    jobs: JobData[];
}
