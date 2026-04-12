import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// const API_BASE_URL = 'https://api.freeapi.app';

export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Retry Configuration
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 1000;

// Need to define a custom property on config to track retries.
// Using a type assertion or extending the interface.
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retryCount?: number;
}

apiClient.interceptors.request.use(
  async (config: CustomAxiosRequestConfig) => {
    try {

      const token = await SecureStore.getItemAsync('auth_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }

    } catch (error) {
      console.error('Error fetching token for request interceptor', error);
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const config = error.config as CustomAxiosRequestConfig;

    // Fallback if config is missing
    if (!config) {
      return Promise.reject(error);
    }

    // Initialize retry count
    if (config._retryCount === undefined) {
      config._retryCount = 0;
    }

    // Retry logic for network errors (specifically network timeouts/offline or 5xx)
    if (
      (error.message === 'Network Error' ||
        error.code === 'ECONNABORTED' ||
        (error.response && error.response.status >= 500)) &&
      config._retryCount < MAX_RETRIES
    ) {
      config._retryCount += 1;
      console.warn(`Retrying request... Attempt ${config._retryCount} of ${MAX_RETRIES}`);
      await delay(RETRY_DELAY_MS * config._retryCount);
      return apiClient(config);
    }

    // Attempt token refresh on 401
    // if (error.response?.status === 401 && !config._isRetry) {
    //    // Implement logic to refresh token here.
    // }

    return Promise.reject(error);
  }
);
