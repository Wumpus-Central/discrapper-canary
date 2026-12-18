var r = n(477900);
n(582128);
var o = n(834730),
    a = n(227909),
    i = n(474613),
    l = n(237688);
n.d(
    t,
    {},
    {
        d: function (e, t, n) {
            let r = t.length;
            return [e, 0 === r ? void 0 : `${r} PR${1 === r ? "" : "s"}`, "" === n ? void 0 : `${n} ago`]
                .filter(Boolean)
                .join(" \xb7 ");
        },
        z: function (e) {
            let {
                statusLabel: t,
                status: n,
                statusEmoji: s,
                handoff: _,
                muted: c,
                accessory: d,
                time: p,
                fullDate: u,
            } = e;
            return (0, r.jsxs)("span", {
                className: l.Fu,
                children: [
                    (0, r.jsxs)("span", {
                        className: l.Fx,
                        children: [
                            t ??
                                (0, r.jsx)(i.A, {
                                    status: n,
                                    statusEmoji: s,
                                    label: (0, a.DK)(n, s),
                                    showIcon: !1,
                                    muted: c,
                                }),
                            _
                                ? (0, r.jsxs)(r.Fragment, {
                                      children: [
                                          (0, r.jsx)("span", { "aria-hidden": !0, children: "\xb7" }),
                                          (0, r.jsx)("span", { children: "Waiting on you" }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    (0, r.jsxs)("span", {
                        className: l.yS,
                        children: [
                            d,
                            (0, r.jsx)(o.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: l.Ux,
                                title: u,
                                children: p,
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
