import { type Person } from './types.js'

export class Courier implements Person {
    id: number;
    name: string;
    phone: string;
    vehicleType: "bike" | "car" | "scooter";
    isAvailable: boolean;

    constructor(id: number, name: string, phone: string, vehicleType: "bike" | "car" | "scooter") {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.vehicleType = vehicleType;
        this.isAvailable = true;
    }

    // too func VOID
    assignDelivery(): void {
        this.isAvailable = false;
    }

    finishDelivery(): void {
        this.isAvailable = true;
    }
}