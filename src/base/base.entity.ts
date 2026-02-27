import { Exclude } from 'class-transformer';
import { Column, CreateDateColumn, DeleteDateColumn, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export abstract class BaseEntity {
    @PrimaryGeneratedColumn('uuid', { name: 'Id', comment: 'id tự sinh' })
    id: string;

    @Exclude()
    @DeleteDateColumn({ name: 'DeletedAt', comment: 'thời gian xóa' })
    deletedAt?: Date;

    @CreateDateColumn({ name: 'CreatedAt', comment: 'thời gian tạo bản ghi' })
    createdAt?: Date;

    @UpdateDateColumn({ name: 'UpdatedAt', comment: 'thời gian cập nhận bản ghi' })
    updatedAt?: Date;

    @Column({ name: 'UpdatedBy', nullable: true, type: 'uuid' })
    updatedBy?: string;

    @Column({ name: 'CreatedBy', nullable: true, type: 'uuid' })
    createdBy?: string;

    @Column({ name: 'DeletedBy', nullable: true, type: 'uuid' })
    deletedBy?: string;
}