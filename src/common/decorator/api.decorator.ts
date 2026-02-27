import { applyDecorators, HttpStatus, Query } from "@nestjs/common";
import { ApiQuery, ApiResponse } from "@nestjs/swagger";
import { ErrorResponseDto } from "../dto/response/error-response.dto";
import { ErrorData } from "../exception/error-data";
import { FetchPageableQueryPipe } from "../pipe/fetch-pageable-query.pipe";

export const ApiSelectQuery = () =>
  applyDecorators(
    ApiQuery({
      name: "select",
      required: false,
      examples: {
        Default: {
          value: "",
        },
        "SQL Server - include": {
          value: "SELECT firstname, lastname",
        },
        "SQL Server - exclude": {
          value: "SELECT * EXCEPT (firstname, lastname)",
        },
      },
    }),
  );

export const ApiSortQuery = () =>
  applyDecorators(
    ApiQuery({
      name: "sort",
      required: false,
      examples: {
        Default: {
          value: "",
        },
        "SQL Server": {
          value: "ORDER BY createdAt DESC, firstname ASC",
        },
      },
    }),
  );


export const ApiPageableQuery = () =>
  applyDecorators(
    ApiQuery({
      name: "page",
      required: true,
      example: 1,
    }),
    ApiQuery({
      name: "limit",
      required: true,
      example: 20,
    }),
    ApiSelectQuery(),
    ApiSortQuery(),
  );

const getDoc = (errors: ErrorData[]) =>
  `<table><thead><tr><th>Error code</th><th>Error description</th></tr></thead><tbody>${errors
    .map(
      (e) => `<tr><td>${e.errorCode}</td><td>${e.errorDescription}</td></tr>`,
    )
    .join("")}</tbody></table>`;

export const ApiBadRequestDoc = (...errors: ErrorData[]) =>
  ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: getDoc(errors),
    type: ErrorResponseDto,
  });

export const ApiUnauthorizedDoc = (...errors: ErrorData[]) =>
  ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: getDoc(errors),
    type: ErrorResponseDto,
  });


export const ApiErrorDoc = (statusCode: HttpStatus, errors: ErrorData[]) =>
  ApiResponse({
    status: statusCode,
    description: getDoc(errors),
    type: ErrorResponseDto,
  });

export const FetchPageableQuery = () => Query(FetchPageableQueryPipe);
