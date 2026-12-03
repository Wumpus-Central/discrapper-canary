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
    E = n(792996),
    h = n(259672);
let g = ["--custom-inspector-glow-color-1", "--custom-inspector-glow-color-2", "--custom-inspector-glow-color-3"],
    I = !1;
function p() {
    if (!I && "u" > typeof CSS && null != CSS.registerProperty)
        for (let e of ((I = !0), g))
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
        className: r()(h.qS, n ? h.S7 : h.lD),
        children: [
            n
                ? (0, i.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: h.rF })
                : (0, i.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: h.rF }),
            (0, i.jsx)(a.E, {
                variant: "body-sm/semibold",
                color: "text-overlay-light",
                children: n ? E.intl.string(E.t.TR2B4T) : E.intl.string(E.t["1aZ4V6"]),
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
                isLocked: _ = !1,
                glowColors: y,
                emojiSubCategory: x = m.tm.NONE,
            } = e;
            return (
                s.useEffect(p, []),
                (0, i.jsxs)("div", {
                    className: r()(h.qV, t),
                    children: [
                        null != y
                            ? (0, i.jsx)("div", {
                                  className: h.ys,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", {
                                      className: h.Js,
                                      style:
                                          y.length > 0
                                              ? (function (e) {
                                                    let [t, n = t, i = n] = e;
                                                    return { [g[0]]: t, [g[1]]: n, [g[2]]: i };
                                                })(y)
                                              : void 0,
                                  }),
                              })
                            : null,
                        (0, i.jsx)("div", { className: h.FZ, "aria-hidden": !0, children: n }),
                        (0, i.jsxs)("div", {
                            className: h.tC,
                            children: [
                                (0, i.jsx)(a.E, {
                                    className: h.jn,
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: u,
                                }),
                                null != d &&
                                    (0, i.jsx)(a.E, {
                                        className: h.Fm,
                                        variant: "body-xs/medium",
                                        color: "text-muted",
                                        children: d,
                                    }),
                            ],
                        }),
                        _
                            ? (0, i.jsx)("div", {
                                  className: h.Gy,
                                  children: (0, i.jsx)(o.LockIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": E.intl.string(f.default.q1D42l),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        I
                            ? (0, i.jsx)("div", {
                                  className: h.Gy,
                                  children: (0, i.jsx)(c.StarIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": E.intl.formatToPlainString(E.t["+fdUkf"], { names: u }),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        x === m.tm.NONE
                            ? null != l && (0, i.jsx)("div", { className: h.vK, "aria-hidden": !0, children: l })
                            : (0, i.jsx)(A, { emojiSubCategory: x }, x),
                    ],
                })
            );
        },
    },
);
