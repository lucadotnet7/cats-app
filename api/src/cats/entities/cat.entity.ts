import { Column, DeleteDateColumn, Entity, ManyToOne } from 'typeorm';
import { Breed } from '../../breeds/entities/breed.entity.js';

@Entity({ name: 'cats' })
export class Cat {
  @Column({ primary: true, generated: true })
  id: number;

  @Column()
  name: string;

  @Column()
  age: number;

  @DeleteDateColumn()
  deleteDate: Date;

  @ManyToOne(() => Breed, (breed: Breed) => breed.id, {
    //cascade: true,
    eager: true, // para que traiga las razas al hacer un findOne
  })
  breed: Breed;
}
