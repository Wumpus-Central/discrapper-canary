n(667532);
var i = n(477900),
    r = n(582128),
    a = n(503698),
    t = n.n(a),
    s = n(855986),
    d = n(444550),
    u = n(682163),
    c = n(128450),
    o = n(836602),
    p = n(71393),
    m = n(711014),
    g = n(403362),
    f = n(146587),
    h = n(897023);
function v(e) {
    let { guildId: l, globalOption: n, onChange: a, renderOptionSuffix: t } = e,
        c = (0, s.bG)([o.A], () => o.A.showNotice()),
        v = (0, s.bG)([m.Ay], () => m.Ay.getFlattenedGuildIds()),
        x = (0, s.bG)([p.A], () => p.A.getGuilds()),
        b = r.useMemo(() => {
            let e = v
                .map((e) => {
                    let l = x[e];
                    return null == l ? null : { label: l.name, value: l.id };
                })
                .filter(g.Vq);
            return (null != n && e.unshift(n), e);
        }, [v, x, n]),
        A = r.useCallback(
            (e) => {
                let l = e?.label === n?.label && e?.value === n?.value;
                return null == e || "" === e.value || l
                    ? null
                    : (0, i.jsx)(u.Ay, { className: h.c, guild: x[e.value], size: u.Ay.Sizes.SMOL, active: !0 });
            },
            [x, n],
        );
    return (0, i.jsx)(d.p, {
        isDisabled: c,
        onChange: function (e) {
            if ("" === e || e === n?.value) return void a(null);
            let l = x[e];
            null != l && a(l);
        },
        value: l,
        options: b,
        renderOptionPrefix: A,
        renderOptionSuffix: t,
        placeholder: f.intl.string(f.t["kMgj+e"]),
        "data-migration-pending": !0,
    });
}
n.d(
    l,
    {},
    {
        A: function (e) {
            let {
                guildId: l,
                className: n,
                globalOption: r,
                hideDivider: a = !1,
                onChange: s,
                renderOptionSuffix: d,
            } = e;
            return (0, i.jsx)(c.A, {
                className: t()(h.u, n),
                title: f.intl.string(f.t.ref7Ki),
                hideDivider: a,
                forcedDivider: !0,
                children: (0, i.jsx)(v, { guildId: l, onChange: s, renderOptionSuffix: d, globalOption: r }),
            });
        },
        v: v,
    },
);
