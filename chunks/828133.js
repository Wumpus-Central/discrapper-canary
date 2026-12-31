(n.r(l), n.d(l, { default: () => ev }));
var t = n(477900),
    s = n(582128),
    r = n(806163),
    i = n(834730),
    o = n(534514),
    a = n(289873),
    c = n(976860),
    u = n(691157),
    d = n(405559),
    j = n(404373),
    f = n(499466),
    h = n(503698),
    x = n.n(h),
    m = n(855986),
    g = n(95362),
    v = n(315629),
    p = n(707554),
    A = n(65593);
n(245001);
var w = n(101766),
    y = n(281635),
    b = n(661470),
    C = n(860770),
    N = n(233470),
    I = n(260498),
    S = n(16619),
    k = n(186209),
    P = n(644220),
    O = n(230580),
    R = n(984405);
n(321073);
var E = n(765178),
    G = n(152367),
    D = n(950305),
    z = n(177953),
    H = n(682163),
    L = n(71393),
    M = n(543332),
    U = n(971197),
    Q = n(776060),
    V = n(703390),
    B = n(79918),
    F = n(215380),
    T = n(146587),
    _ = n(879330);
function X(e) {
    let { guildId: l, projects: n, view: s, columns: r, hideOwner: i } = e,
        o = (0, m.bG)([L.A], () => L.A.getGuild(l), [l]);
    return (0, t.jsx)(Q.A, {
        title: o?.name ?? T.intl.string(F.default["6bhivN"]),
        icon: null != o ? (0, t.jsx)(H.Ay, { guild: o, size: H.Ay.Sizes.MINI, active: !0, "aria-hidden": !0 }) : void 0,
        projects: n,
        guildId: l,
        view: s,
        columns: r,
        hideOwner: i,
    });
}
function q(e) {
    let { columns: l } = e,
        [n, r] = s.useState(""),
        [o, a] = (0, B.A)(null),
        { active: c, personal: u, collaborating: d, servers: j } = (0, M.A)(n),
        f = (0, U.V)(),
        h = "" !== n.trim(),
        x = s.useMemo(() => {
            if (!h) return [];
            let e = new Set(),
                l = [];
            for (let n of [c, u, d, ...j.map((e) => e.projects)])
                for (let t of n) e.has(t.id) || (e.add(t.id), l.push(t));
            return l;
        }, [h, c, u, d, j]);
    return (
        s.useEffect(() => {
            if (!h) return;
            let e =
                0 === x.length
                    ? T.intl.string(F.default.X37fkR)
                    : T.intl.formatToPlainString(T.t.ZGVL3g, { count: x.length });
            E.O.announce(e, "polite");
        }, [h, x.length]),
        (0, t.jsxs)("div", {
            className: _.dt,
            children: [
                (0, t.jsx)(V.b, { query: n, onQueryChange: r, view: o, onViewChange: a }),
                h
                    ? x.length > 0
                        ? (0, t.jsx)(Q.A, {
                              title: T.intl.string(F.default.wzcPrM),
                              projects: x,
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
                              className: _.kc,
                              children: T.intl.string(F.default.X37fkR),
                          })
                    : (0, t.jsxs)(t.Fragment, {
                          children: [
                              (0, t.jsx)(Q.A, {
                                  title: T.intl.string(F.default.iKycVJ),
                                  icon: (0, t.jsx)(G.MagicWandIcon, { size: "xs", color: "currentColor" }),
                                  projects: c,
                                  guildId: null,
                                  view: o,
                                  columns: l,
                                  hideOwner: f,
                                  showServer: !0,
                              }),
                              (0, t.jsx)(Q.A, {
                                  title: T.intl.string(F.default.w9wAEy),
                                  icon: (0, t.jsx)(D.UserIcon, { size: "xs", color: "currentColor" }),
                                  projects: u,
                                  guildId: null,
                                  view: o,
                                  columns: l,
                                  hideOwner: !0,
                              }),
                              (0, t.jsx)(Q.A, {
                                  title: T.intl.string(F.default.dOfCq0),
                                  icon: (0, t.jsx)(z.GroupIcon, { size: "xs", color: "currentColor" }),
                                  projects: d,
                                  guildId: null,
                                  view: o,
                                  columns: l,
                                  hideOwner: !1,
                              }),
                              j.map((e) =>
                                  (0, t.jsx)(
                                      X,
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
    J = n(752289),
    K = n(159925),
    Y = n(942393),
    Z = n(322303),
    $ = n(698638),
    ee = n(606128),
    el = n(260024),
    en = n(584723);
function et() {
    let e = (0, w.A)("home"),
        l = (0, y.A)(),
        n = s.useMemo(() => (0, J.H)().slice(0, 10), []),
        [r, a] = s.useState("user"),
        c = (0, S.z9)("ConjureHomePage"),
        u = "user" === r || c.some((e) => e.id === r) ? r : "user",
        d = "user" === u ? null : u,
        { busy: j, promptBoxProps: f, importInput: h, addDroppedFiles: E, copyPrompt: G } = (0, K.A)(d),
        { ref: D, columns: z } = (0, Z.A)(),
        { hasProjects: H } = (0, C.Ay)(""),
        L = (0, m.bG)([I.Ay], () => I.Ay.getOwnedProjectsFetchState()),
        M = (0, Y.A)(G, e);
    return (0, t.jsx)("div", {
        className: x()(en.MY, ee.TU),
        children: (0, t.jsxs)("main", {
            className: en.iW,
            children: [
                j
                    ? null
                    : (0, t.jsx)(A.A, {
                          title: T.intl.string(F.default.gy7byi),
                          description: T.intl.string(F.default["dkv/WO"]),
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
                                ref: D,
                                className: x()(en.fi, { [en.j_]: j }),
                                children: (0, t.jsxs)(p.F, {
                                    component: (0, t.jsxs)("div", {
                                        className: en.wx,
                                        children: [
                                            (0, t.jsx)(o.D, {
                                                variant: "display-sm",
                                                color: "text-default",
                                                className: x()(el.D, en.ZY),
                                                children: T.intl.string(F.default.ykCgos),
                                            }),
                                            (0, t.jsx)(i.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                className: en.h_,
                                                children: T.intl.string(
                                                    null == d ? F.default.uCQOro : F.default.pSeyOn,
                                                ),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        (0, t.jsxs)("div", {
                                            className: en.DA,
                                            children: [
                                                (0, t.jsx)(O.A, {
                                                    ...f,
                                                    variant: "serverHome",
                                                    targetPicker: (0, t.jsx)(R.A, {
                                                        target: u,
                                                        guilds: c,
                                                        onChange: a,
                                                        disabled: j,
                                                        position: "bottom",
                                                    }),
                                                }),
                                                h,
                                            ],
                                        }),
                                        null != l
                                            ? (0, t.jsx)("div", {
                                                  className: en.sc,
                                                  children: (0, t.jsx)(W.A, {
                                                      title: T.intl.string(F.default.CQoo1j),
                                                      action: (0, t.jsx)(b.D, { noteId: l.id }),
                                                      children: (0, t.jsx)(b.x, { note: l }, l.id),
                                                  }),
                                              })
                                            : null,
                                        (0, t.jsxs)("div", {
                                            className: en.Au,
                                            children: [
                                                H
                                                    ? (0, t.jsx)(q, { columns: z })
                                                    : "success" !== L
                                                      ? (0, t.jsx)(P.A, {
                                                            failed: "error" === L,
                                                            onRetry: N.listMyProjects,
                                                        })
                                                      : null,
                                                H || "success" !== L
                                                    ? (0, t.jsx)("div", { className: en.yF, "aria-hidden": !0 })
                                                    : null,
                                                (0, t.jsx)(W.A, {
                                                    projectHeader: !0,
                                                    title: T.intl.string(F.default.sJEboV),
                                                    children: (0, t.jsx)(k.A, {
                                                        isHome: !0,
                                                        inspirations: n,
                                                        onCopyPrompt: M,
                                                        columns: z,
                                                    }),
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
    ea = n(227007),
    ec = n(398773),
    eu = n(751841),
    ed = n(374523),
    ej = n(159308);
let ef = "ConjurePage";
function eh() {
    return (0, t.jsx)("div", {
        className: ej.l,
        children: (0, t.jsx)(i.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: T.intl.string(F.default.BGh3xB),
        }),
    });
}
function ex() {
    (0, c.bG)((0, eu.hU)(null));
}
function em(e) {
    let { projectId: l, workspaceGuildId: n } = e,
        { project: i, settled: f, accessRefused: h } = (0, ed.A)(l);
    (0, j.wB)(l);
    let x = (null != i ? (0, es.wu)(i) : null) ?? n,
        m = (0, r.zy)().state,
        g = (0, er.fL)(i),
        v = (0, ei.A)(g, ef),
        p = (0, u.r)(null == g ? l : null, m?.conjureEntryPoint);
    return (s.useEffect(() => {
        (0, ec.jQ)(l);
    }, [l]),
    s.useEffect(() => {
        null != g && v && (0, c.bG)({ pathname: (0, eu.Oj)(g, l), state: { ...m, conjureOpenTracked: p(l) } });
    }, [g, v, l, m, p]),
    null == g || v)
        ? null != g || (null == i && (!f || h))
            ? (0, t.jsx)("div", {
                  className: ej.l,
                  children:
                      null == i && h
                          ? (0, t.jsx)(o.D, {
                                variant: "heading-lg/semibold",
                                children: T.intl.string(F.default.Y2sGrh),
                            })
                          : (0, t.jsx)(a.y, {}),
              })
            : null == x
              ? (0, t.jsx)(eh, {})
              : (0, t.jsx)(ea.A.Provider, {
                    value: l,
                    children: (0, t.jsx)(d.A, { project: i, projectsLoaded: f, onBack: ex, guildId: x }),
                })
        : (0, t.jsx)(eo.A, {});
}
function eg(e) {
    let { projectId: l } = e,
        n = (0, S.rX)(ef);
    return (s.useEffect(() => {
        I.Ay.hasFetchedOwnedProjects() || (0, N.listMyProjects)();
    }, []),
    s.useEffect(() => {
        null == l && (0, ec.jQ)(null);
    }, [l]),
    s.useEffect(() => ec.mE, []),
    null == l)
        ? (0, t.jsx)("div", { className: ej.i, children: null == n ? (0, t.jsx)(eh, {}) : (0, t.jsx)(et, {}) })
        : (0, t.jsx)(em, { projectId: l, workspaceGuildId: n }, l);
}
function ev(e) {
    let { projectId: l } = e;
    return (0, f.TW)(ef) ? (0, t.jsx)(eg, { projectId: l }) : null;
}
