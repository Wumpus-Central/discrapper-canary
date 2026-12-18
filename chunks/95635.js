t.r(s);
var l = t(477900);
t(582128);
var e = t(646514),
    i = t(996682),
    h = t(27989);
t.d(
    s,
    {},
    {
        UploadIcon: function (a) {
            let {
                    size: s = "md",
                    width: t,
                    height: n,
                    color: r = e.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...d
                } = a,
                o = (0, h.J)(s),
                p = o?.width ?? t,
                w = o?.height ?? n;
            return (0, l.jsx)("svg", {
                ...(0, i.A)(d),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof r ? r : r.css,
                    d: "M13 16V5.41l3.3 3.3a1 1 0 1 0 1.4-1.42l-5-5a1 1 0 0 0-1.4 0l-5 5a1 1 0 0 0 1.4 1.42L11 5.4V16a1 1 0 1 0 2 0ZM3 20a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2H3Z",
                    className: c,
                }),
            });
        },
    },
);
