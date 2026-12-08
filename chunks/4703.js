n(667532);
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(435558),
    o = n.n(a),
    c = n(156150),
    u = n(837381),
    d = n(393001),
    m = n(319060),
    f = n(717421),
    h = n(939249),
    g = n(554375),
    E = n(82495),
    p = n(260762),
    I = n(915089),
    A = n(7584),
    y = n(690521),
    x = n(240248),
    j = n(650583),
    N = n(792996),
    C = n(683829);
let S = (0, I.Ld)(),
    _ = d.A.convert.fromCodePoint("1f44f"),
    v = (0, x.xI)(m.A.EMOJI_PICKER_CONSTANTS_DIVERSITY_EMOJI_SIZE);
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
let R = (e) => {
    let { fade: t, surrogate: n, onClick: l, delay: s, index: r } = e,
        a = (0, u.rm)(`item-${r}`),
        o = y.Ay.getURL(_ + n),
        d = (0, f.z)({ opacity: 1, from: { opacity: +!t }, delay: s }, "animate-always");
    return (0, i.jsx)(h.D, {
        ...a,
        role: "option",
        "aria-selected": 0 === r,
        onClick: () => l(n),
        className: C.B6,
        children: (0, i.jsx)(c.animated.div, {
            "aria-label": b(n),
            className: C.g4,
            style: { backgroundImage: `url("${o}")`, ...d },
        }),
    });
};
function O(e) {
    let { id: t, selectedSurrogate: n, onClick: s } = e,
        r = (0, p.A)("diversity"),
        a = (0, f.z)({ height: (v + 14) * (A.W$.length + 1), from: { height: v + 14 }, config: { duration: 125 } }),
        d = l.useRef(r);
    l.useEffect(() => {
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
                    let { ref: n, ...l } = e;
                    return (0, i.jsx)(c.animated.div, {
                        ...l,
                        id: t,
                        ref: n,
                        className: C.J6,
                        style: a,
                        role: "listbox",
                        children: m.map((e, t) =>
                            (0, i.jsx)(R, { index: t, fade: 0 !== t, delay: 20 * t, surrogate: e, onClick: s }, t),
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
            let { searchBarRef: t, selectedSurrogate: n, className: s } = e,
                a = y.Ay.getURL(_ + n),
                [o, c] = l.useState(!1),
                u = (0, E.A)(null, () => c(!1)),
                d = l.useRef(null);
            return (0, i.jsxs)("div", {
                ref: u,
                className: r()(C.fx, s),
                children: [
                    (0, i.jsx)(h.D, {
                        innerRef: d,
                        className: C.Dj,
                        onClick: function () {
                            c(!0);
                        },
                        "aria-label": N.intl.formatToPlainString(N.t["2SfnMp"], { skinTone: b(n) }),
                        "aria-haspopup": !0,
                        "aria-expanded": o,
                        "aria-controls": S,
                        tabIndex: o ? -1 : 0,
                        children: (0, i.jsx)("div", { className: C.g4, style: { backgroundImage: `url("${a}")` } }),
                    }),
                    o
                        ? (0, i.jsx)("div", {
                              onKeyDown: function (e) {
                                  e.key === j.dh.ESCAPE
                                      ? (e.stopPropagation(), c(!1), null != d.current && d.current.focus())
                                      : "Tab" === e.key && c(!1);
                              },
                              children: (0, i.jsx)(O, {
                                  id: S,
                                  selectedSurrogate: n,
                                  onClick: function (e) {
                                      ((0, g.dK)(e), c(!1), t.current?.focus());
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
