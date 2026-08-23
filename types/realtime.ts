// Strict type for financial assets streamed across the app
export interface FinancialAsset {
  ticker: string;
  name: string;
  price: number;
  changePercent: number;
  volume: string;
}

// Discriminator types for WebSocket events
export type RealTimePayloadType = 'CURSOR_MOVE' | 'PORTFOLIO_UPDATE' | 'WORKSPACE_SYNC';

export interface BaseMessage {
  type: RealTimePayloadType;
  userId: string;
  timestamp: number;
}

export interface CursorMoveMessage extends BaseMessage {
  type: 'CURSOR_MOVE';
  payload: {
    x: number;
    y: number;
    activeElementId?: string;
  };
}

export interface PortfolioUpdateMessage extends BaseMessage {
  type: 'PORTFOLIO_UPDATE';
  payload: {
    portfolioId: string;
    updatedAssets: FinancialAsset[];
  };
}

export type RealTimeSocketEvent = CursorMoveMessage | PortfolioUpdateMessage;