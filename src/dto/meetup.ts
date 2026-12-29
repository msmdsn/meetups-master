import * as z from "zod";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_SORT_ORDER = "asc";

const MAX_PAGE_SIZE = 100;

export const createMeetupDtoSchema = z.object({
    title: z
        .string()
        .nonempty()
        .meta({ example: "Техно-рейв" }),
    description: z
        .string()
        .nonempty()
        .optional()
        .transform(x => x ?? null)
        .meta({
            type: "string",
            example: "",
        }),
    datetime: z
        .union([z.iso.date(), z.iso.datetime()])
        .refine(date => new Date(date) >= new Date())
        .meta({ example: "2027-01-15T18:30:00Z" }),
    location: z
        .string()
        .meta({ example: "Минск, Минск-Арена" }),
    tags: z
        .array(z.string().nonempty())
        .or(z.string())
        .optional()
        .transform(x => x ? Array.isArray(x) ? x : [x] : [])
        .meta({ example: ["Music", "Techno"] }),
});

export const updateMeetupDtoSchema = createMeetupDtoSchema.partial();

const sortParamsSchema = z.object({
    by: z
        .literal(updateMeetupDtoSchema.keyof().options)
        .meta({ example: "datetime" }),
    order: z
        .literal(["asc", "desc"])
        .optional()
        .default(DEFAULT_SORT_ORDER)
        .meta({ example: "asc" }),
});

const paginationParamsSchema = z.object({
    page: z.coerce
        .number()
        .default(DEFAULT_PAGE)
        .meta({ example: 1 }),
    size: z.coerce
        .number()
        .max(MAX_PAGE_SIZE)
        .optional()
        .default(DEFAULT_PAGE_SIZE)
        .meta({ example: 10 }),
});

export const meetupFilterSchema = updateMeetupDtoSchema.and(
    z
        .object({
            sort: sortParamsSchema,
            pagination: paginationParamsSchema,
        })
        .partial()
);

export type CreateMeetupDto = z.infer<typeof createMeetupDtoSchema>;
export type UpdateMeetupDto = z.infer<typeof updateMeetupDtoSchema>;

export type MeetupFilters = UpdateMeetupDto;
export type PaginationParams = z.infer<typeof paginationParamsSchema>;
export type SortParams = z.infer<typeof sortParamsSchema>;
export type MeetupSearch = z.infer<typeof meetupFilterSchema>;
