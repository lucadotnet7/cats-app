import { Column, DeleteDateColumn, Entity } from 'typeorm';

@Entity({ name: 'cats' })
export class Cat {
  @Column({ primary: true, generated: true })
  id: number;

  @Column()
  name: string;

  @Column()
  age: number;

  @Column({ nullable: true })
  breed: string;

  @DeleteDateColumn()
  deleteDate: Date;
}
