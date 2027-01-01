(n.r(t), n.d(t, { default: () => em }));
var l = n(477900),
    r = n(582128),
    s = n(855986),
    a = n(976860),
    i = n(696451),
    d = n(71393),
    o = n(576705),
    c = n(503698),
    u = n.n(c),
    m = n(646514),
    f = n(95362),
    h = n(315629),
    x = n(707554),
    g = n(111159),
    p = n(834730),
    j = n(805251),
    v = n(534514),
    A = n(65593),
    y = n(560652),
    N = n(281635),
    C = n(661470),
    b = n(233470),
    E = n(125372),
    w = n(215380),
    P = n(146587),
    R = n(260498),
    D = n(313537),
    k = n(281091),
    I = n(830727),
    _ = n(644220),
    S = n(522493),
    L = n(984405),
    G = n(703390),
    O = n(655819),
    T = n(858899),
    U = n(173936),
    H = n(95477),
    M = n(43990),
    Z = n(73153),
    z = n(596556),
    J = n(664619),
    B = n(722701),
    F = n(962998),
    K = n(865430),
    W = n(868193),
    Q = n(738604),
    Y = n(639519),
    q = n(381991),
    V = n(693472),
    X = n(373540),
    $ = n(552567);
function ee(e) {
    (0, K.z)({ showPublishBlocked: X.A, showError: (e) => (0, T.P0)({ text: e, variant: "critical" }) }, e);
}
function et(e) {
    let { guildId: t, disabled: n = !1 } = e,
        [s, a] = r.useState(""),
        [i, d] = r.useState(null),
        [o, c] = r.useState(!1),
        u = r.useRef(!1),
        m = r.useRef(!1),
        f = r.useId();
    r.useEffect(
        () => (
            (m.current = !0),
            () => {
                m.current = !1;
            }
        ),
        [],
    );
    let h = r.useCallback((e) => {
            (a(e), d(null));
        }, []),
        x = r.useCallback(
            async (e) => {
                if ((e.preventDefault(), n || u.current)) return;
                let l = (0, V.ee)(s);
                if (!l.ok) return void d((0, V.ke)(l.reason));
                ((u.current = !0), c(!0), d(null));
                try {
                    let { projectId: e, openedOnApproval: n } = await (async function (e) {
                        let t,
                            {
                                guildId: n,
                                externalAppName: l,
                                projectName: r,
                                onApprovalRequired: s,
                                onLinked: a,
                                onLateFailure: i,
                            } = e;
                        try {
                            t = await (0, b.gA)({ guild_id: n, name: r });
                        } catch (e) {
                            throw Error((0, Y.mG)(e));
                        }
                        let d = { opened: !1 };
                        try {
                            var o;
                            let e, r;
                            function c() {
                                d.opened || null == B.A.getPublishApprovalUrl(t) || ((d.opened = !0), s?.(t));
                            }
                            ((0, z.ensureConnection)(t),
                                await ((o = t),
                                (r = z.Ay.getConnState(o)),
                                "open" === r
                                    ? Promise.resolve()
                                    : "closed" === r || "failed" === r
                                      ? Promise.reject(Error(P.intl.string(w.default.dHvDZJ)))
                                      : new Promise((e, t) => {
                                            let n = setTimeout(() => {
                                                (r(), t(Error(P.intl.string(w.default.dHvDZJ))));
                                            }, 15e3);
                                            function l() {
                                                let n = z.Ay.getConnState(o);
                                                "open" === n
                                                    ? (r(), e())
                                                    : ("closed" === n || "failed" === n) &&
                                                      (r(), t(Error(P.intl.string(w.default.dHvDZJ))));
                                            }
                                            function r() {
                                                (clearTimeout(n), z.Ay.removeChangeListener(l));
                                            }
                                            z.Ay.addChangeListener(l);
                                        })),
                                B.A.addChangeListener(c));
                            try {
                                e = await (0, F.TV)(t, "vibeyard_link", { externalAppName: l }, { adds: !0 });
                            } finally {
                                B.A.removeChangeListener(c);
                            }
                            if (!0 !== e.ok) throw new K.M((0, W.A)(e));
                            return (
                                a?.(),
                                Z.h.dispatch({
                                    type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                    projectId: t,
                                    pending: !0,
                                }),
                                !(async function (e, t, n) {
                                    try {
                                        try {
                                            await (0, J.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        n || (await (0, Q.T3)(e, t));
                                    } catch {
                                    } finally {
                                        Z.h.dispatch({
                                            type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                            projectId: e,
                                            pending: !1,
                                        });
                                    }
                                })(t, n, !0 === e.channel_skipped),
                                { projectId: t, openedOnApproval: d.opened }
                            );
                        } catch (n) {
                            let e = n instanceof Error ? n.message : P.intl.string(w.default.gMWZeG);
                            if (!d.opened) {
                                try {
                                    await (0, b.xx)(t);
                                } catch {}
                                throw n instanceof Error ? n : Error(e);
                            }
                            return (
                                Z.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: t, message: e }),
                                i?.(n),
                                { projectId: t, openedOnApproval: !0 }
                            );
                        }
                    })({
                        guildId: t,
                        externalAppName: l.normalizedInput,
                        projectName: l.suggestedProjectName,
                        onApprovalRequired: (e) => {
                            m.current && (0, q.A)(e, "create");
                        },
                        onLinked: () => (0, T.P0)({ text: P.intl.string(w.default.HskzlW) }),
                        onLateFailure: ee,
                    });
                    m.current && (a(""), n || (0, q.A)(e, "create"));
                } catch (e) {
                    m.current ? d(e instanceof Error ? e.message : P.intl.string(w.default.gMWZeG)) : ee(e);
                } finally {
                    ((u.current = !1), m.current && c(!1));
                }
            },
            [n, t, s],
        );
    return (0, l.jsxs)("div", {
        className: $.iE,
        children: [
            (0, l.jsxs)("div", {
                className: $.x,
                "aria-hidden": !0,
                children: [
                    (0, l.jsx)("span", { className: $._D }),
                    (0, l.jsx)(p.E, {
                        tag: "span",
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        children: P.intl.string(w.default.UMRne6),
                    }),
                    (0, l.jsx)("span", { className: $._D }),
                ],
            }),
            (0, l.jsxs)("section", {
                className: $.uW,
                "aria-labelledby": f,
                children: [
                    (0, l.jsxs)("div", {
                        className: $.Zz,
                        children: [
                            (0, l.jsx)(U.LinkIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, l.jsx)(v.D, {
                                id: f,
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: P.intl.string(w.default.pUwtr2),
                            }),
                        ],
                    }),
                    (0, l.jsxs)("form", {
                        className: $.Zd,
                        onSubmit: x,
                        noValidate: !0,
                        children: [
                            (0, l.jsx)("div", {
                                className: $.fQ,
                                children: (0, l.jsx)(H.k, {
                                    "aria-label": P.intl.string(w.default.Ri5Lql),
                                    placeholder: P.intl.string(w.default["ssf0/8"]),
                                    value: s,
                                    onChange: h,
                                    error: i ?? void 0,
                                    maxLength: V.BX,
                                    disabled: n || o,
                                    fullWidth: !0,
                                }),
                            }),
                            (0, l.jsx)("div", {
                                className: $.H1,
                                children: (0, l.jsx)(M.$, {
                                    type: "submit",
                                    variant: "secondary",
                                    size: "md",
                                    text: P.intl.string(w.default.jIDeOT),
                                    loading: o,
                                    disabled: n || o || "" === s.trim(),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var en = n(617358),
    el = n(734239),
    er = n(942393),
    es = n(322303),
    ea = n(698638),
    ei = n(606128),
    ed = n(584723);
let eo = {
    type: "custom",
    start: m.A.colors.TOAST_CRITICAL_BACKGROUND,
    end: m.A.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
function ec(e) {
    let t,
        { guildId: n } = e,
        a = (0, s.bG)([d.A], () => d.A.getGuild(n), [n]),
        i = a?.name,
        o = null != a && (0, E.Kt)(a),
        {
            participating: c,
            shared: m,
            fetchState: T,
        } = ((t = (0, k.U)(() => (0, D.cR)(n).filter((e) => R.Ay.isRailProject(e)), [n])),
        {
            participating: t,
            shared: (0, k.U)(() => (0, D.cR)(n).filter((e) => !R.Ay.isRailProject(e)), [n]),
            fetchState: (0, s.bG)([R.Ay], () => R.Ay.getGuildProjectsFetchState(n), [n]),
        }),
        U = c.length > 0 || m.length > 0,
        H = (0, N.A)(),
        M = r.useMemo(() => (o ? [] : (0, en.$)({ includeServerOnly: !0 })), [o]),
        Z = r.useMemo(
            () =>
                o
                    ? [
                          P.intl.string(w.default["2bnIax"]),
                          P.intl.string(w.default.ZyZGsQ),
                          P.intl.string(w.default["Q/HLxb"]),
                          P.intl.string(w.default["3vpha5"]),
                          P.intl.string(w.default.KXdYXv),
                          P.intl.string(w.default["cFl/cD"]),
                      ]
                    : void 0,
            [o],
        ),
        { canCreate: z, busy: J, promptBoxProps: B, importInput: F, addDroppedFiles: K, copyPrompt: W } = (0, el.A)(n);
    r.useEffect(() => {
        z && (0, y.pU)();
    }, [z]);
    let Q = r.useRef(null),
        { ref: Y, columns: q } = (0, es.A)(),
        V = (0, er.A)(W, Q),
        X = U || "success" !== T || !o;
    return (0, l.jsx)("div", {
        className: u()(ed.MY, ei.TU),
        children: (0, l.jsxs)("main", {
            ref: Y,
            className: ed.iW,
            children: [
                J || !z
                    ? null
                    : (0, l.jsx)(A.A, {
                          title: P.intl.string(w.default.gy7byi),
                          description: P.intl.string(w.default["dkv/WO"]),
                          icons: ea.ir,
                          onDrop: K,
                      }),
                (0, l.jsx)(f.Ip, {
                    ref: Q,
                    className: ed.XG,
                    children: (0, l.jsxs)("div", {
                        className: ed.Qs,
                        children: [
                            (0, l.jsx)(h.h, { color: o ? eo : "blue", className: ed.D7, "aria-hidden": !0 }),
                            (0, l.jsx)("div", {
                                className: u()(ed.fi, { [ed.j_]: J }),
                                children: (0, l.jsxs)(x.F, {
                                    component: (0, l.jsx)("div", {
                                        className: u()(ed.wx, { [ed.Tx]: o }),
                                        children: o
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsxs)("div", {
                                                          className: ed.pp,
                                                          children: [
                                                              (0, l.jsx)("span", {
                                                                  className: ed.TK,
                                                                  "aria-hidden": !0,
                                                                  children: (0, l.jsx)(g.ClydeIcon, {
                                                                      size: "sm",
                                                                      color: "currentColor",
                                                                  }),
                                                              }),
                                                              (0, l.jsxs)("div", {
                                                                  className: ed.sD,
                                                                  children: [
                                                                      (0, l.jsx)(p.E, {
                                                                          tag: "span",
                                                                          variant: "body-sm/semibold",
                                                                          color: "text-default",
                                                                          children: P.intl.string(w.default["4orqSc"]),
                                                                      }),
                                                                      (0, l.jsx)(j.E, {
                                                                          type: "beta",
                                                                          variant: "secondary",
                                                                      }),
                                                                      null != i
                                                                          ? (0, l.jsxs)(l.Fragment, {
                                                                                children: [
                                                                                    (0, l.jsx)(p.E, {
                                                                                        tag: "span",
                                                                                        variant: "body-sm/normal",
                                                                                        color: "text-muted",
                                                                                        "aria-hidden": !0,
                                                                                        children: "\xb7",
                                                                                    }),
                                                                                    (0, l.jsx)(p.E, {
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
                                                          variant: "display-sm",
                                                          color: "text-default",
                                                          children: P.intl.string(w.default["YTSE/0"]),
                                                      }),
                                                      (0, l.jsx)(p.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          className: ed.eV,
                                                          children: P.intl.string(w.default["92yI82"]),
                                                      }),
                                                  ],
                                              })
                                            : (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsxs)(v.D, {
                                                          variant: "display-sm",
                                                          color: "text-subtle",
                                                          className: ed.ZY,
                                                          children: [
                                                              P.intl.string(w.default["t5Ls6/"]),
                                                              (0, l.jsx)(p.E, {
                                                                  tag: "span",
                                                                  variant: "display-sm",
                                                                  color: "text-default",
                                                                  lineClamp: 1,
                                                                  className: ed.L5,
                                                                  children: i,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, l.jsx)(p.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-strong",
                                                          className: ed.fd,
                                                          children: P.intl.string(w.default.pSeyOn),
                                                      }),
                                                  ],
                                              }),
                                    }),
                                    children: [
                                        z
                                            ? (0, l.jsxs)("div", {
                                                  className: ed.DA,
                                                  children: [
                                                      (0, l.jsx)(
                                                          S.A,
                                                          {
                                                              ...B,
                                                              variant: "serverHome",
                                                              examplePrompts: Z,
                                                              targetPicker:
                                                                  null != a
                                                                      ? (0, l.jsx)(L.A, { target: n, guilds: [a] })
                                                                      : void 0,
                                                          },
                                                          o ? "work" : "default",
                                                      ),
                                                      F,
                                                      o
                                                          ? (0, l.jsx)(et, { guildId: n, disabled: J })
                                                          : (0, l.jsx)(p.E, {
                                                                variant: "footnote/normal",
                                                                color: "text-muted",
                                                                className: ed.C5,
                                                                children: P.intl.string(w.default.hebdhA),
                                                            }),
                                                  ],
                                              })
                                            : null,
                                        null != H
                                            ? (0, l.jsx)("div", {
                                                  className: ed.sc,
                                                  children: (0, l.jsx)(O.A, {
                                                      title: P.intl.string(w.default.CQoo1j),
                                                      action: (0, l.jsx)(C.D, { noteId: H.id }),
                                                      children: (0, l.jsx)(C.x, { note: H }, H.id),
                                                  }),
                                              })
                                            : null,
                                        X
                                            ? (0, l.jsxs)("div", {
                                                  className: ed.Au,
                                                  children: [
                                                      U
                                                          ? (0, l.jsx)(
                                                                G.A,
                                                                { guildId: n, participating: c, shared: m, columns: q },
                                                                n,
                                                            )
                                                          : "success" !== T
                                                            ? (0, l.jsx)(_.A, {
                                                                  failed: "error" === T,
                                                                  onRetry: () => (0, b.EY)(n),
                                                              })
                                                            : null,
                                                      o
                                                          ? null
                                                          : (0, l.jsx)(I.N, {
                                                                rows: M,
                                                                onCopyPrompt: z ? V : void 0,
                                                                columns: q,
                                                                educationPosition: U ? "top" : "between",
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
var eu = n(652215);
function em(e) {
    let { guildId: t, projectId: n } = e,
        c = (0, s.yK)([i.Ay], () => i.Ay.getSelfMember(t)?.roles ?? [], [t]),
        u = (0, s.bG)(
            [d.A, o.A],
            () => {
                let e = d.A.getGuild(t);
                return null != e && o.A.can(eu.xBc.MANAGE_GUILD, e);
            },
            [t],
        ),
        m = n ?? null;
    return (
        r.useEffect(() => {
            (0, b.EY)(t);
        }, [t, c, u]),
        r.useEffect(() => {
            (0, b.dm)(t, null);
        }, [t, m]),
        r.useEffect(() => {
            null != m && (0, a.bG)({ pathname: (0, D.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, l.jsx)(ec, { guildId: t })
    );
}
