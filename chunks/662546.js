s.r(t);
var r = s(477900);
s(582128);
var n = s(646514),
    l = s(996682),
    i = s(27989);
s.d(
    t,
    {},
    {
        ClipboardCheckIcon: function (e) {
            let {
                    size: t = "md",
                    width: s,
                    height: a,
                    color: o = n.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: d = "",
                    ...c
                } = e,
                u = (0, i.J)(t),
                h = u?.width ?? s,
                p = u?.height ?? a;
            return (0, r.jsxs)("svg", {
                ...(0, l.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: h,
                height: p,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, r.jsx)("path", {
                        fill: "string" == typeof o ? o : o.css,
                        fillRule: "evenodd",
                        d: "M5 5.5c0-.28-.23-.5-.5-.46A3 3 0 0 0 2 8v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V8a3 3 0 0 0-2.5-2.96c-.27-.04-.5.18-.5.46V6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-.5Zm11.7 6.8a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4l2.3 2.29 4.3-4.3a1 1 0 0 1 1.4 0Z",
                        clipRule: "evenodd",
                        className: d,
                    }),
                    (0, r.jsx)("path", {
                        fill: "string" == typeof o ? o : o.css,
                        d: "M17 5.5V6a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h1c.55 0 .98-.47 1.24-.96a2 2 0 0 1 3.52 0c.26.49.69.96 1.24.96h1a1 1 0 0 1 1 1v.5Z",
                        className: d,
                    }),
                ],
            });
        },
    },
);
