export interface IUser {
  _id: string;
  name: string;
  lastname: string;
  email: string;
  isAdmin: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IAccount {
  _id: string;
  user: string | { _id: string; name: string; lastname: string };
  name: string;
  cvu: string;
  alias: string;
  balance: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface IMovementAccountRef {
  _id: string;
  alias: string;
  cvu: string;
  name?: string;
}

export interface IMovement {
  _id: string;
  type: "deposit" | "transfer";
  account: string | IMovementAccountRef;
  amount: number;
  transferId?: string | null;
  counterpartAccount?: IMovementAccountRef | null;
  balanceBefore: number;
  balanceAfter: number;
  createdAt: string;
  updatedAt?: string;
}

export interface IPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IApiResponse<T> {
  error?: string;
  details?: string[];
  data?: T;
}
