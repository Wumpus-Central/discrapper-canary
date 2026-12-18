var n = r(477900);
r(582128);
var a = r(331322),
    i = r(834730),
    o = r(311620),
    l = r(772129);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { status: t } = e,
                r = "error" === t;
            return (0, n.jsx)("div", {
                role: r ? "alert" : "status",
                children: (0, n.jsxs)(a.B, {
                    gap: 8,
                    align: "start",
                    children: [
                        r && (0, n.jsx)(o.A, {}),
                        (0, n.jsx)(i.E, {
                            variant: "body-sm/normal",
                            color: r ? "text-feedback-critical" : "text-muted",
                            children: r
                                ? "Could not load Cap data. Your saved data was not changed. Reload to try again."
                                : "Loading Cap data\u2026",
                        }),
                        r && (0, n.jsx)(l.A, {}),
                    ],
                }),
            });
        },
    },
);
