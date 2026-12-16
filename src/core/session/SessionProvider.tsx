import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";
import { keyValueStore } from '@/core/storage';
import { createSessionRepository, type SessionRepository } from "./sessionRepository";
import type { User } from './user';

type SessionContextValue = {
    user: User | null;
    isLoading: boolean;
    signIn: (user: User) => Promise<void>;
    updateUser: (changes: Partial<User>) => Promise<void>;
    signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | null> (null);

const defaultRepository = createSessionRepository(keyValueStore);

type Props = PropsWithChildren<{ repository?: SessionRepository }>;

export function SessionProvider({ children, repository = defaultRepository }: Props) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() =>  {
        repository
        .getUser()
        .then(setUser)
        .finally(() => setIsLoading(false));    
    }, [repository])

    async function signIn(newUser: User) {
        await repository.saveUser(newUser);
        setUser(newUser);
    }

    async function updateUser(changes: Partial<User>) {
        if (!user) return;
        const updated = { ...user, ...changes };
        await repository.saveUser(updated);
        setUser(updated);
    }

    async function signOut() {
        await repository.clearAll();
        setUser(null);
    }

  return (
    <SessionContext.Provider value={{ user, isLoading, signIn, updateUser, signOut }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession must be used inside <SessionProvider>');
  return context;
}