var s = i(477900),
    a = i(582128),
    h = i(503698),
    n = i.n(h),
    l = i(462887),
    r = i(109112),
    o = i(646514),
    d = i(866665),
    c = i(736653),
    u = i(146587),
    m = i(130811);
i.d(
    e,
    {},
    {
        V: function (t) {
            let {
                    src: e,
                    size: i,
                    constrain: h = "height",
                    className: p,
                    alt: g,
                    fallbackSrc: x,
                    "aria-hidden": k,
                    showTooltip: w = !1,
                } = t,
                A = (0, c.Ay)(),
                f = `${i}px`,
                [W, _] = a.useState(!1),
                [b, j] = a.useState(!1),
                y = null == x || b;
            if (null == e || (W && y))
                return (0, s.jsx)(r.UnknownGameIcon, {
                    size: "custom",
                    width: "100%",
                    height: "100%",
                    color: (0, l.M)(A) ? o.A.colors.WHITE : o.A.colors.BLACK,
                    style: { maxWidth: f },
                    className: n()(m.f, p),
                });
            let C = "height" === h ? { maxWidth: f, height: f } : { maxWidth: f, minHeight: f };
            return (0, s.jsx)(
                d.m,
                {
                    "aria-label": g,
                    __unsupportedReactNodeAsText: g,
                    shouldShow: w,
                    children: (0, s.jsx)("img", {
                        style: C,
                        className: n()(m.f, p),
                        src: W && null != x ? x : e,
                        "aria-hidden": k,
                        alt: g ?? (k ? void 0 : u.intl.string(u.t["2B/phM"])),
                        onError: (t) => (W ? j(!0) : _(!0)),
                    }),
                },
                "content-image",
            );
        },
    },
);
