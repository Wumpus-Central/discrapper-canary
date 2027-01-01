r.d(e, { A: () => U });
var n = r(477900),
    a = r(582128),
    l = r(503698),
    i = r.n(l),
    s = r(855986),
    u = r(336288),
    o = r(408634),
    c = r(834730),
    d = r(765178),
    h = r(559106),
    m = r(43990),
    f = r(783977),
    g = r(775602),
    p = r(531685);
r(731084);
var v = r(906304),
    x = r(957071),
    y = r(50583),
    b = r(34595),
    j = r(391712),
    A = r(839998),
    w = r(620632),
    E = r(73153),
    S = r(287809),
    C = r(557744),
    P = r(652215);
let N = { tiers: j.lO, choices: (0, j.Pu)() },
    k = null,
    R = 0;
E.h.subscribe("LOGOUT", () => {
    ((R += 1), (k = null));
});
var O = r(950189),
    I = r(215380),
    L = r(146587),
    F = r(200160),
    T = r(465410);
function M(t) {
    let { prompts: e, paused: r } = t,
        { index: l, length: i } = (function (t, e) {
            let [r, n] = a.useState(() =>
                    e ? { index: 0, length: t[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, i] = a.useState(e);
            e !== l &&
                (i(e),
                e &&
                    n((e) => {
                        let r = e.index % t.length;
                        return { ...e, index: r, length: t[r].length, phase: "holding" };
                    }));
            let s = a.useRef(r.length);
            a.useLayoutEffect(() => {
                s.current = r.length;
            });
            let u = r.index % t.length,
                { phase: o } = r;
            return (
                a.useEffect(() => {
                    if (e) return;
                    let r = t[u].length;
                    if ("holding" === o) {
                        let t = window.setTimeout(() => n((t) => ({ ...t, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(t);
                    }
                    let a = "typing" === o,
                        l = Math.min(s.current, r),
                        i = null,
                        c = l,
                        d = 0,
                        h = 0;
                    return (
                        (d = requestAnimationFrame(function e(s) {
                            i ??= s;
                            let o = Math.floor((s - i) / (a ? 14 : 4)),
                                m = a ? Math.min(r, l + o) : Math.max(0, l - o);
                            (m !== c && ((c = m), n((t) => ({ ...t, index: u, length: m }))),
                                a && m === r
                                    ? n((t) => ({ ...t, index: u, length: m, phase: "holding" }))
                                    : a || 0 !== m
                                      ? (d = requestAnimationFrame(e))
                                      : (h = window.setTimeout(
                                            () => n({ index: (u + 1) % t.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(d), window.clearTimeout(h));
                        }
                    );
                }, [t, e, u, o]),
                { ...r, index: u }
            );
        })(e, r);
    return (0, n.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: F.RC,
        children: e[l].slice(0, i),
    });
}
function G(t) {
    let { prompts: e, paused: r } = t,
        l = (function (t, e) {
            let [r, n] = a.useState(0);
            return (
                a.useEffect(() => {
                    if (e || t < 2) return;
                    let r = window.setInterval(() => n((e) => (e + 1) % t), 4e3);
                    return () => window.clearInterval(r);
                }, [t, 4e3, e]),
                r
            );
        })(e.length, r);
    return (0, n.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: F.RC,
        children: e[l % e.length],
    });
}
function _(t) {
    let { boxFocused: e, examplePrompts: r } = t,
        l = a.useMemo(
            () =>
                [
                    {
                        id: "server-calendar",
                        category: "apps",
                        shortPrompt: L.intl.string(I.default.qbaf5O),
                        fullPrompt: L.intl.string(I.default.vo1ZBs),
                        name: L.intl.string(I.default.Zx7B6B),
                        authorAvatarSeed: "1",
                    },
                    {
                        id: "cowboy-chat-bot",
                        category: "chat_bot",
                        shortPrompt: L.intl.string(I.default.i0y7Ld),
                        fullPrompt: L.intl.string(I.default.Hddwvt),
                        name: L.intl.string(I.default.dLyihE),
                        authorAvatarSeed: "2",
                    },
                    {
                        id: "library-voice-channel",
                        category: "games",
                        shortPrompt: L.intl.string(I.default.vYjIS6),
                        fullPrompt: L.intl.string(I.default["4pASEG"]),
                        name: L.intl.string(I.default.e8Jbz3),
                        authorAvatarSeed: "3",
                    },
                    {
                        id: "flappy-discord",
                        category: "games",
                        shortPrompt: L.intl.string(I.default.gtX7tS),
                        fullPrompt: L.intl.string(I.default["Sfa50+"]),
                        name: L.intl.string(I.default.Tbag5k),
                        authorAvatarSeed: "4",
                    },
                    {
                        id: "no-yelling",
                        category: "automod",
                        shortPrompt: L.intl.string(I.default.H8fuGK),
                        fullPrompt: L.intl.string(I.default.XuiHpi),
                        name: L.intl.string(I.default["5XJ55E"]),
                        authorAvatarSeed: "5",
                    },
                    {
                        id: "what-should-we-play",
                        category: "apps",
                        shortPrompt: L.intl.string(I.default.tZv5cM),
                        fullPrompt: L.intl.string(I.default.qd87yI),
                        name: L.intl.string(I.default["7KvZ91"]),
                        authorAvatarSeed: "6",
                    },
                    {
                        id: "squad-finder",
                        category: "apps",
                        shortPrompt: L.intl.string(I.default["Y/453A"]),
                        fullPrompt: L.intl.string(I.default.nHQ0Ve),
                        name: L.intl.string(I.default["L+nlQC"]),
                        authorAvatarSeed: "1",
                    },
                    {
                        id: "quote-bot",
                        category: "chat_bot",
                        shortPrompt: L.intl.string(I.default["7Bmvti"]),
                        fullPrompt: L.intl.string(I.default.gVkSzs),
                        name: L.intl.string(I.default["62+EII"]),
                        authorAvatarSeed: "2",
                    },
                    {
                        id: "link-guard",
                        category: "automod",
                        shortPrompt: L.intl.string(I.default.Nj8nah),
                        fullPrompt: L.intl.string(I.default.vMA5Ft),
                        name: L.intl.string(I.default["M+358g"]),
                        authorAvatarSeed: "3",
                    },
                    {
                        id: "game-shelf",
                        category: "profile_widget",
                        shortPrompt: L.intl.string(I.default.a7XuBF),
                        fullPrompt: L.intl.string(I.default.XjxQh4),
                        name: L.intl.string(I.default["9hOKkm"]),
                        authorAvatarSeed: "4",
                    },
                    {
                        id: "kd-tracker",
                        category: "overlay_widget",
                        shortPrompt: L.intl.string(I.default.tqEROk),
                        fullPrompt: L.intl.string(I.default.yym7Yj),
                        name: L.intl.string(I.default.vRpB6m),
                        authorAvatarSeed: "7",
                    },
                ].map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        i = null != r && r.length > 0 ? r : l,
        u = (0, s.bG)([g.Ay], () => g.Ay.useReducedMotion),
        o = (0, s.bG)([p.A], () => p.A.isFocused()),
        c = e || !o;
    return (0, n.jsx)("div", {
        className: F.qf,
        "aria-hidden": !0,
        children: u ? (0, n.jsx)(G, { prompts: i, paused: c }) : (0, n.jsx)(M, { prompts: i, paused: c }),
    });
}
function U(t) {
    let e,
        r,
        {
            idea: l,
            inputRef: p,
            onIdeaChange: M,
            onSubmit: G,
            submitting: U,
            submitDisabled: H,
            error: X,
            modelSettings: q,
            onModelSettingsChange: B,
            attachments: D,
            onImport: z,
            onImportFile: K,
            targetPicker: Z,
            variant: J = "home",
            placeholder: Y,
            examplePrompts: Q,
            autoFocus: V,
        } = t,
        [W, $] = a.useState(!1),
        tt = a.useRef(null),
        te = (0, s.bG)([g.Ay], () => g.Ay.useReducedMotion),
        tr = a.useId(),
        tn = "" !== l,
        ta =
            ((e = (0, s.bG)([S.default], () => {
                let t = S.default.getCurrentUser();
                return t?.isStaff() === !0 || t?.isStaffPersonal() === !0;
            })),
            (r = (0, s.bG)([C.A], () => C.A.getLandingCatalog())),
            a.useEffect(() => {
                e &&
                    null == r &&
                    null == C.A.getLandingCatalog() &&
                    null == k &&
                    (k = (async function (t) {
                        try {
                            let { body: e } = await w.Bo.get({
                                url: P.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (R !== t) return;
                            E.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: e });
                        } catch {
                        } finally {
                            R === t && (k = null);
                        }
                    })(R));
            }, [e, r]),
            e && null != r ? r : N),
        { addFiles: tl, pasteFiles: ti, removeAttachment: ts } = D,
        tu = a.useMemo(
            () =>
                D.attachments.map((t) => {
                    let { draft: e } = t;
                    return e;
                }),
            [D.attachments],
        ),
        to =
            !U &&
            null != K &&
            1 === D.attachments.length &&
            (0, v.SZ)(D.attachments[0].file.name) &&
            D.attachments[0].file.size <= v.b4
                ? D.attachments[0]
                : null,
        tc = to?.draft.localId ?? null;
    (a.useEffect(() => {
        null != tc && d.O.announce(L.intl.string(I.default["9+Mpie"]), "polite");
    }, [tc]),
        a.useLayoutEffect(() => {
            let t = p.current;
            null != t &&
                (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"),
                (t.style.height = `${t.scrollHeight}px`));
        }, [l, p]));
    let td = a.useCallback(
        (t) => {
            "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), H || G());
        },
        [H, G],
    );
    return (0, n.jsxs)("div", {
        className: F.kL,
        children: [
            (0, n.jsxs)("div", {
                ref: tt,
                "data-conjure-entrance": U ? "" : void 0,
                className: i()(F.yk, {
                    [F._m]: "serverHome" === J,
                    [F.LT]: "popover" === J,
                    [F.Sl]: null != X,
                    [F.uY]: U,
                }),
                children: [
                    U
                        ? (0, n.jsxs)(n.Fragment, {
                              children: [
                                  (0, n.jsx)("span", {
                                      className: F.rG,
                                      "data-conjure-entrance": !0,
                                      "aria-hidden": !0,
                                      children: (0, n.jsx)(A.A, {}),
                                  }),
                                  (0, n.jsxs)("span", {
                                      className: F.bv,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, n.jsx)("span", { className: F.uW, "data-conjure-entrance": !0 }),
                                          (0, n.jsx)("span", { className: F._n }),
                                      ],
                                  }),
                              ],
                          })
                        : null,
                    (0, n.jsxs)(c.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: F.Ox,
                        children: [
                            (0, n.jsx)(h.vN, {
                                ringTarget: tt,
                                ringClassName: F.Rg,
                                children: (0, n.jsx)("textarea", {
                                    ref: p,
                                    className: i()(F.hF, T.yL),
                                    rows: "popover" === J ? 2 : 3,
                                    value: l,
                                    readOnly: U,
                                    autoFocus: V,
                                    "aria-label": L.intl.string(I.default.cwrS1O),
                                    "aria-invalid": null != X,
                                    "aria-describedby": null != X ? tr : void 0,
                                    onChange: (t) => {
                                        U || M(t.currentTarget.value);
                                    },
                                    onKeyDown: td,
                                    onPaste: (t) => {
                                        U || ti(t);
                                    },
                                    onFocus: () => $(!0),
                                    onBlur: () => $(!1),
                                }),
                            }),
                            tn
                                ? null
                                : null != Y
                                  ? (0, n.jsx)("div", {
                                        className: F.qf,
                                        "aria-hidden": !0,
                                        children: (0, n.jsx)(c.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: F.RC,
                                            children: Y,
                                        }),
                                    })
                                  : (0, n.jsx)(_, { boxFocused: W, examplePrompts: Q }),
                        ],
                    }),
                    tu.length > 0
                        ? (0, n.jsx)("div", {
                              className: F.ZO,
                              children: tu.map((t) =>
                                  (0, n.jsx)(b.Nl, { draft: t, drafts: tu, onRemove: ts }, t.localId),
                              ),
                          })
                        : null,
                    null != to
                        ? (0, n.jsxs)("div", {
                              className: F.uw,
                              children: [
                                  (0, n.jsx)(c.E, {
                                      variant: "body-sm/medium",
                                      color: "text-default",
                                      children: L.intl.string(I.default["9+Mpie"]),
                                  }),
                                  (0, n.jsx)(m.$, {
                                      size: "sm",
                                      variant: "secondary",
                                      text: L.intl.string(I.default["p/k5i7"]),
                                      onClick: () => K?.(to.draft.localId, to.file),
                                  }),
                              ],
                          })
                        : null,
                    (0, n.jsxs)("div", {
                        className: F.KE,
                        children: [
                            U
                                ? (0, n.jsxs)("div", {
                                      className: F.jE,
                                      role: "status",
                                      "aria-live": "polite",
                                      "data-conjure-entrance": !0,
                                      children: [
                                          (0, n.jsx)(u.i, { size: 10, color: "currentColor" }),
                                          te
                                              ? (0, n.jsx)(c.E, {
                                                    tag: "span",
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    children: L.intl.string(I.default.L9EDub),
                                                })
                                              : (0, n.jsx)(o.o, {
                                                    text: L.intl.string(I.default.L9EDub),
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    duration: 1e3,
                                                }),
                                      ],
                                  })
                                : (0, n.jsxs)("div", {
                                      className: F.SO,
                                      children: [
                                          (0, n.jsx)(x.A, {
                                              navId: "conjure-home-attach",
                                              disabled: !1,
                                              buttonClassName: F.gb,
                                              iconClassName: F.Xv,
                                              onAddFiles: tl,
                                              onImport: z,
                                          }),
                                          Z,
                                      ],
                                  }),
                            (0, n.jsxs)("div", {
                                className: F.Rc,
                                children: [
                                    U
                                        ? null
                                        : (0, n.jsx)(O.A, {
                                              settings: q ?? j.A4,
                                              tiers: ta.tiers,
                                              choices: ta.choices,
                                              disabled: !1,
                                              onChange: B,
                                              trapFocus: "popover" === J,
                                              className: F.gb,
                                              icon: (0, n.jsx)(f.FiltersHorizontalIcon, {
                                                  size: "refresh_sm",
                                                  color: "currentColor",
                                              }),
                                          }),
                                    (0, n.jsx)(y.A, { disabled: H, loading: U, onClick: G }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != X
                ? (0, n.jsx)(c.E, {
                      id: tr,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: X,
                  })
                : null,
        ],
    });
}
