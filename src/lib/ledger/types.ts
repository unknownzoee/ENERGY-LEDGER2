export interface Customer {
  id: string;
  name: string;
  meterId: string;
  tariff: string;
}

export interface EnergyRecord {
  id: string;
  meterId: string;
  customerId: string;
  /** Recording period, format YYYY-MM */
  period: string;
  kwh: number;
  /** ISO timestamp when the reading was recorded */
  recordedAt: string;
  verificationCode: string;
}

export interface Block {
  index: number;
  timestamp: string;
  data: EnergyRecord;
  previousHash: string;
  hash: string;
  /** Present when the data was altered in the demo tamper simulation */
  tamperedOriginalKwh?: number;
}

export interface BlockCheck {
  /** Recomputed hash equals the stored hash */
  hashOk: boolean;
  /** previousHash equals the stored hash of the previous block */
  linkOk: boolean;
  recomputedHash: string;
}

export type IntegrityStatus = "valid" | "invalid";
