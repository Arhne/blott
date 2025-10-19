interface ApiResponse<T> {
  data: T;
  message: string;
}

interface PaginatedResponse<T> {
  message: string;
  data: T;
  pagination: {
    perPage: number;
    currentPage: number;
    totalPages: number;
    totalDocumentCount: number;
  };
}
