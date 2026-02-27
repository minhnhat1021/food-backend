import { DeepPartial } from "typeorm";
import { IBaseIdentityEntity } from "./base-identity.interface";

export interface IMetadataEntity extends IBaseIdentityEntity {
	metaKey: string;
	metaValue: string;
}

export interface ITermEntity extends IBaseIdentityEntity {
	name: string;

	alias: string;

	description?: string;

	taxonomy: DeepPartial<ITaxonomyEntity>;

	metadata: DeepPartial<IMetadataEntity>[];
}
export interface ITaxonomyEntity extends IBaseIdentityEntity {
	name: string;

	alias: string;

	description?: string;

	readOnly?: boolean;

	multiple?: boolean;

	terms: DeepPartial<ITermEntity>[];
}
