var i = e(477900),
    a = e(582128),
    n = e(935399),
    d = e(664499),
    c = e(22856),
    r = e(234103),
    l = e(315629),
    o = e(20742),
    h = e(534514),
    x = e(834730),
    m = e(43990),
    p = e(403581),
    b = e(543862),
    g = e(975571),
    u = e(87719),
    j = e(652215),
    v = e(49999),
    f = e(146587),
    k = e(431901);
e.d(
    t,
    {},
    {
        default: function (s) {
            let { renderModalProps: t, dismissibleContent: e, markAsDismissed: N } = s,
                { onClose: w, transitionState: S } = t,
                { headingId: y } = (0, c.k)();
            return (
                (0, n.Ay)(() => {
                    (0, b.Wx)(e);
                }),
                a.useEffect(
                    () => () => {
                        N(v.i.AUTO_DISMISS);
                    },
                    [N],
                ),
                (0, i.jsx)(r.d, {
                    transitionState: S,
                    onClose: w,
                    size: "md",
                    paddingSize: "lg",
                    children: (0, i.jsxs)(l.h, {
                        color: "nitro-pink",
                        className: k.D7,
                        children: [
                            (0, i.jsx)("div", { className: k.cG, children: (0, i.jsx)(o.s_, { shouldColorMix: !0 }) }),
                            (0, i.jsx)("div", {
                                className: k.JS,
                                children: (0, i.jsx)(d.D, { alt: "", width: 360, height: "auto" }),
                            }),
                            (0, i.jsxs)("div", {
                                className: k.Qs,
                                children: [
                                    (0, i.jsx)(h.D, {
                                        id: y,
                                        variant: "nitro-md",
                                        color: "text-strong",
                                        className: k.wx,
                                        children: f.intl.string(f.t.Xm5q5l),
                                    }),
                                    (0, i.jsx)(x.E, {
                                        variant: "body-md/normal",
                                        color: "text-subtle",
                                        className: k.rf,
                                        children: f.intl.string(f.t.svsMII),
                                    }),
                                    (0, i.jsxs)("div", {
                                        className: k.v0,
                                        children: [
                                            (0, i.jsx)(m.$, {
                                                variant: "secondary",
                                                size: "md",
                                                onClick: () =>
                                                    window.open(g.A.getArticleURL(j.MVz.PREMIUM_DETAILS), "_blank"),
                                                text: f.intl.string(f.t.WHWwCY),
                                            }),
                                            (0, i.jsx)(m.$, {
                                                variant: "primary",
                                                size: "md",
                                                icon: p.NitroWheelIcon,
                                                text: f.intl.string(f.t["mHF+AF"]),
                                                onClick: () => (0, u.x)(w),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                })
            );
        },
    },
);
