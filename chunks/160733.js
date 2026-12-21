n.d(t, { R: () => I });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(534798),
    o = n(508382),
    d = n(834730),
    u = n(770915);
function c() {
    return (0, i.jsxs)("svg", {
        width: "16",
        height: "10",
        viewBox: "0 0 16 10",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: u.Rq,
        children: [
            (0, i.jsx)("path", {
                className: u.vb,
                d: "M10.3426 7.0715C9.14163 8.57272 6.85837 8.57272 5.65739 7.0715L0 -0.000244141L16 -0.000244141L10.3426 7.0715Z",
            }),
            (0, i.jsx)("mask", {
                id: "mask0_tooltip_caret",
                style: { maskType: "alpha" },
                maskUnits: "userSpaceOnUse",
                x: "0",
                y: "-1",
                width: "16",
                height: "10",
                children: (0, i.jsx)("path", {
                    d: "M10.3426 7.0715C9.14163 8.57272 6.85837 8.57272 5.65739 7.0715L0 -0.000244141L16 -0.000244141L10.3426 7.0715Z",
                    className: u.vb,
                }),
            }),
            (0, i.jsx)("g", {
                mask: "url(#mask0_tooltip_caret)",
                children: (0, i.jsx)("path", {
                    className: u.UL,
                    d: "M9.93457 6.84546C8.93433 8.06766 7.06567 8.06766 6.06543 6.84546L0.0546875 -0.500244L15.9453 -0.500244L9.93457 6.84546Z",
                }),
            }),
        ],
    });
}
var _ = n(747556),
    E = n(953764);
function f(e, t, n) {
    let i = (t ? (n ? 372 : 272) : 200) / 2 - 8;
    return Math.max(-i, Math.min(i, e));
}
function A(e) {
    let { caretConfig: t } = e,
        { position: n, align: r, customOffset: a } = t,
        { isRichTooltip: l, richTooltipPadding: o } = (0, _.w6)(),
        d = "lg" === o;
    if (null == n) return null;
    let u =
            "custom" === r && null != a
                ? {
                      "--custom-caret-offset-x": ["top", "bottom"].includes(n) ? `${f(a, l, d)}px` : "0px",
                      "--custom-caret-offset-y": ["left", "right"].includes(n) ? `${f(a, l, d)}px` : "0px",
                  }
                : void 0,
        A = s()(E.caret, E[`caret--${n}`], E[`caret--${r}`]);
    return (0, i.jsx)("div", { className: A, style: u, children: (0, i.jsx)(c, {}) });
}
var h = n(710778);
function I(e) {
    let {
            isVisible: t,
            isRendered: n = t,
            targetElementRef: a,
            targetElement: c,
            anchorRef: E,
            id: f,
            content: I,
            position: p = "top",
            align: m = "center",
            spacing: g = 11,
            caretConfig: T,
            animationStyle: S,
            positionKey: N,
        } = e,
        { isRichTooltip: C } = (0, _.w6)(),
        [O, R] = r.useState(c?.ownerDocument);
    if (
        (r.useLayoutEffect(() => {
            var e, t;
            R(((e = E?.current), (t = a.current), e?.ownerDocument ?? c?.ownerDocument ?? t?.ownerDocument));
        }, [E, c, a]),
        !n)
    )
        return null;
    let y = (0, o.Pv)(p, m),
        L = c ?? a.current;
    return (0, i.jsx)(o.Ow, {
        className: u.BM,
        open: n,
        dismissOnEscapeKey: !1,
        spacing: g,
        placement: y,
        reference: L,
        ownerDocument: O,
        autoUpdate: null != N,
        positionKey: N,
        renderLayer: (e) => {
            let { placement: t, shift: n } = e,
                r = -(n?.x ?? 0);
            return ((e) => {
                let { position: t, nudge: n } = e,
                    r = t ?? p,
                    a = T?.align ?? (null != n && 0 !== n ? "custom" : "center"),
                    o = T?.customOffset ?? n ?? 0,
                    c = { position: T?.position ?? (0, h.l8)(r), align: a, customOffset: "custom" === a ? o : void 0 },
                    _ = (0, i.jsxs)("div", {
                        id: f,
                        className: s()(u.YL, { [u.mj]: C }),
                        role: "tooltip",
                        "data-position": r,
                        "data-mana-component": "tooltip",
                        children: [
                            (0, i.jsx)(A, { caretConfig: c }),
                            (0, i.jsx)("div", {
                                className: u.rv,
                                children:
                                    "string" == typeof I
                                        ? (0, i.jsx)(d.E, { variant: "body-sm/medium", children: I })
                                        : I,
                            }),
                        ],
                    });
                return S ? (0, i.jsx)(l.animated.div, { style: S, children: _ }) : _;
            })({ position: (0, o.$Y)(t), nudge: r });
        },
        children: () => null,
    });
}
