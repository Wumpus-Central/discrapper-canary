var n = l(477900),
    r = l(803805),
    i = l(534573),
    s = l(373570),
    a = l(11187),
    o = l(998218),
    d = l(679164),
    u = l(439401),
    h = l(803931);
function c(e, t) {
    let l = o.A.toURLSafe(e);
    return null != l && ((0, i.v4)(l) || (0, d.i)(l)) ? (0, s.T6)(e, l.pathname, t, !1) : e;
}
function m(e, t, l, n, i) {
    let s = t ?? l;
    if (null == s) return null;
    let { url: o, proxyURL: d, width: u, height: h } = s,
        m = null != d && "" !== d ? d : o;
    return {
        width: u,
        height: h,
        src: null != t ? c(m, t.srcIsAnimated) : m,
        gifSrc: (0, a.mW)({ providerName: i, thumbnail: n }),
        url: null != e && "" !== e ? e : null != d && "" !== d ? d : o,
        format: null != l ? r.TL.VIDEO : r.TL.IMAGE,
    };
}
l.d(
    t,
    {},
    {
        bu: (e, t, l, r, i) => () => {
            let s = m(e, t, l, r, i);
            return null == s ? null : (0, n.jsx)(u.A, { ...s, className: h.jj });
        },
        oi: m,
        qw: c,
    },
);
