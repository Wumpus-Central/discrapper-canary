n.r(t);
var i = n(477900);
n(582128);
var l = n(646514),
    s = n(996682),
    r = n(27989);
n.d(
    t,
    {},
    {
        PlusLargeIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: a,
                    color: o = l.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...u
                } = e,
                d = (0, r.J)(t),
                m = d?.width ?? n,
                f = d?.height ?? a;
            return (0, i.jsx)("svg", {
                ...(0, s.A)(u),
                xmlns: "http://www.w3.org/2000/svg",
                width: m,
                height: f,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof o ? o : o.css,
                    d: "M13 3a1 1 0 1 0-2 0v8H3a1 1 0 1 0 0 2h8v8a1 1 0 0 0 2 0v-8h8a1 1 0 0 0 0-2h-8V3Z",
                    className: c,
                }),
            });
        },
    },
);
