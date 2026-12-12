var t = i(477900),
    e = i(582128),
    r = i(855986),
    o = i(782603),
    s = i(780338),
    a = i(165862),
    c = i(477782),
    u = i(609731),
    d = i(788120),
    g = i(625903),
    p = i(173936),
    j = i(473935),
    x = i(265872),
    b = i(866665),
    h = i(408278),
    f = i(365199),
    A = i(287809),
    y = i(957565),
    m = i(596556),
    I = i(827813),
    D = i(697712),
    P = i(137801),
    v = i(273569),
    C = i(616334),
    U = i(260498),
    X = i(530165),
    k = i(189714),
    z = i(733791),
    S = i(127139),
    W = i(167483),
    G = i(256616),
    O = i(719588),
    w = i(258576),
    E = i(146587),
    N = i(552821);
function R(l) {
    let {
            projectId: n,
            projectName: i,
            guildId: e,
            projectGuildId: x,
            isOwner: b,
            canRemix: h,
            onPublish: f,
            publishLabel: N,
            publishDisabled: R = !1,
            onExport: Y,
            onImport: _,
            onRemix: q,
            onConnectTool: H,
            onHistory: K,
            onDismiss: V,
            onCloseMenu: F,
        } = l,
        L = (0, k.iI)(n),
        M = (0, O.A)(n, i),
        B = (0, z.CU)(n) && b,
        Q = (0, z.nO)(n),
        Z = (0, X.UC)(n),
        $ = (0, r.bG)(
            [U.Ay],
            () => {
                let l = U.Ay.getProject(n);
                return null != l && (0, U.jf)(l);
            },
            [n],
        ),
        J = (0, r.bG)([U.Ay], () => (0, D._)(U.Ay.getProject(n)), [n]),
        T = (0, r.bG)([I.A], () => I.A.isPinned(n), [n]),
        ll = (0, r.bG)([m.Ay, A.default], () => m.Ay.isAccessRefused(n, A.default.getCurrentUser()?.id), [n]),
        ln = (b || $) && !ll,
        li = null != q && h,
        lt = b && null != _,
        le = y.p5 && null != e,
        lr = null != Y || lt || null != H || null != K,
        lo = L ? o.BellIcon : s.BellSlashIcon;
    return (0, t.jsxs)(a.W, {
        "data-menu-migrated": !0,
        navId: `conjure-project-actions-${n}`,
        "aria-label": E.intl.string(E.t.ogxXGq),
        onClose: F,
        onSelect: F,
        children: [
            J || T
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          T
                              ? (0, t.jsx)(c.Dr, {
                                    id: "open-pinned-app",
                                    label: E.intl.string(w.default.g9lhyb),
                                    action: () => (0, P.gD)(n),
                                })
                              : null,
                          T
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpin-from-rail",
                                    label: E.intl.string(w.default.fQk4Zq),
                                    icon: u.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: u.PinUprightSlashIcon },
                                    action: () => (0, P.Kv)(n),
                                })
                              : (0, t.jsx)(c.Dr, {
                                    id: "pin-to-rail",
                                    label: E.intl.string(w.default.ACVCM1),
                                    icon: d.PinUprightIcon,
                                    leadingAccessory: { type: "icon", icon: d.PinUprightIcon },
                                    action: () => (0, P.x9)(n, i),
                                }),
                      ],
                  })
                : null,
            null != f
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "publish",
                          label: N ?? E.intl.string(w.default["120EFN"]),
                          disabled: R,
                          action: f,
                      }),
                  })
                : null,
            li || b || ln
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          li
                              ? (0, t.jsx)(c.Dr, { id: "remix", label: E.intl.string(w.default.XWgAfc), action: q })
                              : null,
                          b
                              ? (0, t.jsx)(c.Dr, {
                                    id: "move",
                                    label: E.intl.string(w.default.J9OF2X),
                                    action: () => (0, v.A)(n, e ?? null),
                                })
                              : null,
                          ln
                              ? (0, t.jsx)(c.Dr, {
                                    id: "settings",
                                    label: E.intl.string(w.default.FzfmQ8),
                                    icon: g.SettingsIcon,
                                    leadingAccessory: { type: "icon", icon: g.SettingsIcon },
                                    action: () =>
                                        (0, C.A)(n, { guildId: x ?? e, initialTab: "project", isPreview: !0 }),
                                })
                              : null,
                      ],
                  })
                : null,
            le
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "copy-link",
                          label: E.intl.string(E.t.WqhZss),
                          icon: p.LinkIcon,
                          leadingAccessory: { type: "icon", icon: p.LinkIcon },
                          action: () => (0, S.V)(e, n),
                      }),
                  })
                : null,
            (0, t.jsxs)(c.rX, {
                children: [
                    (0, t.jsx)(c.Dr, {
                        id: "mute",
                        label: E.intl.string(L ? w.default.s9rCuH : w.default["a+i/As"]),
                        icon: lo,
                        leadingAccessory: { type: "icon", icon: lo },
                        action: () => (0, k.$L)(n, !L),
                    }),
                    null != V
                        ? (0, t.jsx)(c.Dr, { id: "dismiss", label: E.intl.string(w.default.bWzWw9), action: V })
                        : null,
                ],
            }),
            lr
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          null != Y
                              ? (0, t.jsx)(c.Dr, { id: "export", label: E.intl.string(w.default.WsEEP7), action: Y })
                              : null,
                          lt
                              ? (0, t.jsx)(c.Dr, { id: "import", label: E.intl.string(w.default.rWGY3e), action: _ })
                              : null,
                          null != H
                              ? (0, t.jsx)(c.Dr, {
                                    id: "connect-tool",
                                    label: E.intl.string(w.default.yOIql5),
                                    action: H,
                                })
                              : null,
                          null != K
                              ? (0, t.jsx)(c.Dr, {
                                    id: "history",
                                    label: E.intl.string(w.default["3hIVou"]),
                                    action: K,
                                })
                              : null,
                      ],
                  })
                : null,
            B || Q || null != Z || b || y.p5
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          B
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish",
                                    label: E.intl.string(w.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let l = U.Ay.getProject(n);
                                        null != l && (0, G.A)({ project: l });
                                    },
                                })
                              : null,
                          Q
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: E.intl.string(w.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = U.Ay.getProject(n);
                                        null != l && (0, G.A)({ project: l });
                                    },
                                })
                              : null,
                          null != Z
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-from-server",
                                    label: E.intl.string(w.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = U.Ay.getProject(n);
                                        null != l && (0, W.A)({ project: l, target: Z, action: "remove" });
                                    },
                                })
                              : null,
                          b
                              ? (0, t.jsx)(c.Dr, {
                                    id: "delete",
                                    label: E.intl.string(E.t.oyYWHE),
                                    color: "danger",
                                    action: M,
                                })
                              : null,
                          y.p5
                              ? (0, t.jsx)(c.Dr, {
                                    id: "copy-project-id",
                                    label: E.intl.string(w.default["nm/zuU"]),
                                    icon: j.IdIcon,
                                    leadingAccessory: { type: "icon", icon: j.IdIcon },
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
            return (0, t.jsx)(x.Y, {
                targetElementRef: n,
                position: "bottom",
                align: "right",
                animation: x.Y.Animation.NONE,
                renderPopout: (n) => {
                    let { closePopout: i } = n;
                    return (0, t.jsx)(R, { ...l, onCloseMenu: i });
                },
                children: (l, i) => {
                    let { onClick: e } = l,
                        { isShown: r } = i;
                    return (0, t.jsx)("div", {
                        ref: n,
                        className: N.h,
                        children: (0, t.jsx)(b.m, {
                            text: E.intl.string(E.t["UKOtz+"]),
                            children: (0, t.jsx)(h.K, {
                                icon: f.MoreHorizontalIcon,
                                size: "sm",
                                variant: "icon-only",
                                "aria-label": E.intl.string(E.t["UKOtz+"]),
                                "aria-haspopup": "menu",
                                "aria-expanded": r,
                                onClick: e,
                            }),
                        }),
                    });
                },
            });
        },
        z: R,
    },
);
