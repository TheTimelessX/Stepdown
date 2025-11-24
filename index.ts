import { Step } from "./interfaces";

export class StepDown {
    private storage: Record<string, Step>;

    constructor(){
        this.storage = {};
    }

    get store(): Record<string, Step> {
        return this.storage;
    }

    async set(key: string, objective: Omit<Step, "store">): Promise<{ status: boolean, message?: string }> {
        return new Promise((resolve, reject) => {
            if (Object.keys(this.storage).includes(key)){
                delete this.storage[key];
            }

            if (objective.store_type === "array"){
                this.storage[key] = { ...objective, store: [] };
            } else if (objective.store_type === "record"){
                this.storage[key] = { ...objective, store: {} };
            } else {
                return resolve({ status: false, message: "invalid store type" });
            }

            return resolve({ status: true });
        })
    }

    async clear(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            this.storage = {};
            resolve(true);
        })
    }

    async remove(key: string): Promise<{ status: boolean, message?: string }> {
        return new Promise((resolve, reject) => {
            if (!Object.keys(this.storage).includes(key)){
                return resolve({ status: false, message: "key not found" });
            }

            delete this.storage[key];
            return resolve({ status: true });
        })
    }

    async updateTopic(key: string, new_topic: string): Promise<{ status: boolean, message?: string }> {
        return new Promise((resolve, reject) => {
            if (!Object.keys(this.storage).includes(key)){
                return resolve({ status: false, message: "key not found" });
            }

            this.storage[key]!.topic = new_topic;

            return resolve({ status: true });
        })
    }

    async updateTag(key: string, new_tag: string): Promise<{ status: boolean, message?: string }> {
        return new Promise((resolve, reject) => {
            if (!Object.keys(this.storage).includes(key)){
                return resolve({ status: false, message: "key not found" });
            }

            this.storage[key]!.tag = new_tag;

            return resolve({ status: true });
        })
    }

    async updateKeyStore(key: string, new_store: Record<string, any> | Array<any>): Promise<{ status: boolean, message?: string }> {
        return new Promise((resolve, reject) => {
            if (!Object.keys(this.storage).includes(key)){
                return resolve({ status: false, message: "key not found" });
            }

            const found_key = this.storage[key]!;

            if (Array.isArray(new_store) && !Array.isArray(found_key.store)){
                return resolve({ status: false, message: `store type does not match, store type is need to be ${(typeof found_key.store) === "object" ? "record" : typeof found_key.store}` });
            } else {
                found_key.store = new_store;
            }
        })
    }
}
