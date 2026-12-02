n.r(t);
var l = n(477900);
n(582128);
var s = n(646514),
    a = n(996682),
    i = n(27989);
n.d(
    t,
    {},
    {
        WaveformIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: r,
                    color: o = s.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: u = "",
                    ...c
                } = e,
                d = (0, i.J)(t),
                m = d?.width ?? n,
                h = d?.height ?? r;
            return (0, l.jsx)("svg", {
                ...(0, a.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: m,
                height: h,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof o ? o : o.css,
                    d: "M7 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1ZM11 6a1 1 0 1 1 2 0v12a1 1 0 1 1-2 0V6ZM1 8a1 1 0 0 1 2 0v8a1 1 0 1 1-2 0V8ZM16 5a1 1 0 1 1 2 0v14a1 1 0 1 1-2 0V5ZM22 8a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0V9a1 1 0 0 0-1-1Z",
                    className: u,
                }),
            });
        },
    },
);
