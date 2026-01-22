import { makeAutoObservable, runInAction } from 'mobx';
import {
  StudyStatus,
  VisualStateConfig,
  STATE_CONFIGS,
  BlockInfo,
} from '../models/visual-state.model';

class VisualStateStore {
  private _currentStatus: StudyStatus = 'CREATED';
  private _asyncStatus: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  private _blocks: BlockInfo[] = [];
  private _lastUpdated: number = Date.now();

  constructor() {
    makeAutoObservable(this);
  }

  get currentStatus(): StudyStatus {
    return this._currentStatus;
  }

  get config(): VisualStateConfig {
    return STATE_CONFIGS[this._currentStatus];
  }

  get asyncStatus(): 'idle' | 'loading' | 'success' | 'error' {
    return this._asyncStatus;
  }

  get blocks(): BlockInfo[] {
    return this._blocks;
  }

  get isBlocked(): boolean {
    return this._blocks.length > 0;
  }

  get lastUpdated(): number {
    return this._lastUpdated;
  }

  setStatus(status: StudyStatus): void {
    this._currentStatus = status;
    this._lastUpdated = Date.now();
    this._asyncStatus = 'idle';
    this._blocks = STATE_CONFIGS[status].blocks || [];
  }

  setAsyncStatus(status: 'idle' | 'loading' | 'success' | 'error'): void {
    this._asyncStatus = status;
  }

  addBlock(block: BlockInfo): void {
    if (!this._blocks.find((b) => b.type === block.type)) {
      this._blocks.push(block);
    }
  }

  removeBlock(type: BlockInfo['type']): void {
    this._blocks = this._blocks.filter((b) => b.type !== type);
  }

  clearBlocks(): void {
    this._blocks = [];
  }

  retryBlock(type: BlockInfo['type']): void {
    const block = this._blocks.find((b) => b.type === type);
    if (block && block.retryable) {
      this._asyncStatus = 'loading';
      setTimeout(() => {
        runInAction(() => {
          this._asyncStatus = 'success';
          this.removeBlock(type);
        });
      }, 1500);
    }
  }

  reset(): void {
    this._currentStatus = 'CREATED';
    this._asyncStatus = 'idle';
    this._blocks = [];
    this._lastUpdated = Date.now();
  }
}

export const visualStateStore = new VisualStateStore();
