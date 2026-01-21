import { createContext, useContext, useState } from "react";
import { Contract, ContractStatus, Blueprint } from "../models/types";
import { blueprints as initialBlueprints } from "../data/mockData";

interface ContextType {
  blueprints: Blueprint[];
  contracts: Contract[];
  createContract: (bp: Blueprint) => void;
  updateStatus: (id: string, status: ContractStatus) => void;
}

const ContractContext = createContext<ContextType>(null!);

export const ContractProvider = ({ children }: { children: React.ReactNode }) => {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [blueprints] = useState(initialBlueprints);

  const createContract = (bp: Blueprint) => {
    setContracts([
      ...contracts,
      {
        id: Date.now().toString(),
        name: `${bp.name} Contract`,
        blueprintName: bp.name,
        fields: bp.fields,
        status: "CREATED",
        createdAt: new Date().toLocaleDateString()
      }
    ]);
  };

  const updateStatus = (id: string, status: ContractStatus) => {
    setContracts(
      contracts.map(c => (c.id === id ? { ...c, status } : c))
    );
  };

  return (
    <ContractContext.Provider value={{ blueprints, contracts, createContract, updateStatus }}>
      {children}
    </ContractContext.Provider>
  );
};

export const useContract = () => useContext(ContractContext);
