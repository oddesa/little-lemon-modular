import type { KeyValueStore } from '@/core/storage';
import type { User } from './user';

const USER_KEY = 'session.user';

export function createSessionRepository(store: KeyValueStore) {
    return {
        getUser: () => store.get<User>(USER_KEY),
        saveUser: (user: User) => store.set(USER_KEY, user),
        clearAll: () => store.clear(),
    };
}

export type SessionRepository = ReturnType<typeof createSessionRepository>; 