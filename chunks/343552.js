var r = t(477900),
    n = t(803805),
    i = t(534573),
    s = t(373570),
    a = t(11187),
    o = t(998218),
    d = t(679164),
    u = t(439401),
    h = t(803931);
function c(e, l) {
    let t = o.A.toURLSafe(e);
    return null != t && ((0, i.v4)(t) || (0, d.i)(t)) ? (0, s.T6)(e, t.pathname, l, !1) : e;
}
t.d(
    l,
    {},
    {
        b: (e, l, t, i, s) => () => {
            let o = l ?? t;
            if (null == o) return null;
            let { url: d, proxyURL: m, width: p, height: g } = o,
                x = null != m && "" !== m ? m : d,
                y = null != l ? c(x, l.srcIsAnimated) : x,
                f = (0, a.mW)({ providerName: s, thumbnail: i });
            return (0, r.jsx)(u.A, {
                width: p,
                height: g,
                src: y,
                gifSrc: f,
                url: null != e && "" !== e ? e : null != m && "" !== m ? m : d,
                format: null != t ? n.TL.VIDEO : n.TL.IMAGE,
                className: h.jj,
            });
        },
        q: c,
    },
);
