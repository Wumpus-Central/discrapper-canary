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
    g = n(350972),
    m = n(677056),
    x = n(236814),
    f = n(652215),
    v = n(146587),
    A = n(997328);
function y(e) {
    let {
            id: t,
            className: n,
            style: i,
            onSelect: a,
            isSelected: m = !1,
            tabIndex: y,
            children: p,
            locked: j = !1,
            disabled: S = !1,
        } = e,
        [N, E] = r.useState((0, x.gG)(t).name),
        b = t === g.Ic.PIRATE;
    return (0, l.jsx)(c.m, {
        text: N,
        onTooltipShow: () =>
            b &&
            E(
                o().sample([
                    v.intl.string(v.t["EgWTY+"]),
                    v.intl.string(v.t.umBn5f),
                    v.intl.string(v.t.dG1wD1),
                    v.intl.string(v.t.SesI4S),
                    v.intl.string(v.t.RnMLvl),
                ]) ?? v.intl.string(v.t["EgWTY+"]),
            ),
        children: (0, l.jsxs)("div", {
            className: A.Co,
            style: i,
            children: [
                (0, l.jsx)(u.D, {
                    role: "radio",
                    "aria-label": N,
                    "aria-checked": m,
                    "aria-disabled": S,
                    tabIndex: y ?? (m ? 0 : -1),
                    className: s()(A.Ni, { [A.wH]: m }, n),
                    onClick: m ? f.tEg : () => a?.(t),
                    children: p,
                }),
                m && (0, l.jsx)(h.H$, {}),
                j &&
                    (0, l.jsx)("div", {
                        className: A.RK,
                        children: (0, l.jsx)(d.LockIcon, { className: A.AA, color: "currentColor" }),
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
            return (0, l.jsx)(y, {
                style: u,
                onSelect: s ? void 0 : o,
                isSelected: i,
                id: n.id,
                className: s ? A.r9 : void 0,
                tabIndex: a,
                locked: c,
                disabled: s,
                children: (0, l.jsx)(m.A, { id: n.id, size: t }),
            });
        },
    },
);
