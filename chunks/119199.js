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
    m = i(596556),
    A = i(273569),
    y = i(616334),
    I = i(260498),
    D = i(530165),
    v = i(189714),
    C = i(733791),
    X = i(127139),
    k = i(167483),
    z = i(256616),
    P = i(719588),
    W = i(258576),
    O = i(146587),
    w = i(552821);
function E(l) {
    let {
            projectId: n,
            projectName: i,
            guildId: e,
            projectGuildId: j,
            isOwner: p,
            canRemix: x,
            onPublish: b,
            publishLabel: w,
            publishDisabled: E = !1,
            onExport: S,
            onImport: U,
            onRemix: G,
            onConnectTool: N,
            onHistory: R,
            onDismiss: Y,
            onCloseMenu: H,
        } = l,
        _ = (0, v.iI)(n),
        q = (0, P.A)(n, i),
        F = (0, C.CU)(n) && p,
        K = (0, C.nO)(n),
        L = (0, D.UC)(n),
        V = (0, r.bG)(
            [I.Ay],
            () => {
                let l = I.Ay.getProject(n);
                return null != l && (0, I.jf)(l);
            },
            [n],
        ),
        B = (0, r.bG)([m.Ay, f.default], () => m.Ay.isAccessRefused(n, f.default.getCurrentUser()?.id), [n]),
        M = (p || V) && !B,
        $ = null != G && x,
        J = p && null != U,
        Q = h.p5 && null != e,
        T = null != S || J || null != N || null != R,
        Z = _ ? o.BellIcon : s.BellSlashIcon;
    return (0, t.jsxs)(a.W, {
        "data-menu-migrated": !0,
        navId: `conjure-project-actions-${n}`,
        "aria-label": O.intl.string(O.t.ogxXGq),
        onClose: H,
        onSelect: H,
        children: [
            null != b
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "publish",
                          label: w ?? O.intl.string(W.default["120EFN"]),
                          disabled: E,
                          action: b,
                      }),
                  })
                : null,
            $ || p || M
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          $
                              ? (0, t.jsx)(c.Dr, { id: "remix", label: O.intl.string(W.default.XWgAfc), action: G })
                              : null,
                          p
                              ? (0, t.jsx)(c.Dr, {
                                    id: "move",
                                    label: O.intl.string(W.default.J9OF2X),
                                    action: () => (0, A.A)(n, e ?? null),
                                })
                              : null,
                          M
                              ? (0, t.jsx)(c.Dr, {
                                    id: "settings",
                                    label: O.intl.string(W.default.FzfmQ8),
                                    icon: u.SettingsIcon,
                                    leadingAccessory: { type: "icon", icon: u.SettingsIcon },
                                    action: () =>
                                        (0, y.A)(n, { guildId: j ?? e, initialTab: "project", isPreview: !0 }),
                                })
                              : null,
                      ],
                  })
                : null,
            Q
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "copy-link",
                          label: O.intl.string(O.t.WqhZss),
                          icon: d.LinkIcon,
                          leadingAccessory: { type: "icon", icon: d.LinkIcon },
                          action: () => (0, X.V)(e, n),
                      }),
                  })
                : null,
            (0, t.jsxs)(c.rX, {
                children: [
                    (0, t.jsx)(c.Dr, {
                        id: "mute",
                        label: O.intl.string(_ ? W.default.s9rCuH : W.default["a+i/As"]),
                        icon: Z,
                        leadingAccessory: { type: "icon", icon: Z },
                        action: () => (0, v.$L)(n, !_),
                    }),
                    null != Y
                        ? (0, t.jsx)(c.Dr, { id: "dismiss", label: O.intl.string(W.default.bWzWw9), action: Y })
                        : null,
                ],
            }),
            T
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          null != S
                              ? (0, t.jsx)(c.Dr, { id: "export", label: O.intl.string(W.default.WsEEP7), action: S })
                              : null,
                          J
                              ? (0, t.jsx)(c.Dr, { id: "import", label: O.intl.string(W.default.rWGY3e), action: U })
                              : null,
                          null != N
                              ? (0, t.jsx)(c.Dr, {
                                    id: "connect-tool",
                                    label: O.intl.string(W.default.yOIql5),
                                    action: N,
                                })
                              : null,
                          null != R
                              ? (0, t.jsx)(c.Dr, {
                                    id: "history",
                                    label: O.intl.string(W.default["3hIVou"]),
                                    action: R,
                                })
                              : null,
                      ],
                  })
                : null,
            F || K || null != L || p || h.p5
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          F
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish",
                                    label: O.intl.string(W.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let l = I.Ay.getProject(n);
                                        null != l && (0, z.A)({ project: l });
                                    },
                                })
                              : null,
                          K
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: O.intl.string(W.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = I.Ay.getProject(n);
                                        null != l && (0, z.A)({ project: l });
                                    },
                                })
                              : null,
                          null != L
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-from-server",
                                    label: O.intl.string(W.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = I.Ay.getProject(n);
                                        null != l && (0, k.A)({ project: l, target: L, action: "remove" });
                                    },
                                })
                              : null,
                          p
                              ? (0, t.jsx)(c.Dr, {
                                    id: "delete",
                                    label: O.intl.string(O.t.oyYWHE),
                                    color: "danger",
                                    action: q,
                                })
                              : null,
                          h.p5
                              ? (0, t.jsx)(c.Dr, {
                                    id: "copy-project-id",
                                    label: O.intl.string(W.default["nm/zuU"]),
                                    icon: g.IdIcon,
                                    leadingAccessory: { type: "icon", icon: g.IdIcon },
                                    action: () => (0, X.o)(n),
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
                    return (0, t.jsx)(E, { ...l, onCloseMenu: i });
                },
                children: (l, i) => {
                    let { onClick: e } = l,
                        { isShown: r } = i;
                    return (0, t.jsx)("div", {
                        ref: n,
                        className: w.h,
                        children: (0, t.jsx)(p.m, {
                            text: O.intl.string(O.t["UKOtz+"]),
                            children: (0, t.jsx)(x.K, {
                                icon: b.MoreHorizontalIcon,
                                size: "sm",
                                variant: "icon-only",
                                "aria-label": O.intl.string(O.t["UKOtz+"]),
                                "aria-haspopup": "menu",
                                "aria-expanded": r,
                                onClick: e,
                            }),
                        }),
                    });
                },
            });
        },
        z: E,
    },
);
