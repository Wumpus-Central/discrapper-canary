var n = r(477900),
    i = r(582128),
    l = r(503698),
    o = r.n(l),
    a = r(27232),
    s = r(505930),
    u = r(866665),
    c = r(939249),
    d = r(497685),
    f = r(996566),
    _ = r(594061),
    E = r(188567),
    I = r(652215),
    h = r(650583),
    S = r(792996),
    g = r(47299);
let m = i.memo(function (e) {
    let { width: t, height: r, src: l, gifSrc: m, url: p, format: R, className: y } = e,
        [F, G] = i.useState(!1),
        [C, A] = i.useState(!1),
        T = (0, f.km)((0, d.xo)(p), C),
        w = T ? S.intl.string(S.t["5/NS74"]) : S.intl.string(S.t.nIH0v8),
        N = T ? a.StarIcon : s.StarOutlineIcon;
    function D(e) {
        (e.preventDefault(),
            e.stopPropagation(),
            G(!0),
            T
                ? (0, d.Tr)(p)
                : ((0, d.wg)({ url: p, src: l, gifSrc: m, width: t, height: r, format: R }),
                  E._.dispatch(I.jej.FAVORITE_GIF)));
    }
    function v() {
        ((0, _.cE)(), A(!0));
    }
    return (
        i.useEffect(() => {
            if (!F) return;
            let e = setTimeout(() => {
                G(!1);
            }, 500);
            return () => clearTimeout(e);
        }, [F]),
        (0, n.jsx)(u.m, {
            text: w,
            children: (0, n.jsx)(c.D, {
                "aria-label": w,
                ignoreKeyPress: !0,
                className: o()(y, g.jj, { [g.wH]: T, [g.TV]: F }),
                onMouseDown: (e) => e.preventDefault(),
                onMouseEnter: v,
                onFocus: v,
                onClick: D,
                onKeyDown: function (e) {
                    (e.key === h.dh.ENTER || e.key === h.dh.SPACE) && D(e);
                },
                onDoubleClick: (e) => e.preventDefault(),
                children: (0, n.jsx)(N, {
                    color: "currentColor",
                    className: g.Kk,
                    size: "custom",
                    width: 20,
                    height: 20,
                }),
            }),
        })
    );
});
r.d(t, {}, { A: m });
