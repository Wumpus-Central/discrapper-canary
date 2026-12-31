r.d(e, { A: () => G });
var a = r(477900),
    n = r(582128),
    l = r(503698),
    i = r.n(l),
    s = r(855986),
    o = r(336288),
    u = r(408634),
    c = r(834730),
    d = r(559106),
    h = r(783977),
    m = r(775602),
    f = r(531685);
r(731084);
var g = r(957071),
    p = r(50583),
    v = r(34595),
    y = r(391712),
    x = r(839998),
    b = r(620632),
    j = r(73153),
    A = r(287809),
    S = r(557744),
    w = r(652215);
let E = { tiers: y.lO, choices: (0, y.Pu)() },
    P = null,
    N = 0;
j.h.subscribe("LOGOUT", () => {
    ((N += 1), (P = null));
});
var C = r(950189),
    R = r(215380),
    k = r(146587),
    L = r(200160),
    O = r(465410);
function I(t) {
    let { prompts: e, paused: r } = t,
        { index: l, length: i } = (function (t, e) {
            let [r, a] = n.useState(() =>
                    e ? { index: 0, length: t[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, i] = n.useState(e);
            e !== l &&
                (i(e),
                e &&
                    a((e) => {
                        let r = e.index % t.length;
                        return { ...e, index: r, length: t[r].length, phase: "holding" };
                    }));
            let s = n.useRef(r.length);
            n.useLayoutEffect(() => {
                s.current = r.length;
            });
            let o = r.index % t.length,
                { phase: u } = r;
            return (
                n.useEffect(() => {
                    if (e) return;
                    let r = t[o].length;
                    if ("holding" === u) {
                        let t = window.setTimeout(() => a((t) => ({ ...t, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(t);
                    }
                    let n = "typing" === u,
                        l = Math.min(s.current, r),
                        i = null,
                        c = l,
                        d = 0,
                        h = 0;
                    return (
                        (d = requestAnimationFrame(function e(s) {
                            i ??= s;
                            let u = Math.floor((s - i) / (n ? 14 : 4)),
                                m = n ? Math.min(r, l + u) : Math.max(0, l - u);
                            (m !== c && ((c = m), a((t) => ({ ...t, index: o, length: m }))),
                                n && m === r
                                    ? a((t) => ({ ...t, index: o, length: m, phase: "holding" }))
                                    : n || 0 !== m
                                      ? (d = requestAnimationFrame(e))
                                      : (h = window.setTimeout(
                                            () => a({ index: (o + 1) % t.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(d), window.clearTimeout(h));
                        }
                    );
                }, [t, e, o, u]),
                { ...r, index: o }
            );
        })(e, r);
    return (0, a.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: L.RC,
        children: e[l].slice(0, i),
    });
}
function F(t) {
    let { prompts: e, paused: r } = t,
        l = (function (t, e) {
            let [r, a] = n.useState(0);
            return (
                n.useEffect(() => {
                    if (e || t < 2) return;
                    let r = window.setInterval(() => a((e) => (e + 1) % t), 4e3);
                    return () => window.clearInterval(r);
                }, [t, 4e3, e]),
                r
            );
        })(e.length, r);
    return (0, a.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: L.RC,
        children: e[l % e.length],
    });
}
function T(t) {
    let { boxFocused: e, examplePrompts: r } = t,
        l = n.useMemo(
            () =>
                [
                    {
                        id: "server-calendar",
                        category: "apps",
                        shortPrompt: k.intl.string(R.default.qbaf5O),
                        fullPrompt: k.intl.string(R.default.vo1ZBs),
                        name: k.intl.string(R.default.Zx7B6B),
                        authorAvatarSeed: "1",
                    },
                    {
                        id: "cowboy-chat-bot",
                        category: "chat_bot",
                        shortPrompt: k.intl.string(R.default.i0y7Ld),
                        fullPrompt: k.intl.string(R.default.Hddwvt),
                        name: k.intl.string(R.default.dLyihE),
                        authorAvatarSeed: "2",
                    },
                    {
                        id: "library-voice-channel",
                        category: "games",
                        shortPrompt: k.intl.string(R.default.vYjIS6),
                        fullPrompt: k.intl.string(R.default["4pASEG"]),
                        name: k.intl.string(R.default.e8Jbz3),
                        authorAvatarSeed: "3",
                    },
                    {
                        id: "flappy-discord",
                        category: "games",
                        shortPrompt: k.intl.string(R.default.gtX7tS),
                        fullPrompt: k.intl.string(R.default["Sfa50+"]),
                        name: k.intl.string(R.default.Tbag5k),
                        authorAvatarSeed: "4",
                    },
                    {
                        id: "no-yelling",
                        category: "automod",
                        shortPrompt: k.intl.string(R.default.H8fuGK),
                        fullPrompt: k.intl.string(R.default.XuiHpi),
                        name: k.intl.string(R.default["5XJ55E"]),
                        authorAvatarSeed: "5",
                    },
                    {
                        id: "what-should-we-play",
                        category: "apps",
                        shortPrompt: k.intl.string(R.default.tZv5cM),
                        fullPrompt: k.intl.string(R.default.qd87yI),
                        name: k.intl.string(R.default["7KvZ91"]),
                        authorAvatarSeed: "6",
                    },
                    {
                        id: "squad-finder",
                        category: "apps",
                        shortPrompt: k.intl.string(R.default["Y/453A"]),
                        fullPrompt: k.intl.string(R.default.nHQ0Ve),
                        name: k.intl.string(R.default["L+nlQC"]),
                        authorAvatarSeed: "1",
                    },
                    {
                        id: "quote-bot",
                        category: "chat_bot",
                        shortPrompt: k.intl.string(R.default["7Bmvti"]),
                        fullPrompt: k.intl.string(R.default.gVkSzs),
                        name: k.intl.string(R.default["62+EII"]),
                        authorAvatarSeed: "2",
                    },
                    {
                        id: "link-guard",
                        category: "automod",
                        shortPrompt: k.intl.string(R.default.Nj8nah),
                        fullPrompt: k.intl.string(R.default.vMA5Ft),
                        name: k.intl.string(R.default["M+358g"]),
                        authorAvatarSeed: "3",
                    },
                    {
                        id: "game-shelf",
                        category: "profile_widget",
                        shortPrompt: k.intl.string(R.default.a7XuBF),
                        fullPrompt: k.intl.string(R.default.XjxQh4),
                        name: k.intl.string(R.default["9hOKkm"]),
                        authorAvatarSeed: "4",
                    },
                    {
                        id: "kd-tracker",
                        category: "overlay_widget",
                        shortPrompt: k.intl.string(R.default.tqEROk),
                        fullPrompt: k.intl.string(R.default.yym7Yj),
                        name: k.intl.string(R.default.vRpB6m),
                        authorAvatarSeed: "7",
                    },
                ].map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        i = null != r && r.length > 0 ? r : l,
        o = (0, s.bG)([m.Ay], () => m.Ay.useReducedMotion),
        u = (0, s.bG)([f.A], () => f.A.isFocused()),
        c = e || !u;
    return (0, a.jsx)("div", {
        className: L.qf,
        "aria-hidden": !0,
        children: o ? (0, a.jsx)(F, { prompts: i, paused: c }) : (0, a.jsx)(I, { prompts: i, paused: c }),
    });
}
function G(t) {
    let e,
        r,
        {
            idea: l,
            inputRef: f,
            onIdeaChange: I,
            onSubmit: F,
            submitting: G,
            submitDisabled: M,
            error: _,
            modelSettings: U,
            onModelSettingsChange: H,
            attachments: q,
            onImport: B,
            targetPicker: D,
            variant: X = "home",
            placeholder: z,
            examplePrompts: K,
            autoFocus: Z,
        } = t,
        [J, Y] = n.useState(!1),
        Q = n.useRef(null),
        V = (0, s.bG)([m.Ay], () => m.Ay.useReducedMotion),
        W = n.useId(),
        $ = "" !== l,
        tt =
            ((e = (0, s.bG)([A.default], () => {
                let t = A.default.getCurrentUser();
                return t?.isStaff() === !0 || t?.isStaffPersonal() === !0;
            })),
            (r = (0, s.bG)([S.A], () => S.A.getLandingCatalog())),
            n.useEffect(() => {
                e &&
                    null == r &&
                    null == S.A.getLandingCatalog() &&
                    null == P &&
                    (P = (async function (t) {
                        try {
                            let { body: e } = await b.Bo.get({
                                url: w.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (N !== t) return;
                            j.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: e });
                        } catch {
                        } finally {
                            N === t && (P = null);
                        }
                    })(N));
            }, [e, r]),
            e && null != r ? r : E),
        { addFiles: te, pasteFiles: tr, removeAttachment: ta } = q,
        tn = n.useMemo(
            () =>
                q.attachments.map((t) => {
                    let { draft: e } = t;
                    return e;
                }),
            [q.attachments],
        );
    n.useLayoutEffect(() => {
        let t = f.current;
        null != t &&
            (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"), (t.style.height = `${t.scrollHeight}px`));
    }, [l, f]);
    let tl = n.useCallback(
        (t) => {
            "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), M || F());
        },
        [M, F],
    );
    return (0, a.jsxs)("div", {
        className: L.kL,
        children: [
            (0, a.jsxs)("div", {
                ref: Q,
                "data-conjure-entrance": G ? "" : void 0,
                className: i()(L.yk, {
                    [L._m]: "serverHome" === X,
                    [L.LT]: "popover" === X,
                    [L.Sl]: null != _,
                    [L.uY]: G,
                }),
                children: [
                    G
                        ? (0, a.jsxs)(a.Fragment, {
                              children: [
                                  (0, a.jsx)("span", {
                                      className: L.rG,
                                      "data-conjure-entrance": !0,
                                      "aria-hidden": !0,
                                      children: (0, a.jsx)(x.A, {}),
                                  }),
                                  (0, a.jsxs)("span", {
                                      className: L.bv,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, a.jsx)("span", { className: L.uW, "data-conjure-entrance": !0 }),
                                          (0, a.jsx)("span", { className: L._n }),
                                      ],
                                  }),
                              ],
                          })
                        : null,
                    (0, a.jsxs)(c.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: L.Ox,
                        children: [
                            (0, a.jsx)(d.vN, {
                                ringTarget: Q,
                                ringClassName: L.Rg,
                                children: (0, a.jsx)("textarea", {
                                    ref: f,
                                    className: i()(L.hF, O.yL),
                                    rows: "popover" === X ? 2 : 3,
                                    value: l,
                                    readOnly: G,
                                    autoFocus: Z,
                                    "aria-label": k.intl.string(R.default.cwrS1O),
                                    "aria-invalid": null != _,
                                    "aria-describedby": null != _ ? W : void 0,
                                    onChange: (t) => {
                                        G || I(t.currentTarget.value);
                                    },
                                    onKeyDown: tl,
                                    onPaste: (t) => {
                                        G || tr(t);
                                    },
                                    onFocus: () => Y(!0),
                                    onBlur: () => Y(!1),
                                }),
                            }),
                            $
                                ? null
                                : null != z
                                  ? (0, a.jsx)("div", {
                                        className: L.qf,
                                        "aria-hidden": !0,
                                        children: (0, a.jsx)(c.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: L.RC,
                                            children: z,
                                        }),
                                    })
                                  : (0, a.jsx)(T, { boxFocused: J, examplePrompts: K }),
                        ],
                    }),
                    tn.length > 0
                        ? (0, a.jsx)("div", {
                              className: L.ZO,
                              children: tn.map((t) =>
                                  (0, a.jsx)(v.Nl, { draft: t, drafts: tn, onRemove: ta }, t.localId),
                              ),
                          })
                        : null,
                    (0, a.jsxs)("div", {
                        className: L.KE,
                        children: [
                            G
                                ? (0, a.jsxs)("div", {
                                      className: L.jE,
                                      role: "status",
                                      "aria-live": "polite",
                                      "data-conjure-entrance": !0,
                                      children: [
                                          (0, a.jsx)(o.i, { size: 10, color: "currentColor" }),
                                          V
                                              ? (0, a.jsx)(c.E, {
                                                    tag: "span",
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    children: k.intl.string(R.default.L9EDub),
                                                })
                                              : (0, a.jsx)(u.o, {
                                                    text: k.intl.string(R.default.L9EDub),
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    duration: 1e3,
                                                }),
                                      ],
                                  })
                                : (0, a.jsxs)("div", {
                                      className: L.SO,
                                      children: [
                                          (0, a.jsx)(g.A, {
                                              navId: "conjure-home-attach",
                                              disabled: !1,
                                              buttonClassName: L.gb,
                                              iconClassName: L.Xv,
                                              onAddFiles: te,
                                              onImport: B,
                                          }),
                                          D,
                                      ],
                                  }),
                            (0, a.jsxs)("div", {
                                className: L.Rc,
                                children: [
                                    G
                                        ? null
                                        : (0, a.jsx)(C.A, {
                                              settings: U ?? y.A4,
                                              tiers: tt.tiers,
                                              choices: tt.choices,
                                              disabled: !1,
                                              onChange: H,
                                              trapFocus: "popover" === X,
                                              className: L.gb,
                                              icon: (0, a.jsx)(h.FiltersHorizontalIcon, {
                                                  size: "refresh_sm",
                                                  color: "currentColor",
                                              }),
                                          }),
                                    (0, a.jsx)(p.A, { disabled: M, loading: G, onClick: F }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != _
                ? (0, a.jsx)(c.E, {
                      id: W,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: _,
                  })
                : null,
        ],
    });
}
