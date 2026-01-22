/**
 * Pin Storage Module
 * Handles CRUD operations for pins using chrome.storage.local
 */

import { Pin, PinStore, STORAGE_VERSION, getNormalizedUrl } from './types';

const STORAGE_KEY = 'page_pins_data';

/**
 * Get the storage data, initializing if needed
 */
async function getStorage(): Promise<PinStore> {
    const result = await chrome.storage.local.get(STORAGE_KEY);
    const data = result[STORAGE_KEY] as PinStore | undefined;

    if (!data) {
        return { version: STORAGE_VERSION, pins: {} };
    }

    // Handle version migration if needed
    if (data.version < STORAGE_VERSION) {
        // Future: add migration logic here
        return { ...data, version: STORAGE_VERSION };
    }

    return data;
}

/**
 * Save the storage data
 */
async function saveStorage(store: PinStore): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEY]: store });
}

/**
 * Get all pins for the current URL
 */
export async function getPinsForCurrentUrl(): Promise<Pin[]> {
    const url = getNormalizedUrl();
    const store = await getStorage();
    return store.pins[url] || [];
}

/**
 * Add a new pin for the current URL
 */
export async function addPin(pin: Pin): Promise<void> {
    const url = getNormalizedUrl();
    const store = await getStorage();

    if (!store.pins[url]) {
        store.pins[url] = [];
    }

    store.pins[url].push(pin);
    await saveStorage(store);

    console.log(`[Page Pins] Pin added: ${pin.label} (${pin.id})`);
}

/**
 * Update an existing pin
 */
export async function updatePin(pinId: string, updates: Partial<Pin>): Promise<void> {
    const url = getNormalizedUrl();
    const store = await getStorage();

    const pins = store.pins[url];
    if (!pins) return;

    const index = pins.findIndex(p => p.id === pinId);
    if (index === -1) return;

    store.pins[url][index] = { ...pins[index], ...updates };
    await saveStorage(store);

    console.log(`[Page Pins] Pin updated: ${pinId}`);
}

/**
 * Delete a pin
 */
export async function deletePin(pinId: string): Promise<void> {
    const url = getNormalizedUrl();
    const store = await getStorage();

    const pins = store.pins[url];
    if (!pins) return;

    store.pins[url] = pins.filter(p => p.id !== pinId);

    // Clean up empty URL entries
    if (store.pins[url].length === 0) {
        delete store.pins[url];
    }

    await saveStorage(store);

    console.log(`[Page Pins] Pin deleted: ${pinId}`);
}

/**
 * Get a pin by ID
 */
export async function getPinById(pinId: string): Promise<Pin | undefined> {
    const pins = await getPinsForCurrentUrl();
    return pins.find(p => p.id === pinId);
}
