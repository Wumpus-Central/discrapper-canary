r.r(t);
var l = r(477900);
r(582128);
var n = r(646514),
    c = r(996682),
    i = r(27989);
r.d(
    t,
    {},
    {
        EmojiSlightlySmilingFaceIcon: function (e) {
            let {
                    size: t = "md",
                    width: r,
                    height: o,
                    color: u = n.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: s = "",
                    ...a
                } = e,
                d = (0, i.J)(t),
                _ = d?.width ?? r,
                E = d?.height ?? o;
            return (0, l.jsx)("svg", {
                ...(0, c.A)(a),
                xmlns: "http://www.w3.org/2000/svg",
                width: _,
                height: E,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof u ? u : u.css,
                    fillRule: "evenodd",
                    d: "M12 23a11 11 0 1 0 0-22 11 11 0 0 0 0 22ZM6.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-9.8 1.17a1 1 0 0 1 1.39.27 3.5 3.5 0 0 0 5.82 0 1 1 0 0 1 1.66 1.12 5.5 5.5 0 0 1-9.14 0 1 1 0 0 1 .27-1.4Z",
                    clipRule: "evenodd",
                    className: s,
                }),
            });
        },
    },
);
