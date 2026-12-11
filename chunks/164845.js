r.d(e, { A: () => C });
var a = r(477900),
    n = r(582128),
    s = r(503698),
    l = r.n(s),
    i = r(855986),
    o = r(834730),
    c = r(559106),
    d = r(783977),
    u = r(775602),
    m = r(531685),
    h = r(957071),
    f = r(50583),
    g = r(34595),
    p = r(391712),
    v = r(950189),
    x = r(591138),
    y = r(258576),
    b = r(146587),
    j = r(200160),
    w = r(465410);
function N(t) {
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
        className: j.RC,
        children: e[s].slice(0, l),
    });
}
function S(t) {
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
    return (0, a.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: j.RC, children: e[s] });
}
function A(t) {
    let { boxFocused: e } = t,
        r = n.useMemo(
            () =>
                (0, x.c)().map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        s = (0, i.bG)([u.Ay], () => u.Ay.useReducedMotion),
        l = (0, i.bG)([m.A], () => m.A.isFocused()),
        o = e || !l;
    return (0, a.jsx)("div", {
        className: j.qf,
        "aria-hidden": !0,
        children: s ? (0, a.jsx)(S, { prompts: r, paused: o }) : (0, a.jsx)(N, { prompts: r, paused: o }),
    });
}
function C(t) {
    let {
            idea: e,
            inputRef: r,
            onIdeaChange: s,
            onSubmit: i,
            submitting: u,
            submitDisabled: m,
            error: x,
            modelSettings: N,
            onModelSettingsChange: S,
            attachments: C,
            onImport: I,
            variant: E = "home",
        } = t,
        [P, k] = n.useState(!1),
        R = n.useRef(null),
        T = n.useId(),
        O = "" !== e,
        { addFiles: _, pasteFiles: D, removeAttachment: F } = C;
    n.useLayoutEffect(() => {
        let t = r.current;
        null != t &&
            (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"), (t.style.height = `${t.scrollHeight}px`));
    }, [e, r]);
    let H = n.useCallback(
        (t) => {
            "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), m || i());
        },
        [m, i],
    );
    return (0, a.jsxs)("div", {
        className: j.kL,
        children: [
            (0, a.jsxs)("div", {
                ref: R,
                className: l()(j.yk, { [j._m]: "serverHome" === E, [j.Sl]: null != x }),
                children: [
                    (0, a.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: j.Ox,
                        children: [
                            (0, a.jsx)(c.vN, {
                                ringTarget: R,
                                ringClassName: j.Rg,
                                children: (0, a.jsx)("textarea", {
                                    ref: r,
                                    className: l()(j.hF, w.yL),
                                    rows: 3,
                                    value: e,
                                    "aria-label": b.intl.string(y.default.cwrS1O),
                                    "aria-invalid": null != x,
                                    "aria-describedby": null != x ? T : void 0,
                                    onChange: (t) => s(t.currentTarget.value),
                                    onKeyDown: H,
                                    onPaste: (t) => D(t),
                                    onFocus: () => k(!0),
                                    onBlur: () => k(!1),
                                }),
                            }),
                            O ? null : (0, a.jsx)(A, { boxFocused: P }),
                        ],
                    }),
                    C.attachments.length > 0
                        ? (0, a.jsx)("div", {
                              className: j.ZO,
                              children: C.attachments.map((t) => {
                                  let { draft: e } = t;
                                  return (0, a.jsx)(g.Nl, { draft: e, onRemove: F }, e.localId);
                              }),
                          })
                        : null,
                    (0, a.jsxs)("div", {
                        className: j.KE,
                        children: [
                            (0, a.jsx)(h.A, {
                                navId: "conjure-home-attach",
                                disabled: u,
                                buttonClassName: j.gb,
                                iconClassName: j.Xv,
                                onAddFiles: _,
                                onImport: I,
                            }),
                            (0, a.jsxs)("div", {
                                className: j.Rc,
                                children: [
                                    (0, a.jsx)(v.A, {
                                        settings: N ?? p.A4,
                                        tiers: p.lO,
                                        choices: (0, p.Pu)(),
                                        disabled: u,
                                        onChange: S,
                                        className: j.gb,
                                        icon: (0, a.jsx)(d.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, a.jsx)(f.A, { disabled: m, loading: u, onClick: i }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != x
                ? (0, a.jsx)(o.E, {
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
