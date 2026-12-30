(s.r(t), s.d(t, { default: () => eu }));
var n = s(477900),
    r = s(582128),
    l = s(855986),
    a = s(976860),
    i = s(696451),
    d = s(71393),
    c = s(576705),
    o = s(503698),
    u = s.n(o),
    f = s(646514),
    m = s(95362),
    x = s(315629),
    h = s(707554),
    g = s(111159),
    p = s(834730),
    j = s(805251),
    v = s(534514),
    A = s(65593),
    y = s(560652),
    b = s(281635),
    N = s(661470),
    C = s(233470),
    E = s(125372),
    w = s(215380),
    P = s(146587),
    R = s(631631),
    D = s(186209),
    k = s(644220),
    _ = s(230580),
    I = s(984405),
    S = s(703390),
    L = s(655819),
    G = s(858899),
    H = s(173936),
    O = s(95477),
    T = s(43990),
    U = s(73153),
    M = s(596556),
    Z = s(664619),
    F = s(722701),
    J = s(962998),
    z = s(865430),
    B = s(868193),
    K = s(738604),
    W = s(639519),
    Q = s(381991),
    V = s(693472),
    Y = s(373540),
    q = s(552567);
function X(e) {
    (0, z.z)({ showPublishBlocked: Y.A, showError: (e) => (0, G.P0)({ text: e, variant: "critical" }) }, e);
}
function $(e) {
    let { guildId: t, disabled: s = !1 } = e,
        [l, a] = r.useState(""),
        [i, d] = r.useState(null),
        [c, o] = r.useState(!1),
        u = r.useRef(!1),
        f = r.useRef(!1),
        m = r.useId();
    r.useEffect(
        () => (
            (f.current = !0),
            () => {
                f.current = !1;
            }
        ),
        [],
    );
    let x = r.useCallback((e) => {
            (a(e), d(null));
        }, []),
        h = r.useCallback(
            async (e) => {
                if ((e.preventDefault(), s || u.current)) return;
                let n = (0, V.ee)(l);
                if (!n.ok) return void d((0, V.ke)(n.reason));
                ((u.current = !0), o(!0), d(null));
                try {
                    let { projectId: e, openedOnApproval: s } = await (async function (e) {
                        let t,
                            {
                                guildId: s,
                                externalAppName: n,
                                projectName: r,
                                onApprovalRequired: l,
                                onLinked: a,
                                onLateFailure: i,
                            } = e;
                        try {
                            t = await (0, C.gA)({ guild_id: s, name: r });
                        } catch (e) {
                            throw Error((0, W.mG)(e));
                        }
                        let d = { opened: !1 };
                        try {
                            var c;
                            let e, r;
                            function o() {
                                d.opened || null == F.A.getPublishApprovalUrl(t) || ((d.opened = !0), l?.(t));
                            }
                            ((0, M.ensureConnection)(t),
                                await ((c = t),
                                (r = M.Ay.getConnState(c)),
                                "open" === r
                                    ? Promise.resolve()
                                    : "closed" === r || "failed" === r
                                      ? Promise.reject(Error(P.intl.string(w.default.dHvDZJ)))
                                      : new Promise((e, t) => {
                                            let s = setTimeout(() => {
                                                (r(), t(Error(P.intl.string(w.default.dHvDZJ))));
                                            }, 15e3);
                                            function n() {
                                                let s = M.Ay.getConnState(c);
                                                "open" === s
                                                    ? (r(), e())
                                                    : ("closed" === s || "failed" === s) &&
                                                      (r(), t(Error(P.intl.string(w.default.dHvDZJ))));
                                            }
                                            function r() {
                                                (clearTimeout(s), M.Ay.removeChangeListener(n));
                                            }
                                            M.Ay.addChangeListener(n);
                                        })),
                                F.A.addChangeListener(o));
                            try {
                                e = await (0, J.TV)(t, "vibeyard_link", { externalAppName: n }, { adds: !0 });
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
                                !(async function (e, t, s) {
                                    try {
                                        try {
                                            await (0, Z.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        s || (await (0, K.T3)(e, t));
                                    } catch {
                                    } finally {
                                        U.h.dispatch({
                                            type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                                            projectId: e,
                                            pending: !1,
                                        });
                                    }
                                })(t, s, !0 === e.channel_skipped),
                                { projectId: t, openedOnApproval: d.opened }
                            );
                        } catch (s) {
                            let e = s instanceof Error ? s.message : P.intl.string(w.default.gMWZeG);
                            if (!d.opened) {
                                try {
                                    await (0, C.xx)(t);
                                } catch {}
                                throw s instanceof Error ? s : Error(e);
                            }
                            return (
                                U.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: t, message: e }),
                                i?.(s),
                                { projectId: t, openedOnApproval: !0 }
                            );
                        }
                    })({
                        guildId: t,
                        externalAppName: n.normalizedInput,
                        projectName: n.suggestedProjectName,
                        onApprovalRequired: (e) => {
                            f.current && (0, Q.A)(e, "create");
                        },
                        onLinked: () => (0, G.P0)({ text: P.intl.string(w.default.HskzlW) }),
                        onLateFailure: X,
                    });
                    f.current && (a(""), s || (0, Q.A)(e, "create"));
                } catch (e) {
                    f.current ? d(e instanceof Error ? e.message : P.intl.string(w.default.gMWZeG)) : X(e);
                } finally {
                    ((u.current = !1), f.current && o(!1));
                }
            },
            [s, t, l],
        );
    return (0, n.jsxs)("div", {
        className: q.iE,
        children: [
            (0, n.jsxs)("div", {
                className: q.x,
                "aria-hidden": !0,
                children: [
                    (0, n.jsx)("span", { className: q._D }),
                    (0, n.jsx)(p.E, {
                        tag: "span",
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        children: P.intl.string(w.default.UMRne6),
                    }),
                    (0, n.jsx)("span", { className: q._D }),
                ],
            }),
            (0, n.jsxs)("section", {
                className: q.uW,
                "aria-labelledby": m,
                children: [
                    (0, n.jsxs)("div", {
                        className: q.Zz,
                        children: [
                            (0, n.jsx)(H.LinkIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, n.jsx)(v.D, {
                                id: m,
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: P.intl.string(w.default.pUwtr2),
                            }),
                        ],
                    }),
                    (0, n.jsxs)("form", {
                        className: q.Zd,
                        onSubmit: h,
                        noValidate: !0,
                        children: [
                            (0, n.jsx)("div", {
                                className: q.fQ,
                                children: (0, n.jsx)(O.k, {
                                    "aria-label": P.intl.string(w.default.Ri5Lql),
                                    placeholder: P.intl.string(w.default["ssf0/8"]),
                                    value: l,
                                    onChange: x,
                                    error: i ?? void 0,
                                    maxLength: V.BX,
                                    disabled: s || c,
                                    fullWidth: !0,
                                }),
                            }),
                            (0, n.jsx)("div", {
                                className: q.H1,
                                children: (0, n.jsx)(T.$, {
                                    type: "submit",
                                    variant: "secondary",
                                    size: "md",
                                    text: P.intl.string(w.default.jIDeOT),
                                    loading: c,
                                    disabled: s || c || "" === l.trim(),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var ee = s(443322),
    et = s(11260),
    es = s(942393),
    en = s(322303),
    er = s(698638),
    el = s(606128),
    ea = s(584723);
let ei = {
    type: "custom",
    start: f.A.colors.TOAST_CRITICAL_BACKGROUND,
    end: f.A.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
function ed(e) {
    let { guildId: t } = e,
        s = (0, l.bG)([d.A], () => d.A.getGuild(t), [t]),
        a = s?.name,
        i = null != s && (0, E.Kt)(s),
        { participating: c, shared: o, fetchState: f } = (0, R.A)(t),
        G = c.length > 0 || o.length > 0,
        H = (0, b.A)(),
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
        { ref: K, columns: W } = (0, en.A)(),
        Q = (0, es.A)(z, B),
        V = G || "success" !== f || !i;
    return (0, n.jsx)("div", {
        className: u()(ea.MY, el.TU),
        children: (0, n.jsxs)("main", {
            className: ea.iW,
            children: [
                M || !U
                    ? null
                    : (0, n.jsx)(A.A, {
                          title: P.intl.string(w.default.gy7byi),
                          description: P.intl.string(w.default["dkv/WO"]),
                          icons: er.ir,
                          onDrop: J,
                      }),
                (0, n.jsx)(m.Ip, {
                    ref: B,
                    className: ea.XG,
                    children: (0, n.jsxs)("div", {
                        className: ea.Qs,
                        children: [
                            (0, n.jsx)(x.h, { color: i ? ei : "blue", className: ea.D7, "aria-hidden": !0 }),
                            (0, n.jsx)("div", {
                                ref: K,
                                className: u()(ea.fi, { [ea.j_]: M }),
                                children: (0, n.jsxs)(h.F, {
                                    component: (0, n.jsx)("div", {
                                        className: u()(ea.wx, { [ea.Tx]: i }),
                                        children: i
                                            ? (0, n.jsxs)(n.Fragment, {
                                                  children: [
                                                      (0, n.jsxs)("div", {
                                                          className: ea.pp,
                                                          children: [
                                                              (0, n.jsx)("span", {
                                                                  className: ea.TK,
                                                                  "aria-hidden": !0,
                                                                  children: (0, n.jsx)(g.ClydeIcon, {
                                                                      size: "sm",
                                                                      color: "currentColor",
                                                                  }),
                                                              }),
                                                              (0, n.jsxs)("div", {
                                                                  className: ea.sD,
                                                                  children: [
                                                                      (0, n.jsx)(p.E, {
                                                                          tag: "span",
                                                                          variant: "body-sm/semibold",
                                                                          color: "text-default",
                                                                          children: P.intl.string(w.default["4orqSc"]),
                                                                      }),
                                                                      (0, n.jsx)(j.E, {
                                                                          type: "beta",
                                                                          variant: "secondary",
                                                                      }),
                                                                      null != a
                                                                          ? (0, n.jsxs)(n.Fragment, {
                                                                                children: [
                                                                                    (0, n.jsx)(p.E, {
                                                                                        tag: "span",
                                                                                        variant: "body-sm/normal",
                                                                                        color: "text-muted",
                                                                                        "aria-hidden": !0,
                                                                                        children: "\xb7",
                                                                                    }),
                                                                                    (0, n.jsx)(p.E, {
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
                                                      (0, n.jsx)(v.D, {
                                                          variant: "display-sm",
                                                          color: "text-default",
                                                          children: P.intl.string(w.default["YTSE/0"]),
                                                      }),
                                                      (0, n.jsx)(p.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          className: ea.eV,
                                                          children: P.intl.string(w.default["92yI82"]),
                                                      }),
                                                  ],
                                              })
                                            : (0, n.jsxs)(n.Fragment, {
                                                  children: [
                                                      (0, n.jsxs)(v.D, {
                                                          variant: "display-sm",
                                                          color: "text-subtle",
                                                          className: ea.ZY,
                                                          children: [
                                                              P.intl.string(w.default["t5Ls6/"]),
                                                              (0, n.jsx)(p.E, {
                                                                  tag: "span",
                                                                  variant: "display-sm",
                                                                  color: "text-default",
                                                                  lineClamp: 2,
                                                                  className: ea.L5,
                                                                  children: a,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, n.jsx)(p.E, {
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
                                            ? (0, n.jsxs)("div", {
                                                  className: ea.DA,
                                                  children: [
                                                      (0, n.jsx)(
                                                          _.A,
                                                          {
                                                              ...Z,
                                                              variant: "serverHome",
                                                              examplePrompts: T,
                                                              targetPicker:
                                                                  null != s
                                                                      ? (0, n.jsx)(I.A, { target: t, guilds: [s] })
                                                                      : void 0,
                                                          },
                                                          i ? "work" : "default",
                                                      ),
                                                      F,
                                                      i
                                                          ? (0, n.jsx)($, { guildId: t, disabled: M })
                                                          : (0, n.jsx)(p.E, {
                                                                variant: "footnote/normal",
                                                                color: "text-muted",
                                                                className: ea.C5,
                                                                children: P.intl.string(w.default.hebdhA),
                                                            }),
                                                  ],
                                              })
                                            : null,
                                        null != H
                                            ? (0, n.jsx)("div", {
                                                  className: ea.sc,
                                                  children: (0, n.jsx)(L.A, {
                                                      title: P.intl.string(w.default.CQoo1j),
                                                      action: (0, n.jsx)(N.D, { noteId: H.id }),
                                                      children: (0, n.jsx)(N.x, { note: H }, H.id),
                                                  }),
                                              })
                                            : null,
                                        V
                                            ? (0, n.jsxs)("div", {
                                                  className: ea.Au,
                                                  children: [
                                                      G
                                                          ? (0, n.jsx)(
                                                                S.A,
                                                                { guildId: t, participating: c, shared: o, columns: W },
                                                                t,
                                                            )
                                                          : "success" !== f
                                                            ? (0, n.jsx)(k.A, {
                                                                  failed: "error" === f,
                                                                  onRetry: () => (0, C.EY)(t),
                                                              })
                                                            : null,
                                                      i
                                                          ? null
                                                          : (0, n.jsxs)(n.Fragment, {
                                                                children: [
                                                                    G || "success" !== f
                                                                        ? (0, n.jsx)("div", {
                                                                              className: ea.yF,
                                                                              "aria-hidden": !0,
                                                                          })
                                                                        : null,
                                                                    (0, n.jsx)(L.A, {
                                                                        projectHeader: !0,
                                                                        title: P.intl.string(w.default.sJEboV),
                                                                        children: (0, n.jsx)(D.A, {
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
var ec = s(313537),
    eo = s(652215);
function eu(e) {
    let { guildId: t, projectId: s } = e,
        o = (0, l.yK)([i.Ay], () => i.Ay.getSelfMember(t)?.roles ?? [], [t]),
        u = (0, l.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(t);
                return null != e && c.A.can(eo.xBc.MANAGE_GUILD, e);
            },
            [t],
        ),
        f = s ?? null;
    return (
        r.useEffect(() => {
            (0, C.EY)(t);
        }, [t, o, u]),
        r.useEffect(() => {
            (0, C.dm)(t, null);
        }, [t, f]),
        r.useEffect(() => {
            null != f && (0, a.bG)({ pathname: (0, ec.z$)(f), state: { conjureEntryPoint: "deep_link" } });
        }, [f]),
        (0, n.jsx)(ed, { guildId: t })
    );
}
