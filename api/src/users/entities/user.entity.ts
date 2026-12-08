import { Column, DeleteDateColumn, Entity } from 'typeorm';
import { ERole } from '../../shared/enums/roles.enum.js';

@Entity({ name: 'users' })
export class User {
  @Column({ primary: true, generated: true })
  id: number;

  @Column()
  name: string;

  @Column({ unique: true, nullable: false })
  email: string;

  @Column()
  password: string;

  @Column({ default: ERole.USER })
  role: ERole;

  @DeleteDateColumn()
  deleteDate: Date;
}
