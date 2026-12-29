(a.r(e), a.d(e, { default: () => tu }));
var r = a(477900),
    s = a(582128),
    n = a(855986),
    l = a(976860),
    i = a(696451),
    d = a(71393),
    o = a(576705),
    c = a(503698),
    u = a.n(c),
    f = a(646514),
    m = a(95362),
    g = a(315629),
    h = a(707554),
    p = a(111159),
    x = a(834730),
    v = a(805251),
    y = a(534514),
    A = a(65593),
    j = a(560652),
    b = a(281635),
    E = a(661470),
    P = a(233470),
    N = a(125372),
    C = a(215380),
    _ = a(146587),
    S = a(260498),
    k = a(313537),
    w = a(281091),
    I = a(186209),
    D = a(644220),
    R = a(230580),
    L = a(671326),
    G = a(655819),
    H = a(858899),
    O = a(173936),
    T = a(95477),
    U = a(43990),
    Z = a(73153),
    B = a(596556),
    F = a(664619),
    M = a(722701),
    J = a(962998),
    z = a(865430),
    K = a(868193),
    X = a(738604),
    q = a(639519),
    Q = a(381991),
    Y = a(693472),
    W = a(373540),
    V = a(552567);
function $(t) {
    (0, z.z)({ showPublishBlocked: W.A, showError: (t) => (0, H.P0)({ text: t, variant: "critical" }) }, t);
}
function tt(t) {
    let { guildId: e, disabled: a = !1 } = t,
        [n, l] = s.useState(""),
        [i, d] = s.useState(null),
        [o, c] = s.useState(!1),
        u = s.useRef(!1),
        f = s.useRef(!1),
        m = s.useId();
    s.useEffect(
        () => (
            (f.current = !0),
            () => {
                f.current = !1;
            }
        ),
        [],
    );
    let g = s.useCallback((t) => {
            (l(t), d(null));
        }, []),
        h = s.useCallback(
            async (t) => {
                if ((t.preventDefault(), a || u.current)) return;
                let r = (0, Y.ee)(n);
                if (!r.ok) return void d((0, Y.ke)(r.reason));
                ((u.current = !0), c(!0), d(null));
                try {
                    let { projectId: t, openedOnApproval: a } = await (async function (t) {
                        let e,
                            {
                                guildId: a,
                                externalAppName: r,
                                projectName: s,
                                onApprovalRequired: n,
                                onLinked: l,
                                onLateFailure: i,
                            } = t;
                        try {
                            e = await (0, P.gA)({ guild_id: a, name: s });
                        } catch (t) {
                            throw Error((0, q.mG)(t));
                        }
                        let d = { opened: !1 };
                        try {
                            var o;
                            let t, s;
                            function c() {
                                d.opened || null == M.A.getPublishApprovalUrl(e) || ((d.opened = !0), n?.(e));
                            }
                            ((0, B.ensureConnection)(e),
                                await ((o = e),
                                (s = B.Ay.getConnState(o)),
                                "open" === s
                                    ? Promise.resolve()
                                    : "closed" === s || "failed" === s
                                      ? Promise.reject(Error(_.intl.string(C.default.dHvDZJ)))
                                      : new Promise((t, e) => {
                                            let a = setTimeout(() => {
                                                (s(), e(Error(_.intl.string(C.default.dHvDZJ))));
                                            }, 15e3);
                                            function r() {
                                                let a = B.Ay.getConnState(o);
                                                "open" === a
                                                    ? (s(), t())
                                                    : ("closed" === a || "failed" === a) &&
                                                      (s(), e(Error(_.intl.string(C.default.dHvDZJ))));
                                            }
                                            function s() {
                                                (clearTimeout(a), B.Ay.removeChangeListener(r));
                                            }
                                            B.Ay.addChangeListener(r);
                                        })),
                                M.A.addChangeListener(c));
                            try {
                                t = await (0, J.TV)(e, "vibeyard_link", { externalAppName: r }, { adds: !0 });
                            } finally {
                                M.A.removeChangeListener(c);
                            }
                            if (!0 !== t.ok) throw new z.M((0, K.A)(t));
                            return (
                                l?.(),
                                Z.h.dispatch({
                                    type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                    projectId: e,
                                    pending: !0,
                                }),
                                !(async function (t, e, a) {
                                    try {
                                        try {
                                            await (0, F.tZ)(t, { isPreview: !1 });
                                        } catch {}
                                        a || (await (0, X.T3)(t, e));
                                    } catch {
                                    } finally {
                                        Z.h.dispatch({
                                            type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                            projectId: t,
                                            pending: !1,
                                        });
                                    }
                                })(e, a, !0 === t.channel_skipped),
                                { projectId: e, openedOnApproval: d.opened }
                            );
                        } catch (a) {
                            let t = a instanceof Error ? a.message : _.intl.string(C.default.gMWZeG);
                            if (!d.opened) {
                                try {
                                    await (0, P.xx)(e);
                                } catch {}
                                throw a instanceof Error ? a : Error(t);
                            }
                            return (
                                Z.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: e, message: t }),
                                i?.(a),
                                { projectId: e, openedOnApproval: !0 }
                            );
                        }
                    })({
                        guildId: e,
                        externalAppName: r.normalizedInput,
                        projectName: r.suggestedProjectName,
                        onApprovalRequired: (t) => {
                            f.current && (0, Q.A)(t, "create");
                        },
                        onLinked: () => (0, H.P0)({ text: _.intl.string(C.default.HskzlW) }),
                        onLateFailure: $,
                    });
                    f.current && (l(""), a || (0, Q.A)(t, "create"));
                } catch (t) {
                    f.current ? d(t instanceof Error ? t.message : _.intl.string(C.default.gMWZeG)) : $(t);
                } finally {
                    ((u.current = !1), f.current && c(!1));
                }
            },
            [a, e, n],
        );
    return (0, r.jsxs)("div", {
        className: V.iE,
        children: [
            (0, r.jsxs)("div", {
                className: V.x,
                "aria-hidden": !0,
                children: [
                    (0, r.jsx)("span", { className: V._D }),
                    (0, r.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        children: _.intl.string(C.default.UMRne6),
                    }),
                    (0, r.jsx)("span", { className: V._D }),
                ],
            }),
            (0, r.jsxs)("section", {
                className: V.uW,
                "aria-labelledby": m,
                children: [
                    (0, r.jsxs)("div", {
                        className: V.Zz,
                        children: [
                            (0, r.jsx)(O.LinkIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, r.jsx)(y.D, {
                                id: m,
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: _.intl.string(C.default.pUwtr2),
                            }),
                        ],
                    }),
                    (0, r.jsxs)("form", {
                        className: V.Zd,
                        onSubmit: h,
                        noValidate: !0,
                        children: [
                            (0, r.jsx)("div", {
                                className: V.fQ,
                                children: (0, r.jsx)(T.k, {
                                    "aria-label": _.intl.string(C.default.Ri5Lql),
                                    placeholder: _.intl.string(C.default["ssf0/8"]),
                                    value: n,
                                    onChange: g,
                                    error: i ?? void 0,
                                    maxLength: Y.BX,
                                    disabled: a || o,
                                    fullWidth: !0,
                                }),
                            }),
                            (0, r.jsx)("div", {
                                className: V.H1,
                                children: (0, r.jsx)(U.$, {
                                    type: "submit",
                                    variant: "secondary",
                                    size: "md",
                                    text: _.intl.string(C.default.jIDeOT),
                                    loading: o,
                                    disabled: a || o || "" === n.trim(),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var te = a(443322),
    ta = a(11260),
    tr = a(942393),
    ts = a(322303),
    tn = a(698638),
    tl = a(606128),
    ti = a(584723);
let td = {
    type: "custom",
    start: f.A.colors.TOAST_CRITICAL_BACKGROUND,
    end: f.A.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
function to(t) {
    let e,
        { guildId: a } = t,
        l = (0, n.bG)([d.A], () => d.A.getGuild(a), [a]),
        i = l?.name,
        o = null != l && (0, N.Kt)(l),
        {
            participating: c,
            shared: f,
            fetchState: H,
        } = ((e = (0, w.U)(() => (0, k.cR)(a).filter((t) => S.Ay.isRailProject(t)), [a])),
        {
            participating: e,
            shared: (0, w.U)(() => (0, k.cR)(a).filter((t) => !S.Ay.isRailProject(t)), [a]),
            fetchState: (0, n.bG)([S.Ay], () => S.Ay.getGuildProjectsFetchState(a), [a]),
        }),
        O = c.length > 0 || f.length > 0,
        T = (0, b.A)(),
        U = s.useMemo(() => (o ? [] : (0, te.H)().slice(0, 10)), [o]),
        Z = s.useMemo(
            () =>
                o
                    ? [
                          _.intl.string(C.default["2bnIax"]),
                          _.intl.string(C.default.ZyZGsQ),
                          _.intl.string(C.default["Q/HLxb"]),
                          _.intl.string(C.default["3vpha5"]),
                          _.intl.string(C.default.KXdYXv),
                          _.intl.string(C.default["cFl/cD"]),
                      ]
                    : void 0,
            [o],
        ),
        { canCreate: B, busy: F, promptBoxProps: M, importInput: J, addDroppedFiles: z, copyPrompt: K } = (0, ta.A)(a);
    s.useEffect(() => {
        B && (0, j.pU)();
    }, [B]);
    let X = s.useRef(null),
        { ref: q, columns: Q } = (0, ts.A)(),
        Y = (0, tr.A)(K, X),
        W = O || "success" !== H || !o;
    return (0, r.jsx)("div", {
        className: u()(ti.MY, tl.TU),
        children: (0, r.jsxs)("main", {
            ref: q,
            className: ti.iW,
            children: [
                F || !B
                    ? null
                    : (0, r.jsx)(A.A, {
                          title: _.intl.string(C.default.gy7byi),
                          description: _.intl.string(C.default["dkv/WO"]),
                          icons: tn.ir,
                          onDrop: z,
                      }),
                (0, r.jsx)(m.Ip, {
                    ref: X,
                    className: ti.XG,
                    children: (0, r.jsxs)("div", {
                        className: ti.Qs,
                        children: [
                            (0, r.jsx)(g.h, { color: o ? td : "blue", className: ti.D7, "aria-hidden": !0 }),
                            (0, r.jsx)("div", {
                                className: u()(ti.fi, { [ti.j_]: F }),
                                children: (0, r.jsxs)(h.F, {
                                    component: (0, r.jsx)("div", {
                                        className: ti.wx,
                                        children: o
                                            ? (0, r.jsxs)(r.Fragment, {
                                                  children: [
                                                      (0, r.jsxs)("div", {
                                                          className: ti.pp,
                                                          children: [
                                                              (0, r.jsx)("span", {
                                                                  className: ti.TK,
                                                                  "aria-hidden": !0,
                                                                  children: (0, r.jsx)(p.ClydeIcon, {
                                                                      size: "sm",
                                                                      color: "currentColor",
                                                                  }),
                                                              }),
                                                              (0, r.jsxs)("div", {
                                                                  className: ti.sD,
                                                                  children: [
                                                                      (0, r.jsx)(x.E, {
                                                                          tag: "span",
                                                                          variant: "body-sm/semibold",
                                                                          color: "text-default",
                                                                          children: _.intl.string(C.default["4orqSc"]),
                                                                      }),
                                                                      (0, r.jsx)(v.E, {
                                                                          type: "beta",
                                                                          variant: "secondary",
                                                                      }),
                                                                      null != i
                                                                          ? (0, r.jsxs)(r.Fragment, {
                                                                                children: [
                                                                                    (0, r.jsx)(x.E, {
                                                                                        tag: "span",
                                                                                        variant: "body-sm/normal",
                                                                                        color: "text-muted",
                                                                                        "aria-hidden": !0,
                                                                                        children: "\xb7",
                                                                                    }),
                                                                                    (0, r.jsx)(x.E, {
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
                                                      (0, r.jsx)(y.D, {
                                                          variant: "nitro-md",
                                                          color: "text-default",
                                                          children: _.intl.string(C.default["YTSE/0"]),
                                                      }),
                                                      (0, r.jsx)(x.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          className: ti.eV,
                                                          children: _.intl.string(C.default["92yI82"]),
                                                      }),
                                                  ],
                                              })
                                            : (0, r.jsxs)(r.Fragment, {
                                                  children: [
                                                      (0, r.jsxs)(y.D, {
                                                          variant: "nitro-md",
                                                          color: "text-muted",
                                                          children: [
                                                              _.intl.string(C.default["t5Ls6/"]),
                                                              (0, r.jsx)(x.E, {
                                                                  tag: "span",
                                                                  variant: "nitro-md",
                                                                  color: "text-default",
                                                                  lineClamp: 2,
                                                                  className: ti.L5,
                                                                  children: i,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, r.jsx)(x.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-strong",
                                                          className: ti.h_,
                                                          children: _.intl.string(C.default.pSeyOn),
                                                      }),
                                                  ],
                                              }),
                                    }),
                                    children: [
                                        B
                                            ? (0, r.jsxs)("div", {
                                                  className: ti.DA,
                                                  children: [
                                                      (0, r.jsx)(
                                                          R.A,
                                                          { ...M, variant: "serverHome", examplePrompts: Z },
                                                          o ? "work" : "default",
                                                      ),
                                                      J,
                                                      o
                                                          ? (0, r.jsx)(tt, { guildId: a, disabled: F })
                                                          : (0, r.jsx)(x.E, {
                                                                variant: "footnote/normal",
                                                                color: "text-muted",
                                                                className: ti.C5,
                                                                children: _.intl.string(C.default.hebdhA),
                                                            }),
                                                  ],
                                              })
                                            : null,
                                        null != T
                                            ? (0, r.jsx)("div", {
                                                  className: ti.sc,
                                                  children: (0, r.jsx)(G.A, {
                                                      title: _.intl.string(C.default.CQoo1j),
                                                      action: (0, r.jsx)(E.D, { noteId: T.id }),
                                                      children: (0, r.jsx)(E.x, { note: T }, T.id),
                                                  }),
                                              })
                                            : null,
                                        W
                                            ? (0, r.jsxs)("div", {
                                                  className: ti.Au,
                                                  children: [
                                                      O
                                                          ? (0, r.jsx)(
                                                                L.A,
                                                                { guildId: a, participating: c, shared: f, columns: Q },
                                                                a,
                                                            )
                                                          : "success" !== H
                                                            ? (0, r.jsx)(D.A, {
                                                                  failed: "error" === H,
                                                                  onRetry: () => (0, P.EY)(a),
                                                              })
                                                            : null,
                                                      o
                                                          ? null
                                                          : (0, r.jsxs)(r.Fragment, {
                                                                children: [
                                                                    O || "success" !== H
                                                                        ? (0, r.jsx)("div", {
                                                                              className: ti.yF,
                                                                              "aria-hidden": !0,
                                                                          })
                                                                        : null,
                                                                    (0, r.jsx)(G.A, {
                                                                        projectHeader: !0,
                                                                        title: _.intl.string(C.default.sJEboV),
                                                                        children: (0, r.jsx)(I.A, {
                                                                            isHome: !0,
                                                                            inspirations: U,
                                                                            onCopyPrompt: B ? Y : void 0,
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
var tc = a(652215);
function tu(t) {
    let { guildId: e, projectId: a } = t,
        c = (0, n.yK)([i.Ay], () => i.Ay.getSelfMember(e)?.roles ?? [], [e]),
        u = (0, n.bG)(
            [d.A, o.A],
            () => {
                let t = d.A.getGuild(e);
                return null != t && o.A.can(tc.xBc.MANAGE_GUILD, t);
            },
            [e],
        ),
        f = a ?? null;
    return (
        s.useEffect(() => {
            (0, P.EY)(e);
        }, [e, c, u]),
        s.useEffect(() => {
            (0, P.dm)(e, null);
        }, [e, f]),
        s.useEffect(() => {
            null != f && (0, l.bG)({ pathname: (0, k.z$)(f), state: { conjureEntryPoint: "deep_link" } });
        }, [f]),
        (0, r.jsx)(to, { guildId: e })
    );
}
