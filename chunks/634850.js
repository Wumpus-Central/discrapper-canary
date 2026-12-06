l.d(v, { V: () => d, A: () => p });
var H = l(477900);
l(582128);
var V = l(503698),
    M = l.n(V),
    Z = l(834730),
    t = l(203656),
    i = l(484134),
    a = l(792996),
    s = l(557682),
    e = l(583710),
    f = l(420437),
    n = l(508812);
function d(h) {
    return (0, H.jsxs)("div", {
        className: M()(s.zC, h.className),
        children: [
            (0, H.jsx)("div", {
                className: s.H,
                children:
                    "string" == typeof h.avatar
                        ? (0, H.jsx)("img", {
                              className: s.my,
                              src: h.avatar,
                              alt: `${h.username} avatar`,
                              width: 40,
                              height: 40,
                          })
                        : h.avatar,
            }),
            (0, H.jsxs)("div", {
                className: s.hQ,
                children: [
                    (0, H.jsxs)("div", {
                        className: s.QV,
                        children: [
                            "string" == typeof h.username
                                ? (0, H.jsx)(Z.E, {
                                      "data-text": h.username,
                                      className: h.usernameClassName,
                                      variant: "body-md/semibold",
                                      style: h.usernameStyle,
                                      children: h.username,
                                  })
                                : h.username,
                            void 0 !== h.decorations && (0, H.jsx)("div", { className: s.bw, children: h.decorations }),
                        ],
                    }),
                    null != h.message && (0, H.jsx)(Z.E, { variant: "body-md/medium", children: h.message }),
                    h.asset,
                ],
            }),
        ],
    });
}
let p = function (h) {
    let { className: v, ...l } = h;
    return (0, H.jsxs)("div", {
        className: M()(s.kL, v),
        children: [
            (0, H.jsx)(d, {
                className: s.E6,
                avatar: e,
                username: "Roka",
                usernameStyle: { color: "var(--brand-400)" },
                message: a.intl.string(i.default.bpghV6),
            }),
            (0, H.jsx)(d, {
                className: s.E6,
                avatar: f,
                username: "hongo",
                usernameStyle: { color: "var(--green-230)" },
                message: a.intl.string(i.default.rnpv79),
            }),
            (0, H.jsx)(d, {
                avatar: n,
                username: "Lily",
                usernameStyle: { color: "var(--orange-300)" },
                message: a.intl.string(i.default.u7tjsh),
                decorations: (0, H.jsx)(t.M, { ...l }),
            }),
            (0, H.jsx)(d, {
                className: s.E6,
                avatar: "/assets/af4a454ae5f11185.png",
                username: "sharon",
                usernameStyle: { color: "var(--brand-400)" },
                message: a.intl.string(i.default.GlWVJH),
            }),
            (0, H.jsx)(d, {
                className: s.E6,
                avatar: n,
                username: "Lily",
                usernameStyle: { color: "var(--orange-300)" },
                message: a.intl.string(i.default.AIp9hh),
            }),
        ],
    });
};
