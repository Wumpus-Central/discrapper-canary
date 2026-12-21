var t = i(477900),
    e = i(582128),
    r = i(855986),
    a = i(782603),
    o = i(780338),
    s = i(165862),
    c = i(477782),
    d = i(609731),
    u = i(788120),
    g = i(625903),
    j = i(473935);
if (221552 == i.j) var p = i(954040);
if (221552 == i.j) var x = i(866665);
if (221552 == i.j) var b = i(408278);
if (221552 == i.j) var f = i(365199);
var h = i(957565),
    A = i(2177),
    m = i(827813),
    y = i(697712),
    D = i(137801),
    I = i(273569),
    v = i(616334),
    P = i(260498),
    C = i(530165),
    U = i(189714),
    X = i(733791),
    z = i(127139),
    S = i(167483),
    W = i(256616),
    k = i(719588),
    w = i(215380),
    E = i(146587),
    G = i(552821);
function O(l) {
    let {
            projectId: n,
            projectName: i,
            guildId: e,
            projectGuildId: p,
            isOwner: x,
            canRemix: b,
            onPublish: f,
            publishLabel: G,
            publishDisabled: O = !1,
            onExport: N,
            onImport: Y,
            onRemix: _,
            onHistory: H,
            onDismiss: K,
            onCloseMenu: R,
        } = l,
        F = (0, U.iI)(n),
        M = (0, k.A)(n, i),
        V = (0, X.CU)(n) && x,
        q = (0, X.nO)(n),
        B = (0, C.UC)(n),
        Q = (0, r.bG)(
            [P.Ay],
            () => {
                let l = P.Ay.getProject(n);
                return null != l && (0, P.jf)(l);
            },
            [n],
        ),
        $ = (0, r.bG)([P.Ay], () => (0, y._)(P.Ay.getProject(n)), [n]),
        J = (0, r.bG)([m.A], () => m.A.isPinned(n), [n]),
        L = (0, A.A)(n),
        T = (x || Q) && !L,
        Z = null != _ && b,
        ll = x && null != Y,
        ln = null != N || ll || null != H,
        li = F ? a.BellIcon : o.BellSlashIcon;
    return (0, t.jsxs)(s.W, {
        "data-menu-migrated": !0,
        navId: `conjure-project-actions-${n}`,
        "aria-label": E.intl.string(E.t.ogxXGq),
        onClose: R,
        onSelect: R,
        children: [
            $ || J
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          J
                              ? (0, t.jsx)(c.Dr, {
                                    id: "open-pinned-app",
                                    label: E.intl.string(w.default.g9lhyb),
                                    action: () => (0, D.gD)(n),
                                })
                              : null,
                          J
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpin-from-rail",
                                    label: E.intl.string(w.default.fQk4Zq),
                                    icon: d.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: d.PinUprightSlashIcon },
                                    action: () => (0, D.Kv)(n),
                                })
                              : (0, t.jsx)(c.Dr, {
                                    id: "pin-to-rail",
                                    label: E.intl.string(w.default.ACVCM1),
                                    icon: u.PinUprightIcon,
                                    leadingAccessory: { type: "icon", icon: u.PinUprightIcon },
                                    action: () => (0, D.x9)(n, i),
                                }),
                      ],
                  })
                : null,
            null != f
                ? (0, t.jsx)(c.rX, {
                      children: (0, t.jsx)(c.Dr, {
                          id: "publish",
                          label: G ?? E.intl.string(w.default["120EFN"]),
                          disabled: O,
                          action: f,
                      }),
                  })
                : null,
            Z || x || T
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          Z
                              ? (0, t.jsx)(c.Dr, { id: "remix", label: E.intl.string(w.default.XWgAfc), action: _ })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "move",
                                    label: E.intl.string(w.default.J9OF2X),
                                    action: () => (0, I.A)(n, e ?? null),
                                })
                              : null,
                          T
                              ? (0, t.jsx)(c.Dr, {
                                    id: "settings",
                                    label: E.intl.string(w.default.FzfmQ8),
                                    icon: g.SettingsIcon,
                                    leadingAccessory: { type: "icon", icon: g.SettingsIcon },
                                    action: () =>
                                        (0, v.A)(n, { guildId: p ?? e, initialTab: "project", isPreview: !0 }),
                                })
                              : null,
                      ],
                  })
                : null,
            (0, t.jsxs)(c.rX, {
                children: [
                    (0, t.jsx)(c.Dr, {
                        id: "mute",
                        label: E.intl.string(F ? w.default.s9rCuH : w.default["a+i/As"]),
                        icon: li,
                        leadingAccessory: { type: "icon", icon: li },
                        action: () => (0, U.$L)(n, !F),
                    }),
                    null != K
                        ? (0, t.jsx)(c.Dr, { id: "dismiss", label: E.intl.string(w.default.bWzWw9), action: K })
                        : null,
                ],
            }),
            ln
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          null != N
                              ? (0, t.jsx)(c.Dr, { id: "export", label: E.intl.string(w.default.WsEEP7), action: N })
                              : null,
                          ll
                              ? (0, t.jsx)(c.Dr, { id: "import", label: E.intl.string(w.default.rWGY3e), action: Y })
                              : null,
                          null != H
                              ? (0, t.jsx)(c.Dr, {
                                    id: "history",
                                    label: E.intl.string(w.default["3hIVou"]),
                                    action: H,
                                })
                              : null,
                      ],
                  })
                : null,
            V || q || null != B || x || h.p5
                ? (0, t.jsxs)(c.rX, {
                      children: [
                          V
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish",
                                    label: E.intl.string(w.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let l = P.Ay.getProject(n);
                                        null != l && (0, W.A)({ project: l });
                                    },
                                })
                              : null,
                          q
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: E.intl.string(w.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = P.Ay.getProject(n);
                                        null != l && (0, W.A)({ project: l });
                                    },
                                })
                              : null,
                          null != B
                              ? (0, t.jsx)(c.Dr, {
                                    id: "unpublish-from-server",
                                    label: E.intl.string(w.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let l = P.Ay.getProject(n);
                                        null != l && (0, S.A)({ project: l, target: B, action: "remove" });
                                    },
                                })
                              : null,
                          x
                              ? (0, t.jsx)(c.Dr, {
                                    id: "delete",
                                    label: E.intl.string(E.t.oyYWHE),
                                    color: "danger",
                                    action: M,
                                })
                              : null,
                          h.p5
                              ? (0, t.jsx)(c.Dr, {
                                    id: "copy-project-id",
                                    label: E.intl.string(w.default["nm/zuU"]),
                                    icon: j.IdIcon,
                                    leadingAccessory: { type: "icon", icon: j.IdIcon },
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
            return (0, t.jsx)(p.Y, {
                targetElementRef: n,
                position: "bottom",
                align: "right",
                animation: p.Y.Animation.NONE,
                renderPopout: (n) => {
                    let { closePopout: i } = n;
                    return (0, t.jsx)(O, { ...l, onCloseMenu: i });
                },
                children: (l, i) => {
                    let { onClick: e } = l,
                        { isShown: r } = i;
                    return (0, t.jsx)("div", {
                        ref: n,
                        className: G.h,
                        children: (0, t.jsx)(x.m, {
                            text: E.intl.string(E.t["UKOtz+"]),
                            children: (0, t.jsx)(b.K, {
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
        z: O,
    },
);
