var a = n(477900),
    r = n(582128),
    i = n(855986),
    l = n(43990),
    s = n(688810),
    o = n(419490),
    u = n(609174),
    c = n(721610),
    d = n(686320),
    m = n(240620);
n.d(
    t,
    {},
    {
        e: function (e) {
            let { variant: t = "primary" } = e,
                n = (0, u.Y_)(),
                p = (0, i.bG)([o.Ay], () => o.Ay.isClipExporting(n.id)),
                { analyticsLocations: f } = (0, s.Ay)(),
                { picker: v } = r.useContext(c.$),
                { label: h, icon: x } = (0, d.$)(v?.action),
                g = r.useCallback(
                    (e) => {
                        if ((e.stopPropagation(), e.preventDefault(), !p)) {
                            if (null != v) return void v.onPick(n);
                            (0, m.K)([n], { analyticsLocations: f });
                        }
                    },
                    [n, f, v, p],
                );
            return (0, a.jsx)(l.$, {
                disabled: p,
                onClick: g,
                icon: x,
                variant: t,
                size: "sm",
                text: h,
                fullWidth: !0,
            });
        },
    },
);
