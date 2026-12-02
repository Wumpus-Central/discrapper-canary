t.r(a);
var h = t(477900);
t(582128);
var i = t(646514),
    l = t(996682),
    e = t(27989);
t.d(
    a,
    {},
    {
        UploadIcon: function (s) {
            let {
                    size: a = "md",
                    width: t,
                    height: r,
                    color: c = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: d = "",
                    ...n
                } = s,
                o = (0, e.J)(a),
                p = o?.width ?? t,
                w = o?.height ?? r;
            return (0, h.jsx)("svg", {
                ...(0, l.A)(n),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, h.jsx)("path", {
                    fill: "string" == typeof c ? c : c.css,
                    d: "M13 16V5.41l3.3 3.3a1 1 0 1 0 1.4-1.42l-5-5a1 1 0 0 0-1.4 0l-5 5a1 1 0 0 0 1.4 1.42L11 5.4V16a1 1 0 1 0 2 0ZM3 20a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2H3Z",
                    className: d,
                }),
            });
        },
    },
);
