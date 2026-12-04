var i = e(477900);
e(582128);
var o = e(143129),
    r = e(866665);
function s(t) {
    let { value: n, onChange: e, note: r, title: s, hideLabel: a, disabled: c } = t;
    return (0, i.jsx)(o.d, { checked: n, onChange: e, disabled: c, label: s, hideLabel: a, description: r });
}
function a(t) {
    let { tooltipText: n, ...e } = t;
    return (0, i.jsx)(r.m, {
        text: n,
        asContainer: !0,
        align: "right",
        caretConfig: { position: "bottom", align: "end" },
        children: (0, i.jsx)(s, { ...e }),
    });
}
e.d(
    n,
    {},
    {
        Ay: function (t) {
            return "tooltipText" in t && null != t.tooltipText ? (0, i.jsx)(a, { ...t }) : (0, i.jsx)(s, { ...t });
        },
    },
);
