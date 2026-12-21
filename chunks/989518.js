n.d(t, { A: () => l });
var i = n(477900);
n(582128);
var r = n(646514),
    a = n(27989),
    s = n(953727);
function l(e) {
    let {
            size: t = "md",
            width: n,
            height: l,
            color: o = r.A.colors.INTERACTIVE_ICON_DEFAULT,
            colorClass: d = "",
            ...c
        } = e,
        u = (0, a.J)(t),
        _ = u?.width ?? n,
        E = u?.height ?? l;
    return (0, i.jsx)("svg", {
        ...(0, s.A)(c),
        xmlns: "http://www.w3.org/2000/svg",
        width: _,
        height: E,
        fill: "none",
        viewBox: "0 0 24 24",
        children: (0, i.jsx)("path", {
            fill: "string" == typeof o ? o : o.css,
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M9.5 7C5.2 7 2.2 10.5 1.5 15c-.1.6.4 1 1 1h14c.6 0 1.1-.4 1-1C16.8 10.5 13.8 7 9.5 7ZM7.5 18h4l.5 2.8c.1.7-.3 1.2-1 1.2h-3c-.7 0-1.1-.5-1-1.2l.5-2.8ZM10.8 10a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0ZM6.8 13a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0ZM19.741 2.27a0.7865 0.7865 0 0 0 -1.482 0l-0.325 0.8905a1.3 1.3 0 0 1 -0.7735 0.767l-0.897 0.3315a0.7865 0.7865 0 0 0 0 1.482l0.897 0.325a1.3 1.3 0 0 1 0.767 0.7735l0.3315 0.897a0.7865 0.7865 0 0 0 1.482 0l0.325 -0.897a1.3 1.3 0 0 1 0.7735 -0.767l0.897 -0.3315a0.7865 0.7865 0 0 0 0 -1.482l-0.897 -0.325a1.3 1.3 0 0 1 -0.767 -0.7735l-0.3315 -0.897Z",
            className: d,
        }),
    });
}
