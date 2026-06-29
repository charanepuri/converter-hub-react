const conversionFactors = {

    byte: 1,

    kb: 1000,
    mb: 1000 ** 2,
    gb: 1000 ** 3,
    tb: 1000 ** 4,

    kib: 1024,
    mib: 1024 ** 2,
    gib: 1024 ** 3,
    tib: 1024 ** 4

};

export function convertStorage(
    value,
    from,
    to
){

    if(value === "" || isNaN(value))
        return "";

    const bytes =
        Number(value) *
        conversionFactors[from];

    const result =
        bytes /
        conversionFactors[to];

    return Number(result.toFixed(8));

}