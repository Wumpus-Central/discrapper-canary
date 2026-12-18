var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(667498),
    o = n(806163),
    d = n(855986),
    u = n(590703),
    c = n(265059),
    _ = n(293432),
    E = n(611635),
    f = n(892019),
    A = n(726249),
    h = n(203480),
    I = n(652215);
n(389215);
let p = new Set([I.BVt.LOGIN, I.BVt.REGISTER]),
    m = r.memo(function (e) {
        let { children: t, skipsSettingDefaultPageTitle: n } = e;
        (0, A.cu)({ skipsSettingDefaultPageTitle: n });
        let { clientThemesClassName: a, clientThemesCSS: m } = (0, u.Ay)(),
            g = r.createElement("style", { [u.Vg]: !0 }, m);
        return (0, i.jsxs)(l.mg, {
            children: [
                (function (e) {
                    let { lang: t, style: n, className: a } = (0, E.x)(),
                        l = (0, o.zy)(),
                        u = r.useMemo(() => p.has(l.pathname), [l.pathname]);
                    ((0, h.A)(window, u), (0, f.A)(document.documentElement));
                    let A = (0, d.bG)([c.A, _.A], () =>
                        _.A.getWindowOpen(I.MLl.DEVTOOLS_POPOUT) ? 0 : c.A.sidebarWidth,
                    );
                    return (0, i.jsx)("html", {
                        lang: t,
                        style: `${n} --devtools-sidebar-width: ${A}px;`,
                        className: s()(a, e, { overlay: __OVERLAY__ }),
                    });
                })(a),
                g,
                t,
            ],
        });
    });
n.d(t, {}, { A: m });
