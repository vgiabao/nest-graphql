import {
  MinLength,
  IsNotEmpty,
  IsArray,
  ArrayMinSize,
  IsOptional,
} from 'class-validator';
import * as GraphQLTypes from '../../graphql-types';

export class CreateCoffeeInput extends GraphQLTypes.CreateCoffeeInput {
  @MinLength(3)
  declare name: string;

  @IsNotEmpty()
  declare brand: string;

  @IsArray()
  @ArrayMinSize(1)
  declare flavors: string[];

  @IsOptional()
  declare coffeeType: GraphQLTypes.CoffeeType;
}
