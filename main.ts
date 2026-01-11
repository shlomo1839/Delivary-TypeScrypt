import { Customer } from './customer.js';
import { Courier } from './courier.js';
import { Delivery } from './delivary.js';
import { DeliverySystem } from './delivarySistem.js';

const system = new DeliverySystem();

const customer1 = new Customer(1, "Dani", "050-111111", "Tel Aviv");
const customer2 = new Customer(2, "Yael", "052-222222", "Haifa");

const courierBike = new Courier(101, "Avi", "054-333333", "bike");
const courierCar = new Courier(102, "Beni", "054-444444", "car");

system.addCourier(courierBike);
system.addCourier(courierCar);

const delivery1 = new Delivery(1001, customer1, courierBike, 5, 50); 
const delivery2 = new Delivery(1002, customer2, courierCar, 15, 100); 
const delivery3 = new Delivery(1003, customer1, courierBike, 2, 40); 

system.addDelivery(delivery1);
system.addDelivery(delivery2);
system.addDelivery(delivery3);

console.log("--- Starting Simulations ---");

delivery1.startDelivery();
delivery1.completeDelivery();

delivery2.startDelivery();

delivery3.cancelDelivery();

console.log("\n--- Active Deliveries ---");
system.getActiveDeliveries().forEach(d => {
    console.log(`ID: ${d.id}, Status: ${d.status}, Courier: ${d.courier.name}`);
});

console.log("\n--- Available Couriers ---");
system.getAvailableCouriers().forEach(c => {
    console.log(`Name: ${c.name}, Type: ${c.vehicleType}`);
});

console.log("\n--- Total Income ---");
console.log(`Total Income: ${system.getTotalIncome()} NIS`);