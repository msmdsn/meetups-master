import * as z from "zod"

export const createMeetupDtoSchema = z.object({
    title: z.string().nonempty(),
    description: z.string().nonempty().optional(),
    datetime: z.union([
        z.iso.date(),
        z.iso.datetime() 
    ]).refine(date => new Date(date) >= new Date()),
    location: z.string(),
    tags: z.array(z.string().nonempty()).optional()
}); 

export const updateMeetupDtoSchema = createMeetupDtoSchema.partial()

export type CreateMeetupDto = z.infer<typeof createMeetupDtoSchema>;
export type UpdateMeetupDto = z.infer<typeof updateMeetupDtoSchema>;