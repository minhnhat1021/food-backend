import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class PagedResultDto<T = any> {

	constructor(totalCount: number, items: T[], totalMoney?: number) {
		this.totalCount = totalCount;
		this.items = items;
		if (totalMoney) this.totalMoney = totalMoney;
	}

	@ApiProperty()
	totalCount!: number;

	items!: T[];

	totalMoney?: number;
}

export class PagedResultRequestDto {

	@Expose()
	@IsOptional()
	@Transform(({ value }) => value?.trim())
	@ApiProperty({ required: false })
	filter: string;

	@Expose()
	@IsOptional()
	@ApiProperty({ required: false })
	sorting: string;

	@Expose()
	@IsNotEmpty()
	@IsNumber()
	@Transform(({ value }) => value && +value)
	@ApiProperty()
	skipCount: number;

	@Expose()
	@IsNotEmpty()
	@IsNumber()
	@Transform(({ value }) => value && +value)
	@ApiProperty()
	maxResultCount: number;

	sort: any;
}

export function getObjSorting(sorting: any) {
	if (!sorting) return undefined;

	const _objSorting = {};
	const _listSort = Object.keys(sorting);
	_listSort.forEach(([_sortField, _sortOrder]) => {
		if (_sortOrder === '1' || _sortOrder === 'asc' || _sortOrder === 'ascending') {
			_objSorting[_sortField] = 'ASC';
		}
		else if (_sortOrder === '-1' || _sortOrder === 'desc' || _sortOrder === 'descending') {
			_objSorting[_sortField] = 'DESC';
		}
	});

	return JSON.stringify(_objSorting) === "{}" ? undefined : _objSorting;
}

export function getSortingByObect(sorting: any) {
	if (!sorting) return undefined;

	const _objSorting = {};
	for (const [_sortField, _sortOrder] of Object.entries(sorting)) {
		if (['1', 'asc', 'ascending'].includes(String(_sortOrder).toLowerCase())) {
			_objSorting[_sortField] = 'ASC';
		} else if (['-1', 'desc', 'descending'].includes(String(_sortOrder).toLowerCase())) {
			_objSorting[_sortField] = 'DESC';
		}
	}

	return Object.keys(_objSorting).length ? _objSorting : undefined;
}
