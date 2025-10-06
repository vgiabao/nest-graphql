import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Drink } from './entities/drink.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DrinkService {
  constructor(
    @InjectRepository(Drink)
    private readonly drinkRepository: Repository<Drink>,
  ) {}

  async findAll(): Promise<Drink[]> {
    const drinks = await this.drinkRepository.find();
    console.log('drinks', drinks);
    return drinks;
  }

  async create(name: string): Promise<Drink> {
    const drink = this.drinkRepository.create({
      name,
      type: 'Tea', // Explicitly set as Tea since this is for tea creation
    });
    return this.drinkRepository.save(drink);
  }
}
