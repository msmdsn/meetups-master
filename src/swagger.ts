import swaggerAutogen from "swagger-autogen";
import fs from "fs";
import { z } from "zod";
import { loginDtoSchema, signupDtoSchema } from "./dto/auth.js";
import { createMeetupDtoSchema, updateMeetupDtoSchema, meetupFilterSchema } from "./dto/meetup.js";
import path from "path";

const toOpenApi = (schema: z.ZodType) => {
    const { $schema, ...rest } = z.toJSONSchema(schema, { target: "openapi-3.0", unrepresentable: "any" }) as Record<string, any>;
    return rest;
};

const doc = {
    info: {
        title: "Meetups API",
    },
    servers: [{ url: "/" }],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
            },
        },
    },
};

const outputFile = path.resolve(process.cwd(), "swagger-schema.json");
const endpointsFiles = ["./index.ts"];

await swaggerAutogen({ openapi: "3.0.0" })(outputFile, endpointsFiles, doc);

const spec = JSON.parse(fs.readFileSync(outputFile, "utf-8"));

spec.components.schemas = {
    LoginDto: toOpenApi(loginDtoSchema),
    SignupDto: toOpenApi(signupDtoSchema),
    CreateMeetupDto: toOpenApi(createMeetupDtoSchema),
    UpdateMeetupDto: toOpenApi(updateMeetupDtoSchema),
    MeetupFilter: toOpenApi(meetupFilterSchema)
};

const attachBody = (path: string, method: string, schemaName: string, protectedRoute = false) => {
    const operation = spec.paths?.[path]?.[method];
    if (!operation) return;

    operation.requestBody = {
        required: true,
        content: {
            "application/json": {
                schema: { $ref: `#/components/schemas/${schemaName}` },
            },
        },
    };

    if (protectedRoute) {
        operation.security = [{ bearerAuth: [] }];
    }
};

if (spec.paths?.["/meetups/{id}"]?.get) {
    spec.paths["/meetups/{id}"].get.parameters = [
        {
            name: "id",
            in: "path",
            required: true,
        },
    ];
}

if (spec.paths?.["/meetups/"]?.get) {
    const filterJson = toOpenApi(meetupFilterSchema);
    const mergedProps = Object.assign(
        {},
        ...(filterJson.allOf?.map((item: any) => item.properties) || [filterJson.properties])
    );

    spec.paths["/meetups/"].get.parameters = Object.entries(mergedProps).map(
        ([name, propSchema]: [string, any]) => {
            const isNestedObject = propSchema.type === "object";

            if (!isNestedObject) {
                delete propSchema.example;
            }

            return {
                name,
                in: "query",
                required: false,
                ...(isNestedObject ? { style: "deepObject", explode: true } : {}),
                schema: propSchema,
            };
        }
    );
}

for (const [routePath, methods] of Object.entries(spec.paths)) {
    if (routePath.startsWith("/meetups")) {
        for (const operation of Object.values(methods as Record<string, any>)) {
            operation.security = [{ bearerAuth: [] }];
        }
    }
}

attachBody("/login", "post", "LoginDto");
attachBody("/signup", "post", "SignupDto");
attachBody("/meetups/", "post", "CreateMeetupDto", true);
attachBody("/meetups/{id}", "put", "CreateMeetupDto", true);
attachBody("/meetups/{id}", "patch", "UpdateMeetupDto", true);

fs.writeFileSync(outputFile, JSON.stringify(spec, null, 2));
