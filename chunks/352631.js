var a = i(477900),
    n = i(582128),
    o = i(194261),
    t = i(173936),
    d = i(998445),
    s = i(691885),
    c = i(258576),
    u = i(146587);
let r = { collaborators: o.LockIcon, link: t.LinkIcon, public: d.GlobeEarthIcon };
i.d(
    l,
    {},
    {
        A: function (e) {
            let { options: l, value: i, loading: o = !1, disabled: t = !1, helperText: d, onChange: p } = e,
                h = n.useMemo(
                    () =>
                        l.map((e) => ({
                            id: e.value,
                            label: e.label,
                            description: e.description,
                            leading: r[e.value],
                            value: e.value,
                        })),
                    [l],
                ),
                b = n.useCallback(
                    (e) => {
                        e !== i && p(e);
                    },
                    [p, i],
                );
            return (0, a.jsx)(s.l, {
                selectionMode: "single",
                label: u.intl.string(c.default.SOmT0e),
                placeholder: o ? u.intl.string(c.default["2hi1uN"]) : void 0,
                options: h,
                value: i ?? void 0,
                loading: o,
                disabled: t || o,
                helperText: d,
                onSelectionChange: b,
                fullWidth: !0,
            });
        },
    },
);
