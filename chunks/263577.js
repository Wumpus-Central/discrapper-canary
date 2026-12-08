var i = t(477900),
    l = t(582128),
    n = t(503698),
    o = t.n(n),
    r = t(462887),
    s = t(109112),
    a = t(646514),
    d = t(866665),
    h = t(736653),
    c = t(792996),
    u = t(130811);
t.d(
    C,
    {},
    {
        V: function (e) {
            let {
                    src: C,
                    size: t,
                    constrain: n = "height",
                    className: L,
                    alt: E,
                    fallbackSrc: A,
                    "aria-hidden": p,
                    showTooltip: x = !1,
                } = e,
                v = (0, h.Ay)(),
                f = `${t}px`,
                [g, m] = l.useState(!1),
                [w, N] = l.useState(!1),
                _ = null == A || w;
            if (null == C || (g && _))
                return (0, i.jsx)(s.UnknownGameIcon, {
                    size: "custom",
                    width: "100%",
                    height: "100%",
                    color: (0, r.M)(v) ? a.A.colors.WHITE : a.A.colors.BLACK,
                    style: { maxWidth: f },
                    className: o()(u.f, L),
                });
            let I = "height" === n ? { maxWidth: f, height: f } : { maxWidth: f, minHeight: f };
            return (0, i.jsx)(
                d.m,
                {
                    "aria-label": E,
                    __unsupportedReactNodeAsText: E,
                    shouldShow: x,
                    children: (0, i.jsx)("img", {
                        style: I,
                        className: o()(u.f, L),
                        src: g && null != A ? A : C,
                        "aria-hidden": p,
                        alt: E ?? (p ? void 0 : c.intl.string(c.t["2B/phM"])),
                        onError: (e) => (g ? N(!0) : m(!0)),
                    }),
                },
                "content-image",
            );
        },
    },
);
