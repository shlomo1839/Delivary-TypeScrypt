import { Delivery } from './delivary.js';
import { Courier } from './courier.js';
import { DeliveryStatus } from './types.js';

export class DeliverySystem {
    deliveries: Delivery[] = [];
    couriers: Courier[] = [];

    addCourier(courier: Courier): void {
        this.couriers.push(courier);
    }

    addDelivery(delivery: Delivery): void {
        this.deliveries.push(delivery);
    }

    getActiveDeliveries(): Delivery[] {
        return this.deliveries.filter(d => 
            d.status === DeliveryStatus.PENDING || 
            d.status === DeliveryStatus.IN_PROGRESS
        );
    }

    getAvailableCouriers(): Courier[] {
        return this.couriers.filter(c => c.isAvailable);
    }

    getTotalIncome(): number {
        let total = 0;
        this.deliveries.forEach(d => {
            if (d.status === DeliveryStatus.DELIVERED) {
                total += d.calculatePrice();
            }
        });
        return total;
    }
}