import * as z from "zod"

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_SORT_ORDER = "asc";

const MAX_PAGE_SIZE = 100;

export const createMeetupDtoSchema = z.object({
    title: z.string().nonempty(),
    description: z.string().nonempty().optional().transform(x => x ?? null),
    datetime: z.union([
        z.iso.date(),
        z.iso.datetime() 
    ]).refine(date => new Date(date) >= new Date()),
    location: z.string(),
    tags: z.array(z.string().nonempty()).optional()
}); 

export const updateMeetupDtoSchema = createMeetupDtoSchema.partial()

const sortParamsSchema = z.object({
    by: z.literal(updateMeetupDtoSchema.keyof().options),
    order: z.literal(["asc", "desc"]).optional().default(DEFAULT_SORT_ORDER)
});

const paginationParamsSchema = z.object({ 
    page: z.coerce.number().default(DEFAULT_PAGE),
    size: z.coerce.number().max(MAX_PAGE_SIZE).optional().default(DEFAULT_PAGE_SIZE),
})

export const meetupFilterSchema = updateMeetupDtoSchema
    .and(
        z.object({
            sort: sortParamsSchema,
            pagination: paginationParamsSchema
        }).partial()
    );

export type CreateMeetupDto = z.infer<typeof createMeetupDtoSchema>;
export type UpdateMeetupDto = z.infer<typeof updateMeetupDtoSchema>;

export type MeetupFilters = UpdateMeetupDto
export type PaginationParams = z.infer<typeof paginationParamsSchema>
export type SortParams = z.infer<typeof sortParamsSchema>
export type MeetupSearch = z.infer<typeof meetupFilterSchema>

