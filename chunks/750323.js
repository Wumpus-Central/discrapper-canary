e.r(s);
var i = e(477900);
e(582128);
var t = e(646514),
    l = e(996682),
    r = e(27989);
e.d(
    s,
    {},
    {
        ExperimentalBrowserTransferIcon: function (a) {
            let {
                    size: s = "md",
                    width: e,
                    height: h,
                    color: n = t.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: d = "",
                    ...c
                } = a,
                o = (0, r.J)(s),
                p = o?.width ?? e,
                v = o?.height ?? h;
            return (0, i.jsxs)("svg", {
                ...(0, l.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: v,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, i.jsx)("path", {
                        fill: "string" == typeof n ? n : n.css,
                        d: "M16 15a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0v-3.59l4.3 4.3a1 1 0 1 0 1.4-1.42L18.42 17H22a1 1 0 1 0 0-2h-6Z",
                        className: d,
                    }),
                    (0, i.jsx)("path", {
                        fill: "string" == typeof n ? n : n.css,
                        fillRule: "evenodd",
                        d: "M20 3a3 3 0 0 1 3 3v6.5a.5.5 0 0 1-.5.5H16a3 3 0 0 0-3 3v4.5a.5.5 0 0 1-.5.5H4a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h16ZM4 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
                        clipRule: "evenodd",
                        className: d,
                    }),
                ],
            });
        },
    },
);
