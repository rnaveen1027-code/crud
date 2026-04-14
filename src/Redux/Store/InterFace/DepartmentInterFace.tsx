export interface Operator {
  id: number;
  name: string;
}

export interface Machine {
  machineId: string;
  status: string;
  operators: Operator[];
}

export interface Department {
  id: number;
  name: string;
  machines: Machine[];
}