export interface CandlestickData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface KlineResponse {
  openTime: number;
  open: number | string;
  high: number | string;
  low: number | string;
  close: number | string;
}

export interface PriceUpdateResponse {
  symbol: string;
  price: number | string;
  eventTime?: number;
}

export interface ChartTargets {
  open?: number;
  up?: number;
  down?: number;
}

export interface TradingChartProps {
  symbol: string;
  targets?: ChartTargets;
}

export interface UseBinanceChartProps {
  containerId: string;
  symbol: string;
  targets?: ChartTargets;
}
