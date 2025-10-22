
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';
import { StatusEnum } from '../to-do.status.enum';
import { BaseEntity } from './base.entity';
@Entity('todos')
export class ToDoEntity extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar' })
    
    name: string;

    @Column({ type: 'text' })
   
    description: string;

 

    @Column({ type: 'enum', enum: StatusEnum, default: StatusEnum.actif })
    status: StatusEnum;  
    @Column({ type: 'text' })
    userId: string;
}
