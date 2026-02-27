import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Exclude, Expose } from "class-transformer";
import {
	AfterLoad,
	BaseEntity, BeforeInsert, BeforeUpdate, Column,
	CreateDateColumn,
	DeepPartial,
	DeleteDateColumn, PrimaryGeneratedColumn,
	UpdateDateColumn
} from "typeorm";
import { IMetadataEntity, ITaxonomyEntity, ITermEntity } from "./interface/taxonomy.interface";
import { StringUtil } from "src/util/string.util";
import { AddCondition, AddType } from "src/config/constant";
@Exclude()
export class BaseIdentityEntity extends BaseEntity {
	@PrimaryGeneratedColumn("uuid", {
		name: "Id",
	})
	@ApiProperty()
	@Expose()
	id: string;

	@CreateDateColumn({
		name: "CreatedAt",
		type: "datetime",
	})
	@ApiHideProperty()
	@Exclude()
	createdAt: Date;

	@UpdateDateColumn({ name: "UpdatedAt", type: "datetime" })
	@ApiHideProperty()
	@Exclude()
	updatedAt: Date;

	@ApiHideProperty()
	@Exclude()
	@DeleteDateColumn({
		name: "DeletedAt",
		type: "datetime",
	})
	deletedAt?: Date;

	@Column({
		name: "CreatedByUserId",
		type: "uniqueidentifier",
		nullable: true,
	})
	createdByUserId?: string;

	@Column({
		name: "UpdatedByUserId",
		type: "uniqueidentifier",
		nullable: true,
	})
	updatedByUserId?: string;
}
export abstract class BaseIdentityMetaEntity
	extends BaseIdentityEntity
	implements IMetadataEntity {
	@Column("nvarchar", {
		length: 255,
		name: "MetaKey",
		nullable: false,
	})
	metaKey: string;

	@Column("ntext", {
		name: "MetaValue",
		nullable: true,
	})
	metaValue: string;

	owner?: any;

	@BeforeInsert()
	@BeforeUpdate()
	formatMetaKey() {

		if (this.metaKey) {
			this.metaKey = StringUtil.xoa_dau(this.metaKey);
		}
	}
}

export class BaseIdentityWithNameEntity extends BaseIdentityEntity {
	@Column("nvarchar", {
		length: 255,
		nullable: false,
		name: "Name",
	})
	@ApiProperty()
	name: string;

	@Column("varchar", {
		length: 255,
		nullable: false,
		name: "Alias",
	})
	@ApiProperty()
	alias: string;

	@BeforeInsert()
	@BeforeUpdate()
	updateAlias() {
		if (this.name) {
			this.alias = StringUtil.xoa_dau(this.name);
		}
	}
}

export abstract class BaseTaxonomiEntity
	extends BaseIdentityEntity
	implements ITaxonomyEntity {
	@Column("ntext", {
		name: "Description",
		nullable: true,
	})
	description?: string;

	@Column("nvarchar", {
		name: "Name",
		length: 255,
		nullable: false,
	})
	name: string;

	@Column("nvarchar", {
		name: "Alias",
		length: 255,
		nullable: false,
		unique: true,
	})
	alias: string;

	@Column("bit", {
		name: "Multiple",
		nullable: false,
		default: true,
	})
	multiple?: boolean;

	@Column("bit", {
		name: "Readonly",
		nullable: false,
		default: false,
	})
	readOnly?: boolean;

	@BeforeInsert()
	updateAlias() {
		this.alias = StringUtil.xoa_dau(this.name).toUpperCase();
	}

	terms: DeepPartial<ITermEntity>[];
}
export abstract class BaseCategoryEntity extends BaseIdentityEntity {
	@Column("int", {
		default: 0,
		nullable: false,
		name: "OrderNumber",
	})
	/**Thứ tự sắp xếp */
	orderNumber: number;

	@Column("ntext", {
		nullable: true,
		name: "Description",
	})
	/**Mô tả về danh mục */
	description?: string;

	@Column("nvarchar", {
		length: 255,
		nullable: false,
		name: "Name",
	})
	@ApiProperty()
	name: string;

	@Column("varchar", {
		length: 255,
		nullable: false,
		name: "Alias",
	})
	@ApiPropertyOptional()
	alias?: string;

	@BeforeUpdate()
	@BeforeInsert()
	updateAlias() {
		this.alias = StringUtil.xoa_dau(this.name).toUpperCase();
	}
}

export abstract class BaseMetaConfigEntity extends BaseIdentityEntity {
	@Column("nvarchar", {
		length: 255,
		name: "MetaName",
		nullable: false,
		unique: true
	})
	metaName: string;

	@Column("nvarchar", {
		length: 255,
		name: "MetaKey",
		nullable: false,
		unique: true
	})
	metaKey: string;

	@Column("simple-enum", {
		nullable: false,
		default: AddType.METADATA,
		enum: AddType,
		enumName: "Type",
		name: "Type",
	})
	type: AddType;

	@Column("simple-enum", {
		nullable: true,
		enum: AddCondition,
		enumName: "Condition",
		name: "Condition",
	})
	cond: AddCondition;

	@Column("ntext", {
		nullable: true,
		name: 'SelectValue'
	})
	selectValues: string;

	@BeforeInsert()
	@BeforeUpdate()
	formatMetaKey() {
		if (this.metaName) {
			this.metaKey = StringUtil.xoa_dau(this.metaName);
		}
	}
}

export class BaseEmbeddedEntity {
	@Column('uniqueidentifier', {
		nullable: true,
		name: 'Id',
	})
	@ApiProperty({
		nullable: false,
	})
	id: string;

	@Column('nvarchar', {
		length: 100,
		nullable: true,
		name: 'Name',
	})
	@ApiProperty({
		nullable: false,
	})
	name: string;

	@Column('nvarchar', {
		length: 100,
		nullable: true,
		name: 'Code',
	})
	@ApiProperty({
		nullable: true,
	})
	code?: string;

	@Column('nvarchar', {
		length: 50,
		name: 'ErpName',
		nullable: true,
	})
	@ApiProperty({
		nullable: true,
	})
	erpName?: string;

	@Column('nvarchar', {
		length: 20,
		name: 'ErpId',
		nullable: true,
	})
	@ApiProperty({
		nullable: true,
	})
	erpId?: string;
}

export class EmbeddedBaseEntity {
	@Column('nvarchar', {
		length: 255,
		nullable: true,
		name: 'Name',
	})
	@ApiProperty()
	name?: string;

	@Column('nvarchar', {
		length: 255,
		nullable: true,
		name: 'Code',
	})
	@ApiProperty()
	code?: string;

	@Column('uniqueidentifier', {
		nullable: true,
		name: 'Id',
	})
	@ApiProperty()
	id: string;
}

