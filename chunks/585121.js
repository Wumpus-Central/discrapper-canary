a.d(t, { A: () => C });
var l = a(477900),
    n = a(855986),
    r = a(821609),
    i = a(534514),
    s = a(872200),
    o = a(303136),
    u = a(287809),
    c = a(676279),
    h = a(573359),
    d = a(659746),
    p = a(792996),
    m = a(902062);
let C = function (e) {
    let { type: t, text: a, buttonText: C, buttonLoading: A, hideClose: E, onClose: y } = e,
        f = (0, n.bG)([u.default], () => u.default.getCurrentUser()),
        g = (0, n.bG)([h.A], () => h.A.nameplatePreviewOverrides),
        P = (0, c.TM)()
            ? "https://cdn.discordapp.com/assets/content/239903eff27463f888314f6f702385c58dc4f6ef0e8e1a999e0c1051d86f2f11.mov"
            : "https://cdn.discordapp.com/assets/content/2688d55b4d0db6d6e603fdc61131d6e8d8c691bd159952078f166ea177fc970b.webm",
        _ = (function (e) {
            switch (e) {
                case d.Or.PREMIUM_UPDATED:
                    return p.intl.string(p.t["75Wt0E"]);
                case d.Or.PREMIUM_ACTIVATED:
                    return p.intl.string(p.t.QWljxE);
                default:
                    return p.intl.string(p.t.X79Az5);
            }
        })(t);
    return (0, l.jsxs)("div", {
        className: m.kL,
        children: [
            (0, l.jsx)(i.D, { className: m.wx, variant: "nitro-lg", color: "text-strong", children: _ }),
            null != f &&
                (0, l.jsxs)("div", {
                    className: m.Dz,
                    children: [
                        (0, l.jsx)(o.A, {
                            fallbackImage:
                                "https://cdn.discordapp.com/assets/content/3ce3d676b7d77ce5184982326720c020ad6ba69d47068473e0096a62472a81d6.png",
                            className: m.d9,
                            children: (0, l.jsx)("source", { src: P }),
                        }),
                        (0, l.jsx)(s.A, {
                            user: f,
                            isHighlighted: !0,
                            nameplate: null,
                            nameplateData: f.nameplate,
                            className: m.M4,
                            nameplatePreviewSize: "large",
                            pendingDisplayNameStyles: g?.displayNameStyles,
                            pendingAvatar: g?.avatar,
                        }),
                    ],
                }),
            (0, l.jsx)("div", { className: m.FS, children: a }),
            !E &&
                (0, l.jsx)("div", {
                    className: m.qr,
                    children: (0, l.jsx)(r.$, {
                        variant: "expressive",
                        fullWidth: !0,
                        text: C,
                        onClick: y,
                        loading: A,
                    }),
                }),
        ],
    });
};
