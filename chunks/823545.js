t.d(e, { A: () => h });
var o = t(582128),
    a = t(310784),
    n = t.n(a);
t(440745);
var s = t(855986),
    u = t(317097),
    l = t(775602),
    i = t(654107),
    c = t(413599),
    d = t(646514);
let h = function (r) {
    var e;
    let t = (0, s.bG)([l.Ay], () => l.Ay.saturation),
        a =
            ((e = (0, s.bG)([c.A], () => c.A.theme)),
            d.A.colors.BACKGROUND_SURFACE_HIGH.resolve?.({ theme: e, saturation: t })?.hex?.() ?? "#000"),
        [h, p] = (0, i.rh)(r, a);
    return o.useMemo(() => {
        let r = (0, u.LX)(h),
            e = (0, u.LX)(p);
        for (let e = 1; e < 8 && !((0, u.OK)(r) >= 0.725); e++) r = n()(r).darken(0.5).num();
        for (let r = 1; r < 8 && !((0, u.OK)(e) >= 0.725); r++) e = n()(e).darken(0.5).num();
        return { primaryColor: (0, u.Hl)(r), secondaryColor: (0, u.Hl)(e) };
    }, [h, p]);
};
