r.d(t, { A: () => C });
var n = r(477900),
    l = r(582128),
    a = r(503698),
    s = r.n(a),
    i = r(855986),
    o = r(834730),
    d = r(559106),
    c = r(783977),
    u = r(775602),
    m = r(531685),
    h = r(957071),
    f = r(50583),
    g = r(34595),
    v = r(391712),
    x = r(950189),
    p = r(591138),
    j = r(258576),
    b = r(146587),
    y = r(200160),
    N = r(465410);
function w(e) {
    let { prompts: t, paused: r } = e,
        { index: a, length: s } = (function (e, t) {
            let [r, n] = l.useState(() =>
                    t ? { index: 0, length: e[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [a, s] = l.useState(t);
            t !== a && (s(t), t && n((t) => ({ ...t, length: e[t.index].length, phase: "holding" })));
            let i = l.useRef(r.length);
            l.useLayoutEffect(() => {
                i.current = r.length;
            });
            let { index: o, phase: d } = r;
            return (
                l.useEffect(() => {
                    if (t) return;
                    let r = e[o].length;
                    if ("holding" === d) {
                        let e = window.setTimeout(() => n((e) => ({ ...e, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(e);
                    }
                    let l = "typing" === d,
                        a = i.current,
                        s = null,
                        c = a,
                        u = 0,
                        m = 0;
                    return (
                        (u = requestAnimationFrame(function t(i) {
                            s ??= i;
                            let d = Math.floor((i - s) / (l ? 14 : 4)),
                                h = l ? Math.min(r, a + d) : Math.max(0, a - d);
                            (h !== c && ((c = h), n((e) => ({ ...e, length: h }))),
                                l && h === r
                                    ? n((e) => ({ ...e, length: h, phase: "holding" }))
                                    : l || 0 !== h
                                      ? (u = requestAnimationFrame(t))
                                      : (m = window.setTimeout(
                                            () => n({ index: (o + 1) % e.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(u), window.clearTimeout(m));
                        }
                    );
                }, [e, t, o, d]),
                r
            );
        })(t, r);
    return (0, n.jsx)(o.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: y.RC,
        children: t[a].slice(0, s),
    });
}
function A(e) {
    let { prompts: t, paused: r } = e,
        a = (function (e, t) {
            let [r, n] = l.useState(0);
            return (
                l.useEffect(() => {
                    if (t || e < 2) return;
                    let r = window.setInterval(() => n((t) => (t + 1) % e), 4e3);
                    return () => window.clearInterval(r);
                }, [e, 4e3, t]),
                r
            );
        })(t.length, r);
    return (0, n.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: y.RC, children: t[a] });
}
function S(e) {
    let { boxFocused: t } = e,
        r = l.useMemo(
            () =>
                (0, p.cH)().map((e) => {
                    let { shortPrompt: t } = e;
                    return t;
                }),
            [],
        ),
        a = (0, i.bG)([u.Ay], () => u.Ay.useReducedMotion),
        s = (0, i.bG)([m.A], () => m.A.isFocused()),
        o = t || !s;
    return (0, n.jsx)("div", {
        className: y.qf,
        "aria-hidden": !0,
        children: a ? (0, n.jsx)(A, { prompts: r, paused: o }) : (0, n.jsx)(w, { prompts: r, paused: o }),
    });
}
function C(e) {
    let {
            idea: t,
            inputRef: r,
            onIdeaChange: a,
            onSubmit: i,
            submitting: u,
            submitDisabled: m,
            error: p,
            modelSettings: w,
            onModelSettingsChange: A,
            attachments: C,
            onImport: I,
            variant: k = "home",
        } = e,
        [P, R] = l.useState(!1),
        E = l.useRef(null),
        O = l.useId(),
        D = "" !== t,
        { addFiles: H, pasteFiles: L, removeAttachment: _ } = C;
    l.useLayoutEffect(() => {
        let e = r.current;
        null != e &&
            (e.scrollHeight <= e.clientHeight && (e.style.height = "auto"), (e.style.height = `${e.scrollHeight}px`));
    }, [t, r]);
    let M = l.useCallback(
        (e) => {
            "Enter" !== e.key || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), m || i());
        },
        [m, i],
    );
    return (0, n.jsxs)("div", {
        className: y.kL,
        children: [
            (0, n.jsxs)("div", {
                ref: E,
                className: s()(y.yk, { [y._m]: "serverHome" === k, [y.Sl]: null != p }),
                children: [
                    (0, n.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: y.Ox,
                        children: [
                            (0, n.jsx)(d.vN, {
                                ringTarget: E,
                                ringClassName: y.Rg,
                                children: (0, n.jsx)("textarea", {
                                    ref: r,
                                    className: s()(y.hF, N.yL),
                                    rows: 3,
                                    value: t,
                                    "aria-label": b.intl.string(j.default.cwrS1O),
                                    "aria-invalid": null != p,
                                    "aria-describedby": null != p ? O : void 0,
                                    onChange: (e) => a(e.currentTarget.value),
                                    onKeyDown: M,
                                    onPaste: (e) => L(e),
                                    onFocus: () => R(!0),
                                    onBlur: () => R(!1),
                                }),
                            }),
                            D ? null : (0, n.jsx)(S, { boxFocused: P }),
                        ],
                    }),
                    C.attachments.length > 0
                        ? (0, n.jsx)("div", {
                              className: y.ZO,
                              children: C.attachments.map((e) => {
                                  let { draft: t } = e;
                                  return (0, n.jsx)(g.Nl, { draft: t, onRemove: _ }, t.localId);
                              }),
                          })
                        : null,
                    (0, n.jsxs)("div", {
                        className: y.KE,
                        children: [
                            (0, n.jsx)(h.A, {
                                navId: "conjure-home-attach",
                                disabled: u,
                                buttonClassName: y.gb,
                                iconClassName: y.Xv,
                                onAddFiles: H,
                                onImport: I,
                            }),
                            (0, n.jsxs)("div", {
                                className: y.Rc,
                                children: [
                                    (0, n.jsx)(x.A, {
                                        settings: w ?? v.A4,
                                        tiers: v.lO,
                                        choices: (0, v.Pu)(),
                                        disabled: u,
                                        onChange: A,
                                        className: y.gb,
                                        icon: (0, n.jsx)(c.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, n.jsx)(f.A, { disabled: m, loading: u, onClick: i }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != p
                ? (0, n.jsx)(o.E, {
                      id: O,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: p,
                  })
                : null,
        ],
    });
}
