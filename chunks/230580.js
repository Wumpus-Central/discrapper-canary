n.d(t, { A: () => F });
var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    s = n(855986),
    o = n(834730),
    c = n(559106),
    u = n(783977),
    d = n(775602),
    m = n(531685),
    h = n(957071),
    f = n(50583),
    g = n(34595),
    v = n(391712),
    p = n(620632),
    x = n(73153),
    b = n(287809),
    y = n(557744),
    j = n(652215);
let N = { tiers: v.lO, choices: (0, v.Pu)() },
    w = null,
    A = 0;
x.h.subscribe("LOGOUT", () => {
    ((A += 1), (w = null));
});
var C = n(950189),
    S = n(591138),
    R = n(215380),
    E = n(146587),
    I = n(200160),
    k = n(465410);
function O(e) {
    let { prompts: t, paused: n } = e,
        { index: a, length: i } = (function (e, t) {
            let [n, r] = l.useState(() =>
                    t ? { index: 0, length: e[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [a, i] = l.useState(t);
            t !== a &&
                (i(t),
                t &&
                    r((t) => {
                        let n = t.index % e.length;
                        return { ...t, index: n, length: e[n].length, phase: "holding" };
                    }));
            let s = l.useRef(n.length);
            l.useLayoutEffect(() => {
                s.current = n.length;
            });
            let o = n.index % e.length,
                { phase: c } = n;
            return (
                l.useEffect(() => {
                    if (t) return;
                    let n = e[o].length;
                    if ("holding" === c) {
                        let e = window.setTimeout(() => r((e) => ({ ...e, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(e);
                    }
                    let l = "typing" === c,
                        a = Math.min(s.current, n),
                        i = null,
                        u = a,
                        d = 0,
                        m = 0;
                    return (
                        (d = requestAnimationFrame(function t(s) {
                            i ??= s;
                            let c = Math.floor((s - i) / (l ? 14 : 4)),
                                h = l ? Math.min(n, a + c) : Math.max(0, a - c);
                            (h !== u && ((u = h), r((e) => ({ ...e, index: o, length: h }))),
                                l && h === n
                                    ? r((e) => ({ ...e, index: o, length: h, phase: "holding" }))
                                    : l || 0 !== h
                                      ? (d = requestAnimationFrame(t))
                                      : (m = window.setTimeout(
                                            () => r({ index: (o + 1) % e.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(d), window.clearTimeout(m));
                        }
                    );
                }, [e, t, o, c]),
                { ...n, index: o }
            );
        })(t, n);
    return (0, r.jsx)(o.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: I.RC,
        children: t[a].slice(0, i),
    });
}
function T(e) {
    let { prompts: t, paused: n } = e,
        a = (function (e, t) {
            let [n, r] = l.useState(0);
            return (
                l.useEffect(() => {
                    if (t || e < 2) return;
                    let n = window.setInterval(() => r((t) => (t + 1) % e), 4e3);
                    return () => window.clearInterval(n);
                }, [e, 4e3, t]),
                n
            );
        })(t.length, n);
    return (0, r.jsx)(o.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: I.RC,
        children: t[a % t.length],
    });
}
function L(e) {
    let { boxFocused: t, examplePrompts: n } = e,
        a = l.useMemo(
            () =>
                (0, S.cH)().map((e) => {
                    let { shortPrompt: t } = e;
                    return t;
                }),
            [],
        ),
        i = null != n && n.length > 0 ? n : a,
        o = (0, s.bG)([d.Ay], () => d.Ay.useReducedMotion),
        c = (0, s.bG)([m.A], () => m.A.isFocused()),
        u = t || !c;
    return (0, r.jsx)("div", {
        className: I.qf,
        "aria-hidden": !0,
        children: o ? (0, r.jsx)(T, { prompts: i, paused: u }) : (0, r.jsx)(O, { prompts: i, paused: u }),
    });
}
function F(e) {
    let t,
        n,
        {
            idea: a,
            inputRef: d,
            onIdeaChange: m,
            onSubmit: S,
            submitting: O,
            submitDisabled: T,
            error: F,
            modelSettings: G,
            onModelSettingsChange: P,
            attachments: M,
            onImport: U,
            variant: _ = "home",
            placeholder: H,
            examplePrompts: D,
            autoFocus: z,
        } = e,
        [q, B] = l.useState(!1),
        X = l.useRef(null),
        K = l.useId(),
        J = "" !== a,
        V =
            ((t = (0, s.bG)([b.default], () => {
                let e = b.default.getCurrentUser();
                return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
            })),
            (n = (0, s.bG)([y.A], () => y.A.getLandingCatalog())),
            l.useEffect(() => {
                t &&
                    null == n &&
                    null == y.A.getLandingCatalog() &&
                    null == w &&
                    (w = (async function (e) {
                        try {
                            let { body: t } = await p.Bo.get({
                                url: j.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (A !== e) return;
                            x.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: t });
                        } catch {
                        } finally {
                            A === e && (w = null);
                        }
                    })(A));
            }, [t, n]),
            t && null != n ? n : N),
        { addFiles: W, pasteFiles: Q, removeAttachment: Y } = M;
    l.useLayoutEffect(() => {
        let e = d.current;
        null != e &&
            (e.scrollHeight <= e.clientHeight && (e.style.height = "auto"), (e.style.height = `${e.scrollHeight}px`));
    }, [a, d]);
    let $ = l.useCallback(
        (e) => {
            "Enter" !== e.key || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), T || S());
        },
        [T, S],
    );
    return (0, r.jsxs)("div", {
        className: I.kL,
        children: [
            (0, r.jsxs)("div", {
                ref: X,
                className: i()(I.yk, { [I._m]: "serverHome" === _, [I.Sl]: null != F }),
                children: [
                    (0, r.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: I.Ox,
                        children: [
                            (0, r.jsx)(c.vN, {
                                ringTarget: X,
                                ringClassName: I.Rg,
                                children: (0, r.jsx)("textarea", {
                                    ref: d,
                                    className: i()(I.hF, k.yL),
                                    rows: 3,
                                    value: a,
                                    autoFocus: z,
                                    "aria-label": E.intl.string(R.default.cwrS1O),
                                    "aria-invalid": null != F,
                                    "aria-describedby": null != F ? K : void 0,
                                    onChange: (e) => m(e.currentTarget.value),
                                    onKeyDown: $,
                                    onPaste: (e) => Q(e),
                                    onFocus: () => B(!0),
                                    onBlur: () => B(!1),
                                }),
                            }),
                            J
                                ? null
                                : null != H
                                  ? (0, r.jsx)("div", {
                                        className: I.qf,
                                        "aria-hidden": !0,
                                        children: (0, r.jsx)(o.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: I.RC,
                                            children: H,
                                        }),
                                    })
                                  : (0, r.jsx)(L, { boxFocused: q, examplePrompts: D }),
                        ],
                    }),
                    M.attachments.length > 0
                        ? (0, r.jsx)("div", {
                              className: I.ZO,
                              children: M.attachments.map((e) => {
                                  let { draft: t } = e;
                                  return (0, r.jsx)(g.Nl, { draft: t, onRemove: Y }, t.localId);
                              }),
                          })
                        : null,
                    (0, r.jsxs)("div", {
                        className: I.KE,
                        children: [
                            (0, r.jsx)(h.A, {
                                navId: "conjure-home-attach",
                                disabled: O,
                                buttonClassName: I.gb,
                                iconClassName: I.Xv,
                                onAddFiles: W,
                                onImport: U,
                            }),
                            (0, r.jsxs)("div", {
                                className: I.Rc,
                                children: [
                                    (0, r.jsx)(C.A, {
                                        settings: G ?? v.A4,
                                        tiers: V.tiers,
                                        choices: V.choices,
                                        disabled: O,
                                        onChange: P,
                                        className: I.gb,
                                        icon: (0, r.jsx)(u.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, r.jsx)(f.A, { disabled: T, loading: O, onClick: S }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != F
                ? (0, r.jsx)(o.E, {
                      id: K,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: F,
                  })
                : null,
        ],
    });
}
