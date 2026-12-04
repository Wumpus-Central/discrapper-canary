var i = n(477900),
    l = n(582128),
    s = n(866665),
    r = n(683063),
    a = n(426983),
    o = n(176128),
    c = n(454938),
    u = n(714991),
    d = n(554783),
    m = n(652215);
n.d(
    t,
    {},
    {
        Q: function (e) {
            let t,
                { guild: n, children: f, subtitle: h } = e,
                g = (0, c.A)(n),
                E = l.useMemo(() => {
                    if (g) {
                        let e = (0, o.Jp)(n);
                        return (0, a.K)(e) !== a._.NONE;
                    }
                    return (
                        n.features.has(m.GuildFeatures.INTERNAL_EMPLOYEE_ONLY) ||
                        n.features.has(m.GuildFeatures.HUB) ||
                        n.features.has(m.GuildFeatures.VERIFIED) ||
                        n.features.has(m.GuildFeatures.PARTNERED)
                    );
                }, [n, g]);
            return E || null != h
                ? (E && g
                      ? (t = (0, i.jsx)(d.A, { disableBoostClick: !0, guild: n, size: 20 }))
                      : E && (t = (0, i.jsx)(u.A, { guild: n, size: 20 })),
                  (0, i.jsx)(r.u, {
                      asset: t,
                      assetSize: 20,
                      position: "right",
                      align: "center",
                      title: null != h ? n.name : void 0,
                      body: h ?? n.name,
                      children: f,
                  }))
                : (0, i.jsx)(s.m, { position: "right", align: "center", text: n.name, children: f });
        },
    },
);
