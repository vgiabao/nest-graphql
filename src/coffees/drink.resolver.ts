import { Resolver, Query, ResolveField, Mutation, Args } from '@nestjs/graphql';
import { DrinkService } from './drink.service';
import * as GraphQLTypes from '../graphql-types';
import { CoffeesService } from './coffees.service';
import { Coffee } from './entities/coffee.entity';

@Resolver('DrinkResult')
export class DrinkResolver {
  constructor(
    private readonly drinkService: DrinkService,
    private readonly coffeeService: CoffeesService,
  ) {}

  @ResolveField()
  __resolveType(value: any): string {
    console.log('Resolving type for:', value);

    // For Coffee entities (from Coffee table) - they have brand field
    if (value instanceof Coffee || value.brand !== undefined) {
      return 'Coffee';
    }

    // For Drink entities (from Drink table) - check the type field
    if (value.type) {
      return value.type; // 'Tea', 'Coffee', etc.
    }

    // Default fallback for drinks from drink table
    return 'Tea';
  }

  @Query('drinks')
  async findAll(): Promise<GraphQLTypes.DrinkResult[]> {
    const coffees = await this.coffeeService.findAll();
    // all teas
    const drinkList = await this.drinkService.findAll();
    return [...coffees, ...drinkList];
  }

  @Mutation('createDrink')
  async create(@Args('name') name: string): Promise<GraphQLTypes.DrinkResult> {
    return this.drinkService.create(name);
  }
}
