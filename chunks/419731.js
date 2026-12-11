var i = n(342442),
    r = n(661191);
function a(e) {
    if (null == e) return null;
    let t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
}
function s(e, t) {
    if (null == t) return !1;
    let n = a(e?.updated_at);
    return null != n && n > t;
}
n.d(
    t,
    {},
    {
        CJ: function (e) {
            if (null == e) return;
            let t = {};
            for (let n of Object.values(i.o)) {
                let i = a(e.sections[n]?.acked_at);
                null != i && (t[n] = i);
            }
            return t;
        },
        EL: function (e, t, n) {
            let r = n?.[i.o.WIDGETS];
            return (
                null != r &&
                null != e &&
                0 !== e.length &&
                e.some((e) => {
                    let { id: n } = e,
                        i = null != n ? t?.[n] : null;
                    return null != i && i > r;
                })
            );
        },
        L2: s,
        QR: function (e, t) {
            return null == e || null == t
                ? []
                : e.filter((e) => {
                      let { id: n } = e;
                      return null != n && r.default.extractTimestamp(n) > t;
                  });
        },
        R8: function (e, t) {
            if (null == e || null == t) return t ?? e;
            let n = { ...e };
            for (let e of Object.values(i.o)) {
                let i = t[e];
                null != i && i > (n[e] ?? 0) && (n[e] = i);
            }
            return n;
        },
        f3: function (e, t) {
            let n = a(e);
            return null != n && null != t && n > t;
        },
        sc: function (e) {
            if (null == e) return;
            let t = {};
            for (let n of e) {
                let e = a(n.updated_at);
                null != e && (t[n.id] = e);
            }
            return t;
        },
        uM: function (e, t) {
            if (null == t) return !1;
            let n = t[i.o.WISHLIST];
            return null == n || s(e, n);
        },
    },
);
