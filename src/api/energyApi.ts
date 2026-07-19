import axios from 'axios';
import type { EnergyMixResponse, OptimalWindowResponse } from '../types/energy';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 90000, // 90s - Render free tier "usypia" backend, pierwsze zapytanie bywa wolne
});

// Retry tylko przy timeout (ECONNABORTED) - pierwsza próba zwykle "budzi" uśpiony backend
// na darmowym planie Render, druga trafia już na aktywną instancję. Inne błędy (400, 404)
// nie są retry'owane, bo ponowna próba nic by w nich nie zmieniła.
async function requestWithRetry<T>(request: () => Promise<T>): Promise<T> {
  try {
    return await request();
  } catch (err) {
    const isTimeout = axios.isAxiosError(err) && err.code === 'ECONNABORTED';
    if (!isTimeout) {
      throw err;
    }
    return await request();
  }
}

export async function fetchEnergyMix(): Promise<EnergyMixResponse> {
  return requestWithRetry(async () => {
    const response = await apiClient.get<EnergyMixResponse>('/energy-mix');
    return response.data;
  });
}

export async function fetchOptimalWindow(hours: number): Promise<OptimalWindowResponse> {
  return requestWithRetry(async () => {
    const response = await apiClient.get<OptimalWindowResponse>('/optimal-window', {
      params: { hours },
    });
    return response.data;
  });
}