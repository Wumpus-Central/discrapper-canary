s.r(n);
var r = s(477900);
s(582128);
var t = s(646514),
    l = s(996682),
    o = s(27989);
s.d(
    n,
    {},
    {
        RobloxNeutralIcon: function (e) {
            let {
                    size: n = "md",
                    width: s,
                    height: a,
                    color: c = t.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: i = "",
                    ...h
                } = e,
                d = (0, o.J)(n),
                u = d?.width ?? s,
                m = d?.height ?? a;
            return (0, r.jsx)("svg", {
                ...(0, l.A)(h),
                xmlns: "http://www.w3.org/2000/svg",
                width: u,
                height: m,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, r.jsx)("path", {
                    fill: "string" == typeof c ? c : c.css,
                    d: "M6.23 2 2 17.77 17.77 22 22 6.23 6.23 2Zm7.38 12.8-4.4-1.19 1.18-4.4 4.4 1.18-1.18 4.4Z",
                    className: i,
                }),
            });
        },
    },
);
