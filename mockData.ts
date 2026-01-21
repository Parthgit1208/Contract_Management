import { Blueprint } from "../models/types";

export const blueprints: Blueprint[] = [
  {
    id: "bp1",
    name: "Employment Agreement",
    fields: [
      { id: "f1", type: "text", label: "Employee Name", position: { x: 0, y: 0 } },
      { id: "f2", type: "date", label: "Start Date", position: { x: 0, y: 0 } },
      { id: "f3", type: "signature", label: "Signature", position: { x: 0, y: 0 } }
    ]
  }
];
