var i = n(817784),
    s = n(146587);
let l = /^(?:secret )?"([A-Z][A-Z0-9_]{0,63})" /;
class r extends Error {
    status;
    detail;
    constructor(e, t) {
        (super(`settings submission failed (${e})`), (this.status = e), (this.detail = t));
    }
}
n.d(
    t,
    {},
    {
        Lm: r,
        qr: function (e, t) {
            if (!(e instanceof r) || null == e.detail)
                return { message: s.intl.string(i.default["A5TC+K"]), fieldKey: null };
            let n = l.exec(e.detail);
            if (null != n) {
                let i = n[1],
                    s = t?.find((e) => e.key === i);
                return {
                    message: null != s ? `"${s.label}"${e.detail.slice(n[0].length - 1)}` : e.detail,
                    fieldKey: i,
                };
            }
            return { message: e.detail, fieldKey: null };
        },
    },
);
