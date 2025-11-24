export interface Step {
    topic: string;
    tag: string;
    store: Record<string, any> | Array<any>;
    store_type: "record" | "array";
}
