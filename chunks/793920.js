c.r(a);
var h = c(477900);
c(582128);
var i = c(646514),
    t = c(996682),
    e = c(27989);
c.d(
    a,
    {},
    {
        VoiceLowIcon: function (s) {
            let {
                    size: a = "md",
                    width: c,
                    height: o,
                    color: r = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: n = "",
                    ...d
                } = s,
                l = (0, e.J)(a),
                p = l?.width ?? c,
                w = l?.height ?? o;
            return (0, h.jsx)("svg", {
                ...(0, t.A)(d),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, h.jsx)("path", {
                    fill: "string" == typeof r ? r : r.css,
                    d: "M12 3a1 1 0 0 0-1-1h-.06a1 1 0 0 0-.74.32L5.92 7H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.92l4.28 4.68a1 1 0 0 0 .74.32H11a1 1 0 0 0 1-1V3ZM15.18 15.36c-.55.35-1.18-.12-1.18-.78v-.27c0-.36.2-.67.45-.93a2 2 0 0 0 0-2.76c-.24-.26-.45-.57-.45-.93v-.27c0-.66.63-1.13 1.18-.78a4 4 0 0 1 0 6.72Z",
                    className: n,
                }),
            });
        },
    },
);
