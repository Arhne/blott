import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from '../../api';
import { generateQueryString } from '@/utils';

const API_KEY = 'crals9pr01qhk4bqotb0crals9pr01qhk4bqotbg';

export const marketNewsApi = createApi({
  reducerPath: 'bankApi',
  baseQuery: baseQuery,
  tagTypes: ['News'],
  endpoints: builder => ({
    getMarketNews: builder.query<INews[], void>({
      query: () => ({
        url: `api/v1/news?${generateQueryString({ category: 'general', token: API_KEY })}`,
        method: 'GET',
      }),
      providesTags: ['News'],
    }),
  }),
});

export const {
  useGetMarketNewsQuery,
} = marketNewsApi;
