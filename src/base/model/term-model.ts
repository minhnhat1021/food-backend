import { ApiProperty } from "@nestjs/swagger";

export class TermModel {
	@ApiProperty({
		type: String,
		name: "taxAlias",
		description: "Taxonomy alias",
		required: true,
	})
	taxAlias: string;

	@ApiProperty({
		type: String,
		name: "termAlias",
		description: "Term alias",
		required: true,
		isArray: true,
	})
	termAlias: string[];
}
