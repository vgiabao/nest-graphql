import { Module } from '@nestjs/common';
import { CoffeesResolver } from './coffees.resolver';
import { CoffeesService } from './coffees.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coffee } from './entities/coffee.entity';
import { Flavor } from './entities/flavor.entity';
import { CoffeeFlavorsResolver } from './coffee-flavors.resolver';
import { DrinkService } from './drink.service';
import { Drink } from './entities/drink.entity';
import { DrinkResolver } from './drink.resolver';
import { PubSubModule } from 'src/pub-sub/pub-sub.module';
import { FlavorsByCoffeeLoader } from './data-loader/flavors-by-coffee.loader';

const resolvers = [CoffeesResolver, CoffeeFlavorsResolver, DrinkResolver];
const services = [CoffeesService, DrinkService];
@Module({
  imports: [TypeOrmModule.forFeature([Coffee, Flavor, Drink]), PubSubModule],
  providers: [...services, ...resolvers, FlavorsByCoffeeLoader],
})
export class CoffeesModule {}
