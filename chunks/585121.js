a.d(t, { A: () => p });
var n = a(477900),
    l = a(855986),
    r = a(43990),
    i = a(534514),
    s = a(872200),
    o = a(303136),
    u = a(287809),
    c = a(676279),
    d = a(573359),
    h = a(659746),
    m = a(146587),
    C = a(902062);
let p = function (e) {
    let { type: t, text: a, buttonText: p, buttonLoading: E, hideClose: A, onClose: f } = e,
        _ = (0, l.bG)([u.default], () => u.default.getCurrentUser()),
        y = (0, l.bG)([d.A], () => d.A.nameplatePreviewOverrides),
        g = (0, c.TM)()
            ? "https://cdn.discordapp.com/assets/content/239903eff27463f888314f6f702385c58dc4f6ef0e8e1a999e0c1051d86f2f11.mov"
            : "https://cdn.discordapp.com/assets/content/2688d55b4d0db6d6e603fdc61131d6e8d8c691bd159952078f166ea177fc970b.webm",
        P = (function (e) {
            switch (e) {
                case h.Or.PREMIUM_UPDATED:
                    return m.intl.string(m.t["75Wt0E"]);
                case h.Or.PREMIUM_ACTIVATED:
                    return m.intl.string(m.t.QWljxE);
                default:
                    return m.intl.string(m.t.X79Az5);
            }
        })(t);
    return (0, n.jsxs)("div", {
        className: C.kL,
        children: [
            (0, n.jsx)(i.D, { className: C.wx, variant: "nitro-lg", color: "text-strong", children: P }),
            null != _ &&
                (0, n.jsxs)("div", {
                    className: C.Dz,
                    children: [
                        (0, n.jsx)(o.A, {
                            fallbackImage:
                                "https://cdn.discordapp.com/assets/content/3ce3d676b7d77ce5184982326720c020ad6ba69d47068473e0096a62472a81d6.png",
                            className: C.d9,
                            children: (0, n.jsx)("source", { src: g }),
                        }),
                        (0, n.jsx)(s.A, {
                            user: _,
                            isHighlighted: !0,
                            nameplate: null,
                            nameplateData: _.nameplate,
                            className: C.M4,
                            nameplatePreviewSize: "large",
                            pendingDisplayNameStyles: y?.displayNameStyles,
                            pendingAvatar: y?.avatar,
                        }),
                    ],
                }),
            (0, n.jsx)("div", { className: C.FS, children: a }),
            !A &&
                (0, n.jsx)("div", {
                    className: C.qr,
                    children: (0, n.jsx)(r.$, {
                        variant: "expressive",
                        fullWidth: !0,
                        text: p,
                        onClick: f,
                        loading: E,
                    }),
                }),
        ],
    });
};
