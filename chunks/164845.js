a.d(e, { A: () => C });
var r = a(477900),
    n = a(582128),
    l = a(503698),
    s = a.n(l),
    i = a(855986),
    o = a(834730),
    c = a(559106),
    d = a(783977),
    u = a(821609),
    m = a(559647),
    h = a(775602),
    f = a(531685),
    g = a(957071),
    v = a(34595),
    p = a(391712),
    x = a(587157),
    y = a(591138),
    b = a(258576),
    j = a(792996),
    w = a(200160),
    N = a(465410);
function S(t) {
    let { prompts: e, paused: a } = t,
        { index: l, length: s } = (function (t, e) {
            let [a, r] = n.useState(() =>
                    e ? { index: 0, length: t[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, s] = n.useState(e);
            e !== l && (s(e), e && r((e) => ({ ...e, length: t[e.index].length, phase: "holding" })));
            let i = n.useRef(a.length);
            n.useLayoutEffect(() => {
                i.current = a.length;
            });
            let { index: o, phase: c } = a;
            return (
                n.useEffect(() => {
                    if (e) return;
                    let a = t[o].length;
                    if ("holding" === c) {
                        let t = window.setTimeout(() => r((t) => ({ ...t, phase: "deleting" })), 1400);
                        return () => window.clearTimeout(t);
                    }
                    let n = "typing" === c,
                        l = i.current,
                        s = performance.now(),
                        d = l,
                        u = 0,
                        m = 0;
                    return (
                        (u = requestAnimationFrame(function e(i) {
                            let c = Math.floor((i - s) / (n ? 14 : 4)),
                                h = n ? Math.min(a, l + c) : Math.max(0, l - c);
                            (h !== d && ((d = h), r((t) => ({ ...t, length: h }))),
                                n && h === a
                                    ? r((t) => ({ ...t, length: h, phase: "holding" }))
                                    : n || 0 !== h
                                      ? (u = requestAnimationFrame(e))
                                      : (m = window.setTimeout(
                                            () => r({ index: (o + 1) % t.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(u), window.clearTimeout(m));
                        }
                    );
                }, [t, e, o, c]),
                a
            );
        })(e, a);
    return (0, r.jsx)(o.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: w.RC,
        children: e[l].slice(0, s),
    });
}
function A(t) {
    let { prompts: e, paused: a } = t,
        l = (function (t, e) {
            let [a, r] = n.useState(0);
            return (
                n.useEffect(() => {
                    if (e || t < 2) return;
                    let a = window.setInterval(() => r((e) => (e + 1) % t), 2e3);
                    return () => window.clearInterval(a);
                }, [t, 2e3, e]),
                a
            );
        })(e.length, a);
    return (0, r.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: w.RC, children: e[l] });
}
function I(t) {
    let { boxFocused: e } = t,
        a = n.useMemo(
            () =>
                (0, y.c)().map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        l = (0, i.bG)([h.Ay], () => h.Ay.useReducedMotion),
        s = (0, i.bG)([f.A], () => f.A.isFocused()),
        o = e || !s;
    return (0, r.jsx)("div", {
        className: w.qf,
        "aria-hidden": !0,
        children: l ? (0, r.jsx)(A, { prompts: a, paused: o }) : (0, r.jsx)(S, { prompts: a, paused: o }),
    });
}
function C(t) {
    let {
            idea: e,
            inputRef: a,
            onIdeaChange: l,
            onSubmit: i,
            submitting: h,
            submitDisabled: f,
            error: y,
            modelSettings: S,
            onModelSettingsChange: A,
            attachments: C,
            onImport: E,
            variant: P = "home",
        } = t,
        [k, R] = n.useState(!1),
        T = n.useRef(null),
        O = n.useId(),
        _ = "" !== e,
        { addFiles: H, pasteFiles: D, removeAttachment: z } = C;
    n.useLayoutEffect(() => {
        let t = a.current;
        null != t &&
            (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"), (t.style.height = `${t.scrollHeight}px`));
    }, [e, a]);
    let F = n.useCallback(
        (t) => {
            "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), f || i());
        },
        [f, i],
    );
    return (0, r.jsxs)("div", {
        className: w.kL,
        children: [
            (0, r.jsxs)("div", {
                ref: T,
                className: s()(w.yk, { [w._m]: "serverHome" === P, [w.Sl]: null != y }),
                children: [
                    (0, r.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: w.Ox,
                        children: [
                            (0, r.jsx)(c.vN, {
                                ringTarget: T,
                                ringClassName: w.Rg,
                                children: (0, r.jsx)("textarea", {
                                    ref: a,
                                    className: s()(w.hF, N.yL),
                                    rows: 3,
                                    value: e,
                                    "aria-label": j.intl.string(b.default.cwrS1O),
                                    "aria-invalid": null != y,
                                    "aria-describedby": null != y ? O : void 0,
                                    onChange: (t) => l(t.currentTarget.value),
                                    onKeyDown: F,
                                    onPaste: (t) => D(t),
                                    onFocus: () => R(!0),
                                    onBlur: () => R(!1),
                                }),
                            }),
                            _ ? null : (0, r.jsx)(I, { boxFocused: k }),
                        ],
                    }),
                    C.attachments.length > 0
                        ? (0, r.jsx)("div", {
                              className: w.ZO,
                              children: C.attachments.map((t) => {
                                  let { draft: e } = t;
                                  return (0, r.jsx)(v.Nl, { draft: e, onRemove: z }, e.localId);
                              }),
                          })
                        : null,
                    (0, r.jsxs)("div", {
                        className: w.KE,
                        children: [
                            (0, r.jsx)(g.A, {
                                navId: "conjure-home-attach",
                                disabled: h,
                                buttonClassName: w.gb,
                                iconClassName: w.Xv,
                                onAddFiles: H,
                                onImport: E,
                            }),
                            (0, r.jsxs)("div", {
                                className: w.Rc,
                                children: [
                                    (0, r.jsx)(x.A, {
                                        settings: S ?? p.A4,
                                        tiers: p.lO,
                                        choices: (0, p.Pu)(),
                                        disabled: h,
                                        onChange: A,
                                        className: w.gb,
                                        icon: (0, r.jsx)(d.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, r.jsx)(u.$, {
                                        variant: "primary",
                                        size: "sm",
                                        icon: m.SendMessageIcon,
                                        iconPosition: "serverHome" === P ? "start" : "end",
                                        text: j.intl.string(b.default.bNtzxp),
                                        disabled: f,
                                        loading: h,
                                        onClick: i,
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != y
                ? (0, r.jsx)(o.E, {
                      id: O,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: y,
                  })
                : null,
        ],
    });
}
