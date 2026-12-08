import { createContext, ReactNode, useContext, useState } from 'react';

type CounterContextType = {
    getCounter: (key: string) => number | null;
    setCounter: (key: string, value: number) => void;
};

interface Counters {
    [key: string]: number;
}
const counterContext = createContext<CounterContextType | undefined>(undefined);

export function CounterProvider({ children }: { children: ReactNode }) {
    const [counters, setCounters] = useState<Counters>({});

    return <counterContext.Provider value={{
        getCounter: (key: string) => counters[key] ?? null,
        setCounter: (key: string, value: number) => setCounters(prev => ({ ...prev, [key]: value })),
    }}> {children} </counterContext.Provider>;

}

export function useCounter(): CounterContextType {
    const context = useContext(counterContext);
    if (!context) {
        throw new Error('useCounter must be used within a CounterProvider');
    }
    return context;
}