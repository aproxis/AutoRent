import { createContext, useContext, useState, ReactNode } from 'react';

interface AccountBalanceContextType {
  balance: number;
  addToBalance: (amount: number) => void;
  deductFromBalance: (amount: number) => boolean;
  getBalance: () => number;
}

const AccountBalanceContext = createContext<AccountBalanceContextType | undefined>(undefined);

export function AccountBalanceProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState(0); // Starting balance

  const addToBalance = (amount: number) => {
    setBalance((prev) => prev + amount);
  };

  const deductFromBalance = (amount: number): boolean => {
    if (balance >= amount) {
      setBalance((prev) => prev - amount);
      return true;
    }
    // If not enough balance, deduct what's available
    if (balance > 0) {
      setBalance(0);
      return false; // Indicates partial deduction
    }
    return false;
  };

  const getBalance = () => balance;

  return (
    <AccountBalanceContext.Provider value={{ balance, addToBalance, deductFromBalance, getBalance }}>
      {children}
    </AccountBalanceContext.Provider>
  );
}

export function useAccountBalance() {
  const context = useContext(AccountBalanceContext);
  if (context === undefined) {
    throw new Error('useAccountBalance must be used within an AccountBalanceProvider');
  }
  return context;
}
