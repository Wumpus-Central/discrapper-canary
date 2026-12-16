r.d(t, { A: () => F });
var n = r(477900),
    a = r(582128),
    l = r(503698),
    s = r.n(l),
    i = r(855986),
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
let w = { tiers: v.lO, choices: (0, v.Pu)() },
    N = null,
    A = 0;
x.h.subscribe("LOGOUT", () => {
    ((A += 1), (N = null));
});
var C = r(950189),
    S = r(591138),
    E = r(258576),
    I = r(146587),
    R = r(200160),
    k = r(465410);
function O(e) {
    let { prompts: t, paused: r } = e,
        { index: l, length: s } = (function (e, t) {
            let [r, n] = a.useState(() =>
                    t ? { index: 0, length: e[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, s] = a.useState(t);
            t !== l && (s(t), t && n((t) => ({ ...t, length: e[t.index].length, phase: "holding" })));
            let i = a.useRef(r.length);
            a.useLayoutEffect(() => {
                i.current = r.length;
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
                        l = i.current,
                        s = null,
                        u = l,
                        d = 0,
                        m = 0;
                    return (
                        (d = requestAnimationFrame(function t(i) {
                            s ??= i;
                            let c = Math.floor((i - s) / (a ? 14 : 4)),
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
        className: R.RC,
        children: t[l].slice(0, s),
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
    return (0, n.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: R.RC, children: t[l] });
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
        l = (0, i.bG)([d.Ay], () => d.Ay.useReducedMotion),
        s = (0, i.bG)([m.A], () => m.A.isFocused()),
        o = t || !s;
    return (0, n.jsx)("div", {
        className: R.qf,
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
            autoFocus: z,
        } = e,
        [D, q] = a.useState(!1),
        B = a.useRef(null),
        X = a.useId(),
        K = "" !== l,
        Q =
            ((t = (0, i.bG)([b.default], () => {
                let e = b.default.getCurrentUser();
                return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
            })),
            (r = (0, i.bG)([y.A], () => y.A.getLandingCatalog())),
            a.useEffect(() => {
                t &&
                    null == r &&
                    null == y.A.getLandingCatalog() &&
                    null == N &&
                    (N = (async function (e) {
                        try {
                            let { body: t } = await p.Bo.get({
                                url: j.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (A !== e) return;
                            x.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: t });
                        } catch {
                        } finally {
                            A === e && (N = null);
                        }
                    })(A));
            }, [t, r]),
            t && null != r ? r : w),
        { addFiles: V, pasteFiles: W, removeAttachment: $ } = U;
    a.useLayoutEffect(() => {
        let e = d.current;
        null != e &&
            (e.scrollHeight <= e.clientHeight && (e.style.height = "auto"), (e.style.height = `${e.scrollHeight}px`));
    }, [l, d]);
    let J = a.useCallback(
        (e) => {
            "Enter" !== e.key || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), T || S());
        },
        [T, S],
    );
    return (0, n.jsxs)("div", {
        className: R.kL,
        children: [
            (0, n.jsxs)("div", {
                ref: B,
                className: s()(R.yk, { [R._m]: "serverHome" === M, [R.Sl]: null != F }),
                children: [
                    (0, n.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: R.Ox,
                        children: [
                            (0, n.jsx)(c.vN, {
                                ringTarget: B,
                                ringClassName: R.Rg,
                                children: (0, n.jsx)("textarea", {
                                    ref: d,
                                    className: s()(R.hF, k.yL),
                                    rows: 3,
                                    value: l,
                                    autoFocus: z,
                                    "aria-label": I.intl.string(E.default.cwrS1O),
                                    "aria-invalid": null != F,
                                    "aria-describedby": null != F ? X : void 0,
                                    onChange: (e) => m(e.currentTarget.value),
                                    onKeyDown: J,
                                    onPaste: (e) => W(e),
                                    onFocus: () => q(!0),
                                    onBlur: () => q(!1),
                                }),
                            }),
                            K
                                ? null
                                : null != H
                                  ? (0, n.jsx)("div", {
                                        className: R.qf,
                                        "aria-hidden": !0,
                                        children: (0, n.jsx)(o.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: R.RC,
                                            children: H,
                                        }),
                                    })
                                  : (0, n.jsx)(L, { boxFocused: D }),
                        ],
                    }),
                    U.attachments.length > 0
                        ? (0, n.jsx)("div", {
                              className: R.ZO,
                              children: U.attachments.map((e) => {
                                  let { draft: t } = e;
                                  return (0, n.jsx)(g.Nl, { draft: t, onRemove: $ }, t.localId);
                              }),
                          })
                        : null,
                    (0, n.jsxs)("div", {
                        className: R.KE,
                        children: [
                            (0, n.jsx)(h.A, {
                                navId: "conjure-home-attach",
                                disabled: O,
                                buttonClassName: R.gb,
                                iconClassName: R.Xv,
                                onAddFiles: V,
                                onImport: _,
                            }),
                            (0, n.jsxs)("div", {
                                className: R.Rc,
                                children: [
                                    (0, n.jsx)(C.A, {
                                        settings: G ?? v.A4,
                                        tiers: Q.tiers,
                                        choices: Q.choices,
                                        disabled: O,
                                        onChange: P,
                                        className: R.gb,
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
