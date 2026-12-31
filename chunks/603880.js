var i = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    l = n(435558),
    o = n.n(l),
    c = n(866665),
    d = n(939249),
    u = n(194261),
    h = n(653523),
    A = n(350972),
    g = n(677056),
    E = n(236814),
    m = n(652215),
    p = n(146587),
    S = n(997328);
function x(e) {
    let {
            id: t,
            className: n,
            style: s,
            onSelect: l,
            isSelected: g = !1,
            tabIndex: x,
            children: N,
            locked: v = !1,
            disabled: f = !1,
        } = e,
        [j, I] = r.useState((0, E.gG)(t).name),
        _ = t === A.Ic.PIRATE;
    return (0, i.jsx)(c.m, {
        text: j,
        onTooltipShow: () =>
            _ &&
            I(
                o().sample([
                    p.intl.string(p.t["EgWTY+"]),
                    p.intl.string(p.t.umBn5f),
                    p.intl.string(p.t.dG1wD1),
                    p.intl.string(p.t.SesI4S),
                    p.intl.string(p.t.RnMLvl),
                ]) ?? p.intl.string(p.t["EgWTY+"]),
            ),
        children: (0, i.jsxs)("div", {
            className: S.Co,
            style: s,
            children: [
                (0, i.jsx)(d.D, {
                    role: "radio",
                    "aria-label": j,
                    "aria-checked": g,
                    "aria-disabled": f,
                    tabIndex: x ?? (g ? 0 : -1),
                    className: a()(S.Ni, { [S.wH]: g }, n),
                    onClick: g ? m.tEg : () => l?.(t),
                    children: N,
                }),
                g && (0, i.jsx)(h.H$, {}),
                v &&
                    (0, i.jsx)("div", {
                        className: S.RK,
                        children: (0, i.jsx)(u.LockIcon, { className: S.AA, color: "currentColor" }),
                    }),
            ],
        }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    size: t = E.N8.SIZE_60,
                    icon: n,
                    isSelected: s,
                    disabled: a,
                    tabIndex: l,
                    onSelect: o,
                    locked: c,
                } = e,
                d = r.useMemo(() => ({ "--custom-in-app-icon-selection-size": `${t}px` }), [t]);
            return (0, i.jsx)(x, {
                style: d,
                onSelect: a ? void 0 : o,
                isSelected: s,
                id: n.id,
                className: a ? S.r9 : void 0,
                tabIndex: l,
                locked: c,
                disabled: a,
                children: (0, i.jsx)(g.A, { id: n.id, size: t }),
            });
        },
    },
);
