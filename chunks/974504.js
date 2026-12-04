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
    f = n(522174),
    g = n(792996),
    E = n(259672);
let h = ["--custom-inspector-glow-color-1", "--custom-inspector-glow-color-2", "--custom-inspector-glow-color-3"],
    I = !1;
function p() {
    if (!I && "u" > typeof CSS && null != CSS.registerProperty)
        for (let e of ((I = !0), h))
            try {
                CSS.registerProperty({ name: e, syntax: "<color>", inherits: !1, initialValue: "transparent" });
            } catch {
                continue;
            }
}
function A(e) {
    let { emojiSubCategory: t } = e,
        n = t === m.tm.TOP_GUILD_EMOJI;
    return (0, i.jsxs)("div", {
        className: r()(E.qS, n ? E.S7 : E.lD),
        children: [
            n
                ? (0, i.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: E.rF })
                : (0, i.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: E.rF }),
            (0, i.jsx)(a.E, {
                variant: "body-sm/semibold",
                color: "none",
                children: n ? g.intl.string(g.t.TR2B4T) : g.intl.string(g.t["1aZ4V6"]),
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
                isFavorite: I = !1,
                isLocked: x = !1,
                glowColors: y,
                emojiSubCategory: _ = m.tm.NONE,
            } = e;
            return (
                s.useEffect(p, []),
                (0, i.jsxs)("div", {
                    className: r()(E.qV, t),
                    children: [
                        null != y
                            ? (0, i.jsx)("div", {
                                  className: E.ys,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", {
                                      className: E.Js,
                                      style:
                                          y.length > 0
                                              ? (function (e) {
                                                    let [t, n = t, i = n] = e;
                                                    return { [h[0]]: t, [h[1]]: n, [h[2]]: i };
                                                })(y)
                                              : void 0,
                                  }),
                              })
                            : null,
                        (0, i.jsx)("div", { className: E.FZ, "aria-hidden": !0, children: n }),
                        (0, i.jsxs)("div", {
                            className: E.tC,
                            children: [
                                (0, i.jsx)(a.E, {
                                    className: E.jn,
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: u,
                                }),
                                null != d &&
                                    (0, i.jsx)(a.E, {
                                        className: E.Fm,
                                        variant: "body-xs/medium",
                                        color: "text-muted",
                                        children: d,
                                    }),
                            ],
                        }),
                        x
                            ? (0, i.jsx)("div", {
                                  className: E.Gy,
                                  children: (0, i.jsx)(o.LockIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": g.intl.string(f.default.q1D42l),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        I
                            ? (0, i.jsx)("div", {
                                  className: E.Gy,
                                  children: (0, i.jsx)(c.StarIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": g.intl.formatToPlainString(g.t["+fdUkf"], { names: u }),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        _ === m.tm.NONE
                            ? null != l && (0, i.jsx)("div", { className: E.vK, "aria-hidden": !0, children: l })
                            : (0, i.jsx)(A, { emojiSubCategory: _ }, _),
                    ],
                })
            );
        },
    },
);
