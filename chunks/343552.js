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
function m(e, l, t, r, i) {
    let s = l ?? t;
    if (null == s) return null;
    let { url: o, proxyURL: d, width: u, height: h } = s,
        m = null != d && "" !== d ? d : o;
    return {
        width: u,
        height: h,
        src: null != l ? c(m, l.srcIsAnimated) : m,
        gifSrc: (0, a.mW)({ providerName: i, thumbnail: r }),
        url: null != e && "" !== e ? e : null != d && "" !== d ? d : o,
        format: null != t ? n.TL.VIDEO : n.TL.IMAGE,
    };
}
t.d(
    l,
    {},
    {
        bu: (e, l, t, n, i) => () => {
            let s = m(e, l, t, n, i);
            return null == s ? null : (0, r.jsx)(u.A, { ...s, className: h.jj });
        },
        oi: m,
        qw: c,
    },
);
