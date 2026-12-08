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
        ListBulletsIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: o,
                    color: a = l.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...u
                } = e,
                d = (0, r.J)(t),
                m = d?.width ?? n,
                f = d?.height ?? o;
            return (0, i.jsx)("svg", {
                ...(0, s.A)(u),
                xmlns: "http://www.w3.org/2000/svg",
                width: m,
                height: f,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof a ? a : a.css,
                    d: "M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2 20a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM9 3a1 1 0 0 0 0 2h12a1 1 0 1 0 0-2H9ZM8 12a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H9a1 1 0 0 1-1-1ZM9 19a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2H9Z",
                    className: c,
                }),
            });
        },
    },
);
