n.d(t, { A: () => F });
var r = n(477900),
    a = n(582128),
    l = n(503698),
    i = n.n(l),
    s = n(855986),
    o = n(834730),
    c = n(559106),
    u = n(783977),
    d = n(775602),
    m = n(531685),
    h = n(957071),
    f = n(50583),
    g = n(34595),
    p = n(391712),
    v = n(620632),
    x = n(73153),
    b = n(287809),
    y = n(557744),
    j = n(652215);
let N = { tiers: p.lO, choices: (0, p.Pu)() },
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
        { index: l, length: i } = (function (e, t) {
            let [n, r] = a.useState(() =>
                    t ? { index: 0, length: e[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, i] = a.useState(t);
            t !== l &&
                (i(t),
                t &&
                    r((t) => {
                        let n = t.index % e.length;
                        return { ...t, index: n, length: e[n].length, phase: "holding" };
                    }));
            let s = a.useRef(n.length);
            a.useLayoutEffect(() => {
                s.current = n.length;
            });
            let o = n.index % e.length,
                { phase: c } = n;
            return (
                a.useEffect(() => {
                    if (t) return;
                    let n = e[o].length;
                    if ("holding" === c) {
                        let e = window.setTimeout(() => r((e) => ({ ...e, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(e);
                    }
                    let a = "typing" === c,
                        l = Math.min(s.current, n),
                        i = null,
                        u = l,
                        d = 0,
                        m = 0;
                    return (
                        (d = requestAnimationFrame(function t(s) {
                            i ??= s;
                            let c = Math.floor((s - i) / (a ? 14 : 4)),
                                h = a ? Math.min(n, l + c) : Math.max(0, l - c);
                            (h !== u && ((u = h), r((e) => ({ ...e, index: o, length: h }))),
                                a && h === n
                                    ? r((e) => ({ ...e, index: o, length: h, phase: "holding" }))
                                    : a || 0 !== h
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
        children: t[l].slice(0, i),
    });
}
function T(e) {
    let { prompts: t, paused: n } = e,
        l = (function (e, t) {
            let [n, r] = a.useState(0);
            return (
                a.useEffect(() => {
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
        children: t[l % t.length],
    });
}
function L(e) {
    let { boxFocused: t, examplePrompts: n } = e,
        l = a.useMemo(
            () =>
                (0, S.cH)().map((e) => {
                    let { shortPrompt: t } = e;
                    return t;
                }),
            [],
        ),
        i = null != n && n.length > 0 ? n : l,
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
            idea: l,
            inputRef: d,
            onIdeaChange: m,
            onSubmit: S,
            submitting: O,
            submitDisabled: T,
            error: F,
            modelSettings: G,
            onModelSettingsChange: M,
            attachments: P,
            onImport: U,
            variant: _ = "home",
            placeholder: H,
            examplePrompts: D,
            autoFocus: z,
        } = e,
        [q, B] = a.useState(!1),
        X = a.useRef(null),
        K = a.useId(),
        J = "" !== l,
        V =
            ((t = (0, s.bG)([b.default], () => {
                let e = b.default.getCurrentUser();
                return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
            })),
            (n = (0, s.bG)([y.A], () => y.A.getLandingCatalog())),
            a.useEffect(() => {
                t &&
                    null == n &&
                    null == y.A.getLandingCatalog() &&
                    null == w &&
                    (w = (async function (e) {
                        try {
                            let { body: t } = await v.Bo.get({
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
        { addFiles: W, pasteFiles: Q, removeAttachment: Y } = P,
        $ = a.useMemo(
            () =>
                P.attachments.map((e) => {
                    let { draft: t } = e;
                    return t;
                }),
            [P.attachments],
        );
    a.useLayoutEffect(() => {
        let e = d.current;
        null != e &&
            (e.scrollHeight <= e.clientHeight && (e.style.height = "auto"), (e.style.height = `${e.scrollHeight}px`));
    }, [l, d]);
    let Z = a.useCallback(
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
                                    value: l,
                                    autoFocus: z,
                                    "aria-label": E.intl.string(R.default.cwrS1O),
                                    "aria-invalid": null != F,
                                    "aria-describedby": null != F ? K : void 0,
                                    onChange: (e) => m(e.currentTarget.value),
                                    onKeyDown: Z,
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
                    $.length > 0
                        ? (0, r.jsx)("div", {
                              className: I.ZO,
                              children: $.map((e) => (0, r.jsx)(g.Nl, { draft: e, drafts: $, onRemove: Y }, e.localId)),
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
                                        settings: G ?? p.A4,
                                        tiers: V.tiers,
                                        choices: V.choices,
                                        disabled: O,
                                        onChange: M,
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
