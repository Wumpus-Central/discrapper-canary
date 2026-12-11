var n = r(980807),
    i = r(419726),
    a = r(29474),
    o = r(477692),
    s = r(805206),
    l = r(892730),
    u = r(652664),
    c = r(582128),
    d = r(736570),
    f = r(599291),
    h = r(802649);
let p = (0, c.createContext)({}),
    m = (0, s.U7)(function (e, t) {
        [e, t] = (0, n.JT)(e, t, p);
        let r = e,
            { isPending: s } = r,
            { buttonProps: m, isPressed: y } = (0, o.s)(e, t);
        m = (function (e, t) {
            if (t) {
                for (let t in e) t.startsWith("on") && !g.test(t) && (e[t] = void 0);
                ((e.href = void 0), (e.target = void 0));
            }
            return e;
        })(m, s);
        let { focusProps: v, isFocused: b, isFocusVisible: _ } = (0, d.o)(e),
            { hoverProps: w, isHovered: E } = (0, f.M)({ ...e, isDisabled: e.isDisabled || s }),
            x = {
                isHovered: E,
                isPressed: (r.isPressed || y) && !s,
                isFocused: b,
                isFocusVisible: _,
                isDisabled: e.isDisabled || !1,
                isPending: s ?? !1,
            },
            T = (0, n.Sl)({ ...e, values: x, defaultClassName: "react-aria-Button" }),
            C = (0, h.Bi)(m.id),
            P = (0, h.Bi)(),
            S = m["aria-labelledby"];
        s && (S ? (S = `${S} ${P}`) : m["aria-label"] && (S = `${C} ${P}`));
        let k = (0, c.useRef)(s);
        (0, c.useEffect)(() => {
            let e = { "aria-labelledby": S || C };
            (!k.current && b && s ? (0, a.iP)(e, "assertive") : k.current && b && !s && (0, a.iP)(e, "assertive"),
                (k.current = s));
        }, [s, b, S, C]);
        let A = (0, l.$)(e, { global: !0 });
        return (
            delete A.onClick,
            c.createElement(
                n.tT.button,
                {
                    ...(0, u.v)(A, T, m, v, w),
                    type: "submit" === m.type && s ? "button" : m.type,
                    id: C,
                    ref: t,
                    "aria-labelledby": S,
                    slot: e.slot || void 0,
                    "aria-disabled": s ? "true" : m["aria-disabled"],
                    "data-disabled": e.isDisabled || void 0,
                    "data-pressed": x.isPressed || void 0,
                    "data-hovered": E || void 0,
                    "data-focused": b || void 0,
                    "data-pending": s || void 0,
                    "data-focus-visible": _ || void 0,
                },
                c.createElement(i.K.Provider, { value: { id: P } }, T.children),
            )
        );
    }),
    g = /Focus|Blur|Hover|Pointer(Enter|Leave|Over|Out)|Mouse(Enter|Leave|Over|Out)/;
r.d(t, {}, { $: m, k: p });
