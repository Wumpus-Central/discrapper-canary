var i = n(582128),
    r = n(844222),
    a = n(116711),
    s = n(38021);
n.d(
    t,
    {},
    {
        r: function (e, t) {
            let { theme: n, saturation: l, experiments: o } = (0, a.G9)(),
                d = i.useContext(s.Dx),
                u = d !== s.PQ,
                c = u ? d.theme : n,
                _ = u ? d.saturation : l,
                { highContrastModeEnabled: E } = i.useContext(r.C),
                f = o?.enabledExperiments ?? [];
            return e.resolve({
                theme: t ?? c,
                saturation: _,
                enabledExperiments: f,
                density: "compact",
                highContrastModeEnabled: E,
            });
        },
    },
);
