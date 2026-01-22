import { makeAutoObservable, runInAction } from 'mobx';
import { notificationStore } from './notification.store';
import {
  StudyCase,
  StudyCreationPayload,
  StudyStatus,
  StudyStatusUpdatePayload,
} from '../models/study.model';
import { createStudy, fetchStudies, updateStudyStatus } from '../../infrastructure/api/study.api';

const STATUS_FLOW: Record<StudyStatus, StudyStatus[]> = {
  CREATED: ['WAITING_DOCUMENTS', 'WAITING_PAYMENT', 'REJECTED'],
  WAITING_DOCUMENTS: ['WAITING_PAYMENT', 'REJECTED'],
  WAITING_PAYMENT: ['APPROVED', 'REJECTED'],
  APPROVED: [],
  REJECTED: [],
};

const serializeError = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

class StudyStore {
  private _cases: StudyCase[] = [];
  private _loading: boolean = false;
  private _creating: boolean = false;
  private _transitioning: Record<string, boolean> = {};

  constructor() {
    makeAutoObservable(this);
  }

  get cases(): StudyCase[] {
    return this._cases;
  }

  get loading(): boolean {
    return this._loading;
  }

  get creating(): boolean {
    return this._creating;
  }

  get transitioningIds(): string[] {
    return Object.entries(this._transitioning)
      .filter(([_, loading]) => loading)
      .map(([key]) => key);
  }

  casesByStatus(status: StudyStatus): StudyCase[] {
    return this._cases.filter((study) => study.status === status);
  }

  canMoveToStatus(current: StudyStatus, target: StudyStatus): boolean {
    return STATUS_FLOW[current].includes(target);
  }

  allowedTransitions(current: StudyStatus): StudyStatus[] {
    return [...STATUS_FLOW[current]];
  }

  async fetchAll(): Promise<void> {
    this._loading = true;
    try {
      const studies = await fetchStudies();
      runInAction(() => {
        this._cases = studies;
      });
    } catch (error) {
      notificationStore.error('No se pudieron cargar los estudios', serializeError(error));
    } finally {
      runInAction(() => {
        this._loading = false;
      });
    }
  }

  async create(payload: StudyCreationPayload): Promise<void> {
    this._creating = true;
    try {
      const created = await createStudy(payload);
      runInAction(() => {
        this._cases = [created, ...this._cases];
        notificationStore.success('Solicitud registrada', 'El estudio quedó agendado y listo para seguir.');
      });
    } catch (error) {
      notificationStore.error('No se pudo crear el estudio', serializeError(error));
    } finally {
      runInAction(() => {
        this._creating = false;
      });
    }
  }

  async updateStatus(id: string, payload: StudyStatusUpdatePayload): Promise<void> {
    runInAction(() => {
      this._transitioning[id] = true;
    });
    try {
      const updated = await updateStudyStatus(id, payload);
      runInAction(() => {
        this._cases = this._cases.map((study) => (study.id === id ? updated : study));
        notificationStore.info('Estado actualizado', `El proceso ahora está en ${payload.status}.`);
      });
    } catch (error) {
      notificationStore.error('No se pudo actualizar el estado', serializeError(error));
    } finally {
      runInAction(() => {
        delete this._transitioning[id];
      });
    }
  }
}

export const studyStore = new StudyStore();
