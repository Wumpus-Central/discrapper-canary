var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(834730),
    a = n(194261),
    c = n(27232),
    u = n(825860),
    d = n(175841),
    m = n(225076),
    f = n(732139),
    h = n(522174),
    g = n(146587),
    E = n(259672);
let p = ["--custom-inspector-glow-color-1", "--custom-inspector-glow-color-2", "--custom-inspector-glow-color-3"],
    I = !1;
function A() {
    if (!I && "u" > typeof CSS && null != CSS.registerProperty)
        for (let e of ((I = !0), p))
            try {
                CSS.registerProperty({ name: e, syntax: "<color>", inherits: !1, initialValue: "transparent" });
            } catch {
                continue;
            }
}
function y(e) {
    let {
        className: t,
        graphicPrimary: n,
        graphicSecondary: s,
        titlePrimary: u,
        titleSecondary: d,
        isFavorite: m = !1,
        isLocked: I = !1,
        glowColors: y,
        emojiSubCategory: C = f.tm.NONE,
        isClosing: _ = !1,
    } = e;
    return (
        l.useEffect(A, []),
        (0, i.jsxs)("div", {
            className: r()(E.qV, t, { [E.NO]: _ }),
            "data-inspector-closing": !!_ || void 0,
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
                                            return { [p[0]]: t, [p[1]]: n, [p[2]]: i };
                                        })(y)
                                      : void 0,
                          }),
                      })
                    : null,
                (0, i.jsx)("div", { className: E.FZ, "aria-hidden": !0, children: n }),
                (0, i.jsxs)("div", {
                    className: E.tC,
                    children: [
                        (0, i.jsx)(o.E, {
                            className: E.jn,
                            variant: "body-md/medium",
                            color: "text-default",
                            children: u,
                        }),
                        null != d &&
                            (0, i.jsx)(o.E, {
                                className: E.Fm,
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: d,
                            }),
                    ],
                }),
                I
                    ? (0, i.jsx)("div", {
                          className: E.Gy,
                          children: (0, i.jsx)(a.LockIcon, {
                              size: "custom",
                              color: "currentColor",
                              "aria-label": g.intl.string(h.default.q1D42l),
                              width: 20,
                              height: 20,
                          }),
                      })
                    : null,
                m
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
                C === f.tm.NONE
                    ? null != s && (0, i.jsx)("div", { className: E.vK, "aria-hidden": !0, children: s })
                    : (0, i.jsx)(x, { emojiSubCategory: C }, C),
            ],
        })
    );
}
function x(e) {
    let { emojiSubCategory: t } = e,
        n = t === f.tm.TOP_GUILD_EMOJI;
    return (0, i.jsxs)("div", {
        className: r()(E.qS, n ? E.S7 : E.lD),
        children: [
            n
                ? (0, i.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: E.rF })
                : (0, i.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: E.rF }),
            (0, i.jsx)(o.E, {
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
        Ay: function (e) {
            return (0, m.QG)(e)
                ? (0, i.jsx)("div", {
                      className: e.className,
                      hidden: !0,
                      "data-inspector-closing": !!e.isClosing || void 0,
                  })
                : (0, i.jsx)(y, { ...e });
        },
        dR: function (e) {
            let { className: t } = e,
                n = (0, m.FC)();
            return null == n ? null : (0, i.jsx)(y, { ...n, className: t });
        },
    },
);
