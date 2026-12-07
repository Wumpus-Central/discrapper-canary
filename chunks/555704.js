s.r(t);
var l = s(477900);
s(582128);
var n = s(646514),
    i = s(996682),
    r = s(27989);
s.d(
    t,
    {},
    {
        AnalyticsIcon: function (e) {
            let {
                    size: t = "md",
                    width: s,
                    height: o,
                    color: a = n.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...h
                } = e,
                u = (0, r.J)(t),
                d = u?.width ?? s,
                m = u?.height ?? o;
            return (0, l.jsx)("svg", {
                ...(0, i.A)(h),
                xmlns: "http://www.w3.org/2000/svg",
                width: d,
                height: m,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof a ? a : a.css,
                    fillRule: "evenodd",
                    d: "M2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm16-9.59V13a1 1 0 1 0 2 0V7a1 1 0 0 0-1-1h-6a1 1 0 1 0 0 2h3.59l-5.09 5.09-1.8-1.8a1 1 0 0 0-1.4 0l-4 4a1 1 0 1 0 1.4 1.42L9 13.4l1.8 1.8a1 1 0 0 0 1.4 0L18 9.4Z",
                    clipRule: "evenodd",
                    className: c,
                }),
            });
        },
    },
);
