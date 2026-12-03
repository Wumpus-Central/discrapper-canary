s.r(e);
var l = s(477900);
s(582128);
var t = s(646514),
    h = s(996682),
    a = s(27989);
s.d(
    e,
    {},
    {
        EmojiSlightlySmilingFaceIcon: function (i) {
            let {
                    size: e = "md",
                    width: s,
                    height: d,
                    color: n = t.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...o
                } = i,
                r = (0, a.J)(e),
                p = r?.width ?? s,
                w = r?.height ?? d;
            return (0, l.jsx)("svg", {
                ...(0, h.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof n ? n : n.css,
                    fillRule: "evenodd",
                    d: "M12 23a11 11 0 1 0 0-22 11 11 0 0 0 0 22ZM6.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-9.8 1.17a1 1 0 0 1 1.39.27 3.5 3.5 0 0 0 5.82 0 1 1 0 0 1 1.66 1.12 5.5 5.5 0 0 1-9.14 0 1 1 0 0 1 .27-1.4Z",
                    clipRule: "evenodd",
                    className: c,
                }),
            });
        },
    },
);
