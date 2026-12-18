var r = n(477900),
    l = n(582128),
    i = n(503698),
    s = n.n(i),
    a = n(435558),
    o = n.n(a),
    c = n(866665),
    u = n(939249),
    d = n(194261),
    h = n(653523),
    g = n(350972),
    m = n(677056),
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
            isSelected: m = !1,
            tabIndex: A,
            children: p,
            locked: j = !1,
            disabled: S = !1,
        } = e,
        [b, E] = l.useState((0, x.gG)(t).name),
        N = t === g.Ic.PIRATE;
    return (0, r.jsx)(c.m, {
        text: b,
        onTooltipShow: () =>
            N &&
            E(
                o().sample([
                    y.intl.string(y.t["EgWTY+"]),
                    y.intl.string(y.t.umBn5f),
                    y.intl.string(y.t.dG1wD1),
                    y.intl.string(y.t.SesI4S),
                    y.intl.string(y.t.RnMLvl),
                ]) ?? y.intl.string(y.t["EgWTY+"]),
            ),
        children: (0, r.jsxs)("div", {
            className: v.Co,
            style: i,
            children: [
                (0, r.jsx)(u.D, {
                    role: "radio",
                    "aria-label": b,
                    "aria-checked": m,
                    "aria-disabled": S,
                    tabIndex: A ?? (m ? 0 : -1),
                    className: s()(v.Ni, { [v.wH]: m }, n),
                    onClick: m ? f.tEg : () => a?.(t),
                    children: p,
                }),
                m && (0, r.jsx)(h.H$, {}),
                j &&
                    (0, r.jsx)("div", {
                        className: v.RK,
                        children: (0, r.jsx)(d.LockIcon, { className: v.AA, color: "currentColor" }),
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
                u = l.useMemo(() => ({ "--custom-in-app-icon-selection-size": `${t}px` }), [t]);
            return (0, r.jsx)(A, {
                style: u,
                onSelect: s ? void 0 : o,
                isSelected: i,
                id: n.id,
                className: s ? v.r9 : void 0,
                tabIndex: a,
                locked: c,
                disabled: s,
                children: (0, r.jsx)(m.A, { id: n.id, size: t }),
            });
        },
    },
);
