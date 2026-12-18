r.r(t);
var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(331322),
    l = r(534514),
    s = r(834730),
    c = r(43990),
    d = r(385703),
    u = r(479807),
    p = r(500026),
    _ = r(243586),
    h = r(311620),
    m = r(772129),
    g = r(711226),
    f = r(192946),
    v = r(107687),
    x = r(321680);
r.d(
    t,
    {},
    {
        default: function (e) {
            let { children: t } = e,
                r = (0, i.bG)([d.A], () => d.A.getConfig()),
                y = (0, i.bG)([d.A], () => d.A.getConfigState()),
                b = a.useSyncExternalStore(_.oW, _._9),
                k = (0, i.bG)([d.A], () => d.A.getConfigSavedAt()),
                C =
                    "missing" === y &&
                    null == k &&
                    b.some((e) => {
                        let { scope: t } = e;
                        return "storage" === t || "sync" === t;
                    }),
                A = (0, p.A)();
            if ("error" === A || ("loading" === A && "ready" !== y)) return (0, n.jsx)(u.A, { status: A });
            if ("ready" === y) return t;
            let I = "Set up Cap";
            return (
                C
                    ? (I = "Could not read your saved Cap configuration")
                    : "outdated" === y && (I = "Update your Cap config"),
                (0, n.jsx)("main", {
                    className: x.m,
                    children: (0, n.jsx)("div", {
                        className: x.Q,
                        children: (0, n.jsxs)(o.B, {
                            gap: 16,
                            children: [
                                (0, n.jsx)(h.A, {}),
                                (0, n.jsx)(l.D, { variant: "heading-xl/semibold", children: I }),
                                (0, n.jsx)(f.A, { config: r }),
                                "missing" === y &&
                                    !C &&
                                    (0, n.jsx)(s.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children:
                                            "No configuration was found for this account. Paste the latest configuration to continue.",
                                    }),
                                (0, n.jsx)(s.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children:
                                        "Get the latest configuration from the setup doc, then paste it here. Your conversations and projects stay saved.",
                                }),
                                (0, n.jsx)(c.$, {
                                    text: "Open setup doc",
                                    onClick: () => window.open(v.r, "_blank", "noopener,noreferrer"),
                                }),
                                (0, n.jsx)(c.$, {
                                    text: "outdated" === y ? "Update config\u2026" : "Paste config\u2026",
                                    variant: "secondary",
                                    onClick: g.A,
                                }),
                                (0, n.jsx)(m.A, { appearance: "link" }),
                            ],
                        }),
                    }),
                })
            );
        },
    },
);
