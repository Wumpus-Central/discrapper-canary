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
    g = n(259672);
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
        className: r()(g.qS, n ? g.S7 : g.lD),
        children: [
            n
                ? (0, i.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: g.rF })
                : (0, i.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: g.rF }),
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
                isLocked: x = !1,
                glowColors: _,
                emojiSubCategory: y = m.tm.NONE,
            } = e;
            return (
                s.useEffect(p, []),
                (0, i.jsxs)("div", {
                    className: r()(g.qV, t),
                    children: [
                        null != _
                            ? (0, i.jsx)("div", {
                                  className: g.ys,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", {
                                      className: g.Js,
                                      style:
                                          _.length > 0
                                              ? (function (e) {
                                                    let [t, n = t, i = n] = e;
                                                    return { [h[0]]: t, [h[1]]: n, [h[2]]: i };
                                                })(_)
                                              : void 0,
                                  }),
                              })
                            : null,
                        (0, i.jsx)("div", { className: g.FZ, "aria-hidden": !0, children: n }),
                        (0, i.jsxs)("div", {
                            className: g.tC,
                            children: [
                                (0, i.jsx)(a.E, {
                                    className: g.jn,
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: u,
                                }),
                                null != d &&
                                    (0, i.jsx)(a.E, {
                                        className: g.Fm,
                                        variant: "body-xs/medium",
                                        color: "text-muted",
                                        children: d,
                                    }),
                            ],
                        }),
                        x
                            ? (0, i.jsx)("div", {
                                  className: g.Gy,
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
                                  className: g.Gy,
                                  children: (0, i.jsx)(c.StarIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      "aria-label": E.intl.formatToPlainString(E.t["+fdUkf"], { names: u }),
                                      width: 20,
                                      height: 20,
                                  }),
                              })
                            : null,
                        y === m.tm.NONE
                            ? null != l && (0, i.jsx)("div", { className: g.vK, "aria-hidden": !0, children: l })
                            : (0, i.jsx)(A, { emojiSubCategory: y }, y),
                    ],
                })
            );
        },
    },
);
