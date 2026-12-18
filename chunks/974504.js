var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(834730),
    a = n(194261),
    c = n(27232),
    u = n(825860),
    d = n(175841),
    m = n(225076),
    f = n(732139),
    g = n(877158),
    h = n(146587),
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
        emojiSubCategory: S = f.tm.NONE,
        isClosing: C = !1,
    } = e;
    return (
        i.useEffect(A, []),
        (0, l.jsxs)("div", {
            className: r()(E.qV, t, { [E.NO]: C }),
            "data-inspector-closing": !!C || void 0,
            children: [
                null != y
                    ? (0, l.jsx)("div", {
                          className: E.ys,
                          "aria-hidden": !0,
                          children: (0, l.jsx)("div", {
                              className: E.Js,
                              style:
                                  y.length > 0
                                      ? (function (e) {
                                            let [t, n = t, l = n] = e;
                                            return { [p[0]]: t, [p[1]]: n, [p[2]]: l };
                                        })(y)
                                      : void 0,
                          }),
                      })
                    : null,
                (0, l.jsx)("div", { className: E.FZ, "aria-hidden": !0, children: n }),
                (0, l.jsxs)("div", {
                    className: E.tC,
                    children: [
                        (0, l.jsx)(o.E, {
                            className: E.jn,
                            variant: "body-md/medium",
                            color: "text-default",
                            children: u,
                        }),
                        null != d &&
                            (0, l.jsx)(o.E, {
                                className: E.Fm,
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: d,
                            }),
                    ],
                }),
                I
                    ? (0, l.jsx)("div", {
                          className: E.Gy,
                          children: (0, l.jsx)(a.LockIcon, {
                              size: "custom",
                              color: "currentColor",
                              "aria-label": h.intl.string(g.default.q1D42l),
                              width: 20,
                              height: 20,
                          }),
                      })
                    : null,
                m
                    ? (0, l.jsx)("div", {
                          className: E.Gy,
                          children: (0, l.jsx)(c.StarIcon, {
                              size: "custom",
                              color: "currentColor",
                              "aria-label": h.intl.formatToPlainString(h.t["+fdUkf"], { names: u }),
                              width: 20,
                              height: 20,
                          }),
                      })
                    : null,
                S === f.tm.NONE
                    ? null != s && (0, l.jsx)("div", { className: E.vK, "aria-hidden": !0, children: s })
                    : (0, l.jsx)(x, { emojiSubCategory: S }, S),
            ],
        })
    );
}
function x(e) {
    let { emojiSubCategory: t } = e,
        n = t === f.tm.TOP_GUILD_EMOJI;
    return (0, l.jsxs)("div", {
        className: r()(E.qS, n ? E.S7 : E.lD),
        children: [
            n
                ? (0, l.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: E.rF })
                : (0, l.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: E.rF }),
            (0, l.jsx)(o.E, {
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
        Ay: function (e) {
            return (0, m.QG)(e)
                ? (0, l.jsx)("div", {
                      className: e.className,
                      hidden: !0,
                      "data-inspector-closing": !!e.isClosing || void 0,
                  })
                : (0, l.jsx)(y, { ...e });
        },
        dR: function (e) {
            let { className: t } = e,
                n = (0, m.FC)();
            return null == n ? null : (0, l.jsx)(y, { ...n, className: t });
        },
    },
);
