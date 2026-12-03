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
                c = d !== s.PQ,
                u = c ? d.theme : n,
                _ = c ? d.saturation : l,
                { highContrastModeEnabled: E } = i.useContext(r.C),
                A = o?.enabledExperiments ?? [];
            return e.resolve({
                theme: t ?? u,
                saturation: _,
                enabledExperiments: A,
                density: "compact",
                highContrastModeEnabled: E,
            });
        },
    },
);
