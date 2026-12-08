var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(834730),
    a = n(194261),
    c = n(27232),
    u = n(825860),
    d = n(175841),
    m = n(732139),
    f = n(522174),
    h = n(792996),
    g = n(259672);
let E = ["--custom-inspector-glow-color-1", "--custom-inspector-glow-color-2", "--custom-inspector-glow-color-3"],
    p = !1;
function I() {
    if (!p && "u" > typeof CSS && null != CSS.registerProperty)
        for (let e of ((p = !0), E))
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
        className: r()(g.qS, n ? g.S7 : g.lD),
        children: [
            n
                ? (0, i.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: g.rF })
                : (0, i.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: g.rF }),
            (0, i.jsx)(o.E, {
                variant: "body-sm/semibold",
                color: "none",
                children: n ? h.intl.string(h.t.TR2B4T) : h.intl.string(h.t["1aZ4V6"]),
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
                graphicSecondary: s,
                titlePrimary: u,
                titleSecondary: d,
                isFavorite: p = !1,
                isLocked: y = !1,
                glowColors: x,
                emojiSubCategory: _ = m.tm.NONE,
                isClosing: j = !1,
            } = e;
            return (
                l.useEffect(I, []),
                (0, i.jsxs)("div", {
                    className: r()(g.qV, t, { [g.NO]: j }),
                    "data-inspector-closing": !!j || void 0,
                    children: [
                        null != x
                            ? (0, i.jsx)("div", {
                                  className: g.ys,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", {
                                      className: g.Js,
                                      style:
                                          x.length > 0
                                              ? (function (e) {
                                                    let [t, n = t, i = n] = e;
                                                    return { [E[0]]: t, [E[1]]: n, [E[2]]: i };
                                                })(x)
                                              : void 0,
                                  }),
                              })
                            : null,
                        (0, i.jsx)("div", { className: g.FZ, "aria-hidden": !0, children: n }),
                        (0, i.jsxs)("div", {
                            className: g.tC,
                            children: [
                                (0, i.jsx)(o.E, {
                                    className: g.jn,
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: u,
                                }),
                                null != d &&
                                    (0, i.jsx)(o.E, {
                                        className: g.Fm,
                                        variant: "body-xs/medium",
                                        color: "text-muted",
                                        children: d,
                                    }),
                            ],
                        }),
                        y
                            ? (0, i.jsx)("div", {
                                  className: g.Gy,
                                  children: (0, i.jsx)(a.LockIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": h.intl.string(f.default.q1D42l),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        p
                            ? (0, i.jsx)("div", {
                                  className: g.Gy,
                                  children: (0, i.jsx)(c.StarIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": h.intl.formatToPlainString(h.t["+fdUkf"], { names: u }),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        _ === m.tm.NONE
                            ? null != s && (0, i.jsx)("div", { className: g.vK, "aria-hidden": !0, children: s })
                            : (0, i.jsx)(A, { emojiSubCategory: _ }, _),
                    ],
                })
            );
        },
    },
);
