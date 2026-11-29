var r = n(477900),
    a = n(582128),
    i = n(855986),
    l = n(821609),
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
                { picker: v } = a.useContext(c.$),
                { label: h, icon: g } = (0, d.$)(v?.action),
                x = a.useCallback(
                    (e) => {
                        if ((e.stopPropagation(), e.preventDefault(), !p)) {
                            if (null != v) return void v.onPick(n);
                            (0, m.K)([n], { analyticsLocations: f });
                        }
                    },
                    [n, f, v, p],
                );
            return (0, r.jsx)(l.$, {
                disabled: p,
                onClick: x,
                icon: g,
                variant: t,
                size: "sm",
                text: h,
                fullWidth: !0,
            });
        },
    },
);
