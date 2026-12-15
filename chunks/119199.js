var t = i(477900),
    e = i(582128),
    r = i(855986),
    o = i(782603),
    a = i(780338),
    s = i(165862),
    c = i(477782),
    u = i(609731),
    d = i(788120),
    g = i(625903),
    p = i(473935),
    j = i(265872),
    x = i(866665),
    b = i(408278),
    h = i(365199),
    f = i(957565),
    A = i(2177),
    m = i(827813),
    y = i(697712),
    D = i(137801),
    I = i(273569),
    P = i(616334),
    v = i(260498),
    C = i(530165),
    U = i(189714),
    X = i(733791),
    z = i(127139),
    S = i(167483),
    O = i(256616),
    W = i(719588),
    k = i(258576),
    w = i(146587),
    E = i(552821);
function G(l) {
    let {
            projectId: n,
            projectName: i,
            guildId: e,
            projectGuildId: j,
            isOwner: x,
            canRemix: b,
            onPublish: h,
            publishLabel: E,
            publishDisabled: G = !1,
            onExport: N,
            onImport: Y,
            onRemix: _,
            onConnectTool: H,
            onHistory: K,
            onDismiss: R,
            onCloseMenu: q,
        } = l,
        F = (0, U.iI)(n),
        M = (0, W.A)(n, i),
        V = (0, X.CU)(n) && x,
        B = (0, X.nO)(n),
        Q = (0, C.UC)(n),
        $ = (0, r.bG)(
            [v.Ay],
            () => {
                let l = v.Ay.getProject(n);
                return null != l && (0, v.jf)(l);
            },
            [n],
        ),
        J = (0, r.bG)([v.Ay], () => (0, y._)(v.Ay.getProject(n)), [n]),
        L = (0, r.bG)([m.A], () => m.A.isPinned(n), [n]),
        T = (0, A.A)(n),
        Z = (x || $) && !T,
        ll = null != _ && b,
        ln = x && null != Y,
        li = null != N || ln || null != H || null != K,
        lt = F ? o.BellIcon : a.BellSlashIcon;
    return (0, t.jsxs)(s.W, {
        "data-menu-migrated": !0,
        navId: `conjure-project-actions-${n}`,
        "aria-label": w.intl.string(w.t.ogxXGq),
        onClose: q,
        onSelect: q,
        children: [
            J || L
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          L
                              ? (0, t.jsx)(c.Dr, {
                                    id: "open-pinned-app",
                                    label: w.intl.string(k.default.g9lhyb),
                                    action: () => (0, D.gD)(n),
                                })
                              : null,
                          L
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpin-from-rail",
                                    label: w.intl.string(k.default.fQk4Zq),
                                    icon: u.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: u.PinUprightSlashIcon },
                                    action: () => (0, D.Kv)(n),
                                })
                              : (0, t.jsx)(c.Dr, {
                                    id: "pin-to-rail",
                                    label: w.intl.string(k.default.ACVCM1),
                                    icon: d.PinUprightIcon,
                                    leadingAccessory: { type: "icon", icon: d.PinUprightIcon },
                                    action: () => (0, D.x9)(n, i),
                                }),
                      ],
                  })
                : null,
            null != h
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "publish",
                          label: E ?? w.intl.string(k.default["120EFN"]),
                          disabled: G,
                          action: h,
                      }),
                  })
                : null,
            ll || x || Z
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          ll
                              ? (0, t.jsx)(c.Dr, { id: "remix", label: w.intl.string(k.default.XWgAfc), action: _ })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "move",
                                    label: w.intl.string(k.default.J9OF2X),
                                    action: () => (0, I.A)(n, e ?? null),
                                })
                              : null,
                          Z
                              ? (0, t.jsx)(c.Dr, {
                                    id: "settings",
                                    label: w.intl.string(k.default.FzfmQ8),
                                    icon: g.SettingsIcon,
                                    leadingAccessory: { type: "icon", icon: g.SettingsIcon },
                                    action: () =>
                                        (0, P.A)(n, { guildId: j ?? e, initialTab: "project", isPreview: !0 }),
                                })
                              : null,
                      ],
                  })
                : null,
            (0, t.jsxs)(c.rX, {
                children: [
                    (0, t.jsx)(c.Dr, {
                        id: "mute",
                        label: w.intl.string(F ? k.default.s9rCuH : k.default["a+i/As"]),
                        icon: lt,
                        leadingAccessory: { type: "icon", icon: lt },
                        action: () => (0, U.$L)(n, !F),
                    }),
                    null != R
                        ? (0, t.jsx)(c.Dr, { id: "dismiss", label: w.intl.string(k.default.bWzWw9), action: R })
                        : null,
                ],
            }),
            li
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          null != N
                              ? (0, t.jsx)(c.Dr, { id: "export", label: w.intl.string(k.default.WsEEP7), action: N })
                              : null,
                          ln
                              ? (0, t.jsx)(c.Dr, { id: "import", label: w.intl.string(k.default.rWGY3e), action: Y })
                              : null,
                          null != H
                              ? (0, t.jsx)(c.Dr, {
                                    id: "connect-tool",
                                    label: w.intl.string(k.default.yOIql5),
                                    action: H,
                                })
                              : null,
                          null != K
                              ? (0, t.jsx)(c.Dr, {
                                    id: "history",
                                    label: w.intl.string(k.default["3hIVou"]),
                                    action: K,
                                })
                              : null,
                      ],
                  })
                : null,
            V || B || null != Q || x || f.p5
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          V
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish",
                                    label: w.intl.string(k.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let l = v.Ay.getProject(n);
                                        null != l && (0, O.A)({ project: l });
                                    },
                                })
                              : null,
                          B
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: w.intl.string(k.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = v.Ay.getProject(n);
                                        null != l && (0, O.A)({ project: l });
                                    },
                                })
                              : null,
                          null != Q
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-from-server",
                                    label: w.intl.string(k.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = v.Ay.getProject(n);
                                        null != l && (0, S.A)({ project: l, target: Q, action: "remove" });
                                    },
                                })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "delete",
                                    label: w.intl.string(w.t.oyYWHE),
                                    color: "danger",
                                    action: M,
                                })
                              : null,
                          f.p5
                              ? (0, t.jsx)(c.Dr, {
                                    id: "copy-project-id",
                                    label: w.intl.string(k.default["nm/zuU"]),
                                    icon: p.IdIcon,
                                    leadingAccessory: { type: "icon", icon: p.IdIcon },
                                    action: () => (0, z.o)(n),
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
                    return (0, t.jsx)(G, { ...l, onCloseMenu: i });
                },
                children: (l, i) => {
                    let { onClick: e } = l,
                        { isShown: r } = i;
                    return (0, t.jsx)("div", {
                        ref: n,
                        className: E.h,
                        children: (0, t.jsx)(x.m, {
                            text: w.intl.string(w.t["UKOtz+"]),
                            children: (0, t.jsx)(b.K, {
                                icon: h.MoreHorizontalIcon,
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
        z: G,
    },
);
