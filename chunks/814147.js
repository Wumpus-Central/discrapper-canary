var n = r(980807),
    l = r(892730),
    t = r(652664),
    o = r(582128),
    i = r(736570),
    s = r(599291);
let u = (0, o.createContext)(null),
    h = (0, o.forwardRef)(function (e, a) {
        let {
                state: r,
                thumbProps: h,
                inputXRef: g,
                inputYRef: c,
                xInputProps: p,
                yInputProps: d,
                isDisabled: m = !1,
            } = (0, o.useContext)(u),
            { focusProps: b, isFocused: y, isFocusVisible: v } = (0, i.o)(),
            { hoverProps: w, isHovered: k } = (0, s.M)(e),
            $ = (0, n.Sl)({
                ...e,
                defaultClassName: "react-aria-ColorThumb",
                defaultStyle: { ...h.style, backgroundColor: r.getDisplayColor().toString() },
                values: {
                    color: r.getDisplayColor(),
                    isHovered: k,
                    isDragging: r.isDragging,
                    isFocused: y,
                    isFocusVisible: v,
                    isDisabled: m,
                },
            }),
            C = (0, l.$)(e, { global: !0 });
        return (
            delete C.id,
            o.createElement(
                n.tT.div,
                {
                    ...(0, t.v)(h, w, C),
                    ...$,
                    ref: a,
                    "data-hovered": k || void 0,
                    "data-dragging": r.isDragging || void 0,
                    "data-focused": y || void 0,
                    "data-focus-visible": v || void 0,
                    "data-disabled": m || void 0,
                },
                o.createElement("input", { ref: g, ...p, ...b }),
                d && o.createElement("input", { ref: c, ...d, ...b }),
                $.children,
            )
        );
    });
r.d(a, {}, { C: u, a: h });
