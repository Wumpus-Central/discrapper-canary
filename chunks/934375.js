var i = n(215380),
    s = n(146587);
let r = /^(?:secret )?"([A-Z][A-Z0-9_]{0,63})" /;
class l extends Error {
    status;
    detail;
    constructor(e, t) {
        (super(`settings submission failed (${e})`), (this.status = e), (this.detail = t));
    }
}
function a(e, t) {
    if (!(e instanceof l) || null == e.detail) return { message: s.intl.string(i.default["A5TC+K"]), fieldKey: null };
    let n = r.exec(e.detail);
    if (null != n) {
        let i = n[1],
            s = t?.find((e) => e.key === i);
        return { message: null != s ? `"${s.label}"${e.detail.slice(n[0].length - 1)}` : e.detail, fieldKey: i };
    }
    return { message: e.detail, fieldKey: null };
}
n.d(
    t,
    {},
    {
        Lm: l,
        go: function (e, t) {
            return a(e, t).message;
        },
        qr: a,
    },
);
