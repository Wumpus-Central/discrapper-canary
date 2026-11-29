var n = t(477900);
t(582128);
var a = t(331322),
    r = t(834730);
if (221552 == t.j) var i = t(825484);
var s = t(821609),
    u = t(709753),
    o = t(258576),
    d = t(792996);
t.d(
    l,
    {},
    {
        K: function (e) {
            let { projectId: l, approval: t } = e,
                { id: c, host: f, reason: m } = t;
            return (0, n.jsxs)(a.B, {
                gap: 8,
                align: "start",
                role: "group",
                "aria-label": d.intl.string(o.default.W4DsVo),
                children: [
                    (0, n.jsx)(r.E, {
                        variant: "body-xs/semibold",
                        color: "text-brand",
                        tag: "span",
                        children: d.intl.string(o.default.W4DsVo),
                    }),
                    (0, n.jsx)(r.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: d.intl.format(o.default.E4Gc7e, { host: f }),
                    }),
                    "" !== m
                        ? (0, n.jsx)(r.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              selectable: !0,
                              children: d.intl.format(o.default["5poqiN"], { reason: m }),
                          })
                        : null,
                    (0, n.jsxs)(i.e, {
                        size: "sm",
                        direction: "horizontal",
                        children: [
                            (0, n.jsx)(s.$, {
                                variant: "primary",
                                onClick: () => (0, u.kA)(l, c, "once"),
                                text: d.intl.string(o.default.B05C3K),
                            }),
                            (0, n.jsx)(s.$, {
                                variant: "secondary",
                                onClick: () => (0, u.kA)(l, c, "always"),
                                text: d.intl.string(o.default["rGv+om"]),
                            }),
                            (0, n.jsx)(s.$, {
                                variant: "secondary",
                                onClick: () => (0, u.kA)(l, c, "deny"),
                                text: d.intl.string(o.default.vWkaSE),
                            }),
                        ],
                    }),
                ],
            });
        },
        u: function (e) {
            let { projectId: l } = e,
                t = (0, u.PI)(l);
            return null == t
                ? null
                : (0, n.jsxs)(a.B, {
                      gap: 8,
                      role: "group",
                      "aria-label": d.intl.string(o.default.Ufr2wk),
                      children: [
                          (0, n.jsx)(r.E, {
                              variant: "body-md/medium",
                              color: "text-strong",
                              children: d.intl.string(o.default.Ufr2wk),
                          }),
                          (0, n.jsx)(r.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: d.intl.string(o.default.wremls),
                          }),
                          0 === t.length
                              ? (0, n.jsx)(r.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: d.intl.string(o.default.AweHIi),
                                })
                              : t.map((e) =>
                                    (0, n.jsxs)(
                                        a.B,
                                        {
                                            direction: "horizontal",
                                            justify: "space-between",
                                            align: "center",
                                            role: "group",
                                            "aria-label": e,
                                            children: [
                                                (0, n.jsx)(r.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-default",
                                                    selectable: !0,
                                                    children: e,
                                                }),
                                                (0, n.jsx)(s.$, {
                                                    variant: "secondary",
                                                    size: "sm",
                                                    text: d.intl.string(o.default["4r+tVj"]),
                                                    onClick: () => (0, u.t6)(l, e),
                                                }),
                                            ],
                                        },
                                        e,
                                    ),
                                ),
                      ],
                  });
        },
    },
);
