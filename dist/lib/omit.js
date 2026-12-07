export function omit(obj, keys) {
    const toOmit = new Set(keys);
    const result = {};
    for (const key in obj) {
        if (!Object.hasOwn(obj, key))
            continue;
        if (toOmit.has(key))
            continue;
        result[key] = obj[key];
    }
    return result;
}
