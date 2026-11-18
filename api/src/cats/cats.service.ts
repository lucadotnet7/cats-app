import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { UpdateCatDto } from './dto/update-cat.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Cat } from './entities/cat.entity.js';
import { QueryFailedError, Repository, UpdateResult } from 'typeorm';
import { Breed } from '../breeds/entities/breed.entity.js';
import { BreedsService } from '../breeds/breeds.service.js';

@Injectable()
export class CatsService {
  constructor(
    @InjectRepository(Cat) private readonly repository: Repository<Cat>,
    private readonly breedsService: BreedsService,
  ) {}

  async create(createCatDto: CreateCatDto): Promise<Cat> {
    const breed = await this.breedsService.findOne(createCatDto.breedId);

    if (!breed) throw new BadRequestException('La raza no existe.');

    const cat = this.repository.create({ ...createCatDto, breed });

    try {
      return await this.repository.save(cat);
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const driverError = error.driverError as {
          code?: string;
          detail?: string;
        };
        throw new InternalServerErrorException(driverError);
      }
      throw error;
    }
  }

  async findAll(): Promise<Cat[]> {
    return await this.repository.find();
  }

  async findOne(id: number): Promise<Cat | null> {
    return await this.repository.findOneBy({ id });
  }

  async update(id: number, updateCatDto: UpdateCatDto): Promise<UpdateResult> {
    return await this.repository.update({ id }, updateCatDto);
  }

  async remove(id: number): Promise<UpdateResult> {
    // Se le pasa el id
    return await this.repository.softDelete({ id });
    // Se le pasa la instancia
    // return await this.repository.softRemove({id});
  }
}
