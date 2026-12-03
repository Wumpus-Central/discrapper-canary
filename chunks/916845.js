var l = a(477900),
    n = a(582128),
    i = a(113325),
    s = a(815021),
    r = a(792996),
    c = a(489387);
a.d(
    t,
    {},
    {
        q: function (e) {
            let { onClick: t, "aria-label": a = r.intl.string(r.t.cpT0Cq), variant: o } = e,
                { firstFocusableItemProps: d } = n.useContext(i.MV);
            return (0, l.jsx)("div", {
                className: c.closeButton,
                children: (0, l.jsx)(s.J, { size: "sm", "aria-label": a, onClick: t, variant: o, ...d }),
            });
        },
    },
);
