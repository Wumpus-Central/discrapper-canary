(n.r(t), n.d(t, { default: () => eu }));
var l = n(477900),
    r = n(582128),
    s = n(855986),
    a = n(976860),
    i = n(696451),
    d = n(71393),
    c = n(576705),
    o = n(503698),
    u = n.n(o),
    m = n(646514),
    f = n(95362),
    h = n(315629),
    x = n(707554),
    g = n(111159),
    j = n(834730),
    p = n(805251),
    v = n(534514),
    A = n(65593),
    y = n(560652),
    N = n(281635),
    C = n(661470),
    b = n(233470),
    E = n(125372),
    w = n(215380),
    P = n(146587),
    R = n(631631),
    D = n(186209),
    k = n(644220),
    _ = n(230580),
    I = n(984405),
    S = n(703390),
    L = n(655819),
    G = n(858899),
    H = n(173936),
    O = n(95477),
    T = n(43990),
    U = n(73153),
    M = n(596556),
    Z = n(664619),
    F = n(722701),
    J = n(962998),
    z = n(865430),
    B = n(868193),
    K = n(738604),
    W = n(639519),
    Q = n(381991),
    V = n(693472),
    Y = n(373540),
    q = n(552567);
function X(e) {
    (0, z.z)({ showPublishBlocked: Y.A, showError: (e) => (0, G.P0)({ text: e, variant: "critical" }) }, e);
}
function $(e) {
    let { guildId: t, disabled: n = !1 } = e,
        [s, a] = r.useState(""),
        [i, d] = r.useState(null),
        [c, o] = r.useState(!1),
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
                ((u.current = !0), o(!0), d(null));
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
                            throw Error((0, W.mG)(e));
                        }
                        let d = { opened: !1 };
                        try {
                            var c;
                            let e, r;
                            function o() {
                                d.opened || null == F.A.getPublishApprovalUrl(t) || ((d.opened = !0), s?.(t));
                            }
                            ((0, M.ensureConnection)(t),
                                await ((c = t),
                                (r = M.Ay.getConnState(c)),
                                "open" === r
                                    ? Promise.resolve()
                                    : "closed" === r || "failed" === r
                                      ? Promise.reject(Error(P.intl.string(w.default.dHvDZJ)))
                                      : new Promise((e, t) => {
                                            let n = setTimeout(() => {
                                                (r(), t(Error(P.intl.string(w.default.dHvDZJ))));
                                            }, 15e3);
                                            function l() {
                                                let n = M.Ay.getConnState(c);
                                                "open" === n
                                                    ? (r(), e())
                                                    : ("closed" === n || "failed" === n) &&
                                                      (r(), t(Error(P.intl.string(w.default.dHvDZJ))));
                                            }
                                            function r() {
                                                (clearTimeout(n), M.Ay.removeChangeListener(l));
                                            }
                                            M.Ay.addChangeListener(l);
                                        })),
                                F.A.addChangeListener(o));
                            try {
                                e = await (0, J.TV)(t, "vibeyard_link", { externalAppName: l }, { adds: !0 });
                            } finally {
                                F.A.removeChangeListener(o);
                            }
                            if (!0 !== e.ok) throw new z.M((0, B.A)(e));
                            return (
                                a?.(),
                                U.h.dispatch({
                                    type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                    projectId: t,
                                    pending: !0,
                                }),
                                !(async function (e, t, n) {
                                    try {
                                        try {
                                            await (0, Z.tZ)(e, { isPreview: !1 });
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
                            let e = n instanceof Error ? n.message : P.intl.string(w.default.gMWZeG);
                            if (!d.opened) {
                                try {
                                    await (0, b.xx)(t);
                                } catch {}
                                throw n instanceof Error ? n : Error(e);
                            }
                            return (
                                U.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: t, message: e }),
                                i?.(n),
                                { projectId: t, openedOnApproval: !0 }
                            );
                        }
                    })({
                        guildId: t,
                        externalAppName: l.normalizedInput,
                        projectName: l.suggestedProjectName,
                        onApprovalRequired: (e) => {
                            m.current && (0, Q.A)(e, "create");
                        },
                        onLinked: () => (0, G.P0)({ text: P.intl.string(w.default.HskzlW) }),
                        onLateFailure: X,
                    });
                    m.current && (a(""), n || (0, Q.A)(e, "create"));
                } catch (e) {
                    m.current ? d(e instanceof Error ? e.message : P.intl.string(w.default.gMWZeG)) : X(e);
                } finally {
                    ((u.current = !1), m.current && o(!1));
                }
            },
            [n, t, s],
        );
    return (0, l.jsxs)("div", {
        className: q.iE,
        children: [
            (0, l.jsxs)("div", {
                className: q.x,
                "aria-hidden": !0,
                children: [
                    (0, l.jsx)("span", { className: q._D }),
                    (0, l.jsx)(j.E, {
                        tag: "span",
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        children: P.intl.string(w.default.UMRne6),
                    }),
                    (0, l.jsx)("span", { className: q._D }),
                ],
            }),
            (0, l.jsxs)("section", {
                className: q.uW,
                "aria-labelledby": f,
                children: [
                    (0, l.jsxs)("div", {
                        className: q.Zz,
                        children: [
                            (0, l.jsx)(H.LinkIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, l.jsx)(v.D, {
                                id: f,
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: P.intl.string(w.default.pUwtr2),
                            }),
                        ],
                    }),
                    (0, l.jsxs)("form", {
                        className: q.Zd,
                        onSubmit: x,
                        noValidate: !0,
                        children: [
                            (0, l.jsx)("div", {
                                className: q.fQ,
                                children: (0, l.jsx)(O.k, {
                                    "aria-label": P.intl.string(w.default.Ri5Lql),
                                    placeholder: P.intl.string(w.default["ssf0/8"]),
                                    value: s,
                                    onChange: h,
                                    error: i ?? void 0,
                                    maxLength: V.BX,
                                    disabled: n || c,
                                    fullWidth: !0,
                                }),
                            }),
                            (0, l.jsx)("div", {
                                className: q.H1,
                                children: (0, l.jsx)(T.$, {
                                    type: "submit",
                                    variant: "secondary",
                                    size: "md",
                                    text: P.intl.string(w.default.jIDeOT),
                                    loading: c,
                                    disabled: n || c || "" === s.trim(),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var ee = n(752289),
    et = n(159925),
    en = n(942393),
    el = n(322303),
    er = n(698638),
    es = n(606128),
    ea = n(584723);
let ei = {
    type: "custom",
    start: m.A.colors.TOAST_CRITICAL_BACKGROUND,
    end: m.A.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
function ed(e) {
    let { guildId: t } = e,
        n = (0, s.bG)([d.A], () => d.A.getGuild(t), [t]),
        a = n?.name,
        i = null != n && (0, E.Kt)(n),
        { participating: c, shared: o, fetchState: m } = (0, R.A)(t),
        G = c.length > 0 || o.length > 0,
        H = (0, N.A)(),
        O = r.useMemo(() => (i ? [] : (0, ee.H)().slice(0, 10)), [i]),
        T = r.useMemo(
            () =>
                i
                    ? [
                          P.intl.string(w.default["2bnIax"]),
                          P.intl.string(w.default.ZyZGsQ),
                          P.intl.string(w.default["Q/HLxb"]),
                          P.intl.string(w.default["3vpha5"]),
                          P.intl.string(w.default.KXdYXv),
                          P.intl.string(w.default["cFl/cD"]),
                      ]
                    : void 0,
            [i],
        ),
        { canCreate: U, busy: M, promptBoxProps: Z, importInput: F, addDroppedFiles: J, copyPrompt: z } = (0, et.A)(t);
    r.useEffect(() => {
        U && (0, y.pU)();
    }, [U]);
    let B = r.useRef(null),
        { ref: K, columns: W } = (0, el.A)(),
        Q = (0, en.A)(z, B),
        V = G || "success" !== m || !i;
    return (0, l.jsx)("div", {
        className: u()(ea.MY, es.TU),
        children: (0, l.jsxs)("main", {
            className: ea.iW,
            children: [
                M || !U
                    ? null
                    : (0, l.jsx)(A.A, {
                          title: P.intl.string(w.default.gy7byi),
                          description: P.intl.string(w.default["dkv/WO"]),
                          icons: er.ir,
                          onDrop: J,
                      }),
                (0, l.jsx)(f.Ip, {
                    ref: B,
                    className: ea.XG,
                    children: (0, l.jsxs)("div", {
                        className: ea.Qs,
                        children: [
                            (0, l.jsx)(h.h, { color: i ? ei : "blue", className: ea.D7, "aria-hidden": !0 }),
                            (0, l.jsx)("div", {
                                ref: K,
                                className: u()(ea.fi, { [ea.j_]: M }),
                                children: (0, l.jsxs)(x.F, {
                                    component: (0, l.jsx)("div", {
                                        className: u()(ea.wx, { [ea.Tx]: i }),
                                        children: i
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsxs)("div", {
                                                          className: ea.pp,
                                                          children: [
                                                              (0, l.jsx)("span", {
                                                                  className: ea.TK,
                                                                  "aria-hidden": !0,
                                                                  children: (0, l.jsx)(g.ClydeIcon, {
                                                                      size: "sm",
                                                                      color: "currentColor",
                                                                  }),
                                                              }),
                                                              (0, l.jsxs)("div", {
                                                                  className: ea.sD,
                                                                  children: [
                                                                      (0, l.jsx)(j.E, {
                                                                          tag: "span",
                                                                          variant: "body-sm/semibold",
                                                                          color: "text-default",
                                                                          children: P.intl.string(w.default["4orqSc"]),
                                                                      }),
                                                                      (0, l.jsx)(p.E, {
                                                                          type: "beta",
                                                                          variant: "secondary",
                                                                      }),
                                                                      null != a
                                                                          ? (0, l.jsxs)(l.Fragment, {
                                                                                children: [
                                                                                    (0, l.jsx)(j.E, {
                                                                                        tag: "span",
                                                                                        variant: "body-sm/normal",
                                                                                        color: "text-muted",
                                                                                        "aria-hidden": !0,
                                                                                        children: "\xb7",
                                                                                    }),
                                                                                    (0, l.jsx)(j.E, {
                                                                                        tag: "span",
                                                                                        variant: "body-sm/medium",
                                                                                        color: "text-muted",
                                                                                        lineClamp: 1,
                                                                                        children: a,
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
                                                      (0, l.jsx)(j.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          className: ea.eV,
                                                          children: P.intl.string(w.default["92yI82"]),
                                                      }),
                                                  ],
                                              })
                                            : (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsxs)(v.D, {
                                                          variant: "display-sm",
                                                          color: "text-subtle",
                                                          className: ea.ZY,
                                                          children: [
                                                              P.intl.string(w.default["t5Ls6/"]),
                                                              (0, l.jsx)(j.E, {
                                                                  tag: "span",
                                                                  variant: "display-sm",
                                                                  color: "text-default",
                                                                  lineClamp: 2,
                                                                  className: ea.L5,
                                                                  children: a,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, l.jsx)(j.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-subtle",
                                                          className: ea.h_,
                                                          children: P.intl.string(w.default.pSeyOn),
                                                      }),
                                                  ],
                                              }),
                                    }),
                                    children: [
                                        U
                                            ? (0, l.jsxs)("div", {
                                                  className: ea.DA,
                                                  children: [
                                                      (0, l.jsx)(
                                                          _.A,
                                                          {
                                                              ...Z,
                                                              variant: "serverHome",
                                                              examplePrompts: T,
                                                              targetPicker:
                                                                  null != n
                                                                      ? (0, l.jsx)(I.A, { target: t, guilds: [n] })
                                                                      : void 0,
                                                          },
                                                          i ? "work" : "default",
                                                      ),
                                                      F,
                                                      i
                                                          ? (0, l.jsx)($, { guildId: t, disabled: M })
                                                          : (0, l.jsx)(j.E, {
                                                                variant: "footnote/normal",
                                                                color: "text-muted",
                                                                className: ea.C5,
                                                                children: P.intl.string(w.default.hebdhA),
                                                            }),
                                                  ],
                                              })
                                            : null,
                                        null != H
                                            ? (0, l.jsx)("div", {
                                                  className: ea.sc,
                                                  children: (0, l.jsx)(L.A, {
                                                      title: P.intl.string(w.default.CQoo1j),
                                                      action: (0, l.jsx)(C.D, { noteId: H.id }),
                                                      children: (0, l.jsx)(C.x, { note: H }, H.id),
                                                  }),
                                              })
                                            : null,
                                        V
                                            ? (0, l.jsxs)("div", {
                                                  className: ea.Au,
                                                  children: [
                                                      G
                                                          ? (0, l.jsx)(
                                                                S.A,
                                                                { guildId: t, participating: c, shared: o, columns: W },
                                                                t,
                                                            )
                                                          : "success" !== m
                                                            ? (0, l.jsx)(k.A, {
                                                                  failed: "error" === m,
                                                                  onRetry: () => (0, b.EY)(t),
                                                              })
                                                            : null,
                                                      i
                                                          ? null
                                                          : (0, l.jsxs)(l.Fragment, {
                                                                children: [
                                                                    G || "success" !== m
                                                                        ? (0, l.jsx)("div", {
                                                                              className: ea.yF,
                                                                              "aria-hidden": !0,
                                                                          })
                                                                        : null,
                                                                    (0, l.jsx)(L.A, {
                                                                        projectHeader: !0,
                                                                        title: P.intl.string(w.default.sJEboV),
                                                                        children: (0, l.jsx)(D.A, {
                                                                            isHome: !0,
                                                                            inspirations: O,
                                                                            onCopyPrompt: U ? Q : void 0,
                                                                            columns: W,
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
var ec = n(313537),
    eo = n(652215);
function eu(e) {
    let { guildId: t, projectId: n } = e,
        o = (0, s.yK)([i.Ay], () => i.Ay.getSelfMember(t)?.roles ?? [], [t]),
        u = (0, s.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(t);
                return null != e && c.A.can(eo.xBc.MANAGE_GUILD, e);
            },
            [t],
        ),
        m = n ?? null;
    return (
        r.useEffect(() => {
            (0, b.EY)(t);
        }, [t, o, u]),
        r.useEffect(() => {
            (0, b.dm)(t, null);
        }, [t, m]),
        r.useEffect(() => {
            null != m && (0, a.bG)({ pathname: (0, ec.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, l.jsx)(ed, { guildId: t })
    );
}
