(n.r(t), n.d(t, { default: () => ei }));
var l = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(976860),
    i = n(696451),
    d = n(71393),
    c = n(576705),
    o = n(503698),
    u = n.n(o),
    m = n(646514),
    h = n(95362),
    x = n(315629),
    f = n(707554),
    p = n(111159),
    g = n(834730),
    j = n(805251),
    v = n(534514),
    A = n(65593),
    y = n(281635),
    N = n(661470),
    E = n(233470),
    b = n(125372),
    C = n(215380),
    _ = n(146587),
    P = n(260498),
    D = n(313537),
    I = n(615890),
    R = n(186209),
    L = n(644220),
    k = n(230580),
    G = n(671326),
    w = n(655819),
    O = n(858899),
    T = n(173936),
    S = n(95477),
    H = n(43990),
    U = n(73153),
    F = n(596556),
    J = n(664619),
    Z = n(722701),
    M = n(962998),
    z = n(868193),
    K = n(738604),
    W = n(639519),
    B = n(381991),
    Q = n(693472),
    Y = n(552567);
function V(e) {
    let { guildId: t, disabled: n = !1 } = e,
        [a, s] = r.useState(""),
        [i, d] = r.useState(null),
        [c, o] = r.useState(!1),
        u = r.useRef(!1),
        m = r.useRef(!1),
        h = r.useId();
    r.useEffect(
        () => (
            (m.current = !0),
            () => {
                m.current = !1;
            }
        ),
        [],
    );
    let x = r.useCallback((e) => {
            (s(e), d(null));
        }, []),
        f = r.useCallback(
            async (e) => {
                if ((e.preventDefault(), n || u.current)) return;
                let l = (0, Q.ee)(a);
                if (!l.ok) return void d((0, Q.ke)(l.reason));
                ((u.current = !0), o(!0), d(null));
                try {
                    let { projectId: e, openedOnApproval: n } = await (async function (e) {
                        let t,
                            {
                                guildId: n,
                                externalAppName: l,
                                projectName: r,
                                onApprovalRequired: a,
                                onLinked: s,
                                onLateFailure: i,
                            } = e;
                        try {
                            t = await (0, E.gA)({ guild_id: n, name: r });
                        } catch (e) {
                            throw Error((0, W.mG)(e));
                        }
                        let d = { opened: !1 };
                        try {
                            var c;
                            let e, r;
                            function o() {
                                d.opened || null == Z.A.getPublishApprovalUrl(t) || ((d.opened = !0), a?.(t));
                            }
                            ((0, F.ensureConnection)(t),
                                await ((c = t),
                                (r = F.Ay.getConnState(c)),
                                "open" === r
                                    ? Promise.resolve()
                                    : "closed" === r || "failed" === r
                                      ? Promise.reject(Error(_.intl.string(C.default.dHvDZJ)))
                                      : new Promise((e, t) => {
                                            let n = setTimeout(() => {
                                                (r(), t(Error(_.intl.string(C.default.dHvDZJ))));
                                            }, 15e3);
                                            function l() {
                                                let n = F.Ay.getConnState(c);
                                                "open" === n
                                                    ? (r(), e())
                                                    : ("closed" === n || "failed" === n) &&
                                                      (r(), t(Error(_.intl.string(C.default.dHvDZJ))));
                                            }
                                            function r() {
                                                (clearTimeout(n), F.Ay.removeChangeListener(l));
                                            }
                                            F.Ay.addChangeListener(l);
                                        })),
                                Z.A.addChangeListener(o));
                            try {
                                e = await (0, M.TV)(t, "vibeyard_link", { externalAppName: l }, { adds: !0 });
                            } finally {
                                Z.A.removeChangeListener(o);
                            }
                            if (!0 !== e.ok) throw Error((0, z.A)(e));
                            return (
                                s?.(),
                                U.h.dispatch({
                                    type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                    projectId: t,
                                    pending: !0,
                                }),
                                !(async function (e, t, n) {
                                    try {
                                        try {
                                            await (0, J.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        n || (await (0, K.T3)(e, t));
                                    } catch {
                                    } finally {
                                        U.h.dispatch({
                                            type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                            projectId: e,
                                            pending: !1,
                                        });
                                    }
                                })(t, n, !0 === e.channel_skipped),
                                { projectId: t, openedOnApproval: d.opened }
                            );
                        } catch (n) {
                            let e = n instanceof Error ? n.message : _.intl.string(C.default.gMWZeG);
                            if (!d.opened) {
                                try {
                                    await (0, E.xx)(t);
                                } catch {}
                                throw Error(e);
                            }
                            return (
                                U.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: t, message: e }),
                                i?.(e),
                                { projectId: t, openedOnApproval: !0 }
                            );
                        }
                    })({
                        guildId: t,
                        externalAppName: l.normalizedInput,
                        projectName: l.suggestedProjectName,
                        onApprovalRequired: (e) => {
                            m.current && (0, B.A)(e, "create");
                        },
                        onLinked: () => (0, O.P0)({ text: _.intl.string(C.default.HskzlW) }),
                        onLateFailure: (e) => (0, O.P0)({ text: e, variant: "critical" }),
                    });
                    m.current && (s(""), n || (0, B.A)(e, "create"));
                } catch (t) {
                    let e = t instanceof Error ? t.message : _.intl.string(C.default.gMWZeG);
                    m.current ? d(e) : (0, O.P0)({ text: e, variant: "critical" });
                } finally {
                    ((u.current = !1), m.current && o(!1));
                }
            },
            [n, t, a],
        );
    return (0, l.jsxs)("div", {
        className: Y.iE,
        children: [
            (0, l.jsxs)("div", {
                className: Y.x,
                "aria-hidden": !0,
                children: [
                    (0, l.jsx)("span", { className: Y._D }),
                    (0, l.jsx)(g.E, {
                        tag: "span",
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        children: _.intl.string(C.default.UMRne6),
                    }),
                    (0, l.jsx)("span", { className: Y._D }),
                ],
            }),
            (0, l.jsxs)("section", {
                className: Y.uW,
                "aria-labelledby": h,
                children: [
                    (0, l.jsxs)("div", {
                        className: Y.Zz,
                        children: [
                            (0, l.jsx)(T.LinkIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, l.jsx)(v.D, {
                                id: h,
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: _.intl.string(C.default.pUwtr2),
                            }),
                        ],
                    }),
                    (0, l.jsxs)("form", {
                        className: Y.Zd,
                        onSubmit: f,
                        noValidate: !0,
                        children: [
                            (0, l.jsx)("div", {
                                className: Y.fQ,
                                children: (0, l.jsx)(S.k, {
                                    "aria-label": _.intl.string(C.default.Ri5Lql),
                                    placeholder: _.intl.string(C.default["ssf0/8"]),
                                    value: a,
                                    onChange: x,
                                    error: i ?? void 0,
                                    maxLength: Q.BX,
                                    disabled: n || c,
                                    fullWidth: !0,
                                }),
                            }),
                            (0, l.jsx)("div", {
                                className: Y.H1,
                                children: (0, l.jsx)(H.$, {
                                    type: "submit",
                                    variant: "secondary",
                                    size: "md",
                                    text: _.intl.string(C.default.jIDeOT),
                                    loading: c,
                                    disabled: n || c || "" === a.trim(),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var X = n(443322),
    q = n(11260),
    $ = n(942393),
    ee = n(322303),
    et = n(698638),
    en = n(606128),
    el = n(584723);
let er = {
    type: "custom",
    start: m.A.colors.TOAST_CRITICAL_BACKGROUND,
    end: m.A.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
function ea(e) {
    let t,
        { guildId: n } = e,
        s = (0, a.bG)([d.A], () => d.A.getGuild(n), [n]),
        i = s?.name,
        c = null != s && (0, b.Kt)(s),
        {
            participating: o,
            shared: m,
            fetchState: O,
        } = ((t = (0, I.U)(() => (0, D.cR)(n).filter((e) => P.Ay.isRailProject(e)), [n])),
        {
            participating: t,
            shared: (0, I.U)(() => (0, D.cR)(n).filter((e) => !P.Ay.isRailProject(e)), [n]),
            fetchState: (0, a.bG)([P.Ay], () => P.Ay.getGuildProjectsFetchState(n), [n]),
        }),
        T = o.length > 0 || m.length > 0,
        S = (0, y.A)(),
        H = r.useMemo(() => (c ? [] : (0, X.H)().slice(0, 10)), [c]),
        U = r.useMemo(
            () =>
                c
                    ? [
                          _.intl.string(C.default["2bnIax"]),
                          _.intl.string(C.default.ZyZGsQ),
                          _.intl.string(C.default["Q/HLxb"]),
                          _.intl.string(C.default["3vpha5"]),
                          _.intl.string(C.default.KXdYXv),
                          _.intl.string(C.default["cFl/cD"]),
                      ]
                    : void 0,
            [c],
        ),
        { canCreate: F, busy: J, promptBoxProps: Z, importInput: M, addDroppedFiles: z, copyPrompt: K } = (0, q.A)(n),
        W = r.useRef(null),
        { ref: B, columns: Q } = (0, ee.A)(),
        Y = (0, $.A)(K, W),
        ea = T || "success" !== O || !c;
    return (0, l.jsx)("div", {
        className: u()(el.MY, en.TU),
        children: (0, l.jsxs)("main", {
            ref: B,
            className: el.iW,
            children: [
                J || !F
                    ? null
                    : (0, l.jsx)(A.A, {
                          title: _.intl.string(C.default.gy7byi),
                          description: _.intl.string(C.default["dkv/WO"]),
                          icons: et.ir,
                          onDrop: z,
                      }),
                (0, l.jsx)(h.Ip, {
                    ref: W,
                    className: el.XG,
                    children: (0, l.jsxs)("div", {
                        className: el.Qs,
                        children: [
                            (0, l.jsx)(x.h, { color: c ? er : "blue", className: el.D7, "aria-hidden": !0 }),
                            (0, l.jsx)("div", {
                                className: el.fi,
                                children: (0, l.jsxs)(f.F, {
                                    component: (0, l.jsx)("div", {
                                        className: el.wx,
                                        children: c
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsxs)("div", {
                                                          className: el.pp,
                                                          children: [
                                                              (0, l.jsx)("span", {
                                                                  className: el.TK,
                                                                  "aria-hidden": !0,
                                                                  children: (0, l.jsx)(p.ClydeIcon, {
                                                                      size: "sm",
                                                                      color: "currentColor",
                                                                  }),
                                                              }),
                                                              (0, l.jsxs)("div", {
                                                                  className: el.sD,
                                                                  children: [
                                                                      (0, l.jsx)(g.E, {
                                                                          tag: "span",
                                                                          variant: "body-sm/semibold",
                                                                          color: "text-default",
                                                                          children: _.intl.string(C.default["4orqSc"]),
                                                                      }),
                                                                      (0, l.jsx)(j.E, {
                                                                          type: "beta",
                                                                          variant: "secondary",
                                                                      }),
                                                                      null != i
                                                                          ? (0, l.jsxs)(l.Fragment, {
                                                                                children: [
                                                                                    (0, l.jsx)(g.E, {
                                                                                        tag: "span",
                                                                                        variant: "body-sm/normal",
                                                                                        color: "text-muted",
                                                                                        "aria-hidden": !0,
                                                                                        children: "\xb7",
                                                                                    }),
                                                                                    (0, l.jsx)(g.E, {
                                                                                        tag: "span",
                                                                                        variant: "body-sm/medium",
                                                                                        color: "text-muted",
                                                                                        lineClamp: 1,
                                                                                        children: i,
                                                                                    }),
                                                                                ],
                                                                            })
                                                                          : null,
                                                                  ],
                                                              }),
                                                          ],
                                                      }),
                                                      (0, l.jsx)(v.D, {
                                                          variant: "nitro-md",
                                                          color: "text-default",
                                                          children: _.intl.string(C.default["YTSE/0"]),
                                                      }),
                                                      (0, l.jsx)(g.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          className: el.eV,
                                                          children: _.intl.string(C.default["92yI82"]),
                                                      }),
                                                  ],
                                              })
                                            : (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsxs)(v.D, {
                                                          variant: "nitro-md",
                                                          color: "text-muted",
                                                          children: [
                                                              _.intl.string(C.default["t5Ls6/"]),
                                                              (0, l.jsx)(g.E, {
                                                                  tag: "span",
                                                                  variant: "nitro-md",
                                                                  color: "text-default",
                                                                  lineClamp: 2,
                                                                  className: el.L5,
                                                                  children: i,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, l.jsx)(g.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-strong",
                                                          className: el.h_,
                                                          children: _.intl.string(C.default.pSeyOn),
                                                      }),
                                                  ],
                                              }),
                                    }),
                                    children: [
                                        F
                                            ? (0, l.jsxs)("div", {
                                                  className: el.DA,
                                                  children: [
                                                      (0, l.jsx)(
                                                          k.A,
                                                          { ...Z, variant: "serverHome", examplePrompts: U },
                                                          c ? "work" : "default",
                                                      ),
                                                      M,
                                                      c
                                                          ? (0, l.jsx)(V, { guildId: n, disabled: J })
                                                          : (0, l.jsx)(g.E, {
                                                                variant: "footnote/normal",
                                                                color: "text-muted",
                                                                className: el.C5,
                                                                children: _.intl.string(C.default.hebdhA),
                                                            }),
                                                  ],
                                              })
                                            : null,
                                        null != S
                                            ? (0, l.jsx)("div", {
                                                  className: el.sc,
                                                  children: (0, l.jsx)(w.A, {
                                                      title: _.intl.string(C.default.CQoo1j),
                                                      action: (0, l.jsx)(N.D, { noteId: S.id }),
                                                      children: (0, l.jsx)(N.x, { note: S }, S.id),
                                                  }),
                                              })
                                            : null,
                                        ea
                                            ? (0, l.jsxs)("div", {
                                                  className: el.Au,
                                                  children: [
                                                      T
                                                          ? (0, l.jsx)(
                                                                G.A,
                                                                { guildId: n, participating: o, shared: m, columns: Q },
                                                                n,
                                                            )
                                                          : "success" !== O
                                                            ? (0, l.jsx)(L.A, {
                                                                  failed: "error" === O,
                                                                  onRetry: () => (0, E.EY)(n),
                                                              })
                                                            : null,
                                                      c
                                                          ? null
                                                          : (0, l.jsxs)(l.Fragment, {
                                                                children: [
                                                                    T || "success" !== O
                                                                        ? (0, l.jsx)("div", {
                                                                              className: el.yF,
                                                                              "aria-hidden": !0,
                                                                          })
                                                                        : null,
                                                                    (0, l.jsx)(w.A, {
                                                                        projectHeader: !0,
                                                                        title: _.intl.string(C.default.sJEboV),
                                                                        children: (0, l.jsx)(R.A, {
                                                                            isHome: !0,
                                                                            inspirations: H,
                                                                            onCopyPrompt: F ? Y : void 0,
                                                                            columns: Q,
                                                                        }),
                                                                    }),
                                                                ],
                                                            }),
                                                  ],
                                              })
                                            : null,
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
            ],
        }),
    });
}
var es = n(652215);
function ei(e) {
    let { guildId: t, projectId: n } = e,
        o = (0, a.yK)([i.Ay], () => i.Ay.getSelfMember(t)?.roles ?? [], [t]),
        u = (0, a.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(t);
                return null != e && c.A.can(es.xBc.MANAGE_GUILD, e);
            },
            [t],
        ),
        m = n ?? null;
    return (
        r.useEffect(() => {
            (0, E.EY)(t);
        }, [t, o, u]),
        r.useEffect(() => {
            (0, E.dm)(t, null);
        }, [t, m]),
        r.useEffect(() => {
            null != m && (0, s.bG)({ pathname: (0, D.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, l.jsx)(ea, { guildId: t })
    );
}
