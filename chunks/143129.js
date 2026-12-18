n.d(t, { d: () => d });
var i = n(477900),
    r = n(582128),
    a = n(844222),
    s = n(452027),
    l = n(489718);
function o(e) {
    let { checked: t, disabled: n, displayOnly: r, id: a, onChange: o, focusProps: d, hasIcon: u = !1, ...c } = e;
    return r
        ? (0, i.jsx)(l.I, { checked: t, disabled: n, displayOnly: !0, hasIcon: u })
        : (0, i.jsx)(s.D, {
              ...c,
              id: a,
              disabled: n,
              layout: "horizontal",
              interactiveLabel: !0,
              auxiliaryContentPosition: "under-label",
              children: (e) =>
                  (0, i.jsx)(l.I, {
                      focusProps: d,
                      id: e.controlId,
                      checked: t,
                      disabled: n,
                      onChange: o,
                      hasIcon: u,
                      describedBy: e.describedById,
                      labelledBy: e.labelId,
                  }),
          });
}
function d(e) {
    let { switchIconsEnabled: t } = r.useContext(a.C),
        n = void 0 !== e.hasIcon ? e.hasIcon : t;
    return (0, i.jsx)(o, { ...e, hasIcon: n });
}
