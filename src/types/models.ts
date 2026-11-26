export type Client = {
  id: number;
  name: string;
  phone: string;
  email: string;
};

export type ClientSummary = Client & {
  salsesCount: number;
  totalSalesAmount: number;
};

export type Sale = {
  id: number;
  client_id: number;
  amount: number;
  date: string;
};

export type ChartPoint = {
  label: string;
  value: number;
};

export type DashboardStats = {
  clientCount: number;
  saleCount: number;
  revenue: number;
  monthlySales: ChartPoint[];
};

type ClientTotals = {
  [clientId: number]: number;
};
