var t = i(477900),
    e = i(582128),
    r = i(855986),
    o = i(782603),
    s = i(780338),
    a = i(165862),
    c = i(477782),
    u = i(625903),
    d = i(173936),
    g = i(473935),
    j = i(265872),
    p = i(866665),
    x = i(408278),
    b = i(365199),
    f = i(287809),
    h = i(957565),
    m = i(540665),
    A = i(738604),
    y = i(273569),
    I = i(616334),
    D = i(260498),
    v = i(530165),
    C = i(189714),
    X = i(733791),
    k = i(127139),
    z = i(167483),
    P = i(256616),
    W = i(719588),
    O = i(258576),
    w = i(792996),
    E = i(552821);
function S(l) {
    let {
            projectId: n,
            projectName: i,
            guildId: j,
            projectGuildId: p,
            isOwner: x,
            canRemix: b,
            onPublish: E,
            publishLabel: S,
            publishDisabled: U = !1,
            onExport: G,
            onImport: N,
            onRemix: R,
            onConnectTool: Y,
            onHistory: H,
            onDismiss: _,
            onCloseMenu: q,
        } = l,
        F = (0, C.iI)(n),
        K = e.useContext(A.bI),
        L = (0, W.A)(n, i),
        V = (0, X.CU)(n) && x,
        B = (0, X.nO)(n),
        M = (0, v.UC)(n),
        $ = (0, r.bG)(
            [D.Ay],
            () => {
                let l = D.Ay.getProject(n);
                return null != l && (0, D.jf)(l);
            },
            [n],
        ),
        J = (0, r.bG)([m.Ay, f.default], () => m.Ay.isAccessRefused(n, f.default.getCurrentUser()?.id), [n]),
        Q = (x || $) && !J,
        T = null != R && b,
        Z = x && null != N,
        ll = h.p5 && null != j,
        ln = null != G || Z || null != Y || null != H,
        li = F ? o.BellIcon : s.BellSlashIcon;
    return (0, t.jsxs)(a.W, {
        "data-menu-migrated": !0,
        navId: `conjure-project-actions-${n}`,
        "aria-label": w.intl.string(w.t.ogxXGq),
        onClose: q,
        onSelect: q,
        children: [
            null != E
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "publish",
                          label: S ?? w.intl.string(O.default["120EFN"]),
                          disabled: U,
                          action: E,
                      }),
                  })
                : null,
            T || x || Q
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          T
                              ? (0, t.jsx)(c.Dr, { id: "remix", label: w.intl.string(O.default.XWgAfc), action: R })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "move",
                                    label: w.intl.string(O.default.J9OF2X),
                                    action: () => (0, y.A)(n, j ?? null),
                                })
                              : null,
                          Q
                              ? (0, t.jsx)(c.Dr, {
                                    id: "settings",
                                    label: w.intl.string(O.default.FzfmQ8),
                                    icon: u.SettingsIcon,
                                    leadingAccessory: { type: "icon", icon: u.SettingsIcon },
                                    action: () =>
                                        (0, I.A)(n, {
                                            guildId: p ?? j,
                                            initialTab: "project",
                                            isPreview: !0,
                                            publishOptions: K,
                                        }),
                                })
                              : null,
                      ],
                  })
                : null,
            ll
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "copy-link",
                          label: w.intl.string(w.t.WqhZss),
                          icon: d.LinkIcon,
                          leadingAccessory: { type: "icon", icon: d.LinkIcon },
                          action: () => (0, k.V)(j, n),
                      }),
                  })
                : null,
            (0, t.jsxs)(c.rX, {
                children: [
                    (0, t.jsx)(c.Dr, {
                        id: "mute",
                        label: w.intl.string(F ? O.default.s9rCuH : O.default["a+i/As"]),
                        icon: li,
                        leadingAccessory: { type: "icon", icon: li },
                        action: () => (0, C.$L)(n, !F),
                    }),
                    null != _
                        ? (0, t.jsx)(c.Dr, { id: "dismiss", label: w.intl.string(O.default.bWzWw9), action: _ })
                        : null,
                ],
            }),
            ln
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          null != G
                              ? (0, t.jsx)(c.Dr, { id: "export", label: w.intl.string(O.default.WsEEP7), action: G })
                              : null,
                          Z
                              ? (0, t.jsx)(c.Dr, { id: "import", label: w.intl.string(O.default.rWGY3e), action: N })
                              : null,
                          null != Y
                              ? (0, t.jsx)(c.Dr, {
                                    id: "connect-tool",
                                    label: w.intl.string(O.default.yOIql5),
                                    action: Y,
                                })
                              : null,
                          null != H
                              ? (0, t.jsx)(c.Dr, {
                                    id: "history",
                                    label: w.intl.string(O.default["3hIVou"]),
                                    action: H,
                                })
                              : null,
                      ],
                  })
                : null,
            V || B || null != M || x || h.p5
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          V
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish",
                                    label: w.intl.string(O.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let l = D.Ay.getProject(n);
                                        null != l && (0, P.A)({ project: l });
                                    },
                                })
                              : null,
                          B
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: w.intl.string(O.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = D.Ay.getProject(n);
                                        null != l && (0, P.A)({ project: l });
                                    },
                                })
                              : null,
                          null != M
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-from-server",
                                    label: w.intl.string(O.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = D.Ay.getProject(n);
                                        null != l && (0, z.A)({ project: l, target: M, action: "remove" });
                                    },
                                })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "delete",
                                    label: w.intl.string(w.t.oyYWHE),
                                    color: "danger",
                                    action: L,
                                })
                              : null,
                          h.p5
                              ? (0, t.jsx)(c.Dr, {
                                    id: "copy-project-id",
                                    label: w.intl.string(O.default["nm/zuU"]),
                                    icon: g.IdIcon,
                                    leadingAccessory: { type: "icon", icon: g.IdIcon },
                                    action: () => (0, k.o)(n),
                                })
                              : null,
                      ],
                  })
                : null,
        ],
    });
}
i.d(
    n,
    {},
    {
        A: function (l) {
            let n = e.useRef(null);
            return (0, t.jsx)(j.Y, {
                targetElementRef: n,
                position: "bottom",
                align: "right",
                animation: j.Y.Animation.NONE,
                renderPopout: (n) => {
                    let { closePopout: i } = n;
                    return (0, t.jsx)(S, { ...l, onCloseMenu: i });
                },
                children: (l, i) => {
                    let { onClick: e } = l,
                        { isShown: r } = i;
                    return (0, t.jsx)("div", {
                        ref: n,
                        className: E.h,
                        children: (0, t.jsx)(p.m, {
                            text: w.intl.string(w.t["UKOtz+"]),
                            children: (0, t.jsx)(x.K, {
                                icon: b.MoreHorizontalIcon,
                                size: "sm",
                                variant: "icon-only",
                                "aria-label": w.intl.string(w.t["UKOtz+"]),
                                "aria-haspopup": "menu",
                                "aria-expanded": r,
                                onClick: e,
                            }),
                        }),
                    });
                },
            });
        },
        z: S,
    },
);
