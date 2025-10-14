import { Args, Mutation, Query, Resolver, Subscription } from '@nestjs/graphql';
import { Logger, ParseIntPipe } from '@nestjs/common';
import { CoffeesService } from './coffees.service';
import * as GraphQLTypes from '../graphql-types';
import { CreateCoffeeInput } from './dto/create-coffee.input';
import { UpdateCoffeeInput } from './dto/update-coffee.input';
import { PubSub } from 'graphql-subscriptions';
import { Coffee } from './entities/coffee.entity';

@Resolver()
export class CoffeesResolver {
  private readonly logger = new Logger('CoffeesResolver');
  constructor(
    private readonly coffeesService: CoffeesService,
    private readonly pubSub: PubSub,
  ) {}
  @Query('coffees')
  async findAll(): Promise<GraphQLTypes.Coffee[]> {
    this.logger.log('Fetching all coffees');
    return this.coffeesService.findAll();
  }

  @Query('coffee')
  async findOne(
    @Args('id', ParseIntPipe) id: number,
  ): Promise<GraphQLTypes.Coffee> {
    return this.coffeesService.findOne(id);
  }

  @Mutation('createCoffee')
  async create(
    @Args('createCoffeeInput') createCoffeeInput: CreateCoffeeInput,
  ): Promise<GraphQLTypes.Coffee> {
    console.log(createCoffeeInput);
    return this.coffeesService.create(createCoffeeInput);
  }

  @Mutation('updateCoffee')
  async update(
    @Args('id', ParseIntPipe) id: number,
    @Args('updateCoffeeInput')
    updateCoffeeInput: UpdateCoffeeInput,
  ): Promise<GraphQLTypes.Coffee> {
    return this.coffeesService.update(id, updateCoffeeInput);
  }

  @Mutation('deleteCoffee')
  async remove(
    @Args('deleteCoffeeInput')
    deleteCoffeeInput: GraphQLTypes.DeleteCoffeeInput,
  ) {
    return this.coffeesService.remove(deleteCoffeeInput.id);
  }
  //   check documentation for more details on subscription filters
  @Subscription(() => Coffee)
  coffeeAdded() {
    console.log('Subscription to coffeeAdded');
    return this.pubSub.asyncIterableIterator('coffeeAdded');
  }
}
