n.r(t);
var l = n(477900);
n(582128);
var i = n(646514),
    r = n(996682),
    s = n(27989);
n.d(
    t,
    {},
    {
        XXsmallIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: a,
                    color: o = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: u = "",
                    ...c
                } = e,
                d = (0, s.J)(t),
                h = d?.width ?? n,
                f = d?.height ?? a;
            return (0, l.jsx)("svg", {
                ...(0, r.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: h,
                height: f,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof o ? o : o.css,
                    d: "M16.3 6.3a1 1 0 1 1 1.4 1.4L13.42 12l4.3 4.3a1 1 0 1 1-1.42 1.4L12 13.42l-4.3 4.3a1 1 0 1 1-1.4-1.42L10.58 12l-4.3-4.3a1 1 0 1 1 1.42-1.4L12 10.58l4.3-4.3Z",
                    className: u,
                }),
            });
        },
    },
);
