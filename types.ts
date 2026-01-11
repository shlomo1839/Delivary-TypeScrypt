export enum DeliveryStatus {
    PENDING = "PENDING",
    IN_PROGRESS = "IN_PROGRESS",
    DELIVERED = "DELIVERED",
    CANCELED = "CANCELED"
}


export interface Person {
    id: number,
    name: string,
    phone: string
}