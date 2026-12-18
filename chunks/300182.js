var t = l(477900);
l(582128);
var r = l(866665),
    i = l(408278),
    a = l(597770),
    o = l(146587);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { onGift: n, tooltipDelay: l = 250, tooltipAriaHidden: s = !1, tabIndex: c } = e;
            return (0, t.jsx)(r.m, {
                text: o.intl.string(o.t["JCFN/y"]),
                delay: l,
                ariaHidden: s,
                children: (0, t.jsx)(i.K, {
                    "aria-label": o.intl.string(o.t["JCFN/y"]),
                    variant: "primary",
                    icon: a.GiftIcon,
                    size: "md",
                    onClick: n,
                    tabIndex: c,
                }),
            });
        },
    },
);
