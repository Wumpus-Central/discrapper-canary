n.d(t, { A: () => U });
var r = n(477900),
    a = n(582128),
    l = n(503698),
    s = n.n(l),
    i = n(855986),
    u = n(336288),
    o = n(408634),
    c = n(834730),
    d = n(559106),
    h = n(783977),
    m = n(775602),
    f = n(531685);
n(731084);
var g = n(957071),
    p = n(50583),
    v = n(34595),
    x = n(391712),
    b = n(839998),
    j = n(620632),
    y = n(73153),
    A = n(287809),
    w = n(557744),
    E = n(652215);
let N = { tiers: x.lO, choices: (0, x.Pu)() },
    C = null,
    S = 0;
y.h.subscribe("LOGOUT", () => {
    ((S += 1), (C = null));
});
var R = n(950189),
    L = n(591138),
    O = n(215380),
    F = n(146587),
    k = n(200160),
    I = n(465410);
function T(e) {
    let { prompts: t, paused: n } = e,
        { index: l, length: s } = (function (e, t) {
            let [n, r] = a.useState(() =>
                    t ? { index: 0, length: e[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, s] = a.useState(t);
            t !== l &&
                (s(t),
                t &&
                    r((t) => {
                        let n = t.index % e.length;
                        return { ...t, index: n, length: e[n].length, phase: "holding" };
                    }));
            let i = a.useRef(n.length);
            a.useLayoutEffect(() => {
                i.current = n.length;
            });
            let u = n.index % e.length,
                { phase: o } = n;
            return (
                a.useEffect(() => {
                    if (t) return;
                    let n = e[u].length;
                    if ("holding" === o) {
                        let e = window.setTimeout(() => r((e) => ({ ...e, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(e);
                    }
                    let a = "typing" === o,
                        l = Math.min(i.current, n),
                        s = null,
                        c = l,
                        d = 0,
                        h = 0;
                    return (
                        (d = requestAnimationFrame(function t(i) {
                            s ??= i;
                            let o = Math.floor((i - s) / (a ? 14 : 4)),
                                m = a ? Math.min(n, l + o) : Math.max(0, l - o);
                            (m !== c && ((c = m), r((e) => ({ ...e, index: u, length: m }))),
                                a && m === n
                                    ? r((e) => ({ ...e, index: u, length: m, phase: "holding" }))
                                    : a || 0 !== m
                                      ? (d = requestAnimationFrame(t))
                                      : (h = window.setTimeout(
                                            () => r({ index: (u + 1) % e.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(d), window.clearTimeout(h));
                        }
                    );
                }, [e, t, u, o]),
                { ...n, index: u }
            );
        })(t, n);
    return (0, r.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: k.RC,
        children: t[l].slice(0, s),
    });
}
function G(e) {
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
    return (0, r.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: k.RC,
        children: t[l % t.length],
    });
}
function M(e) {
    let { boxFocused: t, examplePrompts: n } = e,
        l = a.useMemo(
            () =>
                (0, L.cH)().map((e) => {
                    let { shortPrompt: t } = e;
                    return t;
                }),
            [],
        ),
        s = null != n && n.length > 0 ? n : l,
        u = (0, i.bG)([m.Ay], () => m.Ay.useReducedMotion),
        o = (0, i.bG)([f.A], () => f.A.isFocused()),
        c = t || !o;
    return (0, r.jsx)("div", {
        className: k.qf,
        "aria-hidden": !0,
        children: u ? (0, r.jsx)(G, { prompts: s, paused: c }) : (0, r.jsx)(T, { prompts: s, paused: c }),
    });
}
function U(e) {
    let t,
        n,
        {
            idea: l,
            inputRef: f,
            onIdeaChange: L,
            onSubmit: T,
            submitting: G,
            submitDisabled: U,
            error: D,
            modelSettings: P,
            onModelSettingsChange: _,
            attachments: H,
            onImport: q,
            targetPicker: z,
            variant: X = "home",
            placeholder: B,
            examplePrompts: K,
            autoFocus: W,
        } = e,
        [J, $] = a.useState(!1),
        V = a.useRef(null),
        Y = (0, i.bG)([m.Ay], () => m.Ay.useReducedMotion),
        Z = a.useId(),
        Q = "" !== l,
        ee =
            ((t = (0, i.bG)([A.default], () => {
                let e = A.default.getCurrentUser();
                return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
            })),
            (n = (0, i.bG)([w.A], () => w.A.getLandingCatalog())),
            a.useEffect(() => {
                t &&
                    null == n &&
                    null == w.A.getLandingCatalog() &&
                    null == C &&
                    (C = (async function (e) {
                        try {
                            let { body: t } = await j.Bo.get({
                                url: E.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (S !== e) return;
                            y.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: t });
                        } catch {
                        } finally {
                            S === e && (C = null);
                        }
                    })(S));
            }, [t, n]),
            t && null != n ? n : N),
        { addFiles: et, pasteFiles: en, removeAttachment: er } = H,
        ea = a.useMemo(
            () =>
                H.attachments.map((e) => {
                    let { draft: t } = e;
                    return t;
                }),
            [H.attachments],
        );
    a.useLayoutEffect(() => {
        let e = f.current;
        null != e &&
            (e.scrollHeight <= e.clientHeight && (e.style.height = "auto"), (e.style.height = `${e.scrollHeight}px`));
    }, [l, f]);
    let el = a.useCallback(
        (e) => {
            "Enter" !== e.key || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), U || T());
        },
        [U, T],
    );
    return (0, r.jsxs)("div", {
        className: k.kL,
        children: [
            (0, r.jsxs)("div", {
                ref: V,
                "data-conjure-entrance": G ? "" : void 0,
                className: s()(k.yk, {
                    [k._m]: "serverHome" === X,
                    [k.LT]: "popover" === X,
                    [k.Sl]: null != D,
                    [k.uY]: G,
                }),
                children: [
                    G
                        ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsx)("span", {
                                      className: k.rG,
                                      "data-conjure-entrance": !0,
                                      "aria-hidden": !0,
                                      children: (0, r.jsx)(b.A, {}),
                                  }),
                                  (0, r.jsxs)("span", {
                                      className: k.bv,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, r.jsx)("span", { className: k.uW, "data-conjure-entrance": !0 }),
                                          (0, r.jsx)("span", { className: k._n }),
                                      ],
                                  }),
                              ],
                          })
                        : null,
                    (0, r.jsxs)(c.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: k.Ox,
                        children: [
                            (0, r.jsx)(d.vN, {
                                ringTarget: V,
                                ringClassName: k.Rg,
                                children: (0, r.jsx)("textarea", {
                                    ref: f,
                                    className: s()(k.hF, I.yL),
                                    rows: "popover" === X ? 2 : 3,
                                    value: l,
                                    readOnly: G,
                                    autoFocus: W,
                                    "aria-label": F.intl.string(O.default.cwrS1O),
                                    "aria-invalid": null != D,
                                    "aria-describedby": null != D ? Z : void 0,
                                    onChange: (e) => {
                                        G || L(e.currentTarget.value);
                                    },
                                    onKeyDown: el,
                                    onPaste: (e) => {
                                        G || en(e);
                                    },
                                    onFocus: () => $(!0),
                                    onBlur: () => $(!1),
                                }),
                            }),
                            Q
                                ? null
                                : null != B
                                  ? (0, r.jsx)("div", {
                                        className: k.qf,
                                        "aria-hidden": !0,
                                        children: (0, r.jsx)(c.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: k.RC,
                                            children: B,
                                        }),
                                    })
                                  : (0, r.jsx)(M, { boxFocused: J, examplePrompts: K }),
                        ],
                    }),
                    ea.length > 0
                        ? (0, r.jsx)("div", {
                              className: k.ZO,
                              children: ea.map((e) =>
                                  (0, r.jsx)(v.Nl, { draft: e, drafts: ea, onRemove: er }, e.localId),
                              ),
                          })
                        : null,
                    (0, r.jsxs)("div", {
                        className: k.KE,
                        children: [
                            G
                                ? (0, r.jsxs)("div", {
                                      className: k.jE,
                                      role: "status",
                                      "aria-live": "polite",
                                      "data-conjure-entrance": !0,
                                      children: [
                                          (0, r.jsx)(u.i, { size: 10, color: "currentColor" }),
                                          Y
                                              ? (0, r.jsx)(c.E, {
                                                    tag: "span",
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    children: F.intl.string(O.default.L9EDub),
                                                })
                                              : (0, r.jsx)(o.o, {
                                                    text: F.intl.string(O.default.L9EDub),
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    duration: 1e3,
                                                }),
                                      ],
                                  })
                                : (0, r.jsxs)("div", {
                                      className: k.SO,
                                      children: [
                                          (0, r.jsx)(g.A, {
                                              navId: "conjure-home-attach",
                                              disabled: !1,
                                              buttonClassName: k.gb,
                                              iconClassName: k.Xv,
                                              onAddFiles: et,
                                              onImport: q,
                                          }),
                                          z,
                                      ],
                                  }),
                            (0, r.jsxs)("div", {
                                className: k.Rc,
                                children: [
                                    G
                                        ? null
                                        : (0, r.jsx)(R.A, {
                                              settings: P ?? x.A4,
                                              tiers: ee.tiers,
                                              choices: ee.choices,
                                              disabled: !1,
                                              onChange: _,
                                              trapFocus: "popover" === X,
                                              className: k.gb,
                                              icon: (0, r.jsx)(h.FiltersHorizontalIcon, {
                                                  size: "refresh_sm",
                                                  color: "currentColor",
                                              }),
                                          }),
                                    (0, r.jsx)(p.A, { disabled: U, loading: G, onClick: T }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != D
                ? (0, r.jsx)(c.E, {
                      id: Z,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: D,
                  })
                : null,
        ],
    });
}
