var t = n(477900),
    o = n(582128),
    a = n(165862),
    d = n(477782),
    c = n(885574),
    r = n(548411),
    s = n(554830),
    l = n(39623),
    g = n(952270),
    u = n(442433),
    b = n(287809),
    h = n(620143),
    p = n(988341),
    f = n(234e3),
    y = n(861304),
    I = n(327791),
    _ = n(470739),
    x = n(577931),
    m = n(792996);
n.d(
    i,
    {},
    {
        default: function (e) {
            let { badge: i, onClosePopout: n, onAction: A, onSelect: L } = e,
                { reorderableBadges: v, hiddenBadges: C } = (0, x.A)(),
                w = (0, I.A)(),
                B = p.HG.has(i.badge_id),
                j = i.hidden ?? !1,
                k = !0 === i.has_updates,
                D = (0, h.e)({ location: "BadgeCustomizationContextMenu", hasUnread: k }) && k,
                S = D ? m.intl.string(null != i.previous_acked_tier ? m.t.s0Zos2 : m.t.QMt1Qx) : void 0,
                E = o.useMemo(
                    () =>
                        v.map((e) => {
                            let { badge_id: i } = e;
                            return i;
                        }),
                    [v],
                ),
                M = E.indexOf(i.badge_id),
                R = w && -1 !== M,
                U = 0 === M,
                z = M === E.length - 1;
            function X(e) {
                (A(i.badge_id),
                    (0, f.RC)({
                        badgeId: i.badge_id,
                        hidden: e,
                        reorderableBadgeIds: E,
                        hiddenBadgeIds: C.map((e) => {
                            let { badge_id: i } = e;
                            return i;
                        }),
                        canReorder: w,
                    }));
            }
            return (0, t.jsx)(a.W, {
                navId: "badge-customization-context",
                onClose: u.Z_,
                "aria-label": m.intl.string(m.t["2ia+9V"]),
                onSelect: L,
                children: (0, t.jsxs)(d.rX, {
                    label: i.name,
                    children: [
                        (0, t.jsx)(d.Dr, {
                            id: "view-badge-details",
                            iconLeft: c.CircleInformationIcon,
                            leadingAccessory: { type: "icon", icon: c.CircleInformationIcon },
                            label: m.intl.string(m.t["2ia+9V"]),
                            subtext: S ?? (B ? m.intl.string((0, p.hK)(i.badge_id)) : void 0),
                            action: function () {
                                ((0, y.default)({
                                    actionName: "badge_directory_opened",
                                    badge: i,
                                    displayedUserId: b.default.getCurrentUser()?.id,
                                    isSociallyNavigated: !1,
                                    hasUnreadIndicator: D,
                                    source: "customize_popout",
                                }),
                                    n(),
                                    (0, _.openBadgeDirectoryModal)({
                                        initialBadgeId: i.badge_id,
                                        viewingCurrentUserBadges: !0,
                                    }));
                            },
                        }),
                        R &&
                            !U &&
                            (0, t.jsx)(d.Dr, {
                                id: "move-badge-to-front",
                                iconLeft: r.ArrowLargeLeftIcon,
                                leadingAccessory: { type: "icon", icon: r.ArrowLargeLeftIcon },
                                label: m.intl.string(m.t.BpXa17),
                                action: function () {
                                    (0, f.hB)((0, f.i1)(E, M, 0));
                                },
                            }),
                        R &&
                            !z &&
                            (0, t.jsx)(d.Dr, {
                                id: "move-badge-to-back",
                                iconLeft: s.ArrowLargeRightIcon,
                                leadingAccessory: { type: "icon", icon: s.ArrowLargeRightIcon },
                                label: m.intl.string(m.t["4/7x+3"]),
                                action: function () {
                                    (0, f.hB)((0, f.i1)(E, M, E.length - 1));
                                },
                            }),
                        j
                            ? (0, t.jsx)(d.Dr, {
                                  id: "unhide-badge",
                                  iconLeft: l.EyeIcon,
                                  leadingAccessory: { type: "icon", icon: l.EyeIcon },
                                  label: m.intl.string(m.t.RXOPc3),
                                  action: () => X(!1),
                              })
                            : !B &&
                              (0, t.jsx)(d.Dr, {
                                  id: "hide-badge",
                                  iconLeft: g.EyeSlashIcon,
                                  leadingAccessory: { type: "icon", icon: g.EyeSlashIcon },
                                  label: m.intl.string(m.t.xSWJPo),
                                  action: () => X(!0),
                              }),
                    ],
                }),
            });
        },
    },
);
