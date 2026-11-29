r.d(e, { A: () => C });
var a = r(477900),
    n = r(582128),
    l = r(503698),
    s = r.n(l),
    i = r(855986),
    o = r(834730),
    c = r(559106),
    u = r(783977),
    d = r(821609),
    f = r(559647),
    h = r(775602),
    m = r(531685),
    g = r(957071),
    p = r(34595),
    v = r(391712),
    y = r(587157),
    b = r(591138),
    w = r(258576),
    x = r(792996),
    A = r(200160),
    S = r(465410);
function j(t) {
    let { prompts: e, paused: r } = t,
        { index: l, length: s } = (function (t, e) {
            let [r, a] = n.useState(() =>
                    e ? { index: 0, length: t[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, s] = n.useState(e);
            e !== l && (s(e), e && a((e) => ({ ...e, length: t[e.index].length, phase: "holding" })));
            let i = n.useRef(r.length);
            n.useLayoutEffect(() => {
                i.current = r.length;
            });
            let { index: o, phase: c } = r;
            return (
                n.useEffect(() => {
                    if (e) return;
                    let r = t[o].length;
                    if ("holding" === c) {
                        let t = window.setTimeout(() => a((t) => ({ ...t, phase: "deleting" })), 1400);
                        return () => window.clearTimeout(t);
                    }
                    let n = "typing" === c,
                        l = i.current,
                        s = performance.now(),
                        u = l,
                        d = 0,
                        f = 0;
                    return (
                        (d = requestAnimationFrame(function e(i) {
                            let c = Math.floor((i - s) / (n ? 14 : 4)),
                                h = n ? Math.min(r, l + c) : Math.max(0, l - c);
                            (h !== u && ((u = h), a((t) => ({ ...t, length: h }))),
                                n && h === r
                                    ? a((t) => ({ ...t, length: h, phase: "holding" }))
                                    : n || 0 !== h
                                      ? (d = requestAnimationFrame(e))
                                      : (f = window.setTimeout(
                                            () => a({ index: (o + 1) % t.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(d), window.clearTimeout(f));
                        }
                    );
                }, [t, e, o, c]),
                r
            );
        })(e, r);
    return (0, a.jsx)(o.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: A.RC,
        children: e[l].slice(0, s),
    });
}
function I(t) {
    let { prompts: e, paused: r } = t,
        l = (function (t, e) {
            let [r, a] = n.useState(0);
            return (
                n.useEffect(() => {
                    if (e || t < 2) return;
                    let r = window.setInterval(() => a((e) => (e + 1) % t), 2e3);
                    return () => window.clearInterval(r);
                }, [t, 2e3, e]),
                r
            );
        })(e.length, r);
    return (0, a.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: A.RC, children: e[l] });
}
function k(t) {
    let { boxFocused: e } = t,
        r = n.useMemo(
            () =>
                (0, b.c)().map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        l = (0, i.bG)([h.Ay], () => h.Ay.useReducedMotion),
        s = (0, i.bG)([m.A], () => m.A.isFocused()),
        o = e || !s;
    return (0, a.jsx)("div", {
        className: A.qf,
        "aria-hidden": !0,
        children: l ? (0, a.jsx)(I, { prompts: r, paused: o }) : (0, a.jsx)(j, { prompts: r, paused: o }),
    });
}
function C(t) {
    let {
            idea: e,
            inputRef: r,
            onIdeaChange: l,
            onSubmit: i,
            submitting: h,
            submitDisabled: m,
            error: b,
            modelSettings: j,
            onModelSettingsChange: I,
            attachments: C,
            onImport: E,
            variant: P = "home",
        } = t,
        [R, N] = n.useState(!1),
        H = n.useRef(null),
        O = n.useId(),
        F = "" !== e,
        { addFiles: L, pasteFiles: _, removeAttachment: G } = C;
    n.useLayoutEffect(() => {
        let t = r.current;
        null != t &&
            (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"), (t.style.height = `${t.scrollHeight}px`));
    }, [e, r]);
    let T = n.useCallback(
        (t) => {
            "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), m || i());
        },
        [m, i],
    );
    return (0, a.jsxs)("div", {
        className: A.kL,
        children: [
            (0, a.jsxs)("div", {
                ref: H,
                className: s()(A.yk, { [A._m]: "serverHome" === P, [A.Sl]: null != b }),
                children: [
                    (0, a.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: A.Ox,
                        children: [
                            (0, a.jsx)(c.vN, {
                                ringTarget: H,
                                ringClassName: A.Rg,
                                children: (0, a.jsx)("textarea", {
                                    ref: r,
                                    className: s()(A.hF, S.yL),
                                    rows: 3,
                                    value: e,
                                    "aria-label": x.intl.string(w.default.cwrS1O),
                                    "aria-invalid": null != b,
                                    "aria-describedby": null != b ? O : void 0,
                                    onChange: (t) => l(t.currentTarget.value),
                                    onKeyDown: T,
                                    onPaste: (t) => _(t),
                                    onFocus: () => N(!0),
                                    onBlur: () => N(!1),
                                }),
                            }),
                            F ? null : (0, a.jsx)(k, { boxFocused: R }),
                        ],
                    }),
                    C.attachments.length > 0
                        ? (0, a.jsx)("div", {
                              className: A.ZO,
                              children: C.attachments.map((t) => {
                                  let { draft: e } = t;
                                  return (0, a.jsx)(p.Nl, { draft: e, onRemove: G }, e.localId);
                              }),
                          })
                        : null,
                    (0, a.jsxs)("div", {
                        className: A.KE,
                        children: [
                            (0, a.jsx)(g.A, {
                                navId: "conjure-home-attach",
                                disabled: h,
                                buttonClassName: A.gb,
                                iconClassName: A.Xv,
                                onAddFiles: L,
                                onImport: E,
                            }),
                            (0, a.jsxs)("div", {
                                className: A.Rc,
                                children: [
                                    (0, a.jsx)(y.A, {
                                        settings: j ?? v.A4,
                                        tiers: v.lO,
                                        choices: (0, v.Pu)(),
                                        disabled: h,
                                        onChange: I,
                                        className: A.gb,
                                        icon: (0, a.jsx)(u.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, a.jsx)(d.$, {
                                        variant: "primary",
                                        size: "sm",
                                        icon: f.SendMessageIcon,
                                        iconPosition: "serverHome" === P ? "start" : "end",
                                        text: x.intl.string(w.default.bNtzxp),
                                        disabled: m,
                                        loading: h,
                                        onClick: i,
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != b
                ? (0, a.jsx)(o.E, {
                      id: O,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: b,
                  })
                : null,
        ],
    });
}
