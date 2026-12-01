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
    E = n(717421),
    f = n(939249),
    I = n(554375),
    g = n(82495),
    h = n(260762),
    A = n(915089),
    p = n(7584),
    N = n(690521),
    _ = n(240248),
    C = n(650583),
    j = n(792996),
    y = n(683829);
let x = (0, A.Ld)(),
    S = d.A.convert.fromCodePoint("1f44f"),
    O = (0, _.xI)(m.A.EMOJI_PICKER_CONSTANTS_DIVERSITY_EMOJI_SIZE);
function b(e) {
    switch (d.A.convert.toCodePoint(e)) {
        case "1f3fb":
            return j.intl.string(j.t["BVK5b/"]);
        case "1f3fc":
            return j.intl.string(j.t.xJWOK8);
        case "1f3fd":
            return j.intl.string(j.t["MB+T5g"]);
        case "1f3fe":
            return j.intl.string(j.t.MODud2);
        case "1f3ff":
            return j.intl.string(j.t["0uzqsc"]);
        default:
            return j.intl.string(j.t.bGN1ow);
    }
}
let T = (e) => {
    let { fade: t, surrogate: n, onClick: s, delay: l, index: r } = e,
        a = (0, u.rm)(`item-${r}`),
        o = N.Ay.getURL(S + n),
        d = (0, E.z)({ opacity: 1, from: { opacity: +!t }, delay: l }, "animate-always");
    return (0, i.jsx)(f.D, {
        ...a,
        role: "option",
        "aria-selected": 0 === r,
        onClick: () => s(n),
        className: y.B6,
        children: (0, i.jsx)(c.animated.div, {
            "aria-label": b(n),
            className: y.g4,
            style: { backgroundImage: `url("${o}")`, ...d },
        }),
    });
};
function v(e) {
    let { id: t, selectedSurrogate: n, onClick: l } = e,
        r = (0, h.A)("diversity"),
        a = (0, E.z)({ height: (O + 14) * (p.W$.length + 1), from: { height: O + 14 }, config: { duration: 125 } }),
        d = s.useRef(r);
    s.useEffect(() => {
        d.current.focusFirstVisibleItem();
    }, []);
    let m = ["", ...p.W$];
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
                        className: y.J6,
                        style: a,
                        role: "listbox",
                        children: m.map((e, t) =>
                            (0, i.jsx)(T, { index: t, fade: 0 !== t, delay: 20 * t, surrogate: e, onClick: l }, t),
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
                a = N.Ay.getURL(S + n),
                [o, c] = s.useState(!1),
                u = (0, g.A)(null, () => c(!1)),
                d = s.useRef(null);
            return (0, i.jsxs)("div", {
                ref: u,
                className: r()(y.fx, l),
                children: [
                    (0, i.jsx)(f.D, {
                        innerRef: d,
                        className: y.Dj,
                        onClick: function () {
                            c(!0);
                        },
                        "aria-label": j.intl.formatToPlainString(j.t["2SfnMp"], { skinTone: b(n) }),
                        "aria-haspopup": !0,
                        "aria-expanded": o,
                        "aria-controls": x,
                        tabIndex: o ? -1 : 0,
                        children: (0, i.jsx)("div", { className: y.g4, style: { backgroundImage: `url("${a}")` } }),
                    }),
                    o
                        ? (0, i.jsx)("div", {
                              onKeyDown: function (e) {
                                  e.key === C.dh.ESCAPE
                                      ? (e.stopPropagation(), c(!1), null != d.current && d.current.focus())
                                      : "Tab" === e.key && c(!1);
                              },
                              children: (0, i.jsx)(v, {
                                  id: x,
                                  selectedSurrogate: n,
                                  onClick: function (e) {
                                      ((0, I.dK)(e), c(!1), t.current?.focus());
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
