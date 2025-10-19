import { configureStore } from '@reduxjs/toolkit'
import { marketNewsApi } from './services/marketNewsApi';

export const store = configureStore({
    reducer: {
        [marketNewsApi.reducerPath]: marketNewsApi.reducer,
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware().concat(
            marketNewsApi.middleware,
        ),
});


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch