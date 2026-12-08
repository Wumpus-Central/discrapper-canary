var n = r(477900),
    i = r(582128),
    l = r(503698),
    o = r.n(l),
    a = r(27232),
    s = r(505930),
    u = r(866665),
    c = r(939249),
    f = r(497685),
    d = r(996566),
    g = r(594061),
    I = r(188567),
    _ = r(652215),
    h = r(650583),
    E = r(792996),
    m = r(47299);
let p = i.memo(function (e) {
    let { width: t, height: r, src: l, gifSrc: p, url: S, format: y, className: R } = e,
        [G, F] = i.useState(!1),
        [A, C] = i.useState(!1),
        T = (0, d.km)((0, f.xo)(S), A),
        v = T ? E.intl.string(E.t["5/NS74"]) : E.intl.string(E.t.nIH0v8),
        w = T ? a.StarIcon : s.StarOutlineIcon;
    function D(e) {
        (e.preventDefault(),
            e.stopPropagation(),
            F(!0),
            T
                ? (0, f.Tr)(S)
                : ((0, f.wg)({ url: S, src: l, gifSrc: p, width: t, height: r, format: y }),
                  I._.dispatch(_.jej.FAVORITE_GIF)));
    }
    function N() {
        ((0, g.cE)(), C(!0));
    }
    return (
        i.useEffect(() => {
            if (!G) return;
            let e = setTimeout(() => {
                F(!1);
            }, 500);
            return () => clearTimeout(e);
        }, [G]),
        (0, n.jsx)(u.m, {
            text: v,
            children: (0, n.jsx)(c.D, {
                "aria-label": v,
                ignoreKeyPress: !0,
                className: o()(R, m.jj, { [m.wH]: T, [m.TV]: G }),
                onMouseDown: (e) => e.preventDefault(),
                onMouseEnter: N,
                onFocus: N,
                onClick: D,
                onKeyDown: function (e) {
                    (e.key === h.dh.ENTER || e.key === h.dh.SPACE) && D(e);
                },
                onDoubleClick: (e) => e.preventDefault(),
                children: (0, n.jsx)(w, {
                    color: "currentColor",
                    className: m.Kk,
                    size: "custom",
                    width: 20,
                    height: 20,
                }),
            }),
        })
    );
});
r.d(t, {}, { A: p });
