n.d(t, { default: () => O });
var a = n(477900),
    r = n(582128),
    i = n(435558),
    l = n.n(i),
    s = n(855986),
    d = n(935462),
    c = n(192308),
    o = n(81466),
    u = n(534514),
    m = n(43990),
    g = n(939249),
    h = n(789645),
    f = n(334738),
    x = n(964486),
    E = n(915089),
    A = n(949744),
    p = n(71393),
    j = n(217366),
    b = n(129230),
    v = n(403362);
n(422653);
var N = n(661191),
    C = n(285059),
    k = n(770666),
    G = n(508654),
    y = n(327241),
    D = n(834730),
    I = n(727419),
    _ = n(576705),
    M = n(652215),
    L = n(792996),
    S = n(426781);
function w(e) {
    let { guildId: t, onClose: n } = e,
        r = (0, s.bG)(
            [p.A, _.A],
            () => {
                let e = p.A.getGuild(t);
                return _.A.can(M.xBc.MANAGE_ROLES, e);
            },
            [t],
        );
    return (0, a.jsxs)("div", {
        className: S.kL,
        children: [
            (0, a.jsx)(u.D, {
                color: "text-strong",
                variant: "heading-xl/semibold",
                className: S.DD,
                children: L.intl.string(L.t["WgZ+3D"]),
            }),
            (0, a.jsx)(D.E, {
                color: "text-default",
                variant: "body-sm/normal",
                className: S.VA,
                children: L.intl.string(L.t["v/S/PG"]),
            }),
            r &&
                (0, a.jsx)(D.E, {
                    color: "text-default",
                    variant: "body-sm/normal",
                    className: S.Ec,
                    children: L.intl.format(L.t["K+DH2o"], {
                        onClick: () => {
                            (I.A.open(t, M.BEX.ROLES), n());
                        },
                    }),
                }),
        ],
    });
}
var P = n(823508),
    T = n(988794),
    V = n(790782),
    q = n(968588);
function O(e) {
    let { transitionState: t, onClose: i, guildId: D } = e,
        I = (0, E.GV)(),
        _ = r.useRef(null),
        S = (0, s.bG)([p.A], () => p.A.getGuild(D)),
        O = (0, k.A)(S?.id),
        U = (0, G.Ay)(D),
        z = r.useRef(j.Ay.ackMessageId(D, V.P.GUILD_EVENT)),
        B = (0, P.A)();
    return (
        r.useEffect(() => {
            (U.forEach((e) => C.A.getGuildEventUserCounts(D, e.id, [])), C.A.getGuildEventsForCurrentUser(D));
        }, [U, D]),
        r.useLayoutEffect(() => {
            null != _.current && ((_.current.tabIndex = -1), _.current.focus());
        }, []),
        (0, x.Ay)(() => {
            b.default.track(M.HAw.OPEN_MODAL, { type: T.BV, guild_id: D, guild_events_count: U.length });
        }),
        r.useEffect(() => {
            l()(U)
                .map((e) => e.creator_id)
                .filter(v.Vq)
                .uniq()
                .forEach((e) => {
                    A.A.requestMember(D, e);
                });
        }, [D, U]),
        r.useEffect(() => {
            null != D && (0, f.hK)(D, V.P.GUILD_EVENT);
        }, [D]),
        (0, a.jsxs)(d.EO, {
            size: d.rI.MEDIUM,
            transitionState: t,
            "aria-labelledby": I,
            parentComponent: "GuildEventsModal",
            "data-migration-pending": !0,
            children: [
                (0, a.jsxs)(d.rQ, {
                    className: q.wx,
                    "data-migration-pending": !0,
                    children: [
                        (0, a.jsx)(o.CalendarIcon, { size: "md", color: "currentColor", className: q.Kk }),
                        (0, a.jsx)(u.D, {
                            ref: _,
                            id: I,
                            variant: "heading-sm/semibold",
                            children:
                                U.length > 0
                                    ? L.intl.formatToPlainString(L.t.IBdqSu, { number: U.length })
                                    : L.intl.string(L.t.tlopTM),
                        }),
                        O &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)("div", { className: q.yF, "aria-hidden": !0, children: "|" }),
                                    (0, a.jsx)(m.$, {
                                        variant: "primary",
                                        size: "sm",
                                        onClick: function () {
                                            (0, c.mM)(async () => {
                                                let { default: e } = await Promise.all([
                                                    n.e(237427),
                                                    n.e(670870),
                                                    n.e(468555),
                                                    n.e(142753),
                                                    n.e(862179),
                                                    n.e(191601),
                                                    n.e(936875),
                                                    n.e(401425),
                                                    n.e(370017),
                                                    n.e(730931),
                                                    n.e(711162),
                                                    n.e(103377),
                                                    n.e(948054),
                                                    n.e(264236),
                                                    n.e(268582),
                                                    n.e(161379),
                                                    n.e(50015),
                                                    n.e(631644),
                                                    n.e(232551),
                                                    n.e(132191),
                                                    n.e(958428),
                                                    n.e(480436),
                                                    n.e(837687),
                                                    n.e(258398),
                                                    n.e(820683),
                                                    n.e(159957),
                                                    n.e(728136),
                                                    n.e(680029),
                                                    n.e(897073),
                                                    n.e(643104),
                                                    n.e(847158),
                                                    n.e(409391),
                                                    n.e(810262),
                                                    n.e(756684),
                                                    n.e(769014),
                                                    n.e(670089),
                                                    n.e(508425),
                                                    n.e(454450),
                                                    n.e(664743),
                                                    n.e(426226),
                                                ]).then(n.bind(n, 688218));
                                                return (t) => (0, a.jsx)(e, { ...t, guildId: D });
                                            }, B);
                                        },
                                        text: L.intl.string(L.t["60lJ0C"]),
                                    }),
                                ],
                            }),
                        (0, a.jsx)(g.D, {
                            onClick: i,
                            className: q.gb,
                            "aria-label": L.intl.string(L.t.cpT0Cq),
                            children: (0, a.jsx)(h.XSmallIcon, { size: "md", color: "currentColor", className: q.Kk }),
                        }),
                    ],
                }),
                (0, a.jsx)(d.$m, {
                    className: q.Qs,
                    "data-migration-pending": !0,
                    children:
                        U.length > 0
                            ? U.map((e) =>
                                  (0, a.jsx)(
                                      y.A,
                                      {
                                          guildEvent: e,
                                          onActionTaken: i,
                                          isNew: null != z.current && N.default.compare(e.id, z.current) > 0,
                                      },
                                      e.id,
                                  ),
                              )
                            : (0, a.jsx)(w, { guildId: D, onClose: i }),
                }),
            ],
        })
    );
}
