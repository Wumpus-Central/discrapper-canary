n.d(e, { A: () => D });
var r = n(477900),
    a = n(582128),
    l = n(503698),
    i = n.n(l),
    s = n(855986),
    u = n(336288),
    o = n(408634),
    c = n(834730),
    d = n(765178),
    h = n(559106),
    m = n(866665),
    f = n(408278),
    g = n(285796),
    p = n(43990),
    v = n(783977),
    x = n(775602),
    y = n(531685);
n(731084);
var b = n(906304),
    j = n(957071),
    A = n(50583),
    w = n(34595),
    S = n(391712),
    E = n(839998),
    C = n(620632),
    P = n(73153),
    N = n(287809),
    k = n(557744),
    R = n(652215);
let I = { tiers: S.lO, choices: (0, S.Pu)() },
    O = null,
    F = 0;
P.h.subscribe("LOGOUT", () => {
    ((F += 1), (O = null));
});
var L = n(950189),
    T = n(215380),
    M = n(146587),
    G = n(200160),
    _ = n(465410);
function U(t) {
    let { prompts: e, paused: n } = t,
        { index: l, length: i } = (function (t, e) {
            let [n, r] = a.useState(() =>
                    e ? { index: 0, length: t[0].length, phase: "holding" } : { index: 0, length: 0, phase: "typing" },
                ),
                [l, i] = a.useState(e);
            e !== l &&
                (i(e),
                e &&
                    r((e) => {
                        let n = e.index % t.length;
                        return { ...e, index: n, length: t[n].length, phase: "holding" };
                    }));
            let s = a.useRef(n.length);
            a.useLayoutEffect(() => {
                s.current = n.length;
            });
            let u = n.index % t.length,
                { phase: o } = n;
            return (
                a.useEffect(() => {
                    if (e) return;
                    let n = t[u].length;
                    if ("holding" === o) {
                        let t = window.setTimeout(() => r((t) => ({ ...t, phase: "deleting" })), 2800);
                        return () => window.clearTimeout(t);
                    }
                    let a = "typing" === o,
                        l = Math.min(s.current, n),
                        i = null,
                        c = l,
                        d = 0,
                        h = 0;
                    return (
                        (d = requestAnimationFrame(function e(s) {
                            i ??= s;
                            let o = Math.floor((s - i) / (a ? 14 : 4)),
                                m = a ? Math.min(n, l + o) : Math.max(0, l - o);
                            (m !== c && ((c = m), r((t) => ({ ...t, index: u, length: m }))),
                                a && m === n
                                    ? r((t) => ({ ...t, index: u, length: m, phase: "holding" }))
                                    : a || 0 !== m
                                      ? (d = requestAnimationFrame(e))
                                      : (h = window.setTimeout(
                                            () => r({ index: (u + 1) % t.length, length: 0, phase: "typing" }),
                                            250,
                                        )));
                        })),
                        () => {
                            (cancelAnimationFrame(d), window.clearTimeout(h));
                        }
                    );
                }, [t, e, u, o]),
                { ...n, index: u }
            );
        })(e, n);
    return (0, r.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: G.RC,
        children: e[l].slice(0, i),
    });
}
function X(t) {
    let { prompts: e, paused: n } = t,
        l = (function (t, e) {
            let [n, r] = a.useState(0);
            return (
                a.useEffect(() => {
                    if (e || t < 2) return;
                    let n = window.setInterval(() => r((e) => (e + 1) % t), 4e3);
                    return () => window.clearInterval(n);
                }, [t, 4e3, e]),
                n
            );
        })(e.length, n);
    return (0, r.jsx)(c.E, {
        variant: "body-md/normal",
        color: "text-muted",
        className: G.RC,
        children: e[l % e.length],
    });
}
function q(t) {
    let { boxFocused: e, examplePrompts: n } = t,
        l = a.useMemo(
            () =>
                [
                    {
                        id: "server-calendar",
                        category: "apps",
                        shortPrompt: M.intl.string(T.default.qbaf5O),
                        fullPrompt: M.intl.string(T.default.vo1ZBs),
                        name: M.intl.string(T.default.Zx7B6B),
                        authorAvatarSeed: "1",
                    },
                    {
                        id: "cowboy-chat-bot",
                        category: "chat_bot",
                        shortPrompt: M.intl.string(T.default.i0y7Ld),
                        fullPrompt: M.intl.string(T.default.Hddwvt),
                        name: M.intl.string(T.default.dLyihE),
                        authorAvatarSeed: "2",
                    },
                    {
                        id: "library-voice-channel",
                        category: "games",
                        shortPrompt: M.intl.string(T.default.vYjIS6),
                        fullPrompt: M.intl.string(T.default["4pASEG"]),
                        name: M.intl.string(T.default.e8Jbz3),
                        authorAvatarSeed: "3",
                    },
                    {
                        id: "flappy-discord",
                        category: "games",
                        shortPrompt: M.intl.string(T.default.gtX7tS),
                        fullPrompt: M.intl.string(T.default["Sfa50+"]),
                        name: M.intl.string(T.default.Tbag5k),
                        authorAvatarSeed: "4",
                    },
                    {
                        id: "no-yelling",
                        category: "automod",
                        shortPrompt: M.intl.string(T.default.H8fuGK),
                        fullPrompt: M.intl.string(T.default.XuiHpi),
                        name: M.intl.string(T.default["5XJ55E"]),
                        authorAvatarSeed: "5",
                    },
                    {
                        id: "what-should-we-play",
                        category: "apps",
                        shortPrompt: M.intl.string(T.default.tZv5cM),
                        fullPrompt: M.intl.string(T.default.qd87yI),
                        name: M.intl.string(T.default["7KvZ91"]),
                        authorAvatarSeed: "6",
                    },
                    {
                        id: "squad-finder",
                        category: "apps",
                        shortPrompt: M.intl.string(T.default["Y/453A"]),
                        fullPrompt: M.intl.string(T.default.nHQ0Ve),
                        name: M.intl.string(T.default["L+nlQC"]),
                        authorAvatarSeed: "1",
                    },
                    {
                        id: "quote-bot",
                        category: "chat_bot",
                        shortPrompt: M.intl.string(T.default["7Bmvti"]),
                        fullPrompt: M.intl.string(T.default.gVkSzs),
                        name: M.intl.string(T.default["62+EII"]),
                        authorAvatarSeed: "2",
                    },
                    {
                        id: "link-guard",
                        category: "automod",
                        shortPrompt: M.intl.string(T.default.Nj8nah),
                        fullPrompt: M.intl.string(T.default.vMA5Ft),
                        name: M.intl.string(T.default["M+358g"]),
                        authorAvatarSeed: "3",
                    },
                    {
                        id: "game-shelf",
                        category: "profile_widget",
                        shortPrompt: M.intl.string(T.default.a7XuBF),
                        fullPrompt: M.intl.string(T.default.XjxQh4),
                        name: M.intl.string(T.default["9hOKkm"]),
                        authorAvatarSeed: "4",
                    },
                    {
                        id: "kd-tracker",
                        category: "overlay_widget",
                        shortPrompt: M.intl.string(T.default.tqEROk),
                        fullPrompt: M.intl.string(T.default.yym7Yj),
                        name: M.intl.string(T.default.vRpB6m),
                        authorAvatarSeed: "7",
                    },
                ].map((t) => {
                    let { shortPrompt: e } = t;
                    return e;
                }),
            [],
        ),
        i = null != n && n.length > 0 ? n : l,
        u = (0, s.bG)([x.Ay], () => x.Ay.useReducedMotion),
        o = (0, s.bG)([y.A], () => y.A.isFocused()),
        c = e || !o;
    return (0, r.jsx)("div", {
        className: G.qf,
        "aria-hidden": !0,
        children: u ? (0, r.jsx)(X, { prompts: i, paused: c }) : (0, r.jsx)(U, { prompts: i, paused: c }),
    });
}
function D(t) {
    let e,
        n,
        {
            idea: l,
            inputRef: y,
            onIdeaChange: U,
            onSubmit: X,
            submitting: D,
            submitDisabled: H,
            error: z,
            modelSettings: B,
            onModelSettingsChange: K,
            attachments: Z,
            onImport: J,
            onImportFile: Q,
            targetPicker: W,
            variant: Y = "home",
            placeholder: V,
            examplePrompts: $,
            autoFocus: tt,
            clearable: te = !1,
        } = t,
        [tn, tr] = a.useState(!1),
        ta = a.useRef(null),
        tl = (0, s.bG)([x.Ay], () => x.Ay.useReducedMotion),
        ti = a.useId(),
        ts = "" !== l,
        tu =
            ((e = (0, s.bG)([N.default], () => {
                let t = N.default.getCurrentUser();
                return t?.isStaff() === !0 || t?.isStaffPersonal() === !0;
            })),
            (n = (0, s.bG)([k.A], () => k.A.getLandingCatalog())),
            a.useEffect(() => {
                e &&
                    null == n &&
                    null == k.A.getLandingCatalog() &&
                    null == O &&
                    (O = (async function (t) {
                        try {
                            let { body: e } = await C.Bo.get({
                                url: R.Rsh.CONJURE_MODEL_SETTINGS,
                                rejectWithError: !0,
                            });
                            if (F !== t) return;
                            P.h.dispatch({ type: "CONJURE_MODEL_CATALOG_SET", catalog: e });
                        } catch {
                        } finally {
                            F === t && (O = null);
                        }
                    })(F));
            }, [e, n]),
            e && null != n ? n : I),
        { addFiles: to, pasteFiles: tc, removeAttachment: td } = Z,
        th = a.useMemo(
            () =>
                Z.attachments.map((t) => {
                    let { draft: e } = t;
                    return e;
                }),
            [Z.attachments],
        ),
        tm =
            !D &&
            null != Q &&
            1 === Z.attachments.length &&
            (0, b.SZ)(Z.attachments[0].file.name) &&
            Z.attachments[0].file.size <= b.b4
                ? Z.attachments[0]
                : null,
        tf = tm?.draft.localId ?? null;
    (a.useEffect(() => {
        null != tf && d.O.announce(M.intl.string(T.default["9+Mpie"]), "polite");
    }, [tf]),
        a.useLayoutEffect(() => {
            let t = y.current;
            null != t &&
                (t.scrollHeight <= t.clientHeight && (t.style.height = "auto"),
                (t.style.height = `${t.scrollHeight}px`));
        }, [l, y]));
    let tg = a.useCallback(
            (t) => {
                "Enter" !== t.key || t.shiftKey || t.nativeEvent.isComposing || (t.preventDefault(), H || X());
            },
            [H, X],
        ),
        tp = a.useCallback(() => {
            D || (U(""), y.current?.focus());
        }, [D, U, y]),
        tv = M.intl.string(T.default.Q75DyS);
    return (0, r.jsxs)("div", {
        className: G.kL,
        children: [
            (0, r.jsxs)("div", {
                ref: ta,
                "data-conjure-entrance": D ? "" : void 0,
                className: i()(G.yk, {
                    [G._m]: "serverHome" === Y,
                    [G.LT]: "popover" === Y,
                    [G.Sl]: null != z,
                    [G.uY]: D,
                }),
                children: [
                    D
                        ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsx)("span", {
                                      className: G.rG,
                                      "data-conjure-entrance": !0,
                                      "aria-hidden": !0,
                                      children: (0, r.jsx)(E.A, {}),
                                  }),
                                  (0, r.jsxs)("span", {
                                      className: G.bv,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, r.jsx)("span", { className: G.uW, "data-conjure-entrance": !0 }),
                                          (0, r.jsx)("span", { className: G._n }),
                                      ],
                                  }),
                              ],
                          })
                        : null,
                    (0, r.jsxs)(c.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        className: G.Ox,
                        children: [
                            (0, r.jsx)(h.vN, {
                                ringTarget: ta,
                                ringClassName: G.Rg,
                                children: (0, r.jsx)("textarea", {
                                    ref: y,
                                    className: i()(G.hF, _.yL, { [G.KW]: te }),
                                    rows: "popover" === Y ? 2 : 3,
                                    value: l,
                                    readOnly: D,
                                    autoFocus: tt,
                                    "aria-label": M.intl.string(T.default.cwrS1O),
                                    "aria-invalid": null != z,
                                    "aria-describedby": null != z ? ti : void 0,
                                    onChange: (t) => {
                                        D || U(t.currentTarget.value);
                                    },
                                    onKeyDown: tg,
                                    onPaste: (t) => {
                                        D || tc(t);
                                    },
                                    onFocus: () => tr(!0),
                                    onBlur: () => tr(!1),
                                }),
                            }),
                            te && ts && !D
                                ? (0, r.jsx)("div", {
                                      className: G.mt,
                                      children: (0, r.jsx)(m.m, {
                                          text: tv,
                                          asContainer: !0,
                                          children: (0, r.jsx)(f.K, {
                                              "aria-label": tv,
                                              icon: g.CircleXIcon,
                                              variant: "icon-only",
                                              size: "sm",
                                              onClick: tp,
                                          }),
                                      }),
                                  })
                                : null,
                            ts
                                ? null
                                : null != V
                                  ? (0, r.jsx)("div", {
                                        className: G.qf,
                                        "aria-hidden": !0,
                                        children: (0, r.jsx)(c.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            className: G.RC,
                                            children: V,
                                        }),
                                    })
                                  : (0, r.jsx)(q, { boxFocused: tn, examplePrompts: $ }),
                        ],
                    }),
                    th.length > 0
                        ? (0, r.jsx)("div", {
                              className: G.ZO,
                              children: th.map((t) =>
                                  (0, r.jsx)(w.Nl, { draft: t, drafts: th, onRemove: td }, t.localId),
                              ),
                          })
                        : null,
                    null != tm
                        ? (0, r.jsxs)("div", {
                              className: G.uw,
                              children: [
                                  (0, r.jsx)(c.E, {
                                      variant: "body-sm/medium",
                                      color: "text-default",
                                      children: M.intl.string(T.default["9+Mpie"]),
                                  }),
                                  (0, r.jsx)(p.$, {
                                      size: "sm",
                                      variant: "secondary",
                                      text: M.intl.string(T.default["p/k5i7"]),
                                      onClick: () => Q?.(tm.draft.localId, tm.file),
                                  }),
                              ],
                          })
                        : null,
                    (0, r.jsxs)("div", {
                        className: G.KE,
                        children: [
                            D
                                ? (0, r.jsxs)("div", {
                                      className: G.jE,
                                      role: "status",
                                      "aria-live": "polite",
                                      "data-conjure-entrance": !0,
                                      children: [
                                          (0, r.jsx)(u.i, { size: 10, color: "currentColor" }),
                                          tl
                                              ? (0, r.jsx)(c.E, {
                                                    tag: "span",
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    children: M.intl.string(T.default.L9EDub),
                                                })
                                              : (0, r.jsx)(o.o, {
                                                    text: M.intl.string(T.default.L9EDub),
                                                    variant: "body-xs/medium",
                                                    color: "text-subtle",
                                                    duration: 1e3,
                                                }),
                                      ],
                                  })
                                : (0, r.jsxs)("div", {
                                      className: G.SO,
                                      children: [
                                          (0, r.jsx)(j.A, {
                                              navId: "conjure-home-attach",
                                              disabled: !1,
                                              buttonClassName: G.gb,
                                              iconClassName: G.Xv,
                                              onAddFiles: to,
                                              onImport: J,
                                          }),
                                          W,
                                      ],
                                  }),
                            (0, r.jsxs)("div", {
                                className: G.Rc,
                                children: [
                                    D
                                        ? null
                                        : (0, r.jsx)(L.A, {
                                              settings: B ?? S.A4,
                                              tiers: tu.tiers,
                                              choices: tu.choices,
                                              disabled: !1,
                                              onChange: K,
                                              trapFocus: "popover" === Y,
                                              className: G.gb,
                                              icon: (0, r.jsx)(v.FiltersHorizontalIcon, {
                                                  size: "refresh_sm",
                                                  color: "currentColor",
                                              }),
                                          }),
                                    (0, r.jsx)(A.A, { disabled: H, loading: D, onClick: X }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != z
                ? (0, r.jsx)(c.E, {
                      id: ti,
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: z,
                  })
                : null,
        ],
    });
}
