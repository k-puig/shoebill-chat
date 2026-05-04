export { t } from "elysia";

import { t } from "elysia";

export const IdSchema = t.String({ format: "uuid" });

export const PaginationSchema = t.Object({
	limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
	cursor: t.Optional(t.String()),
});

export const ErrorEnvelope = t.Object({
	error: t.Object({
		code: t.String(),
		message: t.String(),
		details: t.Optional(t.Record(t.String(), t.Unknown())),
	}),
});
