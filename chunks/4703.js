n(667532);
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(435558),
    o = n.n(a),
    c = n(156150),
    u = n(837381),
    d = n(393001),
    m = n(319060),
    f = n(717421),
    E = n(939249),
    h = n(554375),
    g = n(82495),
    I = n(260762),
    p = n(915089),
    A = n(7584),
    _ = n(690521),
    y = n(240248),
    x = n(650583),
    N = n(792996),
    j = n(683829);
let C = (0, p.Ld)(),
    S = d.A.convert.fromCodePoint("1f44f"),
    v = (0, y.xI)(m.A.EMOJI_PICKER_CONSTANTS_DIVERSITY_EMOJI_SIZE);
function b(e) {
    switch (d.A.convert.toCodePoint(e)) {
        case "1f3fb":
            return N.intl.string(N.t["BVK5b/"]);
        case "1f3fc":
            return N.intl.string(N.t.xJWOK8);
        case "1f3fd":
            return N.intl.string(N.t["MB+T5g"]);
        case "1f3fe":
            return N.intl.string(N.t.MODud2);
        case "1f3ff":
            return N.intl.string(N.t["0uzqsc"]);
        default:
            return N.intl.string(N.t.bGN1ow);
    }
}
let O = (e) => {
    let { fade: t, surrogate: n, onClick: s, delay: l, index: r } = e,
        a = (0, u.rm)(`item-${r}`),
        o = _.Ay.getURL(S + n),
        d = (0, f.z)({ opacity: 1, from: { opacity: +!t }, delay: l }, "animate-always");
    return (0, i.jsx)(E.D, {
        ...a,
        role: "option",
        "aria-selected": 0 === r,
        onClick: () => s(n),
        className: j.B6,
        children: (0, i.jsx)(c.animated.div, {
            "aria-label": b(n),
            className: j.g4,
            style: { backgroundImage: `url("${o}")`, ...d },
        }),
    });
};
function T(e) {
    let { id: t, selectedSurrogate: n, onClick: l } = e,
        r = (0, I.A)("diversity"),
        a = (0, f.z)({ height: (v + 14) * (A.W$.length + 1), from: { height: v + 14 }, config: { duration: 125 } }),
        d = s.useRef(r);
    s.useEffect(() => {
        d.current.focusFirstVisibleItem();
    }, []);
    let m = ["", ...A.W$];
    return (
        o().remove(m, (e) => e === n),
        m.unshift(n),
        (0, i.jsx)(u.hD, {
            navigator: r,
            children: (0, i.jsx)(u.PR, {
                children: (e) => {
                    let { ref: n, ...s } = e;
                    return (0, i.jsx)(c.animated.div, {
                        ...s,
                        id: t,
                        ref: n,
                        className: j.J6,
                        style: a,
                        role: "listbox",
                        children: m.map((e, t) =>
                            (0, i.jsx)(O, { index: t, fade: 0 !== t, delay: 20 * t, surrogate: e, onClick: l }, t),
                        ),
                    });
                },
            }),
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { searchBarRef: t, selectedSurrogate: n, className: l } = e,
                a = _.Ay.getURL(S + n),
                [o, c] = s.useState(!1),
                u = (0, g.A)(null, () => c(!1)),
                d = s.useRef(null);
            return (0, i.jsxs)("div", {
                ref: u,
                className: r()(j.fx, l),
                children: [
                    (0, i.jsx)(E.D, {
                        innerRef: d,
                        className: j.Dj,
                        onClick: function () {
                            c(!0);
                        },
                        "aria-label": N.intl.formatToPlainString(N.t["2SfnMp"], { skinTone: b(n) }),
                        "aria-haspopup": !0,
                        "aria-expanded": o,
                        "aria-controls": C,
                        tabIndex: o ? -1 : 0,
                        children: (0, i.jsx)("div", { className: j.g4, style: { backgroundImage: `url("${a}")` } }),
                    }),
                    o
                        ? (0, i.jsx)("div", {
                              onKeyDown: function (e) {
                                  e.key === x.dh.ESCAPE
                                      ? (e.stopPropagation(), c(!1), null != d.current && d.current.focus())
                                      : "Tab" === e.key && c(!1);
                              },
                              children: (0, i.jsx)(T, {
                                  id: C,
                                  selectedSurrogate: n,
                                  onClick: function (e) {
                                      ((0, h.dK)(e), c(!1), t.current?.focus());
                                  },
                              }),
                          })
                        : null,
                ],
            });
        },
        r: b,
    },
);
