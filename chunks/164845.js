r.d(e, { A: () => C });
var a = r(477900),
    n = r(582128),
    s = r(503698),
    l = r.n(s),
    i = r(855986),
    o = r(834730),
    c = r(559106),
    d = r(783977),
    u = r(43990),
    m = r(559647),
    h = r(775602),
    f = r(531685),
    g = r(957071),
    p = r(34595),
    v = r(391712),
    x = r(950189),
    y = r(591138),
    b = r(258576),
    j = r(146587),
    w = r(200160),
    N = r(465410);
function S(t) {
    let { prompts: e, paused: r } = t,
        { index: s, length: l } = (function (t, e) {
            let [r, a] = n.useState(() =>
                    e ? { index: 0, length: t[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [s, l] = n.useState(e);
            e !== s && (l(e), e && a((e) => ({ ...e, length: t[e.index].length, phase: "holding" })));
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
                        s = i.current,
                        l = performance.now(),
                        d = s,
                        u = 0,
                        m = 0;
                    return (
                        (u = requestAnimationFrame(function e(i) {
                            let c = Math.floor((i - l) / (n ? 14 : 4)),
                                h = n ? Math.min(r, s + c) : Math.max(0, s - c);
                            (h !== d && ((d = h), a((t) => ({ ...t, length: h }))),
                                n && h === r
                                    ? a((t) => ({ ...t, length: h, phase: "holding" }))
                                    : n || 0 !== h
                                      ? (u = requestAnimationFrame(e))
                                      : (m = window.setTimeout(
                                            () => a({ index: (o + 1) % t.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(u), window.clearTimeout(m));
                        }
                    );
                }, [t, e, o, c]),
                r
            );
        })(e, r);
    return (0, a.jsx)(o.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: w.RC,
        children: e[s].slice(0, l),
    });
}
function A(t) {
    let { prompts: e, paused: r } = t,
        s = (function (t, e) {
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
    return (0, a.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: w.RC, children: e[s] });
}
function I(t) {
    let { boxFocused: e } = t,
        r = n.useMemo(
            () =>
                (0, y.c)().map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        s = (0, i.bG)([h.Ay], () => h.Ay.useReducedMotion),
        l = (0, i.bG)([f.A], () => f.A.isFocused()),
        o = e || !l;
    return (0, a.jsx)("div", {
        className: w.qf,
        "aria-hidden": !0,
        children: s ? (0, a.jsx)(A, { prompts: r, paused: o }) : (0, a.jsx)(S, { prompts: r, paused: o }),
    });
}
function C(t) {
    let {
            idea: e,
            inputRef: r,
            onIdeaChange: s,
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
        { addFiles: D, pasteFiles: H, removeAttachment: z } = C;
    n.useLayoutEffect(() => {
        let t = r.current;
        null != t &&
            (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"), (t.style.height = `${t.scrollHeight}px`));
    }, [e, r]);
    let F = n.useCallback(
        (t) => {
            "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), f || i());
        },
        [f, i],
    );
    return (0, a.jsxs)("div", {
        className: w.kL,
        children: [
            (0, a.jsxs)("div", {
                ref: T,
                className: l()(w.yk, { [w._m]: "serverHome" === P, [w.Sl]: null != y }),
                children: [
                    (0, a.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: w.Ox,
                        children: [
                            (0, a.jsx)(c.vN, {
                                ringTarget: T,
                                ringClassName: w.Rg,
                                children: (0, a.jsx)("textarea", {
                                    ref: r,
                                    className: l()(w.hF, N.yL),
                                    rows: 3,
                                    value: e,
                                    "aria-label": j.intl.string(b.default.cwrS1O),
                                    "aria-invalid": null != y,
                                    "aria-describedby": null != y ? O : void 0,
                                    onChange: (t) => s(t.currentTarget.value),
                                    onKeyDown: F,
                                    onPaste: (t) => H(t),
                                    onFocus: () => R(!0),
                                    onBlur: () => R(!1),
                                }),
                            }),
                            _ ? null : (0, a.jsx)(I, { boxFocused: k }),
                        ],
                    }),
                    C.attachments.length > 0
                        ? (0, a.jsx)("div", {
                              className: w.ZO,
                              children: C.attachments.map((t) => {
                                  let { draft: e } = t;
                                  return (0, a.jsx)(p.Nl, { draft: e, onRemove: z }, e.localId);
                              }),
                          })
                        : null,
                    (0, a.jsxs)("div", {
                        className: w.KE,
                        children: [
                            (0, a.jsx)(g.A, {
                                navId: "conjure-home-attach",
                                disabled: h,
                                buttonClassName: w.gb,
                                iconClassName: w.Xv,
                                onAddFiles: D,
                                onImport: E,
                            }),
                            (0, a.jsxs)("div", {
                                className: w.Rc,
                                children: [
                                    (0, a.jsx)(x.A, {
                                        settings: S ?? v.A4,
                                        tiers: v.lO,
                                        choices: (0, v.Pu)(),
                                        disabled: h,
                                        onChange: A,
                                        className: w.gb,
                                        icon: (0, a.jsx)(d.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, a.jsx)(u.$, {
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
                ? (0, a.jsx)(o.E, {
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
