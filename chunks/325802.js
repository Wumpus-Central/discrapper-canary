var n = r(477900);
r(582128);
var a = r(866665),
    i = r(805251),
    o = r(278416),
    s = r(792996),
    c = r(629486);
function l(t) {
    let { promotion: e, children: r } = t;
    return (0, n.jsx)(a.m, {
        position: "top",
        asContainer: !0,
        text: s.intl.formatToPlainString(s.t.cNtuKF, { offerName: e.displayName }),
        children: r,
    });
}
r.d(
    e,
    {},
    {
        A: (t) => {
            let { promotion: e } = t;
            return (0, n.jsx)(l, {
                promotion: e,
                children: (0, n.jsx)("span", {
                    className: c.h,
                    children: (0, n.jsx)(i.E, {
                        type: { text: s.intl.string(s.t["nb5PC/"]) },
                        variant: "expressive",
                        icon: o.TagIcon,
                    }),
                }),
            });
        },
        b: function (t) {
            let { promotion: e } = t;
            return (0, n.jsx)(l, {
                promotion: e,
                children: (0, n.jsx)(i.E, {
                    type: { text: s.intl.string(s.t["nb5PC/"]) },
                    variant: "inverted",
                    icon: o.TagIcon,
                }),
            });
        },
    },
);
