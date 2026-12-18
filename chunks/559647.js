e.r(t);
var i = e(477900);
e(582128);
var a = e(646514),
    h = e(996682),
    l = e(27989);
e.d(
    t,
    {},
    {
        SendMessageIcon: function (s) {
            let {
                    size: t = "md",
                    width: e,
                    height: n,
                    color: r = a.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...d
                } = s,
                o = (0, l.J)(t),
                p = o?.width ?? e,
                w = o?.height ?? n;
            return (0, i.jsx)("svg", {
                ...(0, h.A)(d),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof r ? r : r.css,
                    d: "M6.6 10.02 14 11.4a.6.6 0 0 1 0 1.18L6.6 14l-2.94 5.87a1.48 1.48 0 0 0 1.99 1.98l17.03-8.52a1.48 1.48 0 0 0 0-2.64L5.65 2.16a1.48 1.48 0 0 0-1.99 1.98l2.94 5.88Z",
                    className: c,
                }),
            });
        },
    },
);
