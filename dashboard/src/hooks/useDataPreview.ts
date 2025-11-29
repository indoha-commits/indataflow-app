import { useState, useEffect } from "react";

interface SchemaResponse {
  schema: string[];
}

interface PaginationInfo {
  page: number;
  limit: number;
  total_rows: number;
  total_pages: number;
  has_next_page: boolean;
  has_prev_page: boolean;
}

interface PreviewResponse {
  schema: string[];
  rows: Record<string, any>[];
  pagination: PaginationInfo;
}

interface StatsResponse {
  row_count: number;
  column_count: number;
  file_size: number;
  sample_values: Record<string, any>;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export function useSchema(uploadId: string | null) {
  const [schema, setSchema] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uploadId) {
      setSchema([]);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/api/uploads/${uploadId}/schema`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch schema: ${res.statusText}`);
        }
        return res.json() as Promise<ApiResponse<SchemaResponse>>;
      })
      .then((response) => {
        if (response.success) {
          setSchema(response.data.schema);
        } else {
          throw new Error("Invalid response format");
        }
      })
      .catch((err) => {
        setError(err.message);
        setSchema([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [uploadId]);

  return { schema, loading, error };
}

export function usePreview(uploadId: string | null, page: number, limit: number) {
  const [data, setData] = useState<PreviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uploadId) {
      setData(null);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/api/uploads/${uploadId}/preview?page=${page}&limit=${limit}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch preview: ${res.statusText}`);
        }
        return res.json() as Promise<ApiResponse<PreviewResponse>>;
      })
      .then((response) => {
        if (response.success) {
          setData(response.data);
        } else {
          throw new Error("Invalid response format");
        }
      })
      .catch((err) => {
        setError(err.message);
        setData(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [uploadId, page, limit]);

  const nextPage = () => {
    if (data?.pagination.has_next_page) {
      // This will be handled by parent component changing page state
    }
  };

  const prevPage = () => {
    if (data?.pagination.has_prev_page) {
      // This will be handled by parent component changing page state
    }
  };

  return { data, loading, error, nextPage, prevPage };
}

export function useStats(uploadId: string | null) {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uploadId) {
      setStats(null);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/api/uploads/${uploadId}/stats`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch stats: ${res.statusText}`);
        }
        return res.json() as Promise<ApiResponse<StatsResponse>>;
      })
      .then((response) => {
        if (response.success) {
          setStats(response.data);
        } else {
          throw new Error("Invalid response format");
        }
      })
      .catch((err) => {
        setError(err.message);
        setStats(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [uploadId]);

  return { stats, loading, error };
}

