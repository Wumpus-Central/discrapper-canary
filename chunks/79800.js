var n = t(477900),
    r = t(582128),
    i = t(503698),
    a = t.n(i),
    s = t(837381),
    o = t(116903),
    c = t(741918),
    d = t(317097),
    u = t(933832),
    h = t(559106),
    g = t(22231),
    p = t(95477),
    m = t(714385),
    x = t(939249),
    b = t(646514),
    f = t(305866),
    j = t(971745),
    C = t(284059),
    k = t(652215),
    v = t(146587),
    I = t(577320);
let N = r.lazy(() =>
        Promise.all([t.e(577162), t.e(321676), t.e(593279), t.e(573927), t.e(787680)]).then(t.bind(t, 148259)),
    ),
    y = () => Promise.resolve();
function $(e) {
    let {
            color: l,
            listItemId: t,
            isDefault: r = !1,
            isCustom: i = !1,
            isSelected: o = !1,
            disabled: c = !1,
            style: p = {},
            onClick: m,
            isGradient: x = !1,
            "aria-label": f,
            gradientColors: j,
            gradientDegrees: N = 180,
        } = e,
        y = (0, s.rm)(t ?? `color-${l}`),
        $ = {};
    $ =
        x && null != j && j.length > 0
            ? { background: (0, C.r)(j, N) }
            : { backgroundColor: null != l ? (0, d.Hl)(l) : p.backgroundColor };
    let T = x ? j?.[0] : l,
        A = !1;
    return (
        i && !o ? (A = !0) : (i || o) && (A = (0, d.OK)(T ?? k.TGz) > 0.2),
        (0, n.jsx)(h.vN, {
            offset: -2,
            children: (0, n.jsxs)("button", {
                type: "button",
                className: a()(I.iH, e.className, {
                    [I.r9]: c,
                    [I.Ay]: r,
                    [I.Ie]: i,
                    [I.dw]: null == l && !x,
                    [I.hb]: x,
                }),
                disabled: c,
                onClick: () => m?.(x ? j : l),
                style: { ...p, ...$ },
                "aria-label": f ?? (x ? v.intl.string(v.t.XpWmJz) : $.backgroundColor),
                ...y,
                role: null != e["aria-selected"] ? "option" : y.role,
                "aria-selected": e["aria-selected"],
                children: [
                    i
                        ? (0, n.jsx)(g.PencilIcon, {
                              size: "custom",
                              className: I.M2,
                              width: 14,
                              height: 14,
                              color: A ? b.A.colors.WHITE.css : b.A.colors.BLACK.css,
                          })
                        : null,
                    (function () {
                        let e = 16,
                            l = 16;
                        if (((i || r) && ((e = "38%"), (l = "auto")), o))
                            return (0, n.jsx)(u.CheckmarkLargeIcon, {
                                size: "custom",
                                width: e,
                                height: l,
                                color: A ? b.A.colors.WHITE.css : b.A.colors.BLACK.css,
                            });
                    })(),
                ],
            }),
        })
    );
}
class T extends r.PureComponent {
    render() {
        let { color: e, onChange: l, value: t, disabled: r, allowBlackCustomColor: i } = this.props;
        return (0, n.jsx)($, {
            isDefault: !0,
            listItemId: "default",
            color: e,
            isSelected: e === t || (0 === t && !i),
            onClick: l,
            disabled: r,
        });
    }
}
class A extends r.PureComponent {
    render() {
        let { customColor: e, value: l, disabled: t, "aria-label": r, presets: i } = this.props;
        return (0, n.jsx)($, {
            isCustom: !0,
            listItemId: "custom",
            color: e,
            isSelected: l === e && !i.includes(e),
            disabled: t,
            "aria-label": r,
        });
    }
}
let D = r.memo(function (e) {
    var l;
    let {
            value: t,
            eagerUpdate: i = !1,
            onChange: s,
            onClose: o,
            suggestedColors: c,
            middle: u,
            footer: h,
            showEyeDropper: g,
            wrapperComponentType: b,
            className: C,
        } = e,
        k = (0, j.A)(),
        y = null == (l = t) ? null : "string" == typeof l ? ((0, d.qt)(l) ? (0, d.LX)(l) : null) : l,
        $ = y ?? 0,
        T = (0, d.Hl)($),
        A = (0, d.tf)($),
        [D, L] = r.useState({ current: $, pending: { hex: T, hsl: A }, input: T });
    function S(e) {
        let l = "#" === e[0] ? e : `#${e}`;
        if (!(0, d.qt)(l)) return void L((e) => ({ ...e, input: l }));
        let t = (0, d.LX)(l),
            n = (0, d.tf)(t);
        (L({ current: t, pending: { hex: l, hsl: n }, input: l }), s(t));
    }
    (r.useEffect(() => {
        if (null == y || y === D.current) return;
        let e = (0, d.Hl)(y),
            l = (0, d.tf)(y);
        L({ current: y, pending: { hex: e, hsl: l }, input: e });
    }, [y, D]),
        r.useEffect(() => o, [o]));
    let H = r.useCallback(
            (e) => {
                (L((l) => ({ ...l, pending: e, input: e.hex })), i && s((0, d.LX)(e.hex)));
            },
            [i, s],
        ),
        z = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(r.Suspense, {
                    fallback: null,
                    children: (0, n.jsx)(N, {
                        onChange: H,
                        onChangeComplete: (e) => {
                            let { hex: l } = e;
                            s((0, d.LX)(l));
                        },
                        color: D.pending.hsl,
                    }),
                }),
                u,
                (0, n.jsx)(p.k, {
                    "aria-label": v.intl.string(v.t["5J59hU"]),
                    value: D.input.slice(1),
                    onChange: S,
                    onPaste: function (e) {
                        let l = e.currentTarget,
                            t = e.clipboardData?.getData("text").trim().replace(/^#/, "");
                        if (!l.readOnly && !l.disabled && t?.length === 6 && (0, d.qt)(`#${t}`)) {
                            (e.preventDefault(), l.select());
                            try {
                                document.execCommand("insertText", !1, t);
                            } catch {}
                            l.value !== t && S(t);
                        }
                    },
                    maxLength: 6,
                    leading: "#",
                    trailing:
                        g && null != k
                            ? {
                                  icon: m.EyeDropperIcon,
                                  onClick: async function () {
                                      if (null != k)
                                          try {
                                              let { sRGBHex: e } = await k.open();
                                              S(e);
                                          } catch {}
                                  },
                                  "aria-label": v.intl.string(v.t["0dU9Ny"]),
                              }
                            : void 0,
                }),
                null != c &&
                    c.length > 0 &&
                    (0, n.jsx)("div", {
                        className: I.I1,
                        children: c.map((e, l) =>
                            (0, n.jsx)(
                                x.D,
                                {
                                    "aria-label": v.intl.formatToPlainString(v.t.XFIqyk, { hex: e }),
                                    style: { backgroundColor: e },
                                    className: I.db,
                                    onClick: () => S(e),
                                },
                                `${e}-${l}`,
                            ),
                        ),
                    }),
                h,
            ],
        }),
        P = b ?? f.l;
    return (0, n.jsx)(P, { "aria-label": v.intl.string(v.t.WTqQ5e), className: a()(I.zi, C), children: z });
});
t.d(
    l,
    {},
    {
        H7: D,
        Jg: T,
        N5: A,
        _S: function (e) {
            let {
                    className: l,
                    defaultColor: t,
                    customColor: r,
                    colors: i,
                    value: d,
                    gradientColors: u,
                    disabled: h,
                    onChange: g,
                    renderDefaultButton: p,
                    renderCustomButton: m,
                    colorContainerClassName: x,
                    isGradient: b,
                    renderGradientCustomButton: f,
                    gradientDegrees: j,
                    gradientWidth: C,
                    allowBlackCustomColor: k,
                    shouldRenderSingleRow: N = !1,
                    swatchClassName: T,
                } = e,
                A = "100%" === C;
            function D(e) {
                return (0, n.jsx)("div", {
                    className: a()(I._D, { [I.l$]: N }),
                    role: N ? "listbox" : void 0,
                    "aria-label": N ? v.intl.string(v.t.WTqQ5e) : void 0,
                    "aria-orientation": N ? "horizontal" : void 0,
                    children: b
                        ? e.map((e) => {
                              let l = e.colors.join("-"),
                                  t = u?.join("-") === l;
                              return (0, n.jsx)(
                                  $,
                                  {
                                      listItemId: `gradient-${l}`,
                                      gradientColors: e.colors,
                                      color: 0,
                                      isSelected: t,
                                      className: T,
                                      "aria-selected": N ? t : void 0,
                                      onClick: () => g(e.colors),
                                      disabled: h,
                                      isGradient: !0,
                                      "aria-label": e.name,
                                      gradientDegrees: j,
                                  },
                                  l,
                              );
                          })
                        : e.map((e) =>
                              (0, n.jsx)(
                                  $,
                                  {
                                      listItemId: `preset-${e}`,
                                      color: e,
                                      isSelected: e === d,
                                      className: T,
                                      "aria-selected": N ? e === d : void 0,
                                      onClick: g,
                                      disabled: h,
                                      isGradient: !1,
                                  },
                                  e,
                              ),
                          ),
                });
            }
            let L = i.slice(0, i.length / 2),
                S = i.slice(i.length / 2, i.length),
                H = (0, o.Ay)({
                    id: "color-picker",
                    isEnabled: !0,
                    orientation: c.Gl.HORIZONTAL,
                    scrollToStart: y,
                    scrollToEnd: y,
                });
            return (0, n.jsx)(s.hD, {
                navigator: H,
                children: (0, n.jsx)(s.PR, {
                    children: (e) => {
                        let { ref: s, ...o } = e;
                        return (0, n.jsxs)("div", {
                            className: a()(I.kL, l, { [I.D7]: b, [I.Sk]: b && A }),
                            ref: s,
                            ...o,
                            role: N ? "group" : o.role,
                            "aria-orientation": N ? void 0 : o["aria-orientation"],
                            children: [
                                !b &&
                                    (0, n.jsxs)(n.Fragment, {
                                        children: [
                                            (0, n.jsx)("div", {
                                                className: a()(I.$R, x),
                                                children: p({
                                                    value: d,
                                                    color: t,
                                                    onChange: g,
                                                    disabled: h,
                                                    allowBlackCustomColor: k,
                                                }),
                                            }),
                                            (0, n.jsx)("div", {
                                                className: a()(I.BQ, x),
                                                children: m({ value: d, customColor: r, disabled: h, presets: i }),
                                            }),
                                        ],
                                    }),
                                b && null != f && (0, n.jsx)("div", { children: f() }),
                                (0, n.jsxs)("div", { children: [D(N ? i : L), !N && D(S)] }),
                            ],
                        });
                    },
                }),
            });
        },
    },
);
