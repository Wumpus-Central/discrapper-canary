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
    f = n(515293),
    g = n(732139),
    h = n(250804),
    E = n(146587),
    p = n(972802),
    I = n(259672);
let A = ["--custom-inspector-glow-color-1", "--custom-inspector-glow-color-2", "--custom-inspector-glow-color-3"],
    y = !1;
function x() {
    if (!y && "u" > typeof CSS && null != CSS.registerProperty)
        for (let e of ((y = !0), A))
            try {
                CSS.registerProperty({ name: e, syntax: "<color>", inherits: !1, initialValue: "transparent" });
            } catch {
                continue;
            }
}
function S(e) {
    let {
        className: t,
        graphicPrimary: n,
        graphicSecondary: s,
        titlePrimary: u,
        titleSecondary: d,
        isFavorite: m = !1,
        favoriteKey: y,
        isFavoritePopping: S = !1,
        isLocked: C = !1,
        glowColors: _,
        emojiSubCategory: N = g.tm.NONE,
        isClosing: v = !1,
    } = e;
    l.useEffect(x, []);
    let b = (0, f.qN)(y ?? u, m) || S;
    return (0, i.jsxs)("div", {
        className: r()(I.qV, t, { [I.NO]: v }),
        "data-inspector-closing": !!v || void 0,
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
                                        return { [A[0]]: t, [A[1]]: n, [A[2]]: i };
                                    })(_)
                                  : void 0,
                      }),
                  })
                : null,
            (0, i.jsx)("div", { className: I.FZ, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("div", {
                className: I.tC,
                children: [
                    (0, i.jsx)(o.E, { className: I.jn, variant: "body-md/medium", color: "text-default", children: u }),
                    null != d &&
                        (0, i.jsx)(o.E, {
                            className: I.Fm,
                            variant: "body-xs/medium",
                            color: "text-muted",
                            children: d,
                        }),
                ],
            }),
            C
                ? (0, i.jsx)("div", {
                      className: I.Gy,
                      children: (0, i.jsx)(a.LockIcon, {
                          size: "custom",
                          color: "currentColor",
                          "aria-label": E.intl.string(h.default.q1D42l),
                          width: 20,
                          height: 20,
                      }),
                  })
                : null,
            m
                ? (0, i.jsx)("div", {
                      className: r()(I.Gy, { [p.gl]: b }),
                      children: (0, i.jsx)(c.StarIcon, {
                          size: "custom",
                          color: "currentColor",
                          "aria-label": E.intl.formatToPlainString(E.t["+fdUkf"], { names: u }),
                          width: 20,
                          height: 20,
                      }),
                  })
                : null,
            N === g.tm.NONE
                ? null != s && (0, i.jsx)("div", { className: I.vK, "aria-hidden": !0, children: s })
                : (0, i.jsx)(j, { emojiSubCategory: N }, N),
        ],
    });
}
function j(e) {
    let { emojiSubCategory: t } = e,
        n = t === g.tm.TOP_GUILD_EMOJI;
    return (0, i.jsxs)("div", {
        className: r()(I.qS, n ? I.S7 : I.lD),
        children: [
            n
                ? (0, i.jsx)(u.FireIcon, { size: "custom", color: "currentColor", className: I.rF })
                : (0, i.jsx)(d.SparklesIcon, { size: "custom", color: "currentColor", className: I.rF }),
            (0, i.jsx)(o.E, {
                variant: "body-sm/semibold",
                color: "none",
                children: n ? E.intl.string(E.t.TR2B4T) : E.intl.string(E.t["1aZ4V6"]),
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let t = (0, m.QG)(e),
                n = (0, f.cc)(t ? null : e) ?? e;
            return t
                ? (0, i.jsx)("div", {
                      className: e.className,
                      hidden: !0,
                      "data-inspector-closing": !!e.isClosing || void 0,
                  })
                : (0, i.jsx)(S, { ...n });
        },
        dR: function (e) {
            let { className: t } = e,
                n = (0, f.cc)((0, m.FC)());
            return null == n ? null : (0, i.jsx)(S, { ...n, className: t });
        },
    },
);
