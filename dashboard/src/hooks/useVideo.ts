/**
 * Video Rendering Hooks
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  videoApi,
  CreateRenderJobRequest,
  CreateRenderJobResponse,
  RenderJobResponse,
  RenderJobsListResponse,
} from '../lib/api/video';

/**
 * List render jobs
 */
export function useRenderJobs(page: number = 1, limit: number = 20) {
  return useQuery<RenderJobsListResponse>({
    queryKey: ['video', 'jobs', page, limit],
    queryFn: () => videoApi.listRenderJobs(page, limit),
  });
}

/**
 * Get render job by ID
 */
export function useRenderJob(jobId: string) {
  return useQuery<RenderJobResponse>({
    queryKey: ['video', 'job', jobId],
    queryFn: () => videoApi.getRenderJob(jobId),
    enabled: !!jobId,
    refetchInterval: (query) => {
      // Poll every 5 seconds if job is not completed
      const data = query.state.data;
      if (data?.job.status === 'queued' || data?.job.status === 'processing') {
        return 5000;
      }
      return false;
    },
  });
}

/**
 * Create render job
 */
export function useCreateRenderJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateRenderJobRequest) => videoApi.createRenderJob(request),
    onSuccess: () => {
      // Invalidate jobs list to refetch
      queryClient.invalidateQueries({ queryKey: ['video', 'jobs'] });
    },
  });
}

