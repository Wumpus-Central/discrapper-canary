n.d(e, { A: () => p });
var t = n(477900);
n(582128);
var a = n(782134),
    i = n(323384),
    r = n(503698),
    u = n.n(r),
    s = n(821609),
    c = n(104299),
    o = n(710995);
function d(l) {
    let {
            application: e,
            label: n,
            icon: a,
            loading: i = !1,
            onAction: r,
            revealActionOnHover: d = !1,
            className: f,
            children: g,
        } = l,
        p = e.getCoverImageURL(864),
        y = e.getIconURL(128);
    return (0, t.jsxs)("div", {
        className: u()(o.Gt, f, { [o.fD]: d && null != p && !i }),
        children: [
            null != p
                ? (0, t.jsx)("img", { alt: "", src: p, className: o.Iv })
                : null != y
                  ? (0, t.jsx)("img", { alt: "", src: y, className: o.Kk })
                  : (0, t.jsx)(c.A, { applicationId: e.id, name: e.name, glyphSize: 32, className: o.Kk }),
            (0, t.jsx)("div", {
                className: o.XI,
                children: (0, t.jsx)(s.$, { variant: "overlay-primary", icon: a, text: n, loading: i, onClick: r }),
            }),
            g,
        ],
    });
}
var f = n(258576),
    g = n(792996);
function p(l) {
    let { application: e, type: n, launching: r, onAction: u, ...s } = l;
    return "launch" === n
        ? (0, t.jsx)(d, {
              application: e,
              label: g.intl.string(f.default["1cF7L4"]),
              icon: a.PlayIcon,
              loading: r,
              onAction: u,
              ...s,
          })
        : (0, t.jsx)(d, { application: e, label: g.intl.string(g.t["3xjX0U"]), icon: i.AppsIcon, onAction: u, ...s });
}
