r.d(t, { A: () => _ });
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
    f = r(957071),
    h = r(50583),
    g = r(34595),
    v = r(391712),
    x = r(620632),
    p = r(73153),
    j = r(287809),
    b = r(557744),
    y = r(652215);
let A = { tiers: v.lO, choices: (0, v.Pu)() },
    w = null,
    N = 0;
p.h.subscribe("LOGOUT", () => {
    ((N += 1), (w = null));
});
var S = r(950189),
    C = r(591138),
    I = r(258576),
    P = r(146587),
    k = r(200160),
    R = r(465410);
function E(e) {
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
                                f = l ? Math.min(r, a + d) : Math.max(0, a - d);
                            (f !== c && ((c = f), n((e) => ({ ...e, length: f }))),
                                l && f === r
                                    ? n((e) => ({ ...e, length: f, phase: "holding" }))
                                    : l || 0 !== f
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
        className: k.RC,
        children: t[a].slice(0, s),
    });
}
function O(e) {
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
    return (0, n.jsx)(o.E, { variant: "body-md/normal", color: "text-muted", className: k.RC, children: t[a] });
}
function L(e) {
    let { boxFocused: t } = e,
        r = l.useMemo(
            () =>
                (0, C.cH)().map((e) => {
                    let { shortPrompt: t } = e;
                    return t;
                }),
            [],
        ),
        a = (0, i.bG)([u.Ay], () => u.Ay.useReducedMotion),
        s = (0, i.bG)([m.A], () => m.A.isFocused()),
        o = t || !s;
    return (0, n.jsx)("div", {
        className: k.qf,
        "aria-hidden": !0,
        children: a ? (0, n.jsx)(O, { prompts: r, paused: o }) : (0, n.jsx)(E, { prompts: r, paused: o }),
    });
}
function _(e) {
    let t,
        r,
        {
            idea: a,
            inputRef: u,
            onIdeaChange: m,
            onSubmit: C,
            submitting: E,
            submitDisabled: O,
            error: _,
            modelSettings: G,
            onModelSettingsChange: T,
            attachments: D,
            onImport: M,
            variant: U = "home",
        } = e,
        [H, F] = l.useState(!1),
        z = l.useRef(null),
        q = l.useId(),
        B = "" !== a,
        X =
            ((t = (0, i.bG)([j.default], () => {
                let e = j.default.getCurrentUser();
                return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
            })),
            (r = (0, i.bG)([b.A], () => b.A.getLandingCatalog())),
            l.useEffect(() => {
                t &&
                    null == r &&
                    null == b.A.getLandingCatalog() &&
                    null == w &&
                    (w = (async function (e) {
                        try {
                            let { body: t } = await x.Bo.get({
                                url: y.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (N !== e) return;
                            p.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: t });
                        } catch {
                        } finally {
                            N === e && (w = null);
                        }
                    })(N));
            }, [t, r]),
            t && null != r ? r : A),
        { addFiles: K, pasteFiles: J, removeAttachment: V } = D;
    l.useLayoutEffect(() => {
        let e = u.current;
        null != e &&
            (e.scrollHeight <= e.clientHeight && (e.style.height = "auto"), (e.style.height = `${e.scrollHeight}px`));
    }, [a, u]);
    let Q = l.useCallback(
        (e) => {
            "Enter" !== e.key || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), O || C());
        },
        [O, C],
    );
    return (0, n.jsxs)("div", {
        className: k.kL,
        children: [
            (0, n.jsxs)("div", {
                ref: z,
                className: s()(k.yk, { [k._m]: "serverHome" === U, [k.Sl]: null != _ }),
                children: [
                    (0, n.jsxs)(o.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: k.Ox,
                        children: [
                            (0, n.jsx)(d.vN, {
                                ringTarget: z,
                                ringClassName: k.Rg,
                                children: (0, n.jsx)("textarea", {
                                    ref: u,
                                    className: s()(k.hF, R.yL),
                                    rows: 3,
                                    value: a,
                                    "aria-label": P.intl.string(I.default.cwrS1O),
                                    "aria-invalid": null != _,
                                    "aria-describedby": null != _ ? q : void 0,
                                    onChange: (e) => m(e.currentTarget.value),
                                    onKeyDown: Q,
                                    onPaste: (e) => J(e),
                                    onFocus: () => F(!0),
                                    onBlur: () => F(!1),
                                }),
                            }),
                            B ? null : (0, n.jsx)(L, { boxFocused: H }),
                        ],
                    }),
                    D.attachments.length > 0
                        ? (0, n.jsx)("div", {
                              className: k.ZO,
                              children: D.attachments.map((e) => {
                                  let { draft: t } = e;
                                  return (0, n.jsx)(g.Nl, { draft: t, onRemove: V }, t.localId);
                              }),
                          })
                        : null,
                    (0, n.jsxs)("div", {
                        className: k.KE,
                        children: [
                            (0, n.jsx)(f.A, {
                                navId: "conjure-home-attach",
                                disabled: E,
                                buttonClassName: k.gb,
                                iconClassName: k.Xv,
                                onAddFiles: K,
                                onImport: M,
                            }),
                            (0, n.jsxs)("div", {
                                className: k.Rc,
                                children: [
                                    (0, n.jsx)(S.A, {
                                        settings: G ?? v.A4,
                                        tiers: X.tiers,
                                        choices: X.choices,
                                        disabled: E,
                                        onChange: T,
                                        className: k.gb,
                                        icon: (0, n.jsx)(c.FiltersHorizontalIcon, {
                                            size: "refresh_sm",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, n.jsx)(h.A, { disabled: O, loading: E, onClick: C }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != _
                ? (0, n.jsx)(o.E, {
                      id: q,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: _,
                  })
                : null,
        ],
    });
}
