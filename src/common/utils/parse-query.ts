
export function parseFilters(filter?: string): Record<string, unknown> {
    if (!filter) return {};

    const filters: Record<string, unknown> = {};
    const filterPairs = filter.split(",");

    filterPairs.forEach(pair => {
        const [key, value] = pair.split(":");
        if (key && value) {
            filters[key] = value;
        }
    });
    return filters;
}
export function parseOrderBy(orderBy?: string): Record<string, 1 | -1> | undefined {
    if (!orderBy) return undefined;

    const order: Record<string, 1 | -1> = {};
    const orderPairs = orderBy.split(",");

    orderPairs.forEach(pair => {
        const [key, value] = pair.split(":");
        if (key && value) {
            order[key] = value.toLowerCase() === "asc" ? 1 : -1;
        }
    });

    return order;
}