import { Step } from "./interfaces";
export declare class StepDown {
    private storage;
    constructor();
    get store(): Record<string, Step>;
    set(key: string, objective: Omit<Step, "store">): Promise<{
        status: boolean;
        message?: string;
    }>;
    clear(): Promise<boolean>;
    remove(key: string): Promise<{
        status: boolean;
        message?: string;
    }>;
    updateTopic(key: string, new_topic: string): Promise<{
        status: boolean;
        message?: string;
    }>;
    updateTag(key: string, new_tag: string): Promise<{
        status: boolean;
        message?: string;
    }>;
    updateKeyStore(key: string, new_store: Record<string, any> | Array<any>): Promise<{
        status: boolean;
        message?: string;
    }>;
}
