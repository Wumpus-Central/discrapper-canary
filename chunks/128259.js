(t.r(s), t.d(s, { default: () => eo }));
var l = t(477900),
    i = t(582128),
    n = t(855986),
    a = t(976860),
    r = t(696451),
    d = t(71393),
    c = t(576705),
    o = t(503698),
    u = t.n(o),
    m = t(834730),
    x = t(289873),
    j = t(821609),
    h = t(95362),
    f = t(315629),
    g = t(707554),
    v = t(534514),
    N = t(404778),
    p = t(65593),
    y = t(775602),
    b = t(381991),
    A = t(73153);
let C = { dismissedNoteIds: [] },
    S = C;
class P extends n.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(e) {
        S = e ?? C;
    }
    getState() {
        return S;
    }
    isDismissed(e) {
        return S.dismissedNoteIds.includes(e);
    }
}
let I = new P(A.h, {
    CONJURE_PATCH_NOTE_DISMISS: function (e) {
        let { noteId: s } = e;
        return !S.dismissedNoteIds.includes(s) && ((S = { dismissedNoteIds: [...S.dismissedNoteIds, s] }), !0);
    },
});
var E = t(939249),
    k = t(789645),
    D = t(5377),
    G = t(258576),
    T = t(792996),
    _ = t(319313),
    M = t(767059);
function O(e) {
    let { note: s } = e,
        [t, n] = i.useState(!1);
    return (0, l.jsxs)(E.D, {
        className: u()(_.Nr, { [_.yZ]: !t }),
        "aria-expanded": t,
        onClick: () => n((e) => !e),
        children: [
            (0, l.jsx)("img", { className: _.my, src: M, alt: "" }),
            (0, l.jsxs)("div", {
                className: _.iU,
                children: [
                    (0, l.jsxs)("div", {
                        className: _.f9,
                        children: [
                            (0, l.jsx)(m.E, {
                                tag: "span",
                                variant: "body-md/semibold",
                                color: "text-brand",
                                children: T.intl.string(G.default.uk6jhJ),
                            }),
                            (0, l.jsx)(m.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: (0, l.jsx)("time", {
                                    dateTime: s.publishedAt.toISOString(),
                                    children: (0, D.mk)(s.publishedAt),
                                }),
                            }),
                        ],
                    }),
                    (0, l.jsx)(m.E, { variant: "body-md/normal", color: "text-default", children: s.body }),
                ],
            }),
        ],
    });
}
function R(e) {
    let { noteId: s } = e;
    return (0, l.jsx)("div", {
        className: _.X8,
        children: (0, l.jsx)(j.$, {
            variant: "icon-only",
            size: "sm",
            icon: k.XSmallIcon,
            text: T.intl.string(G.default.TQod19),
            onClick: () => {
                A.h.dispatch({ type: "CONJURE_PATCH_NOTE_DISMISS", noteId: s });
            },
        }),
    });
}
var z = t(233470),
    $ = t(260498),
    w = t(313537),
    U = t(615890),
    J = t(646514),
    F = t(917267),
    Q = t(958539);
let H = i.memo(function (e) {
        let { inspiration: s, onCopyPrompt: t } = e,
            i = F.z[s.category];
        return (0, l.jsxs)("li", {
            className: Q.Nr,
            children: [
                (0, l.jsxs)("div", {
                    className: Q.xn,
                    children: [
                        (0, l.jsx)("img", { className: Q.q_, src: s.image, alt: "" }),
                        null != t
                            ? (0, l.jsx)("div", {
                                  className: Q.o1,
                                  children: (0, l.jsx)(j.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: T.intl.string(G.default["6CQjTy"]),
                                      onClick: () => t(s.fullPrompt),
                                  }),
                              })
                            : null,
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: Q.Qs,
                    children: [
                        (0, l.jsx)("div", {
                            className: Q.Kk,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(i, { size: "sm", color: J.A.colors.ICON_STRONG }),
                        }),
                        (0, l.jsxs)("div", {
                            className: Q.rf,
                            children: [
                                (0, l.jsx)(m.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    lineClamp: 1,
                                    children: s.name,
                                }),
                                (0, l.jsx)(m.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    lineClamp: 2,
                                    children: s.shortPrompt,
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    }),
    X = i.memo(function (e) {
        let { inspirations: s, onCopyPrompt: t } = e;
        return (0, l.jsx)("ul", {
            className: Q.Vg,
            children: s.map((e) => (0, l.jsx)(H, { inspiration: e, onCopyPrompt: t }, e.id)),
        });
    });
var q = t(164845),
    V = t(683438),
    K = t(575662),
    L = t(996485),
    W = t(602991),
    Y = t(685105),
    B = t(540777);
function Z(e) {
    let { title: s, count: t, action: n, children: a } = e,
        r = i.useId();
    return (0, l.jsx)("section", {
        className: B.u,
        "aria-labelledby": r,
        children: (0, l.jsx)(g.F, {
            component: (0, l.jsxs)("div", {
                className: B.w,
                children: [
                    (0, l.jsx)(v.D, {
                        id: r,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-label":
                            null != t ? T.intl.formatToPlainString(G.default.HVQMYw, { title: s, count: t }) : void 0,
                        children: null != t ? T.intl.formatToPlainString(G.default.zwEdDv, { title: s, count: t }) : s,
                    }),
                    n,
                ],
            }),
            children: a,
        }),
    });
}
var ee = t(443884);
function es(e) {
    (0, b.A)(e.id, "home");
}
function et(e) {
    let { title: s, projects: t, guildId: n } = e,
        [a, r] = i.useState(""),
        [d, c] = i.useState(!1),
        o = t.length > 5,
        u = i.useMemo(() => (o ? (0, L.Z)(t, a) : t), [o, t, a]),
        x = u.length > 5,
        j = x && !d ? u.slice(0, 5) : u,
        h = i.useCallback((e) => (0, l.jsx)(W.S, { project: e, guildId: n }), [n]),
        f = i.useCallback((e, s) => (0, W.V)(e, s, n), [n]);
    return 0 === t.length
        ? null
        : (0, l.jsx)(Z, {
              title: s,
              count: t.length,
              children: (0, l.jsxs)("div", {
                  className: ee.Nr,
                  children: [
                      o
                          ? (0, l.jsx)("div", {
                                className: ee.$P,
                                children: (0, l.jsx)(V.I, {
                                    query: a,
                                    onChange: r,
                                    onClear: () => r(""),
                                    size: "sm",
                                    placeholder: T.intl.string(G.default["2y8sUh"]),
                                    "aria-label": T.intl.formatToPlainString(G.default.nDvxrU, { section: s }),
                                }),
                            })
                          : null,
                      u.length > 0
                          ? (0, l.jsx)(Y.A, {
                                projects: j,
                                onSelect: es,
                                renderProjectActions: h,
                                onProjectContextMenu: f,
                                ownerPlacement: "trailing",
                            })
                          : (0, l.jsx)(m.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                className: ee.kc,
                                children: T.intl.string(G.default.X37fkR),
                            }),
                      x ? (0, l.jsx)(K.$, { expanded: d, onClick: () => c((e) => !e) }) : null,
                  ],
              }),
          });
}
var el = t(452334),
    ei = t(698638),
    en = t(606128),
    ea = t(584723);
function er(e) {
    let { guildId: s, failed: t } = e;
    return (0, l.jsxs)("div", {
        className: ea.co,
        children: [
            (0, l.jsx)("div", {
                role: "status",
                children: t
                    ? (0, l.jsx)(m.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: T.intl.string(G.default.DJAPMO),
                      })
                    : (0, l.jsx)(x.y, {}),
            }),
            t
                ? (0, l.jsx)(j.$, {
                      variant: "secondary",
                      size: "sm",
                      text: T.intl.string(G.default["WFJ/vb"]),
                      onClick: () => (0, z.listProjects)(s),
                  })
                : null,
        ],
    });
}
function ed(e) {
    let s,
        t,
        { guildId: a } = e,
        r = (0, n.bG)([d.A], () => d.A.getGuild(a)?.name, [a]),
        {
            participating: c,
            shared: o,
            fetchState: x,
        } = ((s = (0, U.U)(() => (0, w.cR)(a).filter((e) => $.Ay.isRailProject(e)), [a])),
        {
            participating: s,
            shared: (0, U.U)(() => (0, w.cR)(a).filter((e) => !$.Ay.isRailProject(e)), [a]),
            fetchState: (0, n.bG)([$.Ay], () => $.Ay.getGuildProjectsFetchState(a), [a]),
        }),
        A = c.length > 0 || o.length > 0,
        C = ((t = i.useMemo(() => [], [])), (0, n.bG)([I], () => t.find((e) => !I.isDismissed(e.id)) ?? null, [t])),
        S = i.useMemo(() => (0, F.H)().slice(0, 6), []),
        { canCreate: P, busy: E, promptBoxProps: k, importInput: D, addDroppedFiles: _, copyPrompt: M } = (0, el.A)(a),
        z = i.useRef(null),
        J = i.useCallback(
            (e) => {
                (M(e, { preventScroll: !0 }),
                    z.current?.scrollTo({ top: 0, behavior: y.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [M],
        );
    return (0, l.jsx)("div", {
        className: u()(ea.MY, en.T),
        children: (0, l.jsxs)("main", {
            className: ea.iW,
            children: [
                E || !P
                    ? null
                    : (0, l.jsx)(p.A, {
                          title: T.intl.string(G.default.gy7byi),
                          description: T.intl.string(G.default["dkv/WO"]),
                          icons: ei.ir,
                          onDrop: _,
                      }),
                (0, l.jsx)(h.Ip, {
                    ref: z,
                    className: ea.XG,
                    children: (0, l.jsxs)("div", {
                        className: ea.Qs,
                        children: [
                            (0, l.jsx)(f.h, { color: "blue", className: ea.D7, "aria-hidden": !0 }),
                            (0, l.jsx)("div", {
                                className: ea.fi,
                                children: (0, l.jsxs)(g.F, {
                                    component: (0, l.jsxs)("div", {
                                        className: ea.wx,
                                        children: [
                                            (0, l.jsxs)(v.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    T.intl.string(G.default["t5Ls6/"]),
                                                    (0, l.jsx)(m.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: ea.L5,
                                                        children: r,
                                                    }),
                                                ],
                                            }),
                                            (0, l.jsx)(m.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: ea.h_,
                                                children: T.intl.string(G.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        P
                                            ? (0, l.jsxs)("div", {
                                                  className: ea.DA,
                                                  children: [
                                                      (0, l.jsx)(q.A, { ...k, variant: "serverHome" }),
                                                      D,
                                                      (0, l.jsx)(m.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: ea.C5,
                                                          children: T.intl.string(G.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : (0, l.jsxs)("div", {
                                                  className: u()(ea.DA, ea.C5),
                                                  children: [
                                                      (0, l.jsx)(m.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-default",
                                                          children: T.intl.string(G.default["+aodaP"]),
                                                      }),
                                                      (0, l.jsx)("div", {
                                                          children: (0, l.jsx)(j.$, {
                                                              variant: "primary",
                                                              text: T.intl.string(G.default.q5uYqG),
                                                              onClick: b.o,
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                        null != C
                                            ? (0, l.jsx)(Z, {
                                                  title: T.intl.string(G.default.CQoo1j),
                                                  action: (0, l.jsx)(R, { noteId: C.id }),
                                                  children: (0, l.jsx)(O, { note: C }, C.id),
                                              })
                                            : null,
                                        A
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsx)(
                                                          et,
                                                          {
                                                              title: T.intl.string(G.default.edgGBJ),
                                                              projects: c,
                                                              guildId: a,
                                                          },
                                                          `${a}-participating`,
                                                      ),
                                                      (0, l.jsx)(
                                                          et,
                                                          {
                                                              title: T.intl.string(G.default["0A2hXa"]),
                                                              projects: o,
                                                              guildId: a,
                                                          },
                                                          `${a}-shared`,
                                                      ),
                                                  ],
                                              })
                                            : "success" !== x
                                              ? (0, l.jsx)(er, { guildId: a, failed: "error" === x })
                                              : null,
                                        A || "success" !== x ? (0, l.jsx)(N.c, { className: ea.yF }) : null,
                                        (0, l.jsx)(Z, {
                                            title: T.intl.string(G.default.sJEboV),
                                            children: (0, l.jsx)(X, { inspirations: S, onCopyPrompt: P ? J : void 0 }),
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
var ec = t(652215);
function eo(e) {
    let { guildId: s, projectId: t } = e,
        o = (0, n.yK)([r.Ay], () => r.Ay.getSelfMember(s)?.roles ?? [], [s]),
        u = (0, n.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(s);
                return null != e && c.A.can(ec.xBc.MANAGE_GUILD, e);
            },
            [s],
        ),
        m = t ?? null;
    return (
        i.useEffect(() => {
            (0, z.listProjects)(s);
        }, [s, o, u]),
        i.useEffect(() => {
            (0, z.dm)(s, null);
        }, [s, m]),
        i.useEffect(() => {
            null != m && (0, a.bG)({ pathname: (0, w.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, l.jsx)(ed, { guildId: s })
    );
}
