a.d(e, { A: () => I });
var r = a(477900),
    n = a(582128),
    l = a(503698),
    s = a.n(l),
    i = a(855986),
    o = a(834730),
    c = a(559106),
    d = a(783977),
    u = a(775602),
    m = a(531685),
    h = a(957071),
    f = a(50583),
    g = a(34595),
    p = a(391712),
    v = a(950189),
    x = a(591138),
    y = a(258576),
    b = a(146587),
    j = a(200160),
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
        className: j.RC,
        children: e[l].slice(0, s),
    });
}
function w(t) {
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
    return (0, r.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: j.RC, children: e[l] });
}
function A(t) {
    let { boxFocused: e } = t,
        a = n.useMemo(
            () =>
                (0, x.c)().map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        l = (0, i.bG)([u.Ay], () => u.Ay.useReducedMotion),
        s = (0, i.bG)([m.A], () => m.A.isFocused()),
        o = e || !s;
    return (0, r.jsx)("div", {
        className: j.qf,
        "aria-hidden": !0,
        children: l ? (0, r.jsx)(w, { prompts: a, paused: o }) : (0, r.jsx)(S, { prompts: a, paused: o }),
    });
}
function I(t) {
    let {
            idea: e,
            inputRef: a,
            onIdeaChange: l,
            onSubmit: i,
            submitting: u,
            submitDisabled: m,
            error: x,
            modelSettings: S,
            onModelSettingsChange: w,
            attachments: I,
            onImport: C,
            variant: E = "home",
        } = t,
        [P, k] = n.useState(!1),
        R = n.useRef(null),
        T = n.useId(),
        O = "" !== e,
        { addFiles: _, pasteFiles: D, removeAttachment: F } = I;
    n.useLayoutEffect(() => {
        let t = a.current;
        null != t &&
            (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"), (t.style.height = `${t.scrollHeight}px`));
    }, [e, a]);
    let H = n.useCallback(
        (t) => {
            "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), m || i());
        },
        [m, i],
    );
    return (0, r.jsxs)("div", {
        className: j.kL,
        children: [
            (0, r.jsxs)("div", {
                ref: R,
                className: s()(j.yk, { [j._m]: "serverHome" === E, [j.Sl]: null != x }),
                children: [
                    (0, r.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: j.Ox,
                        children: [
                            (0, r.jsx)(c.vN, {
                                ringTarget: R,
                                ringClassName: j.Rg,
                                children: (0, r.jsx)("textarea", {
                                    ref: a,
                                    className: s()(j.hF, N.yL),
                                    rows: 3,
                                    value: e,
                                    "aria-label": b.intl.string(y.default.cwrS1O),
                                    "aria-invalid": null != x,
                                    "aria-describedby": null != x ? T : void 0,
                                    onChange: (t) => l(t.currentTarget.value),
                                    onKeyDown: H,
                                    onPaste: (t) => D(t),
                                    onFocus: () => k(!0),
                                    onBlur: () => k(!1),
                                }),
                            }),
                            O ? null : (0, r.jsx)(A, { boxFocused: P }),
                        ],
                    }),
                    I.attachments.length > 0
                        ? (0, r.jsx)("div", {
                              className: j.ZO,
                              children: I.attachments.map((t) => {
                                  let { draft: e } = t;
                                  return (0, r.jsx)(g.Nl, { draft: e, onRemove: F }, e.localId);
                              }),
                          })
                        : null,
                    (0, r.jsxs)("div", {
                        className: j.KE,
                        children: [
                            (0, r.jsx)(h.A, {
                                navId: "conjure-home-attach",
                                disabled: u,
                                buttonClassName: j.gb,
                                iconClassName: j.Xv,
                                onAddFiles: _,
                                onImport: C,
                            }),
                            (0, r.jsxs)("div", {
                                className: j.Rc,
                                children: [
                                    (0, r.jsx)(v.A, {
                                        settings: S ?? p.A4,
                                        tiers: p.lO,
                                        choices: (0, p.Pu)(),
                                        disabled: u,
                                        onChange: w,
                                        className: j.gb,
                                        icon: (0, r.jsx)(d.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, r.jsx)(f.A, { disabled: m, loading: u, onClick: i }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != x
                ? (0, r.jsx)(o.E, {
                      id: T,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: x,
                  })
                : null,
        ],
    });
}
