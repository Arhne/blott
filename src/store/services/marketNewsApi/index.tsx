import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from '../../api';
import { generateQueryString } from '@/utils';

const API_KEY = 'crals9pr01qhk4bqotb0crals9pr01qhk4bqotbg';

export const marketNewsApi = createApi({
  reducerPath: 'bankApi',
  baseQuery: baseQuery,
  tagTypes: ['News'],
  endpoints: builder => ({
    getCompanyNews: builder.query<ApiResponse<INews[]>, void>({
      query: () => ({
        url: `api/v1/company-news?${generateQueryString({ symbol: 'AAPL', from: '2025-05-15', to: '2025-06-20', token: API_KEY })}`,
        method: 'GET',
      }),
      providesTags: ['News'],
    }),
  }),
});

export const {
  useGetCompanyNewsQuery,
} = marketNewsApi;
