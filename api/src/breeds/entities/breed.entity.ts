import { Column, Entity, OneToMany } from 'typeorm';
import { Cat } from '../../cats/entities/cat.entity.js';

@Entity({ name: 'breeds' })
export class Breed {
  @Column({ primary: true, generated: true })
  id: number;

  @Column({ length: 70 })
  name: string;

  @OneToMany(() => Cat, (cat: Cat) => cat.breed)
  cats: Cat[];
}
