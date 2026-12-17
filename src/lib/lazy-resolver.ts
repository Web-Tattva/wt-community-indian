import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";
import type { z } from "zod";

/**
 * Loads zod validation lazily on submit/blur so form pages do not ship
 * the full zod runtime in the initial JS bundle.
 */
export function lazyZodResolver<T extends FieldValues>(
  loadSchema: () => Promise<z.ZodType<T>>,
): Resolver<T> {
  return (async (values: T) => {
    const schema = await loadSchema();
    const result = schema.safeParse(values);
    if (result.success) {
      return { values: result.data, errors: {} };
    }
    const errors: FieldErrors<T> = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in errors)) {
        (errors as Record<string, { type: string; message: string }>)[key] = {
          type: issue.code,
          message: issue.message,
        };
      }
    }
    return { values: {} as T, errors };
  }) as unknown as Resolver<T>;
}
