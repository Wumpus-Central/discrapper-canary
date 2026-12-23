n.d(t, { A: () => m });
var l = n(477900),
    r = n(582128),
    i = n(331322),
    a = n(834730),
    u = n(150934),
    s = n(782973),
    o = n(383668),
    c = n(890497),
    d = n(492572);
function f(e) {
    let { value: t, onChange: n, maxOptionsVisible: i = 6, ...a } = e,
        { allOptions: u, runningIds: s } = (0, d.y8)(),
        [o, f] = r.useState(""),
        p = r.useMemo(() => (0, d.PS)(u, o, s, t), [u, o, s, t]);
    return (0, l.jsx)(c.Z, {
        ...a,
        selectionMode: "multiple",
        wrapTags: !0,
        fullWidth: !0,
        value: [...t],
        options: p,
        maxOptionsVisible: i,
        customMatchSorter: h,
        onQueryChange: (e) => f(e.target.value),
        onSelectionChange: (e) => {
            (f(""), n(e));
        },
    });
}
function h(e) {
    return e;
}
var p = n(215380),
    g = n(146587);
function m(e) {
    let {
            def: t,
            heading: n,
            hint: c,
            value: d,
            pickingEmpty: h,
            disabled: m,
            onChange: b,
            onPickingEmptyChange: v,
        } = e,
        A = r.useMemo(() => (Array.isArray(d) ? d : []), [d]),
        y = Array.isArray(d) && 0 === d.length && !h,
        x = r.useId(),
        _ = t.key === s.B;
    return (0, l.jsxs)(i.B, {
        gap: 8,
        role: "group",
        "aria-label": t.label,
        "data-conjure-game-setting": t.key,
        children: [
            _
                ? (0, l.jsx)(a.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: g.intl.string(p.default.cqWCNY),
                  })
                : n,
            (0, l.jsx)(f, {
                label: t.label,
                hideLabel: _ || null != n,
                placeholder: g.intl.string(p.default["74Afoq"]),
                value: A,
                disabled: m,
                "aria-invalid": h,
                "aria-errormessage": h ? x : void 0,
                onChange: (e) => {
                    (v(0 === e.length), b(e));
                },
            }),
            h
                ? (0, l.jsx)(a.E, {
                      id: x,
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: g.intl.string(p.default["/++Pf+"]),
                  })
                : null,
            (0, l.jsx)(u.S, {
                label: g.intl.string(_ ? p.default.dbuk9m : p.default["4I6yiG"]),
                checked: y,
                disabled: m,
                onChange: (e) => {
                    (v(!e), b([]));
                },
            }),
            _ || null == c ? null : (0, l.jsx)(o.A, { text: c, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
