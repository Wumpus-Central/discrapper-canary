var i = n(477900),
    r = n(582128),
    a = n(478676),
    s = n.n(a),
    l = n(28863),
    o = n(793574),
    d = n(688810),
    u = n(421682);
let c = r.memo(function (e) {
    let { onClick: t, trusted: n, title: a, href: c, children: _, messageId: E, channelId: f, ...A } = e,
        { analyticsLocations: h } = (0, d.Ay)(o.A.MASKED_LINK),
        I = r.useCallback((t) => (0, u.h)(e, t, h), [h, e]),
        p = r.useCallback(
            (e) => {
                1 === e.button && I(e);
            },
            [I],
        ),
        m = s().sanitizeUrl(c);
    return (0, i.jsx)(l.Anchor, {
        ...A,
        title: a,
        target: "_blank",
        rel: "noreferrer noopener",
        href: m,
        onClick: I,
        onAuxClick: p,
        children: _ ?? a,
    });
});
n.d(t, {}, { A: c });
