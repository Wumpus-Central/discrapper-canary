n.d(t, { A: () => y });
var l = n(582128),
    i = n(850992),
    r = n(807348),
    s = n(533491),
    a = n(477900),
    o = n(503698),
    u = n.n(o),
    c = n(866665),
    d = n(890856),
    h = n(307301),
    f = n(834730),
    m = n(931991),
    p = n(797179),
    g = n(792996),
    x = n(948611),
    S = n(308078);
function E(e) {
    let { guild: t, focused: n, onSelectItem: l, ...i } = e,
        { canCreateExpressions: r } = (0, m.nr)(t);
    return (0, a.jsx)(c.m, {
        text: g.intl.string(g.t["fHo+z1"]),
        shouldShow: !r,
        children: (0, a.jsx)("li", {
            className: u()(x.H, S.mH),
            children: (0, a.jsxs)(d.s, {
                ...i,
                "aria-label": g.intl.formatToPlainString(g.t.c1qVYh, { guildName: t.name }),
                className: u()(S.n4, { [S.in]: n, [S.r9]: !r }),
                onClick: () => (null != l ? l() : (0, p.A)(t.id)),
                children: [
                    (0, a.jsx)(h.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                    (0, a.jsx)(f.E, {
                        variant: "body-xs/semibold",
                        color: r ? "currentColor" : "text-muted",
                        children: g.intl.string(g.t["8Fu/S7"]),
                    }),
                ],
            }),
        }),
    });
}
function y(e) {
    let {
            descriptor: t,
            soundButtonProps: n,
            rowIndex: a,
            columnIndex: o,
            isUsingKeyboardNavigation: u,
            suppressPlaySound: c,
            getItemProps: d,
            onSelectItem: h,
            onItemMouseEnter: f,
            buttonOverlay: m,
            isNitroLocked: p,
            showLockForDisabledSound: g,
            inExpressionPicker: x,
            isNew: S,
        } = e,
        y = i.LW.useStore((e) => e.inspectedExpressionPosition),
        A = `${a}-${o}`,
        C = u && y.rowIndex === a && y.columnIndex === o;
    switch (t.item.type) {
        case r.uq.SOUND:
            return (0, l.createElement)(s.Ay, {
                ...d(o),
                ...n,
                key: A,
                sound: t.item.sound,
                suppressPlaySound: c,
                focused: C,
                onMouseEnter: () => f(o),
                onSelectItem: (e) => h(t, e),
                enableSecondaryActions: !0,
                buttonOverlay: m,
                inNitroLockedSection: p,
                showLockForDisabledSound: g,
                isSoundmoji: !0 === x,
                isNew: S,
            });
        case r.uq.ADD_SOUND:
            return (0, l.createElement)(E, {
                ...d(o),
                key: A,
                guild: t.item.guild,
                focused: C,
                onSelectItem: () => h(t),
            });
    }
}
