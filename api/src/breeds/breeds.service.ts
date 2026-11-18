import { Injectable } from '@nestjs/common';
import { CreateBreedDto } from './dto/create-breed.dto.js';
import { UpdateBreedDto } from './dto/update-breed.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Breed } from './entities/breed.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class BreedsService {
  constructor(
    @InjectRepository(Breed)
    private readonly repository: Repository<Breed>,
  ) {}

  async create(createBreedDto: CreateBreedDto) {
    const breed = this.repository.create(createBreedDto);
    return await this.repository.save(breed);
  }

  async findAll() {
    return await this.repository.find();
  }

  async findOne(id: number): Promise<Breed | null> {
    return await this.repository.findOneBy({ id });
  }

  update(id: number, updateBreedDto: UpdateBreedDto) {
    return `This action updates a #${id} breed`;
  }

  remove(id: number) {
    return `This action removes a #${id} breed`;
  }
}
