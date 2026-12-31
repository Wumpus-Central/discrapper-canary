(n.r(l), n.d(l, { default: () => ev }));
var t = n(477900),
    s = n(582128),
    r = n(806163),
    i = n(834730),
    o = n(534514),
    u = n(289873),
    a = n(976860),
    c = n(691157),
    d = n(720306),
    j = n(404373),
    f = n(499466),
    x = n(503698),
    h = n.n(x),
    m = n(855986),
    g = n(95362),
    v = n(315629),
    p = n(707554),
    w = n(65593);
n(245001);
var A = n(101766),
    b = n(281635),
    C = n(661470),
    y = n(860770),
    N = n(233470),
    I = n(260498),
    k = n(16619),
    S = n(830727),
    O = n(644220),
    P = n(522493),
    D = n(984405);
n(321073);
var E = n(765178),
    R = n(152367),
    G = n(950305),
    M = n(177953),
    z = n(682163),
    L = n(71393),
    Q = n(543332),
    U = n(971197),
    B = n(776060),
    H = n(703390),
    T = n(79918),
    V = n(215380),
    q = n(146587),
    X = n(879330);
function _(e) {
    let { guildId: l, projects: n, view: s, columns: r, hideOwner: i } = e,
        o = (0, m.bG)([L.A], () => L.A.getGuild(l), [l]);
    return (0, t.jsx)(B.A, {
        title: o?.name ?? q.intl.string(V.default["6bhivN"]),
        icon: null != o ? (0, t.jsx)(z.Ay, { guild: o, size: z.Ay.Sizes.MINI, active: !0, "aria-hidden": !0 }) : void 0,
        projects: n,
        guildId: l,
        view: s,
        columns: r,
        hideOwner: i,
    });
}
function F(e) {
    let { columns: l } = e,
        [n, r] = s.useState(""),
        [o, u] = (0, T.A)(null),
        { active: a, personal: c, collaborating: d, servers: j } = (0, Q.A)(n),
        f = (0, U.V)(),
        x = "" !== n.trim(),
        m = s.useMemo(() => {
            if (!x) return [];
            let e = new Set(),
                l = [];
            for (let n of [a, c, d, ...j.map((e) => e.projects)])
                for (let t of n) e.has(t.id) || (e.add(t.id), l.push(t));
            return l;
        }, [x, a, c, d, j]);
    return (
        s.useEffect(() => {
            if (!x) return;
            let e =
                0 === m.length
                    ? q.intl.string(V.default.X37fkR)
                    : q.intl.formatToPlainString(q.t.ZGVL3g, { count: m.length });
            E.O.announce(e, "polite");
        }, [x, m.length]),
        (0, t.jsxs)("div", {
            className: h()(X.dt, { [X.Dq]: "list" === o }),
            children: [
                (0, t.jsx)(H.b, { query: n, onQueryChange: r, view: o, onViewChange: u }),
                x
                    ? m.length > 0
                        ? (0, t.jsx)(B.A, {
                              title: q.intl.string(V.default.wzcPrM),
                              projects: m,
                              guildId: null,
                              view: o,
                              columns: l,
                              collapsible: !1,
                              hideOwner: f,
                              showServer: !0,
                          })
                        : (0, t.jsx)(i.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              className: X.kc,
                              children: q.intl.string(V.default.X37fkR),
                          })
                    : (0, t.jsxs)(t.Fragment, {
                          children: [
                              (0, t.jsx)(B.A, {
                                  title: q.intl.string(V.default.iKycVJ),
                                  icon: (0, t.jsx)(R.MagicWandIcon, { size: "xs", color: "currentColor" }),
                                  projects: a,
                                  guildId: null,
                                  view: o,
                                  columns: l,
                                  hideOwner: f,
                                  showServer: !0,
                              }),
                              (0, t.jsx)(B.A, {
                                  title: q.intl.string(V.default.w9wAEy),
                                  icon: (0, t.jsx)(G.UserIcon, { size: "xs", color: "currentColor" }),
                                  projects: c,
                                  guildId: null,
                                  view: o,
                                  columns: l,
                                  hideOwner: !0,
                              }),
                              (0, t.jsx)(B.A, {
                                  title: q.intl.string(V.default.dOfCq0),
                                  icon: (0, t.jsx)(M.GroupIcon, { size: "xs", color: "currentColor" }),
                                  projects: d,
                                  guildId: null,
                                  view: o,
                                  columns: l,
                                  hideOwner: !1,
                              }),
                              j.map((e) =>
                                  (0, t.jsx)(
                                      _,
                                      { guildId: e.guildId, projects: e.projects, view: o, columns: l, hideOwner: f },
                                      e.guildId,
                                  ),
                              ),
                          ],
                      }),
            ],
        })
    );
}
var W = n(655819),
    K = n(617358),
    Y = n(159925),
    Z = n(942393),
    J = n(322303),
    $ = n(698638),
    ee = n(606128),
    el = n(260024),
    en = n(584723);
function et() {
    let e = (0, A.A)("home"),
        l = (0, b.A)(),
        n = s.useMemo(() => (0, K.$)({ includeServerOnly: !1 }), []),
        [r, u] = s.useState("user"),
        a = (0, k.z9)("ConjureHomePage"),
        c = "user" === r || a.some((e) => e.id === r) ? r : "user",
        d = "user" === c ? null : c,
        { busy: j, promptBoxProps: f, importInput: x, addDroppedFiles: E, copyPrompt: R } = (0, Y.A)(d),
        { ref: G, columns: M } = (0, J.A)(),
        { hasProjects: z } = (0, y.Ay)(""),
        L = (0, m.bG)([I.Ay], () => I.Ay.getOwnedProjectsFetchState()),
        Q = (0, Z.A)(R, e);
    return (0, t.jsx)("div", {
        className: h()(en.MY, ee.TU),
        children: (0, t.jsxs)("main", {
            ref: G,
            className: en.iW,
            children: [
                j
                    ? null
                    : (0, t.jsx)(w.A, {
                          title: q.intl.string(V.default.gy7byi),
                          description: q.intl.string(V.default["dkv/WO"]),
                          icons: $.ir,
                          onDrop: E,
                      }),
                (0, t.jsx)(g.Ip, {
                    ref: e,
                    className: en.XG,
                    children: (0, t.jsxs)("div", {
                        className: en.Qs,
                        children: [
                            (0, t.jsx)(v.h, { color: "blue", className: en.D7, "aria-hidden": !0 }),
                            (0, t.jsx)("div", {
                                className: h()(en.fi, { [en.j_]: j }),
                                children: (0, t.jsxs)(p.F, {
                                    component: (0, t.jsxs)("div", {
                                        className: en.wx,
                                        children: [
                                            (0, t.jsx)(o.D, {
                                                variant: "display-sm",
                                                color: "text-default",
                                                className: h()(el.D, en.ZY),
                                                children: q.intl.string(V.default.ykCgos),
                                            }),
                                            (0, t.jsx)(i.E, {
                                                variant: "body-sm/normal",
                                                color: "text-strong",
                                                className: en.fd,
                                                children: q.intl.string(
                                                    null == d ? V.default.uCQOro : V.default.pSeyOn,
                                                ),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        (0, t.jsxs)("div", {
                                            className: en.DA,
                                            children: [
                                                (0, t.jsx)(P.A, {
                                                    ...f,
                                                    variant: "serverHome",
                                                    targetPicker: (0, t.jsx)(D.A, {
                                                        target: c,
                                                        guilds: a,
                                                        onChange: u,
                                                        disabled: j,
                                                        position: "bottom",
                                                    }),
                                                }),
                                                x,
                                            ],
                                        }),
                                        null != l
                                            ? (0, t.jsx)("div", {
                                                  className: en.sc,
                                                  children: (0, t.jsx)(W.A, {
                                                      title: q.intl.string(V.default.CQoo1j),
                                                      action: (0, t.jsx)(C.D, { noteId: l.id }),
                                                      children: (0, t.jsx)(C.x, { note: l }, l.id),
                                                  }),
                                              })
                                            : null,
                                        (0, t.jsxs)("div", {
                                            className: en.Au,
                                            children: [
                                                z
                                                    ? (0, t.jsx)(F, { columns: M })
                                                    : "success" !== L
                                                      ? (0, t.jsx)(O.A, {
                                                            failed: "error" === L,
                                                            onRetry: N.listMyProjects,
                                                        })
                                                      : null,
                                                (0, t.jsx)(S.N, {
                                                    rows: n,
                                                    onCopyPrompt: Q,
                                                    columns: M,
                                                    educationPosition: z ? "top" : "between",
                                                }),
                                            ],
                                        }),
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
var es = n(434279),
    er = n(313537),
    ei = n(168543),
    eo = n(425853),
    eu = n(227007),
    ea = n(398773),
    ec = n(751841),
    ed = n(374523),
    ej = n(159308);
let ef = "ConjurePage";
function ex() {
    return (0, t.jsx)("div", {
        className: ej.l,
        children: (0, t.jsx)(i.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: q.intl.string(V.default.BGh3xB),
        }),
    });
}
function eh() {
    (0, a.bG)((0, ec.hU)(null));
}
function em(e) {
    let { projectId: l, workspaceGuildId: n } = e,
        { project: i, settled: f, accessRefused: x } = (0, ed.A)(l);
    (0, j.wB)(l);
    let h = (null != i ? (0, es.wu)(i) : null) ?? n,
        m = (0, r.zy)().state,
        g = (0, er.fL)(i),
        v = (0, ei.A)(g, ef),
        p = (0, c.r)(null == g ? l : null, m?.conjureEntryPoint);
    return (s.useEffect(() => {
        (0, ea.jQ)(l);
    }, [l]),
    s.useEffect(() => {
        null != g && v && (0, a.bG)({ pathname: (0, ec.Oj)(g, l), state: { ...m, conjureOpenTracked: p(l) } });
    }, [g, v, l, m, p]),
    null == g || v)
        ? null != g || (null == i && (!f || x))
            ? (0, t.jsx)("div", {
                  className: ej.l,
                  children:
                      null == i && x
                          ? (0, t.jsx)(o.D, {
                                variant: "heading-lg/semibold",
                                children: q.intl.string(V.default.Y2sGrh),
                            })
                          : (0, t.jsx)(u.y, {}),
              })
            : null == h
              ? (0, t.jsx)(ex, {})
              : (0, t.jsx)(eu.A.Provider, {
                    value: l,
                    children: (0, t.jsx)(d.A, { project: i, projectsLoaded: f, onBack: eh, guildId: h }),
                })
        : (0, t.jsx)(eo.A, {});
}
function eg(e) {
    let { projectId: l } = e,
        n = (0, k.rX)(ef);
    return (s.useEffect(() => {
        I.Ay.hasFetchedOwnedProjects() || (0, N.listMyProjects)();
    }, []),
    s.useEffect(() => {
        null == l && (0, ea.jQ)(null);
    }, [l]),
    s.useEffect(() => ea.mE, []),
    null == l)
        ? (0, t.jsx)("div", { className: ej.i, children: null == n ? (0, t.jsx)(ex, {}) : (0, t.jsx)(et, {}) })
        : (0, t.jsx)(em, { projectId: l, workspaceGuildId: n }, l);
}
function ev(e) {
    let { projectId: l } = e;
    return (0, f.TW)(ef) ? (0, t.jsx)(eg, { projectId: l }) : null;
}
