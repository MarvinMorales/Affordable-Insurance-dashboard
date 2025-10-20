import axios, { AxiosError, AxiosResponse } from "axios";
import config from "../data/configuration.json";


const api = axios.create({
  baseURL: config.rootURL,
  withCredentials: true, // Esto es crucial
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para debug
api.interceptors.request.use(
  (config) => {
    console.log('🔄 Making request to:', config.url);
    console.log('🔐 withCredentials:', config.withCredentials);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('✅ Response received:', response.status);
    return response;
  },
  (error) => {
    console.log('❌ Response error:', error.response?.status);
    return Promise.reject(error);
  }
);

export async function getData<T>(url: string): Promise<T> {
  try {
    const response = await api.get<T>(url, {
      baseURL: config.rootURL,
      withCredentials: true,
    });
    return response.data as T;
  } catch (error) {
    const err = error as AxiosError;
    return err.response?.data as T;
  }
}

export async function postData<T, K>(url: string, data: K): Promise<T> {
  try {
    const response: AxiosResponse<T> = await api.post<T>(url, data, {
      baseURL: config.rootURL,
      withCredentials: true,
    });

    return response.data;
  } catch (error) {
    const err = error as AxiosError;
    return err.response?.data as T;
  }
}
