n.d(e, { default: () => h });
var t = n(477900);
n(582128);
var i = n(404938),
    s = n(834730),
    o = n(276983),
    c = n(31300),
    a = n(983851),
    l = n(733767);
function d(r) {
    let { permission: e } = r;
    switch (e) {
        case "screen_capture":
            return (0, t.jsx)(c.ScreenIcon, { size: "md", color: "currentColor", "aria-hidden": !0 });
        case "connect_user_to_voice":
            return (0, t.jsx)(a.VoiceNormalIcon, { size: "md", color: "currentColor", "aria-hidden": !0 });
    }
}
function u(r) {
    let { permissions: e } = r;
    return (0, t.jsx)("ul", {
        className: l.p,
        children: e.map((r) =>
            (0, t.jsxs)(
                "li",
                {
                    className: l.n,
                    children: [
                        (0, t.jsx)(d, { permission: r }),
                        (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", children: (0, o.Us)(r) }),
                    ],
                },
                r,
            ),
        ),
    });
}
var m = n(258576),
    x = n(146587);
function h(r) {
    let { appName: e, permissions: n, description: c, onDecide: a, ...l } = r;
    function d(r) {
        (a(r), l.onClose());
    }
    return (0, t.jsx)(i.a, {
        ...l,
        role: "alertdialog",
        title: (0, o.Et)(e),
        actions: [
            { text: x.intl.string(m.default.rDyl56), variant: "secondary", onClick: () => d(!1) },
            { text: x.intl.string(m.default.xbsXd9), variant: "primary", onClick: () => d(!0) },
        ],
        children:
            null != c
                ? (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", children: c })
                : (0, t.jsx)(u, { permissions: n }),
    });
}
