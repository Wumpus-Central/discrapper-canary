r.d(t, { A: () => F });
var n = r(477900),
    a = r(582128),
    l = r(503698),
    i = r.n(l),
    s = r(855986),
    o = r(834730),
    c = r(559106),
    u = r(783977),
    d = r(775602),
    m = r(531685),
    h = r(957071),
    f = r(50583),
    g = r(34595),
    v = r(391712),
    p = r(620632),
    x = r(73153),
    b = r(287809),
    y = r(557744),
    j = r(652215);
let N = { tiers: v.lO, choices: (0, v.Pu)() },
    w = null,
    A = 0;
x.h.subscribe("LOGOUT", () => {
    ((A += 1), (w = null));
});
var C = r(950189),
    S = r(591138),
    R = r(215380),
    E = r(146587),
    I = r(200160),
    k = r(465410);
function O(e) {
    let { prompts: t, paused: r } = e,
        { index: l, length: i } = (function (e, t) {
            let [r, n] = a.useState(() =>
                    t ? { index: 0, length: e[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, i] = a.useState(t);
            t !== l && (i(t), t && n((t) => ({ ...t, length: e[t.index].length, phase: "holding" })));
            let s = a.useRef(r.length);
            a.useLayoutEffect(() => {
                s.current = r.length;
            });
            let { index: o, phase: c } = r;
            return (
                a.useEffect(() => {
                    if (t) return;
                    let r = e[o].length;
                    if ("holding" === c) {
                        let e = window.setTimeout(() => n((e) => ({ ...e, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(e);
                    }
                    let a = "typing" === c,
                        l = s.current,
                        i = null,
                        u = l,
                        d = 0,
                        m = 0;
                    return (
                        (d = requestAnimationFrame(function t(s) {
                            i ??= s;
                            let c = Math.floor((s - i) / (a ? 14 : 4)),
                                h = a ? Math.min(r, l + c) : Math.max(0, l - c);
                            (h !== u && ((u = h), n((e) => ({ ...e, length: h }))),
                                a && h === r
                                    ? n((e) => ({ ...e, length: h, phase: "holding" }))
                                    : a || 0 !== h
                                      ? (d = requestAnimationFrame(t))
                                      : (m = window.setTimeout(
                                            () => n({ index: (o + 1) % e.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(d), window.clearTimeout(m));
                        }
                    );
                }, [e, t, o, c]),
                r
            );
        })(t, r);
    return (0, n.jsx)(o.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: I.RC,
        children: t[l].slice(0, i),
    });
}
function T(e) {
    let { prompts: t, paused: r } = e,
        l = (function (e, t) {
            let [r, n] = a.useState(0);
            return (
                a.useEffect(() => {
                    if (t || e < 2) return;
                    let r = window.setInterval(() => n((t) => (t + 1) % e), 4e3);
                    return () => window.clearInterval(r);
                }, [e, 4e3, t]),
                r
            );
        })(t.length, r);
    return (0, n.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: I.RC, children: t[l] });
}
function L(e) {
    let { boxFocused: t } = e,
        r = a.useMemo(
            () =>
                (0, S.cH)().map((e) => {
                    let { shortPrompt: t } = e;
                    return t;
                }),
            [],
        ),
        l = (0, s.bG)([d.Ay], () => d.Ay.useReducedMotion),
        i = (0, s.bG)([m.A], () => m.A.isFocused()),
        o = t || !i;
    return (0, n.jsx)("div", {
        className: I.qf,
        "aria-hidden": !0,
        children: l ? (0, n.jsx)(T, { prompts: r, paused: o }) : (0, n.jsx)(O, { prompts: r, paused: o }),
    });
}
function F(e) {
    let t,
        r,
        {
            idea: l,
            inputRef: d,
            onIdeaChange: m,
            onSubmit: S,
            submitting: O,
            submitDisabled: T,
            error: F,
            modelSettings: G,
            onModelSettingsChange: P,
            attachments: U,
            onImport: _,
            variant: M = "home",
            placeholder: H,
            autoFocus: D,
        } = e,
        [z, q] = a.useState(!1),
        B = a.useRef(null),
        X = a.useId(),
        K = "" !== l,
        J =
            ((t = (0, s.bG)([b.default], () => {
                let e = b.default.getCurrentUser();
                return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
            })),
            (r = (0, s.bG)([y.A], () => y.A.getLandingCatalog())),
            a.useEffect(() => {
                t &&
                    null == r &&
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
            }, [t, r]),
            t && null != r ? r : N),
        { addFiles: V, pasteFiles: W, removeAttachment: Q } = U;
    a.useLayoutEffect(() => {
        let e = d.current;
        null != e &&
            (e.scrollHeight <= e.clientHeight && (e.style.height = "auto"), (e.style.height = `${e.scrollHeight}px`));
    }, [l, d]);
    let Y = a.useCallback(
        (e) => {
            "Enter" !== e.key || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), T || S());
        },
        [T, S],
    );
    return (0, n.jsxs)("div", {
        className: I.kL,
        children: [
            (0, n.jsxs)("div", {
                ref: B,
                className: i()(I.yk, { [I._m]: "serverHome" === M, [I.Sl]: null != F }),
                children: [
                    (0, n.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: I.Ox,
                        children: [
                            (0, n.jsx)(c.vN, {
                                ringTarget: B,
                                ringClassName: I.Rg,
                                children: (0, n.jsx)("textarea", {
                                    ref: d,
                                    className: i()(I.hF, k.yL),
                                    rows: 3,
                                    value: l,
                                    autoFocus: D,
                                    "aria-label": E.intl.string(R.default.cwrS1O),
                                    "aria-invalid": null != F,
                                    "aria-describedby": null != F ? X : void 0,
                                    onChange: (e) => m(e.currentTarget.value),
                                    onKeyDown: Y,
                                    onPaste: (e) => W(e),
                                    onFocus: () => q(!0),
                                    onBlur: () => q(!1),
                                }),
                            }),
                            K
                                ? null
                                : null != H
                                  ? (0, n.jsx)("div", {
                                        className: I.qf,
                                        "aria-hidden": !0,
                                        children: (0, n.jsx)(o.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: I.RC,
                                            children: H,
                                        }),
                                    })
                                  : (0, n.jsx)(L, { boxFocused: z }),
                        ],
                    }),
                    U.attachments.length > 0
                        ? (0, n.jsx)("div", {
                              className: I.ZO,
                              children: U.attachments.map((e) => {
                                  let { draft: t } = e;
                                  return (0, n.jsx)(g.Nl, { draft: t, onRemove: Q }, t.localId);
                              }),
                          })
                        : null,
                    (0, n.jsxs)("div", {
                        className: I.KE,
                        children: [
                            (0, n.jsx)(h.A, {
                                navId: "conjure-home-attach",
                                disabled: O,
                                buttonClassName: I.gb,
                                iconClassName: I.Xv,
                                onAddFiles: V,
                                onImport: _,
                            }),
                            (0, n.jsxs)("div", {
                                className: I.Rc,
                                children: [
                                    (0, n.jsx)(C.A, {
                                        settings: G ?? v.A4,
                                        tiers: J.tiers,
                                        choices: J.choices,
                                        disabled: O,
                                        onChange: P,
                                        className: I.gb,
                                        icon: (0, n.jsx)(u.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, n.jsx)(f.A, { disabled: T, loading: O, onClick: S }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != F
                ? (0, n.jsx)(o.E, {
                      id: X,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: F,
                  })
                : null,
        ],
    });
}
