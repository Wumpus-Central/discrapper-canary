n(667532);
var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(435558),
    a = n.n(o),
    c = n(156150),
    u = n(837381),
    d = n(393001),
    m = n(319060),
    f = n(717421),
    g = n(939249),
    h = n(554375),
    E = n(82495),
    p = n(260762),
    I = n(915089),
    A = n(7584),
    y = n(690521),
    x = n(240248),
    S = n(650583),
    C = n(146587),
    _ = n(683829);
let j = (0, I.Ld)(),
    N = d.A.convert.fromCodePoint("1f44f"),
    v = (0, x.xI)(m.A.EMOJI_PICKER_CONSTANTS_DIVERSITY_EMOJI_SIZE);
function b(e) {
    switch (d.A.convert.toCodePoint(e)) {
        case "1f3fb":
            return C.intl.string(C.t["BVK5b/"]);
        case "1f3fc":
            return C.intl.string(C.t.xJWOK8);
        case "1f3fd":
            return C.intl.string(C.t["MB+T5g"]);
        case "1f3fe":
            return C.intl.string(C.t.MODud2);
        case "1f3ff":
            return C.intl.string(C.t["0uzqsc"]);
        default:
            return C.intl.string(C.t.bGN1ow);
    }
}
let R = (e) => {
    let { fade: t, surrogate: n, onClick: i, delay: s, index: r } = e,
        o = (0, u.rm)(`item-${r}`),
        a = y.Ay.getURL(N + n),
        d = (0, f.z)({ opacity: 1, from: { opacity: +!t }, delay: s }, "animate-always");
    return (0, l.jsx)(g.D, {
        ...o,
        role: "option",
        "aria-selected": 0 === r,
        onClick: () => i(n),
        className: _.B6,
        children: (0, l.jsx)(c.animated.div, {
            "aria-label": b(n),
            className: _.g4,
            style: { backgroundImage: `url("${a}")`, ...d },
        }),
    });
};
function O(e) {
    let { id: t, selectedSurrogate: n, onClick: s } = e,
        r = (0, p.A)("diversity"),
        o = (0, f.z)({ height: (v + 14) * (A.W$.length + 1), from: { height: v + 14 }, config: { duration: 125 } }),
        d = i.useRef(r);
    i.useEffect(() => {
        d.current.focusFirstVisibleItem();
    }, []);
    let m = ["", ...A.W$];
    return (
        a().remove(m, (e) => e === n),
        m.unshift(n),
        (0, l.jsx)(u.hD, {
            navigator: r,
            children: (0, l.jsx)(u.PR, {
                children: (e) => {
                    let { ref: n, ...i } = e;
                    return (0, l.jsx)(c.animated.div, {
                        ...i,
                        id: t,
                        ref: n,
                        className: _.J6,
                        style: o,
                        role: "listbox",
                        children: m.map((e, t) =>
                            (0, l.jsx)(R, { index: t, fade: 0 !== t, delay: 20 * t, surrogate: e, onClick: s }, t),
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
                o = y.Ay.getURL(N + n),
                [a, c] = i.useState(!1),
                u = (0, E.A)(null, () => c(!1)),
                d = i.useRef(null);
            return (0, l.jsxs)("div", {
                ref: u,
                className: r()(_.fx, s),
                children: [
                    (0, l.jsx)(g.D, {
                        innerRef: d,
                        className: _.Dj,
                        onClick: function () {
                            c(!0);
                        },
                        "aria-label": C.intl.formatToPlainString(C.t["2SfnMp"], { skinTone: b(n) }),
                        "aria-haspopup": !0,
                        "aria-expanded": a,
                        "aria-controls": j,
                        tabIndex: a ? -1 : 0,
                        children: (0, l.jsx)("div", { className: _.g4, style: { backgroundImage: `url("${o}")` } }),
                    }),
                    a
                        ? (0, l.jsx)("div", {
                              onKeyDown: function (e) {
                                  e.key === S.dh.ESCAPE
                                      ? (e.stopPropagation(), c(!1), null != d.current && d.current.focus())
                                      : "Tab" === e.key && c(!1);
                              },
                              children: (0, l.jsx)(O, {
                                  id: j,
                                  selectedSurrogate: n,
                                  onClick: function (e) {
                                      ((0, h.dK)(e, "picker_header"), c(!1), t.current?.focus());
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
