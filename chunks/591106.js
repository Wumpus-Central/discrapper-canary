l.r(e);
var i = l(477900);
l(582128);
var t = l(646514),
    a = l(996682),
    d = l(27989);
l.d(
    e,
    {},
    {
        ExperimentalPingIcon: function (s) {
            let {
                    size: e = "md",
                    width: l,
                    height: n,
                    color: c = t.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: p = "",
                    ...h
                } = s,
                o = (0, d.J)(e),
                r = o?.width ?? l,
                f = o?.height ?? n;
            return (0, i.jsxs)("svg", {
                ...(0, a.A)(h),
                xmlns: "http://www.w3.org/2000/svg",
                width: r,
                height: f,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, i.jsx)("path", {
                        fill: "string" == typeof c ? c : c.css,
                        d: "M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z",
                        className: p,
                    }),
                    (0, i.jsx)("path", {
                        fill: "string" == typeof c ? c : c.css,
                        fillRule: "evenodd",
                        d: "M12 5.75a6.25 6.25 0 1 1 0 12.5 6.25 6.25 0 0 1 0-12.5Zm0 1.75a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z",
                        clipRule: "evenodd",
                        className: p,
                    }),
                    (0, i.jsx)("path", {
                        fill: "string" == typeof c ? c : c.css,
                        fillRule: "evenodd",
                        d: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 1.75a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5Z",
                        clipRule: "evenodd",
                        className: p,
                    }),
                ],
            });
        },
    },
);
