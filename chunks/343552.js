var l = n(477900),
    r = n(803805),
    i = n(534573),
    s = n(373570),
    a = n(11187),
    o = n(998218),
    d = n(679164),
    u = n(439401),
    h = n(803931);
function c(e, t) {
    let n = o.A.toURLSafe(e);
    return null != n && ((0, i.v4)(n) || (0, d.i)(n)) ? (0, s.T6)(e, n.pathname, t, !1) : e;
}
function p(e, t, n, l, i) {
    let s = t ?? n;
    if (null == s) return null;
    let { url: o, proxyURL: d, width: u, height: h } = s,
        p = null != d && "" !== d ? d : o;
    return {
        width: u,
        height: h,
        src: null != t ? c(p, t.srcIsAnimated) : p,
        gifSrc: (0, a.mW)({ providerName: i, thumbnail: l }),
        url: null != e && "" !== e ? e : null != d && "" !== d ? d : o,
        format: null != n ? r.TL.VIDEO : r.TL.IMAGE,
    };
}
n.d(
    t,
    {},
    {
        bu: (e, t, n, r, i) => () => {
            let s = p(e, t, n, r, i);
            return null == s ? null : (0, l.jsx)(u.A, { ...s, className: h.jj });
        },
        oi: p,
        qw: c,
    },
);
