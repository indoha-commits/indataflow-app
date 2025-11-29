/**
 * Uploads API endpoints
 */

import apiClient, { extractData } from '../api-client';

export interface Upload {
  id: string;
  file_name: string;
  file_url: string;
  file_size: number;
  file_type: string;
  status: 'pending' | 'processed' | 'error';
  records_count: number;
  uploaded_by: string;
  metadata?: Record<string, any>;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

export interface DataPreviewRow {
  [key: string]: any;
}

export interface DataPreviewResponse {
  schema: string[];
  rows: DataPreviewRow[];
  pagination: {
    page: number;
    limit: number;
    total_rows: number;
    next_page: boolean;
  };
}

export interface DataSchemaResponse {
  schema: string[];
  column_count: number;
}

export interface DataStatsResponse {
  row_count: number;
  column_count: number;
  file_size: number;
  sample_values: Record<string, any>;
}

export const uploadsApi = {
  /**
   * Get uploads list
   */
  async getUploads(page: number = 1, limit: number = 20) {
    const response = await apiClient.get<{
      success: boolean;
      data: {
        uploads: Upload[];
        pagination: {
          page: number;
          limit: number;
          total: number;
          total_pages: number;
        };
      };
    }>(`/uploads?page=${page}&limit=${limit}`);
    
    return extractData(response);
  },

  /**
   * Get upload by ID
   */
  async getUpload(uploadId: string): Promise<Upload> {
    const response = await apiClient.get<{
      success: boolean;
      data: Upload;
    }>(`/uploads/${uploadId}`);
    
    return extractData(response);
  },

  /**
   * Upload file
   */
  async uploadFile(file: File): Promise<Upload> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<{
      success: boolean;
      data: Upload;
    }>('/uploads', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return extractData(response);
  },

  /**
   * Delete upload
   */
  async deleteUpload(uploadId: string): Promise<void> {
    await apiClient.delete(`/uploads/${uploadId}`);
  },

  /**
   * Get upload schema
   */
  async getUploadSchema(uploadId: string): Promise<DataSchemaResponse> {
    const response = await apiClient.get<{
      success: boolean;
      data: DataSchemaResponse;
    }>(`/uploads/${uploadId}/schema`);
    
    return extractData(response);
  },

  /**
   * Get upload preview
   */
  async getUploadPreview(
    uploadId: string,
    page: number = 1,
    limit: number = 50
  ): Promise<DataPreviewResponse> {
    const response = await apiClient.get<{
      success: boolean;
      data: DataPreviewResponse;
    }>(`/uploads/${uploadId}/preview?page=${page}&limit=${limit}`);
    
    return extractData(response);
  },

  /**
   * Get upload stats
   */
  async getUploadStats(uploadId: string): Promise<DataStatsResponse> {
    const response = await apiClient.get<{
      success: boolean;
      data: DataStatsResponse;
    }>(`/uploads/${uploadId}/stats`);
    
    return extractData(response);
  },
};

