var e = t(477900);
t(582128);
var c = t(165862),
    l = t(477782),
    r = t(858899),
    s = t(173936),
    o = t(442433),
    a = t(957565),
    u = t(202863),
    k = t(531190),
    d = t(792996);
function p(n) {
    let { link: i, children: t } = n;
    return (0, e.jsxs)(c.W, {
        navId: "gif-picker",
        onClose: o.Z_,
        "aria-label": d.intl.string(d.t.XoasSC),
        onSelect: void 0,
        children: [
            a.p5
                ? (0, e.jsx)(l.Dr, {
                      id: "gif-picker-copy-link",
                      label: d.intl.string(d.t.WqhZss),
                      action: () => {
                          (0, a.C)(i, () => {
                              (0, r.P0)({ text: d.intl.string(d.t["+5kSoW"]), variant: "success" });
                          });
                      },
                      icon: s.LinkIcon,
                      leadingAccessory: { type: "icon", icon: s.LinkIcon },
                  })
                : null,
            t ?? null,
        ],
    });
}
function h(n) {
    let { gif: i } = n,
        t = (0, k.A)(i);
    return (0, e.jsx)(p, { link: i.url, children: t });
}
t.d(
    i,
    {},
    {
        default: function (n) {
            let { gif: i } = n;
            return (0, u.j)("GIFPickerContextMenu") ? (0, e.jsx)(h, { gif: i }) : (0, e.jsx)(p, { link: i.url });
        },
    },
);
