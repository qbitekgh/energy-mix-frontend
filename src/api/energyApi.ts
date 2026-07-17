import axios from 'axios';
import type { EnergyMixResponse, OptimalWindowResponse } from '../types/energy';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60s - Render free tier "usypia" backend, pierwsze zapytanie może być wolne
});

export async function fetchEnergyMix(): Promise<EnergyMixResponse> {
  const response = await apiClient.get<EnergyMixResponse>('/energy-mix');
  return response.data;
}

export async function fetchOptimalWindow(hours: number): Promise<OptimalWindowResponse> {
  const response = await apiClient.get<OptimalWindowResponse>('/optimal-window', {
    params: { hours },
  });
  return response.data;
}