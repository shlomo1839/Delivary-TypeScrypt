import { DeliveryStatus } from './types.js'
import { Customer } from './customer.js';
import { Courier } from './courier.js';

export class Delivery {
    id: number;
    customer: Customer;
    courier: Courier;
    distanceKm: number;
    status: DeliveryStatus;
    basePrice: number;

    constructor(id: number, customer: Customer, courier: Courier, distanceKm: number, basePrice: number) {
        this.id = id;
        this.customer = customer;
        this.courier = courier;
        this.distanceKm = distanceKm;
        this.basePrice = basePrice;
        this.status = DeliveryStatus.PENDING;
    }

    calculatePrice(): number {
        if (this.status === DeliveryStatus.CANCELED) {
            return 0;
        }

        let finalPrice = this.basePrice;

        if (this.distanceKm > 10) {
            finalPrice += this.basePrice * 0.20;
        }

        if (this.courier.vehicleType === "car") {
            finalPrice += this.basePrice * 0.15;
        }

        return finalPrice;
    }

    startDelivery(): void {
        if (!this.courier.isAvailable) {
            console.log(`Error: Courier ${this.courier.name} is not availble!!`);
            return;
        }
        
        this.status = DeliveryStatus.IN_PROGRESS;
        this.courier.assignDelivery();
        console.log(`Delivery ${this.id} started.`);
    }

    completeDelivery(): void {
        if (this.status === DeliveryStatus.CANCELED) return;
        
        this.status = DeliveryStatus.DELIVERED;
        this.courier.finishDelivery();
        console.log(`Delivery ${this.id} completed.`);
    }

    cancelDelivery(): void {
        if (this.status === DeliveryStatus.DELIVERED) {
            console.log("Cannot cancel a delivered item.");
            return;
        }
        this.status = DeliveryStatus.CANCELED;
        this.courier.finishDelivery();
        console.log(`Delivery ${this.id} canceled.`);
    }
}