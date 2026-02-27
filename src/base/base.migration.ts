import { TableColumnOptions } from 'typeorm';

export const baseColumns: TableColumnOptions[] = [
    {
        name: 'id',
        type: 'bigint',
        isPrimary: true,
        isNullable: false,
        generationStrategy: 'increment',
        comment: 'ID',

        isGenerated: true,
    },
    { name: 'created_at', type: 'TIMESTAMP', isNullable: true, default: 'now()', comment: 'Ngày tạo' },
    {
        name: 'updated_at',
        type: 'TIMESTAMP',
        isNullable: true,
        default: 'now()',
        onUpdate: 'now()',
        comment: 'Ngày sửa',
    },
    { name: 'deleted_at', type: 'TIMESTAMP', isNullable: true, default: null, comment: 'Ngày xoá' },
    { name: 'created_by', type: 'bigint', isNullable: true, default: null, comment: 'Người tạo' },
    { name: 'updated_by', type: 'bigint', isNullable: true, default: null, comment: 'Người sửa' },
    { name: 'deleted_by', type: 'bigint', isNullable: true, default: null, comment: 'Người xoá' },
];
