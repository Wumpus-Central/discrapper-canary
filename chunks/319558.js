(i.r(n), i.d(n, { default: () => N }));
var l = i(477900),
    t = i(582128),
    a = i(806163),
    c = i(837381),
    o = i(855986),
    r = i(602853),
    d = i(646514),
    s = i(862328),
    u = i(812993),
    p = i(67811),
    h = i(442433),
    g = i(941971),
    j = i(900848),
    A = i(550591),
    m = i(771640),
    y = i(751841),
    x = i(233470),
    f = i(260498),
    v = i(522265),
    C = i(104299),
    I = i(827813),
    b = i(373766),
    w = i(165862),
    D = i(477782),
    M = i(534890),
    k = i(112173),
    S = i(152367),
    P = i(609731),
    _ = i(697712),
    K = i(192074),
    Z = i(844043),
    B = i(137801),
    T = i(215380),
    U = i(146587);
function W(e) {
    let { project: n } = e,
        i = (0, _.yr)(n),
        { canReorder: t } = (0, K.Ay)(n, { connect: !1 });
    return (0, l.jsxs)(w.W, {
        "data-menu-migrated": !0,
        navId: `conjure-pinned-app-${n.id}`,
        onClose: h.Z_,
        onSelect: h.Z_,
        "aria-label": n.name,
        children: [
            (0, l.jsxs)(D.rX, {
                children: [
                    i
                        ? (0, l.jsx)(D.Dr, {
                              id: "open-bot-chat",
                              label: U.intl.string(T.default["1IDTvc"]),
                              icon: M.ChatIcon,
                              leadingAccessory: { type: "icon", icon: M.ChatIcon },
                              action: () => (0, B.gD)(n.id, { openBotChat: !0 }),
                          })
                        : null,
                    t
                        ? (0, l.jsx)(D.Dr, {
                              id: "reorder-views",
                              label: U.intl.string(T.default["i/26hH"]),
                              icon: k.ArrowsUpDownIcon,
                              leadingAccessory: { type: "icon", icon: k.ArrowsUpDownIcon },
                              action: () => (0, Z.A)(n),
                          })
                        : null,
                    (0, l.jsx)(D.Dr, {
                        id: "edit-app",
                        label: U.intl.string(T.default.jMMrDM),
                        icon: S.MagicWandIcon,
                        leadingAccessory: { type: "icon", icon: S.MagicWandIcon },
                        action: () => (0, B.gD)(n.id, { edit: !0 }),
                    }),
                ],
            }),
            (0, l.jsx)(D.rX, {
                children: (0, l.jsx)(D.Dr, {
                    id: "unpin",
                    label: U.intl.string(T.default.fQk4Zq),
                    icon: P.PinUprightSlashIcon,
                    leadingAccessory: { type: "icon", icon: P.PinUprightSlashIcon },
                    action: () => (0, B.Kv)(n.id),
                }),
            }),
        ],
    });
}
var z = i(17545);
function E(e) {
    let { project: n, selected: i } = e,
        [a, o] = t.useState(!1),
        y = (0, r.r)(d.A.modules.guildbar.AVATAR_SIZE),
        { url: x, glyphSize: f } = (0, v.A)(n, 2 * y),
        I = (0, c.Vd)(`conjure-app-${n.id}`),
        { hasUnread: w, mentionCount: D } = (0, b.nC)(n),
        M = t.useCallback(() => (0, B.gD)(n.id, w || D > 0 ? { openBotChat: !0 } : void 0), [n.id, w, D]),
        k = t.useCallback((e) => (0, h.jA)(e, () => (0, l.jsx)(W, { project: n })), [n]),
        S = D > 0 ? U.intl.formatToPlainString(U.t.hKarnZ, { name: n.name, mentions: D }) : n.name;
    return (0, l.jsxs)(j.c, {
        children: [
            (0, l.jsx)(g.A, { overlay: !0, hovered: a, selected: i, unread: w }),
            (0, l.jsx)(A.A, {
                hideOnClick: !0,
                text: n.name,
                selected: i,
                children: (0, l.jsx)(s.Q, {
                    selected: i,
                    lowerBadge: D > 0 ? (0, m.wN)(D, void 0, !0) : null,
                    lowerBadgeSize: { width: (0, u.o6)(D) },
                    children: (0, l.jsx)(p.j, {
                        ariaLabel: S,
                        name: null != x ? n.name : void 0,
                        icon: x,
                        selected: i || a,
                        onMouseEnter: () => o(!0),
                        onMouseLeave: () => o(!1),
                        onClick: M,
                        onContextMenu: k,
                        "aria-selected": i,
                        ...I,
                        children:
                            null == x
                                ? (0, l.jsx)("div", {
                                      className: z.T,
                                      children: (0, l.jsx)(C.A, {
                                          applicationId: n.application_id,
                                          name: n.name,
                                          glyphSize: Math.round(f / 2),
                                          className: z.V,
                                      }),
                                  })
                                : null,
                    }),
                }),
            }),
        ],
    });
}
function N() {
    let e = (0, y.WJ)((0, a.zy)().pathname),
        n = (0, o.yK)([I.A], () => [...I.A.getPinnedProjectIds()]),
        i = t.useMemo(() => (null == e || n.includes(e) ? n : [...n, e]), [n, e]),
        c = (0, o.yK)([f.Ay], () => i.filter((e) => null == f.Ay.getProject(e)), [i]);
    t.useEffect(() => {
        c.length > 0 && (0, x.tF)(c);
    }, [c]);
    let r = (0, o.yK)(
        [f.Ay],
        () => i.map((e) => f.Ay.getProject(e)).filter((e) => null != e && "user" === e.install_scope),
        [i],
    );
    return 0 === r.length
        ? null
        : (0, l.jsx)(l.Fragment, { children: r.map((n) => (0, l.jsx)(E, { project: n, selected: n.id === e }, n.id)) });
}
