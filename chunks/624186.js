(i.r(n), i.d(n, { default: () => ny }));
var l = i(477900),
    t = i(582128),
    s = i(503698),
    a = i.n(s),
    r = i(855986),
    d = i(554146),
    o = i(740426),
    c = i(761508),
    u = i(805251),
    h = i(812993),
    m = i(909735),
    x = i(726249),
    C = i(826673),
    g = i(742589),
    A = i(406997),
    f = i(192308),
    p = i(683438),
    N = i(43990),
    j = i(307301),
    E = i(812771),
    v = i(108926),
    b = i(799704),
    y = i(769765),
    I = i(808728),
    S = i(71393),
    _ = i(576705),
    w = i(129230);
i(321073);
var O = i(646514),
    R = i(3026),
    D = i(834730),
    L = i(143129),
    G = i(602853),
    M = i(866665),
    T = i(939249),
    P = i(658675),
    k = i(475825),
    H = i(442433),
    U = i(47167),
    V = i(499211),
    B = i(35275),
    F = i(166444),
    q = i(46054),
    W = i(454058),
    Z = i(976860),
    X = i(138298),
    K = i(940382),
    z = i(129095),
    Y = i(748430),
    J = i(863005),
    Q = i(73153),
    $ = i(914430),
    ee = i(924985),
    en = i(543465),
    ei = i(816662),
    el = i(234053),
    et = i(652215);
function es(e) {
    Q.h.dispatch({ type: "CLEAR_PENDING_CHANNEL_AND_ROLE_UPDATES", guildId: e });
}
var ea = i(146587);
function er(e, n, i) {
    return (0, r.bG)([en.Ay], () => {
        var l;
        return n === i
            ? en.Ay.isChannelOptedIn(e, n, !0)
            : ((l = en.Ay),
              !!(0, el.cE)(e) || l.isChannelOptedIn(e, n, !0) || (null != i && en.Ay.isChannelOptedIn(e, i, !0)));
    });
}
function ed(e, n, i) {
    return (0, r.bG)([en.Ay], () => n !== i && null != i && en.Ay.isChannelOptedIn(e, i, !0));
}
var eo = i(534514),
    ec = i(789645),
    eu = i(543862),
    eh = i(727419),
    em = i(997211),
    ex = i(395504),
    eC = i(49999),
    eg = i(734980);
function eA(e) {
    let { guild: n } = e,
        i = (0, ex.Xn)(n.id),
        t = (0, C.HX)(d.M.GUILD_HEADER_COMMUNITY_ONBOARDING_ADMIN_UPSELL),
        s = i && !t ? d.M.GUILD_HEADER_COMMUNITY_ONBOARDING_ADMIN_UPSELL : d.M.CHANNEL_BROWSER_NUX;
    (0, eu.Vh)(s);
    let r = i
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsxs)("div", {
                      children: [
                          (0, l.jsx)(eo.D, {
                              className: eg.R_,
                              color: "text-overlay-light",
                              variant: "heading-lg/semibold",
                              children: ea.intl.string(ea.t.AalzkJ),
                          }),
                          (0, l.jsx)(D.E, {
                              className: eg.h_,
                              variant: "body-md/normal",
                              color: "text-overlay-light",
                              children: ea.intl.string(ea.t.CXh95Z),
                          }),
                          (0, l.jsx)(N.$, {
                              variant: "overlay-primary",
                              onClick: function () {
                                  (eh.A.open(n.id, et.BEX.ONBOARDING), (0, C.Dr)(s, { dismissAction: eC.i.PRIMARY }));
                              },
                              text: ea.intl.string(ea.t["+OtO4e"]),
                          }),
                      ],
                  }),
                  (0, l.jsx)(em.M, { isTooltip: !0 }),
              ],
          })
        : (0, l.jsxs)("div", {
              className: eg.FQ,
              children: [
                  (0, l.jsx)("img", {
                      width: 180,
                      className: eg.Sl,
                      src: "/assets/b755a73425584e3c.svg",
                      alt: "",
                      "aria-hidden": !0,
                  }),
                  (0, l.jsxs)("div", {
                      children: [
                          (0, l.jsx)(eo.D, {
                              className: eg.R_,
                              variant: "heading-lg/semibold",
                              color: "text-strong",
                              children: ea.intl.string(ea.t.utqWEC),
                          }),
                          (0, l.jsx)(D.E, {
                              variant: "body-md/normal",
                              color: "text-default",
                              children: ea.intl.string(ea.t["+9etcM"]),
                          }),
                          (0, l.jsx)(D.E, {
                              className: eg.uN,
                              variant: "body-md/normal",
                              color: "text-default",
                              children: ea.intl.format(ea.t.Z0axjk, {}),
                          }),
                      ],
                  }),
              ],
          });
    return (0, l.jsxs)("div", {
        className: a()(eg.kL, { [eg.xY]: i }),
        children: [
            (0, l.jsx)(T.D, {
                className: eg.b,
                onClick: function () {
                    (0, C.Dr)(s, { dismissAction: eC.i.DISMISS });
                },
                children: (0, l.jsx)(ec.XSmallIcon, { size: "md", color: "currentColor" }),
            }),
            r,
        ],
    });
}
var ef = i(746080),
    ep = i(650583),
    eN = i(326005),
    ej = i(165648);
let eE = new Set([et.rbe.GUILD_FORUM, et.rbe.GUILD_MEDIA]),
    ev = new Set([et.rbe.GUILD_VOICE, et.rbe.GUILD_STAGE_VOICE]);
function eb(e) {
    let { guild: n, channel: t, onCategoryClick: s } = e,
        r = er(n.id, t.id, t.id),
        d = ed(n.id, t.id, t.id),
        o = (0, U.Ay)(t);
    return (0, l.jsxs)("div", {
        className: a()(eN.Fv, { [eN.d0]: "null" === t.id }),
        onContextMenu: function (e) {
            (0, H.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    i.e(926132),
                    i.e(491001),
                    i.e(375441),
                    i.e(412255),
                    i.e(935483),
                    i.e(63340),
                    i.e(150773),
                    i.e(430997),
                    i.e(379995),
                    i.e(591377),
                    i.e(35723),
                    i.e(566378),
                    i.e(515398),
                    i.e(22056),
                ]).then(i.bind(i, 914907));
                return (i) => (0, l.jsx)(e, { ...i, channel: t, guild: n });
            });
        },
        children: [
            (0, l.jsx)(D.E, {
                className: eN.O1,
                color: "text-strong",
                variant: "body-lg/medium",
                lineClamp: 1,
                children: o,
            }),
            "null" !== t.id &&
                !d &&
                (0, l.jsx)("div", {
                    children: (0, l.jsx)(L.d, {
                        label: ea.intl.string(ea.t.mSQwnW),
                        checked: r,
                        onChange: () => void (!d && s(n.id, t.id, t.id)),
                    }),
                }),
        ],
    });
}
let ey = t.memo(function () {
        return (0, l.jsx)("div", { className: eN.me });
    }),
    eI = t.memo(function (e) {
        let { index: n } = e;
        return (0, l.jsx)(D.E, { variant: "body-xs/normal", className: eN.Ks, children: "\xb7" }, `separator-${n}`);
    }),
    eS = t.memo(function (e) {
        var n, t;
        let s,
            {
                channel: d,
                category: o,
                guild: c,
                isFirstChannel: h,
                isLastChannel: m,
                onChannelClick: x,
                tooltipDirection: C = "right",
            } = e,
            { isSubscriptionGated: g } = (0, V.A)(d.id),
            f = er(c.id, d.id, o.id),
            p = ed(c.id, d.id, o.id),
            j =
                ((n = c.id),
                (t = o.id),
                (0, r.bG)([en.Ay], () => {
                    if (null != t && en.Ay.isChannelOptedIn(n, t, !0)) return ea.intl.string(ea.t.Lz94y1);
                })),
            E = (0, U.Ay)(d),
            v = (0, r.bG)([J.A], () => J.A.getActiveThreadCount(c.id, d.id)),
            b = (0, r.bG)([W.A], () => W.A.shouldIndicateNewChannel(c.id, d.id)),
            y =
                ((s = []),
                et.kvI.GUILD_THREADS_ONLY.has(d.type) &&
                    v >= 1 &&
                    s.push(
                        (0, l.jsx)(
                            D.E,
                            {
                                variant: "body-xs/normal",
                                className: eN.qy,
                                children: ea.intl.format(ea.t.z0qML2, { count: v }),
                            },
                            "thread-count",
                        ),
                    ),
                ev.has(d.type) ||
                    s.push(
                        (0, l.jsx)(
                            D.E,
                            { variant: "body-xs/normal", className: eN.qy, children: (0, A.YC)(d.id) },
                            "active",
                        ),
                    ),
                null != d.topic &&
                    d.topic.length > 0 &&
                    s.push(
                        (0, l.jsx)(
                            R.A,
                            {
                                className: ej.PT,
                                children: (0, l.jsx)(D.E, {
                                    className: eN.At,
                                    variant: "body-xs/normal",
                                    children: q.A.parseTruncatedTopic(d.topic, !0, { channelId: d.id }),
                                }),
                            },
                            "topic",
                        ),
                    ),
                [s.map((e, n) => [e, (0, l.jsx)(eI, { index: n }, `subtitle-separator-${n}`)])].flat(2).slice(0, -1));
        function I(e) {
            return (
                (e.stopPropagation(), eE.has(d.type) || e.shiftKey)
                    ? (0, Z.uh)(c.id, d.id)
                    : d.isGuildStageVoice() || d.isGuildVoice()
                      ? (0, z.av)(d)
                      : X.A.openChannelAsSidebar({
                            guildId: d.guild_id,
                            channelId: d.id,
                            baseChannelId: ef.VV.CHANNEL_BROWSER,
                            details: { type: K.kk.CHAT },
                        }),
                !0
            );
        }
        let S = ea.intl.string(ea.t.vetGQs);
        d.isGuildStageVoice() || d.isGuildVoice()
            ? (S = ea.intl.string(ea.t.VJlc0S))
            : d.isForumLikeChannel() && (S = ea.intl.string(ea.t["3xjX0U"]));
        let _ = p ? "text-muted" : "text-default",
            w = (0, G.r)(p ? O.A.colors.TEXT_MUTED : O.A.colors.TEXT_DEFAULT).hex();
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(M.m, {
                    text: j,
                    delay: 500,
                    position: C,
                    children: (0, l.jsxs)(T.D, {
                        className: a()(eN.WG, { [eN.Qn]: h, [eN.wp]: m, [eN.r9]: p }),
                        onClick: function (e) {
                            if (!p) return (e.stopPropagation(), x(c.id, d.id, o.id), !0);
                        },
                        onContextMenu: function (e) {
                            d.isGuildVocal()
                                ? (0, H.L3)(e, async () => {
                                      let { default: e } = await Promise.all([
                                          i.e(926132),
                                          i.e(893190),
                                          i.e(146652),
                                          i.e(491001),
                                          i.e(375441),
                                          i.e(947502),
                                          i.e(343266),
                                          i.e(965789),
                                          i.e(412255),
                                          i.e(935483),
                                          i.e(63340),
                                          i.e(309004),
                                          i.e(150773),
                                          i.e(430997),
                                          i.e(379995),
                                          i.e(544058),
                                          i.e(591377),
                                          i.e(35723),
                                          i.e(566378),
                                          i.e(256372),
                                          i.e(29542),
                                          i.e(316494),
                                          i.e(419690),
                                          i.e(300619),
                                          i.e(465694),
                                          i.e(13107),
                                          i.e(248804),
                                          i.e(808540),
                                          i.e(318663),
                                          i.e(599990),
                                          i.e(293340),
                                      ]).then(i.bind(i, 428631));
                                      return (n) => (0, l.jsx)(e, { ...n, channel: d, guild: c });
                                  })
                                : (0, H.L3)(e, async () => {
                                      let { default: e } = await Promise.all([
                                          i.e(926132),
                                          i.e(893190),
                                          i.e(146652),
                                          i.e(491001),
                                          i.e(375441),
                                          i.e(288738),
                                          i.e(916758),
                                          i.e(356664),
                                          i.e(947502),
                                          i.e(343266),
                                          i.e(295175),
                                          i.e(965789),
                                          i.e(412255),
                                          i.e(935483),
                                          i.e(63340),
                                          i.e(309004),
                                          i.e(443643),
                                          i.e(741111),
                                          i.e(150773),
                                          i.e(241232),
                                          i.e(626198),
                                          i.e(414712),
                                          i.e(430997),
                                          i.e(127671),
                                          i.e(379995),
                                          i.e(381821),
                                          i.e(697367),
                                          i.e(544058),
                                          i.e(591377),
                                          i.e(35723),
                                          i.e(566378),
                                          i.e(536478),
                                          i.e(332009),
                                          i.e(231140),
                                          i.e(256372),
                                          i.e(29542),
                                          i.e(676821),
                                          i.e(771150),
                                          i.e(418545),
                                          i.e(588251),
                                          i.e(350695),
                                          i.e(248804),
                                          i.e(638114),
                                          i.e(122574),
                                          i.e(611036),
                                      ]).then(i.bind(i, 823255));
                                      return (n) => (0, l.jsx)(e, { ...n, channel: d, guild: c });
                                  });
                        },
                        children: [
                            (0, l.jsxs)("div", {
                                className: eN.yW,
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: eN.HA,
                                        children: [
                                            (0, l.jsx)(F.gm, { channel: d, guild: c }),
                                            (0, l.jsx)(R.A, {
                                                className: eN.__invalid_name,
                                                children: (0, l.jsx)(D.E, {
                                                    className: eN.be,
                                                    variant: "body-md/medium",
                                                    lineClamp: 1,
                                                    color: _,
                                                    children: E,
                                                }),
                                            }),
                                            g ? (0, l.jsx)(B.A, { color: w, className: eN.PC }) : null,
                                            b
                                                ? (0, l.jsx)("div", {
                                                      className: eN.wD,
                                                      children: (0, l.jsx)(u.E, { type: "new", variant: "primary" }),
                                                  })
                                                : null,
                                        ],
                                    }),
                                    (0, l.jsx)("div", { className: eN.Ze, children: y }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: eN.tN,
                                children: [
                                    (0, l.jsx)("div", {
                                        className: eN.Kx,
                                        children: (0, l.jsx)(N.$, {
                                            size: "sm",
                                            variant: "overlay-primary",
                                            onClick: I,
                                            text: S,
                                            onKeyDown: function (e) {
                                                (e.key === ep.dh.ENTER || e.key === ep.dh.SPACE) &&
                                                    (e.preventDefault(), e.stopPropagation(), I(e));
                                            },
                                        }),
                                    }),
                                    (0, l.jsx)(P.P, { checked: f, disabled: p }),
                                ],
                            }),
                        ],
                    }),
                }),
                !m && (0, l.jsx)(ey, {}),
            ],
        });
    });
function e_(e) {
    var n, i;
    let s,
        { categories: o, guild: c, className: u, innerClassName: h, hasSidebar: m } = e,
        { onChannelClick: x } =
            ((n = c.id),
            (s = (0, r.bG)([en.Ay], () => en.Ay.getPendingChannelUpdates(n))),
            t.useEffect(() => (es(n), () => es(n)), [n]),
            t.useEffect(() => {
                null != s && (0, ei.hp)(n, s);
            }, [n, s]),
            {
                onChannelClick: t.useCallback((e, n, i) => {
                    let l = en.Ay.isChannelOptedIn(e, n),
                        t = n === i;
                    (!l && ee.A.isCollapsed(i) && null != i && (0, $.fh)(i),
                        (0, el.cE)(e)
                            ? t
                                ? (0, el.le)(e, { include: new Set([n]) })
                                : (0, el.le)(e, { exclude: new Set([n]) })
                            : (0, ei.zk)(e, n, !l, { section: et.JJy.CHANNEL_BROWSER }));
                }, []),
            }),
        g = t.useRef(null);
    (0, Y.A)(g);
    let f = (0, C.HX)(d.M.CHANNEL_BROWSER_NUX) ? 0 : -1,
        p = t.useCallback(
            (e) => {
                let { section: n } = e;
                if (0 === n && -1 === f) return null;
                let i = o._categories[n + f];
                return (0, l.jsx)(eb, { channel: i.channel, guild: c, onCategoryClick: x }, i.channel.id);
            },
            [o, c, f, x],
        ),
        N = t.useCallback(
            (e) => {
                let { section: n, row: i } = e;
                if (0 === n && -1 === f) return (0, l.jsx)(eA, { guild: c });
                let t = o._categories[n + f],
                    s = o[t.channel.id][i];
                return null == s
                    ? null
                    : (0, l.jsx)(
                          eS,
                          {
                              category: t.channel,
                              channel: s.channel,
                              guild: c,
                              isFirstChannel: 0 === i,
                              isLastChannel: o[t.channel.id].length - 1 === i,
                              tooltipDirection: m ? "right" : "top",
                              onChannelClick: x,
                          },
                          s.channel.id,
                      );
            },
            [o, c, f, m, x],
        ),
        j = ((i = c.id), (0, ex.Xn)(i) ? 250 : 152),
        E = (0, A.zH)(c.id, o, 64, j);
    return (0, l.jsx)(
        k.Ei,
        {
            ref: g,
            className: u,
            innerClassName: a()(h, eN.bv),
            sectionHeight: 48,
            rowHeight: (e) => E[e].rowHeight,
            renderSection: p,
            renderRow: N,
            sections: E.map((e) => e.rowCount),
        },
        "channel-browser-list",
    );
}
var ew = i(307805);
function eO(e) {
    let { channelId: n } = e;
    return (0, l.jsx)(E.A, {
        sidebarType: E.X.ThreadSidebar,
        maxWidth: 600,
        children: (0, l.jsx)(v.A, { channelId: n, baseChannelId: ef.VV.CHANNEL_BROWSER }),
    });
}
function eR(e) {
    let { guildId: n } = e,
        [s, a] = t.useState(""),
        d = t.useRef(null),
        o = (0, r.bG)([S.A], () => S.A.getGuild(n)),
        c = (0, r.bG)([I.A], () => I.A.getChannels(n)),
        u = (0, r.bG)([y.A], () => y.A.getCategories(n)),
        h = (0, A.vh)(n, u, c, s),
        m = (0, r.bG)([_.A], () => _.A.canWithPartialContext(et.xBc.MANAGE_CHANNELS, { guildId: n })),
        x = (0, r.bG)([b.Ay], () => null != b.Ay.getCurrentSidebarChannelId(ef.VV.CHANNEL_BROWSER)),
        C = t.useCallback(() => a(""), [a]),
        g = t.useCallback(() => {
            (0, f.mM)(async () => {
                let { default: e } = await Promise.all([
                    i.e(977581),
                    i.e(778799),
                    i.e(90085),
                    i.e(387530),
                    i.e(229292),
                    i.e(507775),
                    i.e(637038),
                    i.e(622962),
                    i.e(524521),
                    i.e(358608),
                    i.e(227418),
                ]).then(i.bind(i, 98593));
                return (i) => (0, l.jsx)(e, { ...i, channelType: null, guildId: n });
            });
        }, [n]),
        E = t.useCallback(
            (e) => {
                e.key === ep.dh.ESCAPE && (e.preventDefault(), e.stopPropagation(), "" !== s ? C() : d.current?.blur());
            },
            [s, C],
        );
    return null == o
        ? null
        : (0, l.jsxs)("div", {
              className: ew.kw,
              children: [
                  (0, l.jsxs)("div", {
                      className: ew.wx,
                      children: [
                          (0, l.jsx)(p.I, {
                              ref: d,
                              query: s,
                              onChange: function (e) {
                                  ("" === s &&
                                      "" !== e &&
                                      w.default.track(et.HAw.SEARCH_STARTED, { search_type: "channel browser" }),
                                      a(e.toLowerCase()));
                              },
                              onClear: C,
                              onKeyDown: E,
                              placeholder: ea.intl.string(ea.t.s5MnmC),
                          }),
                          m
                              ? (0, l.jsx)(N.$, {
                                    icon: j.PlusSmallIcon,
                                    onClick: g,
                                    text: ea.intl.string(ea.t.CumH4u),
                                })
                              : null,
                      ],
                  }),
                  (0, l.jsx)(e_, { className: ew.T, channels: c, categories: h, guild: o, hasSidebar: x }),
              ],
          });
}
var eD = i(202776),
    eL = i(462887),
    eG = i(778712),
    eM = i(97808),
    eT = i(545442),
    eP = i(516521),
    ek = i(334738),
    eH = i(241524),
    eU = i(964486),
    eV = i(736653),
    eB = i(793574),
    eF = i(562819),
    eq = i(377673),
    eW = i(164956),
    eZ = i(713804),
    eX = i(676608),
    eK = i(527212),
    ez = i(62199),
    eY = i(917445),
    eJ = i(696451),
    eQ = i(317525),
    e$ = i(217366),
    e0 = i(287809),
    e1 = i(403362),
    e4 = i(427262),
    e5 = i(253400),
    e6 = i(669953),
    e9 = i(817818),
    e2 = i(591552),
    e3 = i(961973),
    e8 = i(435558),
    e7 = i.n(e8),
    ne = i(665260),
    nn = i(355097);
function ni(e) {
    Q.h.dispatch({ type: "CLEAR_PENDING_CHANNEL_AND_ROLE_UPDATES", guildId: e });
}
let nl = {};
function nt(e) {
    let n = (0, r.bG)([e2.A], () => e2.A.getPendingResponseOptions(e) ?? nl, [e]);
    return (
        t.useEffect(() => (ni(e), () => ni(e)), [e]),
        t.useEffect(() => {
            null != n && 0 !== Object.keys(n).length && e6.A.updateOnboardingResponses(e);
        }, [e, n]),
        {
            handleSelectOption: t.useCallback(
                (n, i, l) => {
                    let t = e2.A.getOnboardingResponses(e),
                        { addedRoleIds: s, removedRoleIds: a } = (function (e, n, i, l) {
                            let t = [],
                                s = [];
                            if (e.singleSelect && i) {
                                let i = e.options.find((e) => l.includes(e.id));
                                ((t = e7().difference(n.roleIds ?? [], i?.roleIds ?? [])),
                                    (s = e7().difference(i?.roleIds ?? [], n.roleIds ?? [])));
                            } else if (i) ((t = n.roleIds ?? []), (s = []));
                            else {
                                let i = e.options.filter((e) => l.includes(e.id)),
                                    a = i.filter((e) => n.id !== e.id),
                                    r = i
                                        .map((e) => e.roleIds)
                                        .flat()
                                        .filter(e1.Vq),
                                    d = a
                                        .map((e) => e.roleIds)
                                        .flat()
                                        .filter(e1.Vq);
                                ((t = []), (s = e7().difference(r, d)));
                            }
                            return { addedRoleIds: t, removedRoleIds: s };
                        })(n, i, l, t),
                        { addedChannelIds: r, removedChannelIds: d } = (function (e) {
                            let { guildId: n, prompt: i, option: l, selected: t, responses: s } = e,
                                a = [],
                                r = [];
                            if (i.singleSelect && t) {
                                let e = i.options.find((e) => s.includes(e.id));
                                ((a = e7().difference(l.channelIds ?? [], e?.channelIds ?? [])),
                                    (r = e7().difference(e?.channelIds ?? [], l.channelIds ?? [])));
                            } else if (t) ((a = l.channelIds ?? []), (r = []));
                            else {
                                let e = i.options.filter((e) => s.includes(e.id)),
                                    n = e.filter((e) => l.id !== e.id),
                                    t = e
                                        .map((e) => e.channelIds)
                                        .flat()
                                        .filter(e1.Vq),
                                    d = n
                                        .map((e) => e.channelIds)
                                        .flat()
                                        .filter(e1.Vq);
                                ((a = []), (r = e7().difference(t, d)));
                            }
                            return (
                                (0, el.cE)(n) && a.push(...e2.A.getDefaultChannelIds(n)),
                                { addedChannelIds: a, removedChannelIds: r }
                            );
                        })({ guildId: e, prompt: n, option: i, selected: l, responses: t }),
                        o = r.reduce((n, i) => {
                            let l = en.Ay.getChannelIdFlags(e, i);
                            return ((n[i] = { flags: (0, ne.lA)(l, nn.vv.OPT_IN_ENABLED, !0) }), n);
                        }, {}),
                        c = d.reduce((n, i) => {
                            let l = en.Ay.getChannelIdFlags(e, i);
                            return ((n[i] = { flags: (0, ne.lA)(l, nn.vv.OPT_IN_ENABLED, !1) }), n);
                        }, {}),
                        u = { ...o, ...c };
                    (e6.A.selectOption(e, n.id, i.id, l),
                        Q.h.dispatch({ type: "USER_GUILD_SETTINGS_CHANNEL_UPDATE_BULK", guildId: e, overrides: u }),
                        e6.A.updateRolesLocal(e, s, a));
                },
                [e],
            ),
        }
    );
}
var ns = i(218785),
    na = i(164636),
    nr = i(528275),
    nd = i(953727);
function no(e) {
    let { width: n = 120, height: i = 80, backgroundColor: t, foregroundColor: s, ...a } = e;
    return (0, l.jsxs)("svg", {
        ...(0, nd.A)(a),
        width: n,
        height: i,
        viewBox: "0 0 120 80",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, l.jsx)("circle", { cx: "60", cy: "40", r: "32", fill: t }),
            (0, l.jsx)("path", {
                d: "M75.0832 29.8546L75.0835 29.8548C75.1362 29.884 75.1683 29.9391 75.1683 29.9983C75.1683 30.5369 75.1197 37.4409 73.0784 44.1629C71.005 50.9907 67.1615 56.8317 60.0016 56.8317C52.8418 56.8317 48.9982 50.9907 46.9248 44.1629C44.8836 37.4409 44.835 30.5369 44.835 29.9983C44.835 29.9391 44.8671 29.884 44.9197 29.8548L44.9201 29.8546L59.919 21.5218C59.9191 21.5218 59.9193 21.5217 59.9194 21.5216C59.9718 21.4928 60.0316 21.4928 60.0839 21.5217C60.084 21.5217 60.0842 21.5218 60.0843 21.5218L75.0832 29.8546ZM52.2516 46.6667V48.1667H53.7516H66.2516H67.7516V46.6667C67.7516 44.43 67.0409 42.4584 65.6254 41.0429C64.7687 40.1861 63.7082 39.5876 62.5086 39.2485C64.3809 38.3237 65.6683 36.3949 65.6683 34.165C65.6683 31.0349 63.1317 28.4983 60.0016 28.4983C56.8715 28.4983 54.335 31.0349 54.335 34.165C54.335 36.3949 55.6224 38.3237 57.4947 39.2485C56.295 39.5876 55.2346 40.1861 54.3778 41.0429C52.9623 42.4584 52.2516 44.43 52.2516 46.6667Z",
                fill: s,
                stroke: s,
                strokeWidth: "3",
            }),
            (0, l.jsx)("path", {
                d: "M103.67 1.80634C103.67 0.808724 102.862 0 101.864 0C100.866 0 100.058 0.808724 100.058 1.80634V3.64278C100.058 4.64039 100.866 5.44911 101.864 5.44911C102.862 5.44911 103.67 4.64039 103.67 3.64278V1.80634Z",
                fill: "#58F287",
            }),
            (0, l.jsx)("path", {
                d: "M103.67 16.3574C103.67 15.3597 102.862 14.551 101.864 14.551C100.866 14.551 100.058 15.3597 100.058 16.3574V18.1938C100.058 19.1914 100.866 20.0001 101.864 20.0001C102.862 20.0001 103.67 19.1914 103.67 18.1938V16.3574Z",
                fill: "#58F287",
            }),
            (0, l.jsx)("path", {
                d: "M110.194 11.8412C111.191 11.8412 112 11.0325 112 10.0349C112 9.03724 111.191 8.22852 110.194 8.22852H108.357C107.36 8.22852 106.551 9.03724 106.551 10.0349C106.551 11.0325 107.36 11.8412 108.357 11.8412H110.194Z",
                fill: "#58F287",
            }),
            (0, l.jsx)("path", {
                d: "M95.6429 11.7413C96.6405 11.7413 97.4492 10.9326 97.4492 9.935C97.4492 8.93739 96.6405 8.12866 95.6429 8.12866H93.8064C92.8088 8.12866 92.0001 8.93739 92.0001 9.935C92.0001 10.9326 92.8088 11.7413 93.8064 11.7413H95.6429Z",
                fill: "#58F287",
            }),
            (0, l.jsx)("path", {
                d: "M19.1501 74.4573L23.3147 73.0684C23.5192 72.9747 23.6925 72.8241 23.814 72.6347C23.9354 72.4454 24 72.225 24 72C24 71.775 23.9354 71.5546 23.814 71.3653C23.6925 71.1759 23.5192 71.0253 23.3147 70.9316L19.1501 69.5427C18.8657 69.4142 18.6378 69.1862 18.5094 68.9016L17.0145 64.7348C16.9442 64.521 16.8083 64.3349 16.6262 64.203C16.444 64.071 16.2249 64 16 64C15.7751 64 15.556 64.071 15.3738 64.203C15.1917 64.3349 15.0558 64.521 14.9855 64.7348L13.4906 68.9016C13.3622 69.1862 13.1343 69.4142 12.8499 69.5427L8.68528 70.9316C8.4808 71.0253 8.30752 71.1759 8.18604 71.3653C8.06457 71.5546 8 71.775 8 72C8 72.225 8.06457 72.4454 8.18604 72.6347C8.30752 72.8241 8.4808 72.9747 8.68528 73.0684L12.8499 74.4573C13.0011 74.5032 13.1387 74.5858 13.2505 74.6976C13.3622 74.8094 13.4447 74.9471 13.4906 75.0984L14.9855 79.2652C15.0558 79.479 15.1917 79.6651 15.3738 79.797C15.556 79.929 15.7751 80 16 80C16.2249 80 16.444 79.929 16.6262 79.797C16.8083 79.6651 16.9442 79.479 17.0145 79.2652L18.5094 75.0984C18.5553 74.9471 18.6378 74.8094 18.7495 74.6976C18.8613 74.5858 18.9989 74.5032 19.1501 74.4573Z",
                fill: "#FFD01A",
            }),
        ],
    });
}
var nc = i(164048),
    nu = i(839447),
    nh = i(539916),
    nm = i(790782),
    nx = i(891927),
    nC = i(999900);
let ng = eG._3.SIZE_80,
    nA = "required";
function nf(e) {
    let { guild: n, user: i } = e,
        { avatarSrc: t, eventHandlers: s, isAvatarAnimating: d } = (0, ez.A)({ user: i, guildId: n.id, size: 120 }),
        { avatarDecorationSrc: o } = (0, eq.A)({ user: i, size: (0, eF.T)(ng), onlyAnimateOnHoverOrFocus: !d }),
        c = (0, r.bG)([eJ.Ay], () => eJ.Ay.getSelfMember(n.id)),
        u = (0, r.yK)([eJ.Ay], () => eJ.Ay.getMemberRoleWithPendingUpdates(n.id, i.id)),
        h = (0, r.bG)([eQ.A], () => eQ.A.getSortedRoles(n.id)),
        m = (0, eX.Ay)(n.id, i.id),
        x = h.filter((e) => u.includes(e.id)),
        C = (0, eK.Ay)(i.id, n.id);
    (0, eU.Ay)(() => {
        (0, eY.A)(i.id, i.getAvatarURL(n.id, (0, eG.FT)(ng)), { guildId: n.id });
    });
    let g = (0, eZ.parseBioReact)(C?.bio),
        A = e5.Ay.getEnableHardwareAcceleration() ? eM.Js : eM.eu;
    return (0, l.jsxs)("div", {
        className: nx.ME,
        children: [
            (0, l.jsx)(eo.D, {
                variant: "heading-sm/semibold",
                color: "text-strong",
                children: ea.intl.string(ea.t.diTbF8),
            }),
            (0, l.jsx)(D.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children: ea.intl.string(ea.t["+8um3M"]),
            }),
            (0, l.jsxs)("div", {
                className: nx.Kq,
                children: [
                    (0, l.jsx)("div", {
                        ...s,
                        children: (0, l.jsx)(A, { src: t, avatarDecoration: o, size: ng, "aria-label": i.username }),
                    }),
                    (0, l.jsx)(D.E, {
                        variant: "body-lg/medium",
                        color: "text-strong",
                        className: nx.Xh,
                        children: c?.nick ?? e4.Ay.getName(i),
                    }),
                    (0, l.jsx)(D.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        className: a()(ej.PT, nx.z3),
                        children: g,
                    }),
                    null != x &&
                        x.length > 0 &&
                        (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)("hr", { className: nx.me }),
                                (0, l.jsx)(D.E, {
                                    variant: "body-xs/semibold",
                                    color: "text-muted",
                                    className: nx.DD,
                                    children: ea.intl.string(ea.t["LPJmL/"]),
                                }),
                                (0, l.jsx)("div", {
                                    className: nx.Ot,
                                    children: x?.map((e) =>
                                        (0, l.jsxs)(
                                            "div",
                                            {
                                                className: nx.JC,
                                                children: [
                                                    (0, l.jsx)(eT.R, {
                                                        color: e.colorString ?? et.TpD,
                                                        colors: m ? e.colorStrings : null,
                                                        className: nx.m4,
                                                    }),
                                                    (0, l.jsx)(D.E, {
                                                        variant: "body-xs/medium",
                                                        color: "text-strong",
                                                        children: e.name,
                                                    }),
                                                ],
                                            },
                                            e.id,
                                        ),
                                    ),
                                }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
function np(e) {
    let { prompt: n, guild: i } = e,
        [s, d] = t.useState(null),
        [o, c] = t.useState(new Set()),
        h = n?.options?.filter((e) => o.has(e.id)),
        m = (0, e3.a)(h),
        x = (0, e3.vV)(h),
        C = (0, r.yK)([e2.A], () => e2.A.getOnboardingResponsesForPrompt(i.id, n.id)),
        { helpText: g, helpTextAdditional: A } = (0, ns.W)({
            guild: i,
            prompt: n,
            selectedRoleIds: m,
            selectedChannelIds: x,
            itemHook: (e, n) => (0, l.jsx)(D.E, { variant: "body-xs/medium", color: "text-strong", children: e }, n),
        }),
        { handleSelectOption: f } = nt(i.id),
        p = n.options.map((e) => ({ value: e.id, ...e })),
        N = n.options.filter((e) => C.includes(e.id)).map((e) => e.id);
    return (0, l.jsxs)("div", {
        className: nx.J1,
        "data-new": n.isNew,
        children: [
            n.isNew &&
                (0, l.jsx)("div", { className: nx.Ad, children: (0, l.jsx)(u.E, { type: "new", variant: "primary" }) }),
            (0, l.jsxs)(eo.D, {
                className: nx.Hi,
                variant: "heading-sm/semibold",
                color: "text-strong",
                children: [
                    n.title,
                    n.required
                        ? (0, l.jsx)("span", { className: a()(nx.mw, { [nx.So]: s?.type === nA }), children: "*" })
                        : null,
                ],
            }),
            (0, l.jsx)(nu.A, {
                options: p,
                value: N,
                onChange: function (e) {
                    let i = e.find((e) => !C.includes(e.id)),
                        l = e.map((e) => e.id);
                    if (null != i)
                        (f(n, i, !0), n.singleSelect && n.options.forEach((e) => o.delete(e.id)), o.add(i.id));
                    else {
                        let e = C.filter((e) => !l.includes(e)),
                            i = n.options.filter((n) => e.includes(n.id));
                        if (C.length <= i.length && n.required) return void d({ type: nA });
                        i.forEach((e) => {
                            (f(n, e, !1), o.delete(e.id));
                        });
                    }
                    (c(new Set(o)), d(null));
                },
                canBeNew: !n.isNew,
            }),
            (0, l.jsxs)(D.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                className: nx.BK,
                children: [g, " ", A],
            }),
        ],
    });
}
function nN(e) {
    let { guild: n } = e,
        i = (0, r.bG)([e2.A], () => e2.A.getConnections(n.id));
    return 0 === i.length
        ? null
        : (0, l.jsxs)("div", {
              className: nx.J1,
              children: [
                  (0, l.jsx)(eo.D, {
                      variant: "heading-sm/semibold",
                      color: "text-strong",
                      children: ea.intl.string(ea.t.eDVMrA),
                  }),
                  (0, l.jsx)(D.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ea.intl.string(ea.t.BozOXu),
                  }),
                  (0, l.jsx)("div", {
                      className: nx.lA,
                      children: i.map((e, i) =>
                          (0, l.jsx)(nr.A, { connection: e, guildId: n.id, location: eB.A.CHANNELS_AND_ROLES }, i),
                      ),
                  }),
              ],
          });
}
function nj(e) {
    let { prompt: n, guild: i } = e,
        [s, d] = t.useState(null),
        [o, c] = t.useState(new Set()),
        h = n?.options?.filter((e) => o.has(e.id)),
        m = (0, e3.a)(h),
        x = (0, e3.vV)(h),
        C = (0, r.yK)([e2.A], () => e2.A.getOnboardingResponsesForPrompt(i.id, n.id)),
        { helpText: g, helpTextAdditional: A } = (0, ns.W)({
            guild: i,
            prompt: n,
            selectedRoleIds: m,
            selectedChannelIds: x,
            itemHook: (e, n) => (0, l.jsx)(D.E, { variant: "body-xs/medium", color: "text-strong", children: e }, n),
        }),
        { handleSelectOption: f } = nt(i.id);
    return (0, l.jsxs)("div", {
        className: nx.J1,
        "data-new": n.isNew,
        children: [
            n.isNew &&
                (0, l.jsx)("div", { className: nx.Ad, children: (0, l.jsx)(u.E, { type: "new", variant: "primary" }) }),
            (0, l.jsxs)(eo.D, {
                className: nx.Hi,
                variant: "heading-sm/semibold",
                color: "text-strong",
                children: [
                    n.title,
                    n.required
                        ? (0, l.jsx)("span", { className: a()(nx.mw, { [nx.So]: s?.type === nA }), children: "*" })
                        : null,
                ],
            }),
            (0, l.jsx)("div", {
                className: nx.vS,
                children: n.options.map((e) =>
                    (0, l.jsx)(
                        nc.A,
                        {
                            hideMemberCount: !0,
                            guildId: i.id,
                            option: e,
                            onSelect: (i) => {
                                !i && 1 === C.length && n.required
                                    ? d({ type: nA })
                                    : (f(n, e, i ?? !1),
                                      n.singleSelect && i && n.options.forEach((e) => o.delete(e.id)),
                                      i ? o.add(e.id) : o.delete(e.id),
                                      c(new Set(o)),
                                      d(null));
                            },
                            selected: C.includes(e.id),
                            canBeNew: !n.isNew,
                        },
                        e.id,
                    ),
                ),
            }),
            (0, l.jsxs)(D.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                className: nx.BK,
                children: [g, " ", A],
            }),
        ],
    });
}
function nE(e) {
    let n,
        { guildId: i, onBrowseChannels: s } = e,
        d = (0, eL.M)((0, eV.Ay)()),
        o = (0, r.bG)([S.A], () => S.A.getGuild(i)),
        c = (0, r.bG)([e0.default], () => e0.default.getCurrentUser()),
        u = (0, eH.A)("(min-width: 1344px)") && null != c,
        h = t.useCallback(() => {
            ((0, Z.pX)(et.BVt.CHANNEL(i, ef.VV.CHANNEL_BROWSER)), s?.());
        }, [i, s]),
        m = (0, r.bG)([e$.Ay], () => e$.Ay.hasUnread(i, nm.P.GUILD_ONBOARDING_QUESTION)),
        x = o?.latestOnboardingQuestionId,
        {
            onboardingPromptsRaw: C,
            newOnboardingPrompts: g,
            onboardingPromptsWithNewAnswers: A,
            newAnswersCount: f,
            onboardingPrompts: p,
        } = ((n = (0, na.yK)([e2.A], () => e2.A.getEnabledOnboardingPrompts(i))),
        t.useMemo(() => {
            let e = 0,
                i = [],
                l = [],
                t = [],
                s = [];
            for (var a = 0; a < n.length; a++) {
                let r = n[a];
                r.isNew
                    ? i.push(r)
                    : r.hasNewAnswers
                      ? (l.push(r), (e += r.options.filter((e) => e.isUnseen).length))
                      : r.inOnboarding
                        ? s.push(r)
                        : t.push(r);
            }
            return {
                onboardingPromptsRaw: n,
                newOnboardingPrompts: i,
                onboardingPromptsWithNewAnswers: l,
                newAnswersCount: e,
                onboardingPrompts: t.concat(s),
            };
        }, [n]));
    (t.useEffect(() => {
        o?.id == null || (!eW.A.isFullServerPreview(o.id) && (e2.A.shouldFetchPrompts(o.id) || m) && (0, e9.jx)(o.id));
    }, [o?.id, m, x]),
        t.useEffect(() => {
            if (o?.id != null && !eW.A.isFullServerPreview(o.id))
                return () => {
                    ((0, ek.hK)(o.id, nm.P.GUILD_ONBOARDING_QUESTION, e2.A.ackIdForGuild(o.id)),
                        e6.A.updateOnboardingResponses(o.id));
                };
        }, [o?.id]));
    let N = t.useCallback(
        (e) => {
            if (null == o) return null;
            switch (e.type) {
                case nh.ME.MULTIPLE_CHOICE:
                    return (0, l.jsx)(nj, { prompt: e, guild: o }, e.id);
                case nh.ME.DROPDOWN:
                    return (0, l.jsx)(np, { prompt: e, guild: o }, e.id);
                default:
                    (0, e1.xb)(e.type);
            }
        },
        [o],
    );
    if (null == o) return null;
    if (0 === C.length) {
        let e = d ? O.A.unsafe_rawColors.PRIMARY_300.css : O.A.unsafe_rawColors.PRIMARY_500.css,
            n = d ? O.A.unsafe_rawColors.PRIMARY_700.css : O.A.unsafe_rawColors.PRIMARY_230.css;
        return (0, l.jsx)("div", {
            className: a()(nC.Qs, nx.Zc),
            children: (0, l.jsxs)("div", {
                className: nx.do,
                children: [
                    (0, l.jsx)(no, { className: nx.Dw, foregroundColor: e, backgroundColor: n }),
                    (0, l.jsx)(eo.D, {
                        className: nx.jU,
                        variant: "heading-sm/semibold",
                        children: ea.intl.string(ea.t.leKHQz),
                    }),
                    (0, l.jsx)(D.E, {
                        variant: "body-sm/medium",
                        children: ea.intl.format(ea.t["jH+ktB"], { onBrowseChannels: h }),
                    }),
                ],
            }),
        });
    }
    return (0, l.jsxs)(eP.Ch, {
        className: nx.XG,
        fade: !0,
        children: [
            (0, l.jsxs)("div", {
                className: nx.kw,
                children: [
                    (g.length > 0 || A.length > 0) &&
                        (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)("div", {
                                    children: (0, l.jsx)(eo.D, {
                                        variant: "heading-sm/semibold",
                                        color: "text-strong",
                                        children: ea.intl.format(ea.t.iB5Gqe, { count: g.length + f }),
                                    }),
                                }),
                                g.map(N),
                                A.map(N),
                                (0, l.jsx)("div", { className: nx.DY }),
                            ],
                        }),
                    p.length > 0 &&
                        (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsx)(eo.D, {
                                            variant: "heading-sm/semibold",
                                            color: "text-strong",
                                            children: ea.intl.format(ea.t["8IV8K9"], { count: p.length }),
                                        }),
                                        (0, l.jsx)(D.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: ea.intl.string(ea.t.Ecz7T9),
                                        }),
                                    ],
                                }),
                                p.map(N),
                            ],
                        }),
                    (0, l.jsx)(nN, { guild: o }),
                ],
            }),
            u && (0, l.jsx)(nf, { guild: o, user: c }),
        ],
    });
}
var nv = i(675498);
function nb(e) {
    let { guild: n } = e,
        i = (0, eD.A)(n);
    t.useEffect(() => {
        (0, C.Dr)(d.M.CHANNEL_BROWSER_NEW_BADGE_NUX, { dismissAction: eC.i.DISMISS });
    });
    let s = i
            ? ea.intl.formatToPlainString(ea.t.uqZgYe, { guildName: n.name })
            : ea.intl.formatToPlainString(ea.t.velJea, { guildName: n.name }),
        a = i ? ea.intl.string(ea.t.h9mGOP) : ea.intl.string(ea.t.et6wav);
    return (
        (0, x.HU)({ location: s }),
        (0, l.jsxs)(g.A, {
            className: nv.wx,
            innerClassname: nv.MU,
            hideSearch: !0,
            channelId: ef.VV.CUSTOMIZE_COMMUNITY,
            guildId: n.id,
            children: [
                (0, l.jsx)(g.A.Icon, { icon: o.ChannelListMagnifyingGlassIcon, "aria-hidden": !0 }),
                (0, l.jsx)(g.A.Title, { children: a }),
            ],
        })
    );
}
function ny(e) {
    let { guildId: n, selectedSection: i } = e,
        s = (0, r.bG)([S.A], () => S.A.getGuild(n)),
        d = (0, eD.A)(s),
        [o, x] = t.useState(i ?? nh.qC.CUSTOMIZE);
    (t.useEffect(() => {
        null != i && x(i);
    }, [i]),
        t.useEffect(() => {
            d || o !== nh.qC.CUSTOMIZE || x(nh.qC.BROWSE);
        }, [d, o]));
    let C = (0, r.bG)([b.Ay], () => b.Ay.getCurrentSidebarChannelId(ef.VV.CHANNEL_BROWSER)),
        g = null != C && o === nh.qC.BROWSE,
        f = (0, m.f4)("ChannelsAndRolesPage"),
        p = (0, r.bG)([W.A], () => W.A.getNewChannelIds(n).size > 0),
        N = (0, A.RD)(n);
    return null == s
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsxs)("div", {
                      className: a()(nC.TE, nv.TE, { [nC.js]: g && !f }),
                      children: [
                          (0, l.jsx)(nb, { guild: s }),
                          (0, l.jsxs)("div", {
                              className: a()(nC.Qs, nv.kL),
                              children: [
                                  d &&
                                      (0, l.jsxs)(c.V, {
                                          className: nv.$H,
                                          type: "top",
                                          look: "brand",
                                          selectedItem: o,
                                          onItemSelect: (e) => x(e),
                                          children: [
                                              (0, l.jsx)(
                                                  c.V.Item,
                                                  {
                                                      className: nv.YU,
                                                      id: nh.qC.CUSTOMIZE,
                                                      children: ea.intl.string(ea.t.H2cICW),
                                                  },
                                                  nh.qC.CUSTOMIZE,
                                              ),
                                              (0, l.jsxs)(
                                                  c.V.Item,
                                                  {
                                                      className: nv.YU,
                                                      id: nh.qC.BROWSE,
                                                      "aria-label": ea.intl.string(ea.t.et6wav),
                                                      children: [
                                                          ea.intl.string(ea.t.et6wav),
                                                          p
                                                              ? (0, l.jsx)(u.E, { type: "new", variant: "primary" })
                                                              : (0, l.jsx)(h.hV, {
                                                                    count: N,
                                                                    disableColor: !0,
                                                                    className: nv.Do,
                                                                }),
                                                      ],
                                                  },
                                                  nh.qC.BROWSE,
                                              ),
                                          ],
                                      }),
                                  (function () {
                                      switch (o) {
                                          case nh.qC.CUSTOMIZE:
                                              return (0, l.jsx)(nE, {
                                                  guildId: n,
                                                  onBrowseChannels: () => x(nh.qC.BROWSE),
                                              });
                                          case nh.qC.BROWSE:
                                          default:
                                              return (0, l.jsx)(eR, { guildId: n });
                                      }
                                  })(),
                              ],
                          }),
                      ],
                  }),
                  g && (0, l.jsx)(eO, { channelId: C }),
              ],
          });
}
