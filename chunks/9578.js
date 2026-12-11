var i = n(477900),
    r = n(582128),
    a = n(478676),
    s = n.n(a),
    l = n(28863),
    o = n(793574),
    d = n(688810),
    c = n(889558);
let u = r.memo(function (e) {
    let { onClick: t, trusted: n, title: a, href: u, children: _, messageId: E, channelId: A, ...f } = e,
        { analyticsLocations: h } = (0, d.Ay)(o.A.MASKED_LINK),
        I = r.useCallback((t) => (0, c.h)(e, t, h), [h, e]),
        p = r.useCallback(
            (e) => {
                1 === e.button && I(e);
            },
            [I],
        ),
        m = s().sanitizeUrl(u);
    return (0, i.jsx)(l.Anchor, {
        ...f,
        title: a,
        target: "_blank",
        rel: "noreferrer noopener",
        href: m,
        onClick: I,
        onAuxClick: p,
        children: _ ?? a,
    });
});
n.d(t, {}, { A: u });
