var i = n(662090);
n.d(
    t,
    {},
    {
        W: function (e, t) {
            let {
                    query: n,
                    results: r,
                    selectedIndex: a,
                    onSearch: s,
                    onDismiss: l,
                    onSelectIndex: o,
                    onPick: d,
                    onAltEnter: u,
                } = t,
                c = a;
            switch (e.key.toLowerCase()) {
                case "escape":
                    (e.preventDefault(), e.stopPropagation(), n.length > 0 ? s("") : l());
                    return;
                case "k":
                case "t":
                    (e.ctrlKey || e.metaKey) && (e.preventDefault(), e.stopPropagation(), l());
                    return;
                case "enter": {
                    if (-1 === a) return;
                    if ((e.preventDefault(), e.altKey)) return void u?.(e);
                    let t = r[a];
                    null != t && d(t, e);
                    return;
                }
                case "arrowup":
                    c = (0, i.Vv)(i.vB.UP, a, r);
                    break;
                case "arrowdown":
                    c = (0, i.Vv)(i.vB.DOWN, a, r);
                    break;
                case "n":
                    if (!e.ctrlKey) return;
                    c = (0, i.Vv)(i.vB.DOWN, a, r);
                    break;
                case "p":
                    if (!e.ctrlKey) return;
                    c = (0, i.Vv)(i.vB.UP, a, r);
                    break;
                default:
                    return;
            }
            (e.preventDefault(), o(c));
        },
    },
);
