var e = t(477900);
t(582128);
var l = t(165862),
    r = t(477782),
    s = t(858899),
    c = t(173936),
    o = t(442433),
    u = t(957565),
    a = t(202863),
    k = t(531190),
    d = t(146587);
function p(n) {
    let { link: i, children: t } = n;
    return (0, e.jsxs)(l.W, {
        navId: "gif-picker",
        onClose: o.Z_,
        "aria-label": d.intl.string(d.t.XoasSC),
        onSelect: void 0,
        children: [
            u.p5
                ? (0, e.jsx)(r.Dr, {
                      id: "gif-picker-copy-link",
                      label: d.intl.string(d.t.WqhZss),
                      action: () => {
                          (0, u.C)(i, () => {
                              (0, s.P0)({ text: d.intl.string(d.t["+5kSoW"]), variant: "success" });
                          });
                      },
                      icon: c.LinkIcon,
                      leadingAccessory: { type: "icon", icon: c.LinkIcon },
                  })
                : null,
            t ?? null,
        ],
    });
}
function f(n) {
    let { gif: i } = n,
        t = (0, k.A)(i);
    return (0, e.jsx)(p, { link: i.url, children: t });
}
function x(n) {
    let { gif: i } = n;
    return (0, a.j)("GIFPickerContextMenu") ? (0, e.jsx)(f, { gif: i }) : (0, e.jsx)(p, { link: i.url });
}
t.d(
    i,
    {},
    {
        default: function (n) {
            let { gif: i, showFavoriteGIFCategories: t = !0 } = n;
            return t ? (0, e.jsx)(x, { gif: i }) : (0, e.jsx)(p, { link: i.url });
        },
    },
);
