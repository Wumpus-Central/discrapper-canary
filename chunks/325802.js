var r = n(477900);
n(582128);
var i = n(866665),
    s = n(805251),
    l = n(278416),
    a = n(792996),
    u = n(629486);
function o(e) {
    let { promotion: t, children: n } = e;
    return (0, r.jsx)(i.m, {
        position: "top",
        asContainer: !0,
        text: a.intl.formatToPlainString(a.t.cNtuKF, { offerName: t.displayName }),
        children: n,
    });
}
n.d(
    t,
    {},
    {
        A: (e) => {
            let { promotion: t } = e;
            return (0, r.jsx)(o, {
                promotion: t,
                children: (0, r.jsx)("span", {
                    className: u.h,
                    children: (0, r.jsx)(s.E, {
                        type: { text: a.intl.string(a.t["nb5PC/"]) },
                        variant: "expressive",
                        icon: l.TagIcon,
                    }),
                }),
            });
        },
        b: function (e) {
            let { promotion: t } = e;
            return (0, r.jsx)(o, {
                promotion: t,
                children: (0, r.jsx)(s.E, {
                    type: { text: a.intl.string(a.t["nb5PC/"]) },
                    variant: "inverted",
                    icon: l.TagIcon,
                }),
            });
        },
    },
);
