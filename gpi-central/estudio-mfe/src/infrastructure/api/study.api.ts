import axios from 'axios';
import {
  StudyCase,
  StudyCreationPayload,
  StudyStatusUpdatePayload,
} from '../../domain/models/study.model';

const API_BASE_URL =
  (import.meta.env.VITE_STUDY_API_URL as string | undefined)?.replace(/\/$/, '') ??
  'http://localhost:8000';

const client = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 6000,
});

export const fetchStudies = async (): Promise<StudyCase[]> => {
  const response = await client.get<StudyCase[]>('/studies');
  return response.data;
};

export const createStudy = async (payload: StudyCreationPayload): Promise<StudyCase> => {
  const response = await client.post<StudyCase>('/studies', payload);
  return response.data;
};

export const updateStudyStatus = async (
  id: string,
  payload: StudyStatusUpdatePayload
): Promise<StudyCase> => {
  const response = await client.patch<StudyCase>(`/studies/${id}/status`, payload);
  return response.data;
};
