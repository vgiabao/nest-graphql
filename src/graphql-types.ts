
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export enum CoffeeType {
    ESPRESSO = "ESPRESSO",
    LATTE = "LATTE",
    CAPPUCCINO = "CAPPUCCINO",
    AMERICANO = "AMERICANO",
    MOCHA = "MOCHA",
    ARABICA = "ARABICA"
}

export class CreateCoffeeInput {
    name: string;
    brand: string;
    flavors: string[];
    coffeeType?: Nullable<CoffeeType>;
}

export class UpdateCoffeeInput {
    name?: Nullable<string>;
    brand?: Nullable<string>;
    flavors?: Nullable<string[]>;
}

export class DeleteCoffeeInput {
    id: number;
}

export interface Drink {
    name: string;
}

export class Tea implements Drink {
    id: number;
    name: string;
}

export class Coffee implements Drink {
    id: number;
    name: string;
    brand: string;
    flavors?: Nullable<Flavor[]>;
    createdAt?: Nullable<Date>;
    coffeeType?: Nullable<CoffeeType>;
}

export class Flavor {
    id: number;
    name: string;
}

export abstract class IQuery {
    coffees: Coffee[];
    coffee?: Coffee;
    drinks: DrinkResult[];
}

export abstract class IMutation {
    createCoffee?: Coffee;
    updateCoffee?: Coffee;
    deleteCoffee?: Coffee;
    createDrink?: DrinkResult;
}

export abstract class ISubscription {
    coffeeAdded: Coffee;
}

export type DrinkResult = Tea | Coffee;
type Nullable<T> = T | null;
