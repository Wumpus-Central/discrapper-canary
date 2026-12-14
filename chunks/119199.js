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
    f = i(365199),
    h = i(287809),
    A = i(957565),
    m = i(596556),
    y = i(827813),
    D = i(697712),
    I = i(137801),
    P = i(273569),
    v = i(616334),
    C = i(260498),
    U = i(530165),
    X = i(189714),
    z = i(733791),
    S = i(127139),
    G = i(167483),
    O = i(256616),
    W = i(719588),
    k = i(258576),
    w = i(146587),
    E = i(552821);
function N(l) {
    let {
            projectId: n,
            projectName: i,
            guildId: e,
            projectGuildId: j,
            isOwner: x,
            canRemix: b,
            onPublish: f,
            publishLabel: E,
            publishDisabled: N = !1,
            onExport: R,
            onImport: Y,
            onRemix: _,
            onConnectTool: H,
            onHistory: K,
            onDismiss: q,
            onCloseMenu: F,
        } = l,
        M = (0, X.iI)(n),
        V = (0, W.A)(n, i),
        B = (0, z.CU)(n) && x,
        Q = (0, z.nO)(n),
        $ = (0, U.UC)(n),
        J = (0, r.bG)(
            [C.Ay],
            () => {
                let l = C.Ay.getProject(n);
                return null != l && (0, C.jf)(l);
            },
            [n],
        ),
        L = (0, r.bG)([C.Ay], () => (0, D._)(C.Ay.getProject(n)), [n]),
        T = (0, r.bG)([y.A], () => y.A.isPinned(n), [n]),
        Z = (0, r.bG)([m.Ay, h.default], () => m.Ay.isAccessRefused(n, h.default.getCurrentUser()?.id), [n]),
        ll = (x || J) && !Z,
        ln = null != _ && b,
        li = x && null != Y,
        lt = null != R || li || null != H || null != K,
        le = M ? o.BellIcon : a.BellSlashIcon;
    return (0, t.jsxs)(s.W, {
        "data-menu-migrated": !0,
        navId: `conjure-project-actions-${n}`,
        "aria-label": w.intl.string(w.t.ogxXGq),
        onClose: F,
        onSelect: F,
        children: [
            L || T
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          T
                              ? (0, t.jsx)(c.Dr, {
                                    id: "open-pinned-app",
                                    label: w.intl.string(k.default.g9lhyb),
                                    action: () => (0, I.gD)(n),
                                })
                              : null,
                          T
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpin-from-rail",
                                    label: w.intl.string(k.default.fQk4Zq),
                                    icon: u.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: u.PinUprightSlashIcon },
                                    action: () => (0, I.Kv)(n),
                                })
                              : (0, t.jsx)(c.Dr, {
                                    id: "pin-to-rail",
                                    label: w.intl.string(k.default.ACVCM1),
                                    icon: d.PinUprightIcon,
                                    leadingAccessory: { type: "icon", icon: d.PinUprightIcon },
                                    action: () => (0, I.x9)(n, i),
                                }),
                      ],
                  })
                : null,
            null != f
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "publish",
                          label: E ?? w.intl.string(k.default["120EFN"]),
                          disabled: N,
                          action: f,
                      }),
                  })
                : null,
            ln || x || ll
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          ln
                              ? (0, t.jsx)(c.Dr, { id: "remix", label: w.intl.string(k.default.XWgAfc), action: _ })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "move",
                                    label: w.intl.string(k.default.J9OF2X),
                                    action: () => (0, P.A)(n, e ?? null),
                                })
                              : null,
                          ll
                              ? (0, t.jsx)(c.Dr, {
                                    id: "settings",
                                    label: w.intl.string(k.default.FzfmQ8),
                                    icon: g.SettingsIcon,
                                    leadingAccessory: { type: "icon", icon: g.SettingsIcon },
                                    action: () =>
                                        (0, v.A)(n, { guildId: j ?? e, initialTab: "project", isPreview: !0 }),
                                })
                              : null,
                      ],
                  })
                : null,
            (0, t.jsxs)(c.rX, {
                children: [
                    (0, t.jsx)(c.Dr, {
                        id: "mute",
                        label: w.intl.string(M ? k.default.s9rCuH : k.default["a+i/As"]),
                        icon: le,
                        leadingAccessory: { type: "icon", icon: le },
                        action: () => (0, X.$L)(n, !M),
                    }),
                    null != q
                        ? (0, t.jsx)(c.Dr, { id: "dismiss", label: w.intl.string(k.default.bWzWw9), action: q })
                        : null,
                ],
            }),
            lt
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          null != R
                              ? (0, t.jsx)(c.Dr, { id: "export", label: w.intl.string(k.default.WsEEP7), action: R })
                              : null,
                          li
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
            B || Q || null != $ || x || A.p5
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          B
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish",
                                    label: w.intl.string(k.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let l = C.Ay.getProject(n);
                                        null != l && (0, O.A)({ project: l });
                                    },
                                })
                              : null,
                          Q
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: w.intl.string(k.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = C.Ay.getProject(n);
                                        null != l && (0, O.A)({ project: l });
                                    },
                                })
                              : null,
                          null != $
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-from-server",
                                    label: w.intl.string(k.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = C.Ay.getProject(n);
                                        null != l && (0, G.A)({ project: l, target: $, action: "remove" });
                                    },
                                })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "delete",
                                    label: w.intl.string(w.t.oyYWHE),
                                    color: "danger",
                                    action: V,
                                })
                              : null,
                          A.p5
                              ? (0, t.jsx)(c.Dr, {
                                    id: "copy-project-id",
                                    label: w.intl.string(k.default["nm/zuU"]),
                                    icon: p.IdIcon,
                                    leadingAccessory: { type: "icon", icon: p.IdIcon },
                                    action: () => (0, S.o)(n),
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
                    return (0, t.jsx)(N, { ...l, onCloseMenu: i });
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
                                icon: f.MoreHorizontalIcon,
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
        z: N,
    },
);
