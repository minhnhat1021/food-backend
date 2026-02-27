import { ApiProperty } from "@nestjs/swagger";

export class MetadataModel {
	@ApiProperty({
		type: String,
		name: "MetaKey",
		description: "Metakey",
		required: true,
	})
	metaKey: string;

	@ApiProperty({
		type: String,
		name: "MetaValue",
		description: "MetaValue",
		required: true,
	})
	metaValue: string;
}
