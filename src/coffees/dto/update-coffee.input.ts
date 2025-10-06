import * as GraphQLTypes from '../../graphql-types';
import {
  IsOptional,
  MinLength,
  IsNotEmpty,
  IsArray,
  ArrayMinSize,
} from 'class-validator';

export class UpdateCoffeeInput extends GraphQLTypes.UpdateCoffeeInput {
  @IsOptional()
  @MinLength(3)
  declare name: string;

  @IsOptional()
  @IsNotEmpty()
  declare brand: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  declare flavors: string[];
}
