/** Unknown facts remain in source, never in rendered copy or serialized assistant context. */
export const isPublished = (value: string | undefined): value is string =>
  typeof value === 'string' && value.trim().length > 0 && !value.includes('[FILL');

export const published = (values: readonly string[]) => values.filter(isPublished);

export const withoutPlaceholders = (value: unknown): unknown => {
  if (typeof value === 'string') return isPublished(value) ? value : undefined;
  if (Array.isArray(value)) return value.map(withoutPlaceholders).filter((item) => item !== undefined);
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, item]) => [key, withoutPlaceholders(item)])
        .filter(([, item]) => item !== undefined),
    );
  return value;
};
