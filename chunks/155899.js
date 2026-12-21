var i = e(477900),
    l = e(582128),
    r = e(962378),
    a = e(192308),
    u = e(215380),
    o = e(146587);
function s(t) {
    let { matchingBackup: n, onConfirm: e, transitionState: a, onClose: s } = t,
        [c, d] = l.useState(!1);
    return (0, i.jsx)(r.u, {
        transitionState: a,
        onClose: s,
        title: o.intl.string(u.default.NDY6Zv),
        subtitle: o.intl.string(u.default.z2x5zj),
        confirmText: o.intl.string(u.default.K3Q49G),
        variant: "primary",
        checkboxProps:
            null != n
                ? {
                      label: o.intl.string(u.default["+/pFME"]),
                      description: o.intl.string(u.default["+I112y"]),
                      checked: c,
                      onChange: (t) => d(t),
                  }
                : void 0,
        onConfirm: () => e(c && null != n ? n : null),
    });
}
e.d(
    n,
    {},
    {
        F: function (t) {
            (0, a.mM)(() => Promise.resolve((n) => (0, i.jsx)(s, { ...n, ...t })));
        },
    },
);
