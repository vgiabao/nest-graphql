import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import * as GraphQLTypes from '../../graphql-types';

@Entity()
export class Drink implements GraphQLTypes.Drink {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ default: 'Tea' }) // Default to Tea since createDrink creates teas
  type: string;

  
}
