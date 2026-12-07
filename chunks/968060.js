var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(452027),
    o = n(140735),
    u = n(355622),
    c = n(408018),
    d = n(255397),
    m = n(915089),
    p = n(95701);
n(682901);
var h = n(652215),
    C = n(792996),
    f = n(540796);
let E = (0, p.createChannelRecord)({ id: "1", type: h.rbe.DM }),
    S = (0, m.Ld)();
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    label: t = C.intl.string(C.t.B3miE8),
                    onTextChange: n,
                    pendingText: r,
                    currentText: m,
                    className: p,
                    innerClassName: h,
                    disableThemedBackground: g = !1,
                } = e,
                [I, y] = i.useState(r ?? m),
                [A, v] = i.useState((0, c.x7)(I)),
                P = i.useRef(!1);
            function x(e, t, l) {
                t !== I && (y(t), v(l), n(t));
            }
            function _() {
                return new Promise((e) => {
                    e({ shouldClear: !1, shouldRefocus: !0 });
                });
            }
            return (
                i.useEffect(() => {
                    P.current = !0;
                }, []),
                i.useEffect(() => {
                    if (void 0 === r) {
                        let e = (0, c.x7)(m);
                        (y(m), v(e));
                    }
                }, [r, m]),
                (0, l.jsx)("div", {
                    className: a()(f.rf, p),
                    children: (0, l.jsx)(s.D, {
                        label: t,
                        children: (e) =>
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(d.Ay, {
                                        "aria-describedby": `${e.describedById} ${S}`,
                                        "aria-labelledby": e.labelId,
                                        innerClassName: a()(f.Tg, h),
                                        editorClassName: f.OT,
                                        maxCharacterCount: 190,
                                        onChange: x,
                                        channel: E,
                                        textValue: I,
                                        richValue: A,
                                        type: u.oU.CUSTOM_GIFT,
                                        onBlur: () => {
                                            P.current = !1;
                                        },
                                        onFocus: () => {
                                            P.current = !0;
                                        },
                                        focused: P.current,
                                        onSubmit: _,
                                        disableThemedBackground: g,
                                    }),
                                    (0, l.jsx)(o.A, {
                                        id: S,
                                        children: C.intl.format(C.t["+DFxLc"], { maxLength: 190 }),
                                    }),
                                ],
                            }),
                    }),
                })
            );
        },
    },
);
