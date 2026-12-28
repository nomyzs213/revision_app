export function createError(text, status){
    const err = new Error(text);
    err.status = status;
    return err;
}

export function throwError(text, status){
    const err = new Error(text);
    err.status = status;
    throw err;
}