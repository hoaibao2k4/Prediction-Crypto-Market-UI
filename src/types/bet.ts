export type BetPrediction = 'UP' | 'DOWN';
export type BetStatus = 'PENDING' | 'WIN' | 'LOSE' | 'TIE';

export interface BetRequest {
  roundId: number;
  prediction: BetPrediction;
}

export interface BetResponse {
  id: number;
  roundId: number;
  pairSymbol: string;
  prediction: BetPrediction;
  status: BetStatus;
  createdAt: string;
}
