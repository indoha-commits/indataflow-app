/**
 * Video Rendering API endpoints
 */

import apiClient, { extractData } from '../api-client';

export type RenderJobStatus = 'queued' | 'processing' | 'completed' | 'failed';
export type VideoType = 'standard' | 'premium' | 'custom';

export interface RenderJob {
  id: string;
  client_id: string;
  order_id?: string;
  scenario: string;
  status: RenderJobStatus;
  story_url: string;
  data_url?: string;
  video_type: VideoType;
  priority: number;
  requested_at: string;
  started_at?: string;
  completed_at?: string;
  error_message?: string;
  worker_id?: string;
  created_at: string;
  updated_at: string;
}

export interface RenderResult {
  id: string;
  render_job_id: string;
  video_url: string;
  thumbnail_url?: string;
  duration_seconds?: number;
  filesize_bytes?: number;
  created_at: string;
}

export interface CreateRenderJobRequest {
  scenario: string;
  order_id?: string;
  video_type?: VideoType;
  priority?: number;
  data?: Record<string, any>;
}

export interface CreateRenderJobResponse {
  render_job_id: string;
  status: RenderJobStatus;
  story_url: string;
  data_url?: string;
}

export interface RenderJobResponse {
  job: RenderJob;
  result?: RenderResult;
}

export interface RenderJobsListResponse {
  jobs: RenderJob[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}

export const videoApi = {
  /**
   * Create a new render job
   */
  async createRenderJob(request: CreateRenderJobRequest): Promise<CreateRenderJobResponse> {
    const response = await apiClient.post<{
      success: boolean;
      data: CreateRenderJobResponse;
    }>('/video/render', request);
    
    return extractData(response);
  },

  /**
   * List render jobs
   */
  async listRenderJobs(page: number = 1, limit: number = 20): Promise<RenderJobsListResponse> {
    const response = await apiClient.get<{
      success: boolean;
      data: RenderJobsListResponse;
    }>(`/video/jobs?page=${page}&limit=${limit}`);
    
    return extractData(response);
  },

  /**
   * Get render job by ID
   */
  async getRenderJob(jobId: string): Promise<RenderJobResponse> {
    const response = await apiClient.get<{
      success: boolean;
      data: RenderJobResponse;
    }>(`/video/jobs/${jobId}`);
    
    return extractData(response);
  },
};

