import { CustomerInfo } from "./customerinfo.type";
import { faker, Faker } from "@faker-js/faker";

export function createFakeCustomerData(): CustomerInfo{
    return{
    title: 'Mr. ',
    firstName: faker.person.firstName(),
    lastName: faker.person.fullName(),
    emailAddress: faker.internet.email(),
    password: 'QueQUE123!',
    day: '11',
    month: '11',
    year: '2015'
    }
}