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
    E = r(650583),
    m = r(792996),
    h = r(47299);
let p = i.memo(function (e) {
    let { width: t, height: r, src: l, gifSrc: p, url: S, format: y, className: R } = e,
        [G, F] = i.useState(!1),
        [C, A] = i.useState(!1),
        T = (0, d.km)((0, f.xo)(S), C),
        w = T ? m.intl.string(m.t["5/NS74"]) : m.intl.string(m.t.nIH0v8),
        v = T ? a.StarIcon : s.StarOutlineIcon;
    function N(e) {
        (e.preventDefault(),
            e.stopPropagation(),
            F(!0),
            T
                ? (0, f.Tr)(S)
                : ((0, f.wg)({ url: S, src: l, gifSrc: p, width: t, height: r, format: y }),
                  I._.dispatch(_.jej.FAVORITE_GIF)));
    }
    function U() {
        ((0, g.cE)(), A(!0));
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
            text: w,
            children: (0, n.jsx)(c.D, {
                "aria-label": w,
                ignoreKeyPress: !0,
                className: o()(R, h.jj, { [h.wH]: T, [h.TV]: G }),
                onMouseDown: (e) => e.preventDefault(),
                onMouseEnter: U,
                onFocus: U,
                onClick: N,
                onKeyDown: function (e) {
                    (e.key === E.dh.ENTER || e.key === E.dh.SPACE) && N(e);
                },
                onDoubleClick: (e) => e.preventDefault(),
                children: (0, n.jsx)(v, {
                    color: "currentColor",
                    className: h.Kk,
                    size: "custom",
                    width: 20,
                    height: 20,
                }),
            }),
        })
    );
});
r.d(t, {}, { A: p });
