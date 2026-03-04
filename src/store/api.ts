import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Tariff {
    id: string;
    period: string;
    price: number;
    full_price: number;
    is_best: boolean;
    text: string;
}

export const tariffApi = createApi({
    reducerPath: 'tariffApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://t-core.fit-hub.pro/Test/' }),
    endpoints: (builder) => ({
        getTariffs: builder.query<Tariff[], void>({
            query: () => 'GetTariffs',
        }),
    }),
});

export const { useGetTariffsQuery } = tariffApi;
