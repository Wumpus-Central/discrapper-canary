var n = r(980807),
    l = r(652664),
    t = r(582128),
    o = r(599291);
let i = (0, t.createContext)(null),
    s = (0, t.createContext)(null),
    u = (0, t.createContext)(null),
    h = (0, t.forwardRef)(function (e, a) {
        [e, a] = (0, n.JT)(e, a, s);
        let r = (0, t.useContext)(i),
            { onHoverStart: u, onHoverEnd: h, onHoverChange: g, ...c } = e,
            { hoverProps: p, isHovered: d } = (0, o.M)({ onHoverStart: u, onHoverEnd: h, onHoverChange: g }),
            m = (0, n.Sl)({
                ...e,
                defaultClassName: "react-aria-SliderTrack",
                values: { orientation: r.orientation, isDisabled: r.isDisabled, isHovered: d, state: r },
            });
        return t.createElement(n.tT.div, {
            ...(0, l.v)(c, p),
            ...m,
            ref: a,
            "data-hovered": d || void 0,
            "data-orientation": r.orientation || void 0,
            "data-disabled": r.isDisabled || void 0,
        });
    });
r.d(a, {}, { eU: u, hB: h, iW: i, up: s });
