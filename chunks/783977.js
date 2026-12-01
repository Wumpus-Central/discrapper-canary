a.r(t);
var s = a(477900);
a(582128);
var e = a(646514),
    i = a(996682),
    l = a(27989);
a.d(
    t,
    {},
    {
        FiltersHorizontalIcon: function (h) {
            let {
                    size: t = "md",
                    width: a,
                    height: c,
                    color: r = e.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: n = "",
                    ...o
                } = h,
                d = (0, l.J)(t),
                w = d?.width ?? a,
                p = d?.height ?? c;
            return (0, s.jsx)("svg", {
                ...(0, i.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: w,
                height: p,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, s.jsx)("path", {
                    fill: "string" == typeof r ? r : r.css,
                    d: "M22 5a1 1 0 0 1-1 1h-8.2a2.5 2.5 0 1 1 0-2H21a1 1 0 0 1 1 1ZM6 5c0 .34.04.67.11 1H3a1 1 0 0 1 0-2h3.11A4.5 4.5 0 0 0 6 5ZM22 19a1 1 0 0 1-1 1h-8.2a2.5 2.5 0 1 1 0-2H21a1 1 0 0 1 1 1ZM6 19c0 .34.04.67.11 1H3a1 1 0 1 1 0-2h3.11A4.5 4.5 0 0 0 6 19ZM21 13a1 1 0 1 0 0-2h-3.2a2.5 2.5 0 1 0 0 2H21ZM11.11 13a4.5 4.5 0 0 1 0-2H3a1 1 0 1 0 0 2h8.11Z",
                    className: n,
                }),
            });
        },
    },
);
