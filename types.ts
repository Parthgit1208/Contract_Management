export type FieldType = "text" | "date" | "checkbox" | "signature";

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  position: { x: number; y: number };
  value?: any;
}

export type ContractStatus =
  | "CREATED"
  | "APPROVED"
  | "SENT"
  | "SIGNED"
  | "LOCKED"
  | "REVOKED";

export interface Blueprint {
  id: string;
  name: string;
  fields: Field[];
}

export interface Contract {
  id: string;
  name: string;
  blueprintName: string;
  fields: Field[];
  status: ContractStatus;
  createdAt: string;
}
