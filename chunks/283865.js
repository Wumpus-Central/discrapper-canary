(t.r(s), t.d(s, { default: () => ex }));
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
    v = t(707554),
    g = t(534514),
    p = t(404778),
    N = t(65593),
    y = t(775602),
    b = t(381991),
    C = t(73153);
let A = { dismissedNoteIds: [] },
    S = A;
class I extends n.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(e) {
        S = e ?? A;
    }
    getState() {
        return S;
    }
    isDismissed(e) {
        return S.dismissedNoteIds.includes(e);
    }
}
let P = new I(C.h, {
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
function w(e) {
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
function z(e) {
    let { noteId: s } = e;
    return (0, l.jsx)("div", {
        className: _.X8,
        children: (0, l.jsx)(j.$, {
            variant: "icon-only",
            size: "sm",
            icon: k.XSmallIcon,
            text: T.intl.string(G.default.TQod19),
            onClick: () => {
                C.h.dispatch({ type: "CONJURE_PATCH_NOTE_DISMISS", noteId: s });
            },
        }),
    });
}
var O = t(233470),
    R = t(260498),
    U = t(313537),
    $ = t(615890),
    J = t(646514),
    F = t(917267),
    Q = t(958539);
let X = i.memo(function (e) {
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
    H = i.memo(function (e) {
        let { inspirations: s, onCopyPrompt: t } = e;
        return (0, l.jsx)("ul", {
            className: Q.Vg,
            children: s.map((e) => (0, l.jsx)(X, { inspiration: e, onCopyPrompt: t }, e.id)),
        });
    });
var q = t(164845),
    V = t(683438),
    W = t(900797),
    Y = t(847374),
    K = t(5127);
function L(e) {
    let { expanded: s, onClick: t } = e,
        i = s ? W.ChevronSmallUpIcon : Y.ChevronSmallDownIcon;
    return (0, l.jsxs)(E.D, {
        className: u()(K.ap, K.jP),
        "aria-expanded": s,
        onClick: t,
        children: [
            (0, l.jsx)("span", { className: K.DW, children: (0, l.jsx)(i, { size: "sm", color: "currentColor" }) }),
            (0, l.jsx)(m.E, {
                variant: "body-md/medium",
                color: "none",
                children: T.intl.string(s ? G.default["ErYwU+"] : G.default.Im1k9X),
            }),
        ],
    });
}
var B = t(996485),
    Z = t(602991),
    ee = t(685105),
    es = t(540777);
function et(e) {
    let { title: s, count: t, action: n, children: a } = e,
        r = i.useId();
    return (0, l.jsx)("section", {
        className: es.u,
        "aria-labelledby": r,
        children: (0, l.jsx)(v.F, {
            component: (0, l.jsxs)("div", {
                className: es.w,
                children: [
                    (0, l.jsx)(g.D, {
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
var el = t(443884);
function ei(e) {
    (0, b.A)(e.id, "home");
}
function en(e) {
    let { title: s, projects: t, guildId: n } = e,
        [a, r] = i.useState(""),
        [d, c] = i.useState(!1),
        o = t.length > 5,
        u = i.useMemo(() => (o ? (0, B.Z)(t, a) : t), [o, t, a]),
        x = u.length > 5,
        j = x && !d ? u.slice(0, 5) : u,
        h = i.useCallback((e) => (0, l.jsx)(Z.S, { project: e, guildId: n }), [n]),
        f = i.useCallback((e, s) => (0, Z.V)(e, s, n), [n]);
    return 0 === t.length
        ? null
        : (0, l.jsx)(et, {
              title: s,
              count: t.length,
              children: (0, l.jsxs)("div", {
                  className: el.Nr,
                  children: [
                      o
                          ? (0, l.jsx)("div", {
                                className: el.$P,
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
                          ? (0, l.jsx)(ee.A, {
                                projects: j,
                                onSelect: ei,
                                renderProjectActions: h,
                                onProjectContextMenu: f,
                                ownerPlacement: "trailing",
                            })
                          : (0, l.jsx)(m.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                className: el.kc,
                                children: T.intl.string(G.default.X37fkR),
                            }),
                      x ? (0, l.jsx)(L, { expanded: d, onClick: () => c((e) => !e) }) : null,
                  ],
              }),
          });
}
var ea = t(452334),
    er = t(698638),
    ed = t(606128),
    ec = t(584723);
function eo(e) {
    let { guildId: s, failed: t } = e;
    return (0, l.jsxs)("div", {
        className: ec.co,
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
                      onClick: () => (0, O.listProjects)(s),
                  })
                : null,
        ],
    });
}
function eu(e) {
    let s,
        t,
        { guildId: a } = e,
        r = (0, n.bG)([d.A], () => d.A.getGuild(a)?.name, [a]),
        {
            participating: c,
            shared: o,
            fetchState: x,
        } = ((s = (0, $.U)(() => (0, U.cR)(a).filter((e) => R.Ay.isRailProject(e)), [a])),
        {
            participating: s,
            shared: (0, $.U)(() => (0, U.cR)(a).filter((e) => !R.Ay.isRailProject(e)), [a]),
            fetchState: (0, n.bG)([R.Ay], () => R.Ay.getGuildProjectsFetchState(a), [a]),
        }),
        C = c.length > 0 || o.length > 0,
        A = ((t = i.useMemo(() => [], [])), (0, n.bG)([P], () => t.find((e) => !P.isDismissed(e.id)) ?? null, [t])),
        S = i.useMemo(() => (0, F.H)().slice(0, 6), []),
        { canCreate: I, busy: E, promptBoxProps: k, importInput: D, addDroppedFiles: _, copyPrompt: M } = (0, ea.A)(a),
        O = i.useRef(null),
        J = i.useCallback(
            (e) => {
                (M(e, { preventScroll: !0 }),
                    O.current?.scrollTo({ top: 0, behavior: y.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [M],
        );
    return (0, l.jsx)("div", {
        className: u()(ec.MY, ed.T),
        children: (0, l.jsxs)("main", {
            className: ec.iW,
            children: [
                E || !I
                    ? null
                    : (0, l.jsx)(N.A, {
                          title: T.intl.string(G.default.gy7byi),
                          description: T.intl.string(G.default["dkv/WO"]),
                          icons: er.ir,
                          onDrop: _,
                      }),
                (0, l.jsx)(h.Ip, {
                    ref: O,
                    className: ec.XG,
                    children: (0, l.jsxs)("div", {
                        className: ec.Qs,
                        children: [
                            (0, l.jsx)(f.h, { color: "blue", className: ec.D7, "aria-hidden": !0 }),
                            (0, l.jsx)("div", {
                                className: ec.fi,
                                children: (0, l.jsxs)(v.F, {
                                    component: (0, l.jsxs)("div", {
                                        className: ec.wx,
                                        children: [
                                            (0, l.jsxs)(g.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    T.intl.string(G.default["t5Ls6/"]),
                                                    (0, l.jsx)(m.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: ec.L5,
                                                        children: r,
                                                    }),
                                                ],
                                            }),
                                            (0, l.jsx)(m.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: ec.h_,
                                                children: T.intl.string(G.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        I
                                            ? (0, l.jsxs)("div", {
                                                  className: ec.DA,
                                                  children: [
                                                      (0, l.jsx)(q.A, { ...k, variant: "serverHome" }),
                                                      D,
                                                      (0, l.jsx)(m.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: ec.C5,
                                                          children: T.intl.string(G.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : (0, l.jsxs)("div", {
                                                  className: u()(ec.DA, ec.C5),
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
                                        null != A
                                            ? (0, l.jsx)(et, {
                                                  title: T.intl.string(G.default.CQoo1j),
                                                  action: (0, l.jsx)(z, { noteId: A.id }),
                                                  children: (0, l.jsx)(w, { note: A }, A.id),
                                              })
                                            : null,
                                        C
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsx)(
                                                          en,
                                                          {
                                                              title: T.intl.string(G.default.edgGBJ),
                                                              projects: c,
                                                              guildId: a,
                                                          },
                                                          `${a}-participating`,
                                                      ),
                                                      (0, l.jsx)(
                                                          en,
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
                                              ? (0, l.jsx)(eo, { guildId: a, failed: "error" === x })
                                              : null,
                                        C || "success" !== x ? (0, l.jsx)(p.c, { className: ec.yF }) : null,
                                        (0, l.jsx)(et, {
                                            title: T.intl.string(G.default.sJEboV),
                                            children: (0, l.jsx)(H, { inspirations: S, onCopyPrompt: I ? J : void 0 }),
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
var em = t(652215);
function ex(e) {
    let { guildId: s, projectId: t } = e,
        o = (0, n.yK)([r.Ay], () => r.Ay.getSelfMember(s)?.roles ?? [], [s]),
        u = (0, n.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(s);
                return null != e && c.A.can(em.xBc.MANAGE_GUILD, e);
            },
            [s],
        ),
        m = t ?? null;
    return (
        i.useEffect(() => {
            (0, O.listProjects)(s);
        }, [s, o, u]),
        i.useEffect(() => {
            (0, O.dm)(s, null);
        }, [s, m]),
        i.useEffect(() => {
            null != m && (0, a.bG)({ pathname: (0, U.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, l.jsx)(eu, { guildId: s })
    );
}
