import {fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BASE_URL} from '../baseUrl';
import type {BaseQueryFn} from '@reduxjs/toolkit/query';

export const baseQuery: BaseQueryFn = async (args, api, extraOptions) => {
  const baseResult = await fetchBaseQuery({
    baseUrl: BASE_URL,

    prepareHeaders: headers => {
      // By default, if we have a token in the store, let's use that for authenticated requests
      // let token = getAuthToken();
      // if (token) {
      //   headers.set('authtoken', token);
      // }
      return headers;
    },
  })(args, api, extraOptions);
  if (baseResult.meta?.response?.status === 401) {
    //write logic to logo-orangeut user if token expires
  }

  return baseResult;
};
