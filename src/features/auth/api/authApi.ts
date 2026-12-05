import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { AuthUser } from '../types';

export type LoginRequest = {
  username: string;
  password: string;
  expiresInMins?: number;
};

export type LoginApiResponse = AuthUser & {
  accessToken?: string;
  token?: string;
  refreshToken?: string;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

export type RegisterApiResponse = AuthUser & {
  id: number;
};

export const DUMMYJSON_BASE_URL = 'https://dummyjson.com';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: DUMMYJSON_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  }),
  endpoints: builder => ({
    login: builder.mutation<LoginApiResponse, LoginRequest>({
      query: credentials => ({
        url: '/auth/login',
        method: 'POST',
        body: {
          username: credentials.username,
          password: credentials.password,
          expiresInMins: credentials.expiresInMins ?? 60,
        },
      }),
    }),
    register: builder.mutation<RegisterApiResponse, RegisterRequest>({
      query: payload => ({
        url: '/users/add',
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;

export async function fetchCurrentUserWithToken(
  accessToken: string,
): Promise<{ user: AuthUser } | { unauthorized: true } | { networkError: true }> {
  try {
    const response = await fetch(`${DUMMYJSON_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.status === 401 || response.status === 403) {
      return { unauthorized: true };
    }

    if (!response.ok) {
      return { networkError: true };
    }

    const data = (await response.json()) as AuthUser;
    return {
      user: {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        image: data.image,
      },
    };
  } catch {
    return { networkError: true };
  }
}
