var l = n(477900),
    r = n(582128),
    i = n(503698),
    s = n.n(i),
    a = n(435558),
    o = n.n(a),
    c = n(866665),
    u = n(939249),
    d = n(194261),
    h = n(653523),
    m = n(350972),
    g = n(677056),
    x = n(236814),
    f = n(652215),
    y = n(146587),
    v = n(997328);
function A(e) {
    let {
            id: t,
            className: n,
            style: i,
            onSelect: a,
            isSelected: g = !1,
            tabIndex: A,
            children: p,
            locked: j = !1,
            disabled: S = !1,
        } = e,
        [E, N] = r.useState((0, x.gG)(t).name),
        b = t === m.Ic.PIRATE;
    return (0, l.jsx)(c.m, {
        text: E,
        onTooltipShow: () =>
            b &&
            N(
                o().sample([
                    y.intl.string(y.t["EgWTY+"]),
                    y.intl.string(y.t.umBn5f),
                    y.intl.string(y.t.dG1wD1),
                    y.intl.string(y.t.SesI4S),
                    y.intl.string(y.t.RnMLvl),
                ]) ?? y.intl.string(y.t["EgWTY+"]),
            ),
        children: (0, l.jsxs)("div", {
            className: v.Co,
            style: i,
            children: [
                (0, l.jsx)(u.D, {
                    role: "radio",
                    "aria-label": E,
                    "aria-checked": g,
                    "aria-disabled": S,
                    tabIndex: A ?? (g ? 0 : -1),
                    className: s()(v.Ni, { [v.wH]: g }, n),
                    onClick: g ? f.tEg : () => a?.(t),
                    children: p,
                }),
                g && (0, l.jsx)(h.H$, {}),
                j &&
                    (0, l.jsx)("div", {
                        className: v.RK,
                        children: (0, l.jsx)(d.LockIcon, { className: v.AA, color: "currentColor" }),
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
                    size: t = x.N8.SIZE_60,
                    icon: n,
                    isSelected: i,
                    disabled: s,
                    tabIndex: a,
                    onSelect: o,
                    locked: c,
                } = e,
                u = r.useMemo(() => ({ "--custom-in-app-icon-selection-size": `${t}px` }), [t]);
            return (0, l.jsx)(A, {
                style: u,
                onSelect: s ? void 0 : o,
                isSelected: i,
                id: n.id,
                className: s ? v.r9 : void 0,
                tabIndex: a,
                locked: c,
                disabled: s,
                children: (0, l.jsx)(g.A, { id: n.id, size: t }),
            });
        },
    },
);
