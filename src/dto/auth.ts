import * as z from "zod";

const MIN_PASS_LEN = 8;
const MAX_PASS_LEN = 16;
const MAX_USERNAME_LEN = 32;

export const loginDtoSchema = z.object({
    username: z
        .string()
        .nonempty()
        .max(MAX_USERNAME_LEN)
        .meta({ example: "org" }),
    password: z
        .string()
        .min(MIN_PASS_LEN)
        .max(MAX_PASS_LEN)
        .meta({ example: "12345678" }),
});

export const signupDtoSchema = loginDtoSchema.extend({
    isOrganizer: z
        .boolean()
        .optional()
        .meta({ example: true }),
});

export type LoginDto = z.infer<typeof loginDtoSchema>;
export type SignupDto = z.infer<typeof signupDtoSchema>;
