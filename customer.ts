import type { Person } from './types.js'

export class Customer implements Person {
    id: number;
    name: string;
    phone: string;
    address: string;

    constructor (id:number, name:string, phone:string, address: string) {
        this.id = id,
        this.name = name,
        this.phone = phone;
        this.address = address
    }
}

// let c1 = new Customer(12, "Ben", "0584552309", "Itzchak Nafcha")
// console.log(c1)