e.r(a);
var l = e(477900);
e(582128);
var t = e(646514),
    i = e(996682),
    h = e(27989);
e.d(
    a,
    {},
    {
        UploadIcon: function (s) {
            let {
                    size: a = "md",
                    width: e,
                    height: n,
                    color: o = t.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: d = "",
                    ...r
                } = s,
                c = (0, h.J)(a),
                w = c?.width ?? e,
                p = c?.height ?? n;
            return (0, l.jsx)("svg", {
                ...(0, i.A)(r),
                xmlns: "http://www.w3.org/2000/svg",
                width: w,
                height: p,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof o ? o : o.css,
                    d: "M13 16V5.41l3.3 3.3a1 1 0 1 0 1.4-1.42l-5-5a1 1 0 0 0-1.4 0l-5 5a1 1 0 0 0 1.4 1.42L11 5.4V16a1 1 0 1 0 2 0ZM3 20a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2H3Z",
                    className: d,
                }),
            });
        },
    },
);
