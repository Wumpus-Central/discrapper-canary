var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(859510),
    o = n(938442);
let d = { VERTICAL: o.Vd, HORIZONTAL: l.xM, HORIZONTAL_REVERSE: l.XB },
    u = { START: o.LF, END: o.Ub, CENTER: o.wq, BETWEEN: o.LT, AROUND: o.aD },
    c = { START: o.CT, END: o.ZT, CENTER: o.Hu, STRETCH: o.hx, BASELINE: o.Ju },
    _ = { NO_WRAP: o.oA, WRAP: o.LV, WRAP_REVERSE: o.Tt };
function E(e) {
    let {
        children: t,
        className: n,
        direction: r = d.HORIZONTAL,
        justify: a = u.START,
        align: o = c.STRETCH,
        wrap: E = _.NO_WRAP,
        shrink: f = 1,
        grow: A = 1,
        basis: h = "auto",
        style: I,
        ...p
    } = e;
    return (0, i.jsx)("div", {
        style: { flexShrink: f, flexGrow: A, flexBasis: h, ...I },
        className: s()(l.Uu, r, a, o, E, n),
        ...p,
        children: t,
    });
}
((E.Child = function (e) {
    let { children: t, className: n, shrink: a = 1, grow: o = 1, basis: d = "auto", style: u, wrap: c = !1, ..._ } = e,
        E = { className: (n = n ?? l.Gu), style: { flexGrow: o, flexShrink: a, flexBasis: d, ...u }, ..._ };
    if (!c && "string" != typeof t && 1 === r.Children.count(t)) {
        let e = r.Children.only(t);
        return (
            (E.style = { ...E.style, ...e.props.style }),
            (E.className = s()(e.props.className, n)),
            r.cloneElement(e, E)
        );
    }
    return (0, i.jsx)("div", { ...E, children: t });
}),
    (E.Direction = d),
    (E.Align = c),
    (E.Justify = u),
    (E.Wrap = _),
    n.d(t, {}, { A: E }));
