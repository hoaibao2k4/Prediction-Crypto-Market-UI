export type RoundStatus = 'VOTING' | 'LOCKED' | 'SETTLED' | 'CANCELLED';

export interface RoundResponse {
  id: number;
  symbol: string;
  openPrice: number;
  targetUp: number;
  targetDown: number;
  status: RoundStatus;
  createdAt: string; // ISO String from Backend
  serverTime?: number;
}
