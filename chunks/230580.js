n.d(t, { A: () => P });
var r = n(477900),
    a = n(582128),
    l = n(503698),
    s = n.n(l),
    i = n(855986),
    o = n(336288),
    c = n(408634),
    u = n(834730),
    d = n(559106),
    m = n(783977),
    h = n(775602),
    f = n(531685);
n(731084);
var g = n(957071),
    x = n(50583),
    v = n(34595),
    p = n(391712),
    b = n(839998),
    j = n(620632),
    y = n(73153),
    N = n(287809),
    w = n(557744),
    A = n(652215);
let C = { tiers: p.lO, choices: (0, p.Pu)() },
    E = null,
    S = 0;
y.h.subscribe("LOGOUT", () => {
    ((S += 1), (E = null));
});
var R = n(950189),
    I = n(591138),
    k = n(215380),
    O = n(146587),
    L = n(200160),
    T = n(465410);
function F(e) {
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
                        l = Math.min(i.current, n),
                        s = null,
                        u = l,
                        d = 0,
                        m = 0;
                    return (
                        (d = requestAnimationFrame(function t(i) {
                            s ??= i;
                            let c = Math.floor((i - s) / (a ? 14 : 4)),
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
    return (0, r.jsx)(u.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: L.RC,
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
    return (0, r.jsx)(u.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: L.RC,
        children: t[l % t.length],
    });
}
function M(e) {
    let { boxFocused: t, examplePrompts: n } = e,
        l = a.useMemo(
            () =>
                (0, I.cH)().map((e) => {
                    let { shortPrompt: t } = e;
                    return t;
                }),
            [],
        ),
        s = null != n && n.length > 0 ? n : l,
        o = (0, i.bG)([h.Ay], () => h.Ay.useReducedMotion),
        c = (0, i.bG)([f.A], () => f.A.isFocused()),
        u = t || !c;
    return (0, r.jsx)("div", {
        className: L.qf,
        "aria-hidden": !0,
        children: o ? (0, r.jsx)(G, { prompts: s, paused: u }) : (0, r.jsx)(F, { prompts: s, paused: u }),
    });
}
function P(e) {
    let t,
        n,
        {
            idea: l,
            inputRef: f,
            onIdeaChange: I,
            onSubmit: F,
            submitting: G,
            submitDisabled: P,
            error: _,
            modelSettings: D,
            onModelSettingsChange: U,
            attachments: H,
            onImport: z,
            variant: q = "home",
            placeholder: B,
            examplePrompts: X,
            autoFocus: K,
        } = e,
        [W, J] = a.useState(!1),
        V = a.useRef(null),
        Y = (0, i.bG)([h.Ay], () => h.Ay.useReducedMotion),
        Q = a.useId(),
        $ = "" !== l,
        Z =
            ((t = (0, i.bG)([N.default], () => {
                let e = N.default.getCurrentUser();
                return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
            })),
            (n = (0, i.bG)([w.A], () => w.A.getLandingCatalog())),
            a.useEffect(() => {
                t &&
                    null == n &&
                    null == w.A.getLandingCatalog() &&
                    null == E &&
                    (E = (async function (e) {
                        try {
                            let { body: t } = await j.Bo.get({
                                url: A.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (S !== e) return;
                            y.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: t });
                        } catch {
                        } finally {
                            S === e && (E = null);
                        }
                    })(S));
            }, [t, n]),
            t && null != n ? n : C),
        { addFiles: ee, pasteFiles: et, removeAttachment: en } = H,
        er = a.useMemo(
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
    let ea = a.useCallback(
        (e) => {
            "Enter" !== e.key || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), P || F());
        },
        [P, F],
    );
    return (0, r.jsxs)("div", {
        className: L.kL,
        children: [
            (0, r.jsxs)("div", {
                ref: V,
                "data-conjure-entrance": G ? "" : void 0,
                className: s()(L.yk, { [L._m]: "serverHome" === q, [L.Sl]: null != _, [L.uY]: G }),
                children: [
                    G
                        ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsx)("span", {
                                      className: L.rG,
                                      "data-conjure-entrance": !0,
                                      "aria-hidden": !0,
                                      children: (0, r.jsx)(b.A, {}),
                                  }),
                                  (0, r.jsxs)("span", {
                                      className: L.bv,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, r.jsx)("span", { className: L.uW, "data-conjure-entrance": !0 }),
                                          (0, r.jsx)("span", { className: L._n }),
                                      ],
                                  }),
                              ],
                          })
                        : null,
                    (0, r.jsxs)(u.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: L.Ox,
                        children: [
                            (0, r.jsx)(d.vN, {
                                ringTarget: V,
                                ringClassName: L.Rg,
                                children: (0, r.jsx)("textarea", {
                                    ref: f,
                                    className: s()(L.hF, T.yL),
                                    rows: 3,
                                    value: l,
                                    readOnly: G,
                                    autoFocus: K,
                                    "aria-label": O.intl.string(k.default.cwrS1O),
                                    "aria-invalid": null != _,
                                    "aria-describedby": null != _ ? Q : void 0,
                                    onChange: (e) => {
                                        G || I(e.currentTarget.value);
                                    },
                                    onKeyDown: ea,
                                    onPaste: (e) => {
                                        G || et(e);
                                    },
                                    onFocus: () => J(!0),
                                    onBlur: () => J(!1),
                                }),
                            }),
                            $
                                ? null
                                : null != B
                                  ? (0, r.jsx)("div", {
                                        className: L.qf,
                                        "aria-hidden": !0,
                                        children: (0, r.jsx)(u.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: L.RC,
                                            children: B,
                                        }),
                                    })
                                  : (0, r.jsx)(M, { boxFocused: W, examplePrompts: X }),
                        ],
                    }),
                    er.length > 0
                        ? (0, r.jsx)("div", {
                              className: L.ZO,
                              children: er.map((e) =>
                                  (0, r.jsx)(v.Nl, { draft: e, drafts: er, onRemove: en }, e.localId),
                              ),
                          })
                        : null,
                    (0, r.jsxs)("div", {
                        className: L.KE,
                        children: [
                            G
                                ? (0, r.jsxs)("div", {
                                      className: L.jE,
                                      role: "status",
                                      "aria-live": "polite",
                                      "data-conjure-entrance": !0,
                                      children: [
                                          (0, r.jsx)(o.i, { size: 10, color: "currentColor" }),
                                          Y
                                              ? (0, r.jsx)(u.E, {
                                                    tag: "span",
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    children: O.intl.string(k.default.L9EDub),
                                                })
                                              : (0, r.jsx)(c.o, {
                                                    text: O.intl.string(k.default.L9EDub),
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    duration: 1e3,
                                                }),
                                      ],
                                  })
                                : (0, r.jsx)(g.A, {
                                      navId: "conjure-home-attach",
                                      disabled: !1,
                                      buttonClassName: L.gb,
                                      iconClassName: L.Xv,
                                      onAddFiles: ee,
                                      onImport: z,
                                  }),
                            (0, r.jsxs)("div", {
                                className: L.Rc,
                                children: [
                                    G
                                        ? null
                                        : (0, r.jsx)(R.A, {
                                              settings: D ?? p.A4,
                                              tiers: Z.tiers,
                                              choices: Z.choices,
                                              disabled: !1,
                                              onChange: U,
                                              className: L.gb,
                                              icon: (0, r.jsx)(m.FiltersHorizontalIcon, {
                                                  size: "refresh_sm",
                                                  color: "currentColor",
                                              }),
                                          }),
                                    (0, r.jsx)(x.A, { disabled: P, loading: G, onClick: F }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != _
                ? (0, r.jsx)(u.E, {
                      id: Q,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: _,
                  })
                : null,
        ],
    });
}
