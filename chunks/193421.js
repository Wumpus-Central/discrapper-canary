e.r(s);
var l = e(477900);
e(582128);
var c = e(646514),
    t = e(996682),
    i = e(27989);
e.d(
    s,
    {},
    {
        ExperimentalGameControllerTransferIcon: function (a) {
            let {
                    size: s = "md",
                    width: e,
                    height: h,
                    color: r = c.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: n = "",
                    ...d
                } = a,
                o = (0, i.J)(s),
                p = o?.width ?? e,
                v = o?.height ?? h;
            return (0, l.jsxs)("svg", {
                ...(0, t.A)(d),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: v,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, l.jsx)("path", {
                        fill: "string" == typeof r ? r : r.css,
                        d: "M16 15a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0v-3.59l4.3 4.3a1 1 0 1 0 1.4-1.42L18.42 17H22a1 1 0 1 0 0-2h-6Z",
                        className: n,
                    }),
                    (0, l.jsx)("path", {
                        fill: "string" == typeof r ? r : r.css,
                        fillRule: "evenodd",
                        d: "M15.49 2.36c.34-.33.85-.5 1.35-.39l2.94.62c.7.16 1.19.78 1.19 1.47 0 .18.08.35.24.43.55.28.9.82 1.04 1.42.28 1.18.7 3.47.75 6.59a.5.5 0 0 1-.5.5H16a3 3 0 0 0-2.86 2.08c-.06.2-.23.37-.44.39a9.94 9.94 0 0 1-2.86-.24c-.49-.12-1 .1-1.23.55l-1.76 3.51A3.1 3.1 0 0 1 1 17.91V13c0-3.38.46-5.85.75-7.1.15-.6.49-1.13 1.04-1.4a.47.47 0 0 0 .24-.44c0-.7.48-1.31 1.2-1.47l2.93-.62c.5-.1 1 .06 1.35.4.36.34.79.71 1.28.68a42.42 42.42 0 0 1 4.42 0c.5.03.92-.34 1.28-.69ZM6 6a1 1 0 0 0-1 1v1H4a1 1 0 1 0 0 2h1v1a1 1 0 0 0 2 0v-1h1a1 1 0 0 0 0-2H7V7a1 1 0 0 0-1-1Zm9.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm3-3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
                        clipRule: "evenodd",
                        className: n,
                    }),
                ],
            });
        },
    },
);
