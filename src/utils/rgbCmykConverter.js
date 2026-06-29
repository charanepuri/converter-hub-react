export function rgbToCmyk(r, g, b) {

    r = Number(r);
    g = Number(g);
    b = Number(b);

    if (
        r === 0 &&
        g === 0 &&
        b === 0
    ) {
        return {
            c: 0,
            m: 0,
            y: 0,
            k: 100,
        };
    }

    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;

    const k = 1 - Math.max(rn, gn, bn);

    const c = (1 - rn - k) / (1 - k);
    const m = (1 - gn - k) / (1 - k);
    const y = (1 - bn - k) / (1 - k);

    return {

        c: Math.round(c * 100),

        m: Math.round(m * 100),

        y: Math.round(y * 100),

        k: Math.round(k * 100),

    };

}

export function cmykToRgb(c, m, y, k) {

    c /= 100;
    m /= 100;
    y /= 100;
    k /= 100;

    const r =
        255 *
        (1 - c) *
        (1 - k);

    const g =
        255 *
        (1 - m) *
        (1 - k);

    const b =
        255 *
        (1 - y) *
        (1 - k);

    return {

        r: Math.round(r),

        g: Math.round(g),

        b: Math.round(b),

    };

}