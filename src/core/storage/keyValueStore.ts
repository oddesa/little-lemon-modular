import Storage from 'expo-sqlite/kv-store'

export interface KeyValueStore {
    get<T>(key: string): Promise<T | null>;
    set<T>(key: string, value: T): Promise<void>;
    remove(key: string): Promise<void>;
    clear(): Promise<void>;
}

export const keyValueStore: KeyValueStore = {
    async get<T>(key: string) {
        const raw = await Storage.getItem(key);
        return raw === null ? null : (JSON.parse(raw) as T);
    }, 
    async set<T>(key: string, value: T) {
        await Storage.setItem(key, JSON.stringify(value));
    },

    async remove(key: string) {
        await Storage.removeItem(key);
    },

    async clear() {
        await Storage.clear();
    },
}