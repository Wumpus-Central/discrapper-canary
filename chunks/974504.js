var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(834730),
    o = n(194261),
    c = n(27232),
    u = n(825860),
    d = n(175841),
    m = n(732139),
    E = n(522174),
    f = n(792996),
    I = n(259672);
let g = ["--custom-inspector-glow-color-1", "--custom-inspector-glow-color-2", "--custom-inspector-glow-color-3"],
    h = !1;
function A() {
    if (!h && "u" > typeof CSS && null != CSS.registerProperty)
        for (let e of ((h = !0), g))
            try {
                CSS.registerProperty({ name: e, syntax: "<color>", inherits: !1, initialValue: "transparent" });
            } catch {
                continue;
            }
}
function p(e) {
    let { emojiSubCategory: t } = e,
        n = t === m.tm.TOP_GUILD_EMOJI;
    return (0, i.jsxs)("div", {
        className: r()(I.qS, n ? I.S7 : I.lD),
        children: [
            n
                ? (0, i.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: I.rF })
                : (0, i.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: I.rF }),
            (0, i.jsx)(a.E, {
                variant: "body-sm/semibold",
                color: "text-overlay-light",
                children: n ? f.intl.string(f.t.TR2B4T) : f.intl.string(f.t["1aZ4V6"]),
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                className: t,
                graphicPrimary: n,
                graphicSecondary: l,
                titlePrimary: u,
                titleSecondary: d,
                isFavorite: h = !1,
                isLocked: N = !1,
                glowColors: _,
                emojiSubCategory: C = m.tm.NONE,
            } = e;
            return (
                s.useEffect(A, []),
                (0, i.jsxs)("div", {
                    className: r()(I.qV, t),
                    children: [
                        null != _
                            ? (0, i.jsx)("div", {
                                  className: I.ys,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", {
                                      className: I.Js,
                                      style:
                                          _.length > 0
                                              ? (function (e) {
                                                    let [t, n = t, i = n] = e;
                                                    return { [g[0]]: t, [g[1]]: n, [g[2]]: i };
                                                })(_)
                                              : void 0,
                                  }),
                              })
                            : null,
                        (0, i.jsx)("div", { className: I.FZ, "aria-hidden": !0, children: n }),
                        (0, i.jsxs)("div", {
                            className: I.tC,
                            children: [
                                (0, i.jsx)(a.E, {
                                    className: I.jn,
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: u,
                                }),
                                null != d &&
                                    (0, i.jsx)(a.E, {
                                        className: I.Fm,
                                        variant: "body-xs/medium",
                                        color: "text-muted",
                                        children: d,
                                    }),
                            ],
                        }),
                        N
                            ? (0, i.jsx)("div", {
                                  className: I.Gy,
                                  children: (0, i.jsx)(o.LockIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": f.intl.string(E.default.q1D42l),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        h
                            ? (0, i.jsx)("div", {
                                  className: I.Gy,
                                  children: (0, i.jsx)(c.StarIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": f.intl.formatToPlainString(f.t["+fdUkf"], { names: u }),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        C === m.tm.NONE
                            ? null != l && (0, i.jsx)("div", { className: I.vK, "aria-hidden": !0, children: l })
                            : (0, i.jsx)(p, { emojiSubCategory: C }, C),
                    ],
                })
            );
        },
    },
);
