(t.r(n), t.d(n, { Channel: () => hF, default: () => hV }), t(321073));
var i,
    l = t(477900),
    r = t(582128),
    s = t(503698),
    a = t.n(s),
    o = t(284009),
    d = t.n(o),
    c = t(435558),
    u = t.n(c),
    h = t(806163),
    A = t(855986),
    p = t(554146),
    m = t(192308),
    g = t(289873),
    f = t(323384),
    I = t(43990),
    x = t(821609),
    E = t(73153),
    C = t(367513),
    y = t(604681),
    b = t(442433);
t(183994);
var j = t(837381),
    _ = t(116903),
    S = t(607399),
    v = t(834730),
    T = t(194261),
    N = t(312138),
    R = t(475825),
    L = t(177953),
    M = t(534514),
    O = t(414798),
    P = t(775602),
    D = t(793574),
    k = t(688810),
    w = t(449582),
    G = t(485947),
    U = t(371347),
    F = t(69282),
    H = t(657048),
    V = t(361610),
    B = t(964486),
    W = t(36124),
    Y = t(317525),
    z = t(219065),
    X = t(818348),
    q = t(146587);
let K = [];
var $ = t(342296),
    Q = t(616356),
    J = t(696451),
    Z = t(290863),
    ee = t(894768),
    en = t(741961),
    et = t(287809),
    ei = t(303727),
    el = t(129230),
    er = t(203982),
    es = t(488926),
    ea = t(427262),
    eo = t(253400),
    ed = t(148480),
    ec = t(652215),
    eu = t(162866),
    eh = t(4577);
let eA = eo.Ay.getEnableHardwareAcceleration(),
    ep = r.memo(function (e) {
        let { channel: n, sectionId: i, userId: s, guildOwnerId: a } = e,
            o = r.useRef(null),
            d = (0, A.bG)([en.A], () => en.A.isTyping(n.id, s)),
            c = (0, A.bG)([J.Ay], () => J.Ay.getMember(n.guild_id, s)),
            u = (0, A.bG)(
                [Y.A],
                () => (c?.colorRoleId != null ? Y.A.getRole(n.guild_id, c.colorRoleId)?.name : void 0),
                [n.guild_id, c],
            ),
            h = (0, A.bG)([et.default], () => et.default.getUser(s)),
            p = (0, A.bG)([et.default], () => et.default.getCurrentUser()),
            m = h?.id === p?.id,
            g = (0, A.bG)([Z.A, ee.A], () => (m ? ee.A.getStatus() : Z.A.getStatus(s, n.guild_id))),
            f = (0, A.bG)([Z.A], () => Z.A.isMobileOnline(s)),
            I = (0, A.yK)([Z.A, ee.A], () => (m ? ee.A.getActivities() : Z.A.getActivities(s, n.guild_id))),
            x = (0, A.bG)([Q.A], () => Q.A.getAnyStreamForUser(s)),
            E = (0, j.rm)(s),
            C = (0, A.bG)([z.A], () => z.A.canUserViewChannel(n.id, i, s)),
            y = h?.id != null && h.id === a,
            _ = r.useCallback(
                (e) => {
                    null != h &&
                        (0, b.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                t.e(926132),
                                t.e(893190),
                                t.e(146652),
                                t.e(576432),
                                t.e(451162),
                                t.e(576665),
                                t.e(624198),
                                t.e(144472),
                                t.e(823427),
                                t.e(343116),
                                t.e(70515),
                                t.e(666939),
                                t.e(278544),
                            ]).then(t.bind(t, 202643));
                            return (t) => (0, l.jsx)(e, { ...t, user: h, guildId: n.guild_id, channel: n });
                        });
                },
                [h, n],
            ),
            v = r.useCallback(() => {
                if (null == h) return;
                let e = `@${ea.Ay.getUserTag(h, { decoration: "never" })}`,
                    t = `<@${h.id}>`;
                (er._.dispatch(ec.jej.TEXTAREA_FOCUS, { channelId: n.id }),
                    er._.dispatchToLastSubscribed(ec.jej.INSERT_TEXT, { plainText: e, rawText: t }),
                    O.A.startTyping(n.id));
            }, [h, n]),
            T = r.useCallback(
                (e) => {
                    (e.stopPropagation(),
                        (0, U.K4)({
                            guildId: n.guild_id,
                            location: { section: ec.JJy.THREAD_MEMBER_LIST, object: ec.ZSU.BOOST_GEM_ICON },
                        }));
                },
                [n.guild_id],
            ),
            N = (0, w.r)({ user: h, guildId: n.guild_id }),
            [R, L] = r.useState(!1);
        if (null == h) return null;
        let M = c?.premiumSince;
        return (0, l.jsx)($.A, {
            targetElementRef: o,
            user: h,
            guildId: n.guild_id,
            channelId: n.id,
            position: S.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: v,
            shouldShow: R,
            onRequestClose: () => L(!1),
            children: (e) => {
                let { onClick: t, onMouseDown: i, ...r } = e;
                return (0, l.jsx)(ed.A, {
                    ref: o,
                    onContextMenu: _,
                    shouldAnimateStatus: eA,
                    user: h,
                    currentUser: p,
                    nick: c?.nick,
                    status: g,
                    activities: I,
                    colorString: c?.colorString,
                    colorStrings: c?.colorStrings,
                    colorRoleName: u,
                    isTyping: d,
                    channel: n,
                    guildId: n.guild_id,
                    isMobile: f,
                    selected: R,
                    applicationStream: x,
                    premiumSince: null == M ? null : new Date(M),
                    onClickPremiumGuildIcon: T,
                    itemProps: E,
                    lostPermissionTooltipText: C ? void 0 : q.intl.string(q.t["/QcoTz"]),
                    isOwner: y,
                    nameplate: N,
                    onClick: (e) => {
                        e.shiftKey ? v?.() : L((e) => !e);
                    },
                    onMouseDown: (e) => {
                        R ? e.stopPropagation() : i?.(e);
                    },
                    ...r,
                });
            },
        });
    }),
    em = r.memo(function (e) {
        let { id: n, label: t, count: i, guildId: r } = e,
            s = (0, F.Xx)({ roleId: n, guildId: r, size: 16 });
        return n === ec.clD.UNKNOWN
            ? (0, l.jsx)("div", { className: eh.lL, children: (0, l.jsx)("div", { className: eh.k1 }) })
            : (0, l.jsxs)(G.A, {
                  className: eh.lL,
                  "aria-label": q.intl.formatToPlainString(q.t.Uaqbke, { title: t, count: i }),
                  children: [
                      null != s ? (0, l.jsx)(H.A, { className: eh.UT, ...s }) : null,
                      (0, l.jsxs)("span", { "aria-hidden": !0, children: [t, " \u2014 ", i] }),
                  ],
              });
    }),
    eg = r.memo(function (e) {
        let { channel: n } = e;
        return n.type === ec.rbe.PRIVATE_THREAD
            ? (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)("div", { className: eu.yF }),
                      (0, l.jsxs)(v.E, {
                          variant: "body-xs/semibold",
                          color: "text-default",
                          className: eu.Uz,
                          children: [
                              (0, l.jsx)(T.LockIcon, { size: "xxs", color: "currentColor" }),
                              "\xa0",
                              q.intl.string(q.t.BTLTAs),
                          ],
                      }),
                      (0, l.jsx)(v.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          className: eu.GA,
                          children: q.intl.string(q.t.Hsd8hC),
                      }),
                  ],
              })
            : null;
    });
function ef(e) {
    var n;
    let t,
        i,
        s,
        o,
        d,
        { channel: c, guild: h } = e,
        p = `members-${c.id}`,
        { analyticsLocations: m } = (0, k.Ay)(D.A.MEMBER_LIST),
        g = (function (e, n) {
            (0, B.Ay)(() => {
                n?.id != null && (0, V.Ey)(n.id, e, W.L);
            });
            let t = (0, A.bG)([Y.A], () => (null != n ? Y.A.getSortedRoles(n.id) : [])),
                { version: i, members: l } = (0, A.cf)([z.A], () => ({
                    version: z.A.getMemberListVersion(e),
                    members: z.A.getMemberListSections(e),
                })),
                s = null == n,
                a = r.useMemo(() => {
                    if (s) return K;
                    let e = t.filter((e) => e.hoist).map((e) => ({ id: e.id, label: e.name }));
                    return (
                        e.push(
                            { id: X.cl.ONLINE, label: q.intl.string(q.t.WbGtnH) },
                            { id: X.cl.OFFLINE, label: q.intl.string(q.t.Vv0abJ) },
                        ),
                        e.map((e) => {
                            let { id: n, label: t } = e;
                            return { label: t, userIds: l?.[n]?.userIds ?? [], id: n, roleId: n };
                        })
                    );
                }, [t, l, i, s]);
            return null != l ? a : K;
        })(c.id, h),
        f = g.filter((e) => e.userIds.length > 0).reverse()[0],
        { navigator: I, listRef: x } =
            ((n = p),
            (t = (0, A.bG)([P.Ay], () => P.Ay.keyboardModeEnabled)),
            (i = r.useRef(null)),
            (s = r.useCallback(
                (e, n) => {
                    let t = i.current;
                    if (null == t) return;
                    let l = parseInt(n, 10),
                        [r, s] = t.getSectionRowFromIndex(l),
                        a = 42 * (0 === r && 0 === s);
                    t.scrollToIndex({
                        section: r,
                        row: s,
                        padding: a,
                        callback: () => {
                            requestAnimationFrame(() => document.querySelector(e)?.focus({ preventScroll: !0 }));
                        },
                    });
                },
                [42],
            )),
            (o = r.useCallback(
                () =>
                    new Promise((e) => {
                        let n = i.current;
                        if (null == n) return e();
                        n.scrollToTop({ callback: () => requestAnimationFrame(() => e()) });
                    }),
                [],
            )),
            (d = r.useCallback(
                () =>
                    new Promise((e) => {
                        let n = i.current;
                        if (null == n) return e();
                        n.scrollToBottom({
                            callback() {
                                requestAnimationFrame(() => setTimeout(e, 100));
                            },
                        });
                    }),
                [],
            )),
            {
                navigator: (0, _.Ay)({ id: n, setFocus: s, isEnabled: t, scrollToStart: o, scrollToEnd: d }),
                listRef: i,
            }),
        E = 0 === g.length || g.every((e) => 0 === e.userIds.length);
    if (
        (r.useEffect(() => {
            el.default.track(ec.HAw.MEMBER_LIST_VIEWED, {
                channel_id: c.id,
                channel_type: c.type,
                guild_id: c.guild_id,
            });
        }, [c.guild_id, c.id, c.type]),
        E)
    )
        return (0, l.jsx)(eI, { channel: c });
    let C = u().omit(I.containerProps, ["ref"]),
        y = es.wT(h);
    return (0, l.jsx)(k.f5, {
        value: m,
        children: (0, l.jsx)(j.hD, {
            navigator: I,
            children: (0, l.jsx)(N.sk, {
                children: (e) =>
                    (0, l.jsx)("div", {
                        className: a()(eh.yg, eh.ML, eu.kL),
                        children: (0, l.jsx)(
                            R.OZ,
                            {
                                ref: x,
                                className: eh.ol,
                                paddingTop: 0,
                                sectionHeight: 42,
                                renderSection: (e) => {
                                    let { section: n } = e,
                                        t = g[n];
                                    return (0, l.jsx)(
                                        em,
                                        { id: t.id, label: t.label, count: t.userIds.length, guildId: h.id },
                                        t.id,
                                    );
                                },
                                rowHeight: 42,
                                renderRow: (e) => {
                                    let { section: n, row: t } = e,
                                        { userIds: i, id: r } = g[n];
                                    return (0, l.jsx)(
                                        ep,
                                        { channel: c, sectionId: r, userId: i[t], guildOwnerId: y },
                                        i[t],
                                    );
                                },
                                footerHeight: (e) => 80 * (g[e] === f && c.type === ec.rbe.PRIVATE_THREAD),
                                renderFooter: (e) =>
                                    g[e.section] === f ? (0, l.jsx)(eg, { channel: c }, "footer") : null,
                                innerAriaLabel: q.intl.string(q.t["9Oq93m"]),
                                innerTag: "ul",
                                sections: g.map((e) => e.userIds.length),
                                fade: !0,
                                ...C,
                                ...e,
                            },
                            p,
                        ),
                    }),
            }),
        }),
    });
}
function eI(e) {
    let { channel: n } = e;
    return (0, l.jsxs)("div", {
        className: a()(eu.p$, eu.kL, eh.yg, eh.ML, eh.ol),
        children: [
            (0, l.jsx)(v.E, {
                className: eu.ks,
                variant: "body-xs/semibold",
                color: "interactive-text-default",
                children: q.intl.string(q.t["9Oq93m"]),
            }),
            (0, l.jsxs)("div", {
                className: eu.hs,
                children: [
                    (0, l.jsx)("div", {
                        className: eu.AI,
                        children: (0, l.jsx)(L.GroupIcon, { size: "lg", color: "currentColor" }),
                    }),
                    (0, l.jsx)(ei.A, { className: eu.WA }),
                ],
            }),
            (0, l.jsx)(M.D, {
                variant: "heading-sm/semibold",
                children: n.isForumPost() ? q.intl.string(q.t.p0UgNQ) : q.intl.string(q.t["9/n5vz"]),
            }),
            (0, l.jsx)(v.E, {
                className: eu.WO,
                variant: "body-sm/normal",
                color: "text-default",
                children: q.intl.string(q.t.emw8UP),
            }),
        ],
    });
}
var ex = t(738876),
    eE = t(456412),
    eC = t(432371),
    ey = t(475743),
    eb = t(933958),
    ej = t(164636),
    e_ = t(293432),
    eS = t(811024),
    ev = t(969151),
    eT = t(108959),
    eN = t(866665),
    eR = t(446576),
    eL = t(817281),
    eM = t(149468),
    eO = t(587837),
    eP = t(850891),
    eD = t(964404),
    ek = t(693409),
    ew = t(383831),
    eG = t(128286),
    eU = t(734057),
    eF = t(309010),
    eH = t(991898),
    eV = t(685399),
    eB = t(216418),
    eW = t(620148),
    eY = t(732637),
    ez = t(104171),
    eX = t(47294),
    eq = t(594007),
    eK = t(16961),
    e$ = t(652934),
    eQ = t(735168),
    eJ = t(5867),
    eZ = t(138017),
    e0 = t(715482),
    e1 = t(315502),
    e2 = t(217366),
    e3 = t(234320),
    e6 = t(248310);
function e7(e) {
    let { channelId: n, className: t, ...i } = e,
        s = r.useRef(null),
        a = (0, A.bG)([eb.Ay], () => eb.Ay.getFocusedLayout() === eJ.E8.RESIZABLE),
        o = r.useCallback(() => {
            let e = a ? eJ.E8.NO_CHAT : eJ.E8.RESIZABLE;
            (0, eH.i5)(e);
        }, [a]),
        { unreadCount: d, mentionCount: u } = (function (e) {
            let n = (0, A.bG)([en.A], () => !(0, c.isEmpty)(en.A.getTypingUsers(e)), [e]),
                { unreadCount: t, mentionCount: i } = (0, A.cf)(
                    [e2.Ay],
                    () => ({ unreadCount: e2.Ay.getUnreadCount(e), mentionCount: e2.Ay.getMentionCount(e) }),
                    [e],
                );
            return { unreadCount: t, mentionCount: i, isTyping: n };
        })(n),
        h = r.useCallback(() => {
            s.current?.focus();
        }, []);
    (0, e3.Vo)({ event: ec.jej.FOCUS_CHAT_BUTTON, handler: h });
    let p = a ? q.intl.string(q.t["5MstTl"]) : q.intl.string(q.t.kkKapG),
        m = [p];
    (u > 0 && m.push(q.intl.formatToPlainString(q.t["3l1GOx"], { mentionCount: u })),
        d > 0 && m.push(q.intl.string(q.t.x5zAGZ)));
    let g = (0, A.bG)([eb.Ay], () => eb.Ay.getFocusedLayout()),
        f = u > 0 ? u : d,
        I = f > 0;
    return (0, l.jsxs)("div", {
        className: e6.iE,
        children: [
            (0, l.jsx)(ek.l, {
                isTrayButton: !0,
                buttonRef: s,
                onClick: o,
                label: p,
                "aria-label": m.join(", "),
                tooltipPosition: "top",
                iconComponent: g === eJ.E8.NO_CHAT ? eZ.ChevronLargeUpIcon : e0.ChevronLargeDownIcon,
                themeable: !0,
                className: t,
                ...i,
            }),
            I ? (0, l.jsx)(e1.A, { hasMentions: u > 0, truncatedCount: f > 99 ? "99+" : f, className: e6.qS }) : null,
        ],
    });
}
var e8 = t(538303);
let e9 = ez.DN.SIZE_32,
    e4 = { [eJ.E8.NO_CHAT]: e8.Oo, [eJ.E8.RESIZABLE]: e8.Ig };
function e5(e) {
    let { maxHeight: n, connectedLocation: t, renderExternalHeader: i } = e,
        s = (0, eW.A)(),
        o = (0, A.yK)([eb.Ay], () => eb.Ay.getEmbeddedActivitiesForLocationIncludingHidden(t), [t]),
        d = (0, ev.H)(t),
        c = (0, A.bG)([eU.A], () => eU.A.getChannel(d)),
        u = (0, eV.IQ)(o),
        h = (0, eV.Rz)(u),
        p = r.useCallback(() => {
            (0, eH.gk)(eJ.Gd.PIP);
        }, []),
        m = r.useRef(null),
        g = (0, A.bG)([eb.Ay], () => eb.Ay.getFocusedLayout()),
        f = g !== eJ.E8.NO_CHAT,
        [I, C] = r.useState(eD.Ay.activityPanelHeight ?? n ?? null),
        y = r.useCallback((e) => {
            eL.Ay.updatedUnsyncedSettings({ activityPanelHeight: e });
        }, []),
        b = r.useRef(null),
        [j, _] = r.useState({ width: 0, height: 0 });
    r.useLayoutEffect(() => {
        if (null == b.current) return;
        let e = new ResizeObserver(() => {
            _({ width: b.current?.clientWidth ?? 0, height: b.current?.clientHeight ?? 0 });
        });
        return (e.observe(b.current), () => e.disconnect());
    }, []);
    let S = j.width / Math.max(j.height, 1) < eJ.B5,
        T = 0,
        N = 0,
        R = (0, eB.A)(s?.id);
    if (!R) {
        let e = j.width,
            n = j.height;
        S
            ? ((n = j.width / eJ.B5) > j.height && (e = (n = j.height) * eJ.B5), (N = (j.height - n) / 2))
            : ((e = Math.min(j.height * eJ.B5)) > j.width && (n = (e = j.width) / eJ.B5), (T = (j.width - e) / 2));
    }
    let L = h.get(s?.id ?? ""),
        M = (0, A.bG)([eF.Ay], () => eF.Ay.getChannelId()),
        O = (0, A.yK)(
            [J.Ay],
            () =>
                null == c
                    ? []
                    : Array.from(L?.embeddedActivity.userIds ?? []).map((e) => J.Ay.getMember(c.guild_id, e)),
            [L, c],
        ),
        D = r.useMemo(() => {
            let e = new Map();
            return (
                O.forEach((n) => {
                    null != n && void 0 !== n && e.set(n.userId, n);
                }),
                e
            );
        }, [O]),
        k = (function (e, n, t) {
            let i = (0, ey.Ay)(e),
                l = e !== i,
                [s, a] = r.useState(!1);
            r.useEffect(() => {
                a(!0);
                let e = setTimeout(() => a(!1), 50);
                return () => clearTimeout(e);
            }, [e]);
            let o = !P.Ay.useReducedMotion && (l || s);
            return r.useMemo(() => {
                let i = o
                    ? {
                          transitionProperty: "height, max-height",
                          transitionDuration: "50ms",
                          transitionTimingFunction: "ease-in-out",
                      }
                    : void 0;
                return e && null != n && null != t ? { ...i, minHeight: 200, maxHeight: t, height: n } : i;
            }, [o, e, t, n]);
        })(f, I, n),
        w = (0, eK.G)();
    if (null == s) return null;
    let G = [];
    function U(e) {
        if (null == e || void 0 === e || e === ez.mt) return null;
        let n = D.get(e.id),
            t = n?.nick ?? ea.Ay.getName(e);
        return (0, l.jsx)(
            eN.m,
            {
                asContainer: !0,
                text: t,
                position: "bottom",
                children: (0, l.jsx)("img", { src: e.getAvatarURL(c?.guild_id, e9), alt: t, className: e8.my }, e.id),
            },
            e.id,
        );
    }
    return (
        null != L &&
            (G = Array.from(L.embeddedActivity.userIds)
                .map((e) => et.default.getUser(e))
                .filter((e) => null != e && void 0 !== e)),
        (0, l.jsx)(x.N, {
            theme: ec.NJ8.DARK,
            children: (e) =>
                (0, l.jsxs)("div", {
                    className: a()(e8.iE, e4[g], e),
                    ref: m,
                    style: k,
                    children: [
                        i?.(),
                        (0, l.jsx)(eP.A, { type: "embedded-activity", applicationId: s.id }),
                        (0, l.jsxs)("div", {
                            className: e8.lq,
                            children: [
                                f
                                    ? null
                                    : (0, l.jsx)("div", {
                                          className: e8.wx,
                                          children: (0, l.jsx)(v.E, {
                                              color: "text-strong",
                                              variant: "body-md/semibold",
                                              className: e8.qd,
                                              children: s?.name,
                                          }),
                                      }),
                                (0, l.jsx)("div", {
                                    className: a()(e8.ht, { [e8.kK]: R }),
                                    style: { paddingLeft: T, paddingRight: T, paddingTop: N, paddingBottom: N },
                                    ref: b,
                                    children: (0, l.jsx)(eY.A, { className: e8.pU, embedId: (0, eq.A)(t.id, s.id) }),
                                }),
                                null != M
                                    ? (0, l.jsxs)("div", {
                                          className: e8.qr,
                                          children: [
                                              (0, l.jsx)(ez.Ay, {
                                                  renderIcon: !1,
                                                  users: G,
                                                  size: e9,
                                                  max: 6,
                                                  renderUser: U,
                                              }),
                                              (0, l.jsxs)("div", {
                                                  className: e8.Hq,
                                                  children: [
                                                      (0, l.jsxs)("div", {
                                                          className: e8.qi,
                                                          children: [
                                                              (0, l.jsx)(e7, { channelId: M }),
                                                              (0, l.jsx)(ek.l, {
                                                                  isTrayButton: !0,
                                                                  label: q.intl.string(q.t.brPQ5U),
                                                                  onClick: p,
                                                                  iconComponent: eR.MinimizeIcon,
                                                                  themeable: !0,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, l.jsx)("div", {
                                                          className: e8.pt,
                                                          children: (0, l.jsx)(ew.A, {
                                                              applicationId: s.id,
                                                              location: t,
                                                              centerButton: !0,
                                                              color: "disconnect",
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                              w
                                                  ? (0, l.jsx)(eG.A, {
                                                        popoutOpen: !1,
                                                        onOpenPopout: () => {
                                                            ((0, eM.zV)(ec.HAw.ACTIVITY_POPOUT_POP_OUT_BUTTON_CLICKED),
                                                                (0, eX.A)({
                                                                    onConfirm: () => {
                                                                        var e, n;
                                                                        return (
                                                                            (e = s.id),
                                                                            (n = d ?? null),
                                                                            (0, eQ.A)({
                                                                                windowKey: ec.MLl.ACTIVITY_POPOUT,
                                                                                openWindow: () =>
                                                                                    E.h.dispatch({
                                                                                        type: "ACTIVITY_POPOUT_WINDOW_OPEN",
                                                                                    }),
                                                                                onWindowOpened: () =>
                                                                                    (0, eH.gk)(
                                                                                        eJ.Gd.ACTIVITY_POPOUT_WINDOW,
                                                                                    ),
                                                                                refreshProxyTicket: () =>
                                                                                    null != n
                                                                                        ? (0, eH.od)(e, n)
                                                                                        : Promise.resolve(!0),
                                                                                onRefreshFailed: e$.G,
                                                                            })
                                                                        );
                                                                    },
                                                                }));
                                                        },
                                                        onClosePopout: () => {},
                                                    })
                                                  : null,
                                          ],
                                      })
                                    : null,
                            ],
                        }),
                        f && null != n
                            ? (0, l.jsx)(eO.A, {
                                  minHeight: 480,
                                  maxHeight: n,
                                  resizableNode: m,
                                  onResize: (e) => {
                                      (er._.dispatch(ec.jej.MANUAL_IFRAME_RESIZING, { resizing: !0 }), C(e));
                                  },
                                  onResizeEnd: (e) => {
                                      (er._.dispatch(ec.jej.MANUAL_IFRAME_RESIZING, { resizing: !1 }), y(e));
                                  },
                              })
                            : null,
                    ],
                }),
        })
    );
}
function ne(e) {
    let { maxHeight: n, renderExternalHeader: t } = e,
        {
            connectedChannelId: i,
            connectedActivity: r,
            activityPanelMode: s,
        } = (0, ej.cf)([eb.Ay], () => {
            let e = eb.Ay.getConnectedActivityLocation(),
                n = eb.Ay.getSelfEmbeddedActivityForLocation(e);
            return {
                connectedChannelId: (0, ev.H)(e),
                connectedActivity: n,
                activityPanelMode: eb.Ay.getActivityPanelMode(),
            };
        }),
        a = (0, ej.bG)([e_.A], () => e_.A.getWindowOpen(ec.MLl.ACTIVITY_POPOUT));
    if (!(0, eS.Gp)(i)) return null;
    let o = r?.applicationId;
    return s !== eJ.Gd.PANEL || null == o || a || null == i || null == r || (0, eT.A)(i)
        ? null
        : (0, l.jsx)(e5, { maxHeight: n, connectedLocation: r.location, renderExternalHeader: t });
}
var nn = t(90804),
    nt = t(748975),
    ni = t(323073),
    nl = t(964167),
    nr = t(333007),
    ns = t(991690),
    na = t(627363),
    no = t(74253),
    nd = t(828936),
    nc = t(631828),
    nu = t(789645),
    nh = t(995102),
    nA = t(288104),
    np = t(857071),
    nm = t(95264),
    ng = t(914315),
    nf = t(215380);
function nI(e) {
    let { channel: n } = e,
        t = n.guild_id ?? null,
        i = (0, ng.A)(n, "ConjureAppChannelRemixButton"),
        r = (0, A.bG)([np.A], () => null != t && np.A.isLurking(t), [t]);
    return null == i || null == t || r
        ? null
        : (0, l.jsx)(I.$, {
              variant: "secondary",
              size: "sm",
              text: q.intl.string(nf.default.XWgAfc),
              onClick: () => (0, nm.A)(i, t),
          });
}
var nx = t(358618),
    nE = t(983851),
    nC = t(58736),
    ny = t(152916);
function nb(e) {
    let { frame: n } = e,
        t = (0, ny.A)(n);
    return null == t
        ? null
        : (0, l.jsx)(nC.Ay.Icon, {
              icon: t.muted ? nx.VoiceXIcon : nE.VoiceNormalIcon,
              tooltip: t.label,
              "aria-label": t.label,
              onClick: t.toggle,
          });
}
var nj = t(246338),
    n_ = t(672929),
    nS = t(534890),
    nv = t(483510);
function nT(e) {
    let { channelId: n } = e,
        t = (function (e) {
            let { hasUnread: n, mentionCount: t } = (0, A.cf)(
                [e2.Ay],
                () => ({
                    hasUnread: null != e && e2.Ay.hasUnread(e),
                    mentionCount: null != e ? e2.Ay.getMentionCount(e) : 0,
                }),
                [e],
            );
            return r.useMemo(() => {
                if (0 === t) {
                    if (!n) return;
                    return { type: "unread", position: "bottom" };
                }
                return { type: "important", position: "bottom", text: String(t) };
            }, [t, n]);
        })(n),
        i = r.useRef(null),
        s = r.useCallback(() => i.current?.focus(), []);
    (0, e3.Vo)({ event: ec.jej.FOCUS_CHAT_BUTTON, handler: s });
    let a = (0, nv.HP)(n),
        o = (0, A.bG)([eU.A], () => eU.A.getBasicChannel(n)?.guild_id, [n]);
    return (0, l.jsx)(nC.In, {
        ref: i,
        tooltip: a ? q.intl.string(q.t["5MstTl"]) : q.intl.string(q.t.kkKapG),
        icon: nS.ChatIcon,
        iconSize: 20,
        onClick: () => {
            a
                ? (0, nv.m)(n)
                : ((0, nv.ci)(o, n),
                  setTimeout(() => er._.dispatch(ec.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: n }), 0));
        },
        selected: a,
        badge: t,
    });
}
var nN = t(799704),
    nR = t(621466),
    nL = t(453903),
    nM = t(477782),
    nO = t(12470),
    nP = t(811893),
    nD = t(782134),
    nk = t(663417),
    nw = t(29080),
    nG = t(268791),
    nU = t(729475),
    nF = t(954040),
    nH = t(165862),
    nV = t(112173),
    nB = t(885574),
    nW = t(609731),
    nY = t(788120),
    nz = t(346411),
    nX = t(365199),
    nq = t(586486),
    nK = t(913396),
    n$ = t(130332),
    nQ = t(827813),
    nJ = t(697712),
    nZ = t(137801),
    n0 = t(625180),
    n1 = t(284468),
    n2 = t(156548),
    n3 = t(646973),
    n6 = t(100663),
    n7 = t(253932),
    n8 = t(967198),
    n9 = t(475815),
    n4 = t(615606),
    n5 = t(41234),
    te = t(165610);
function tn(e) {
    let n,
        { channel: i, isConjured: s, notificationItems: a, instanceKey: o, onReorderViews: d } = e,
        [c, u] = r.useState(!1),
        h = r.useRef(null),
        p = n7.Q_.useSetting(),
        g = (0, nq.A)(i, "app_channel_header"),
        f = (0, n4.q)(i)?.bot,
        I = (0, nc.JG)(i),
        x = i.application_id ?? I ?? null,
        E = i.type === ec.rbe.DM,
        C = (0, nK.A)(i),
        b = E && (0, nJ._I)(C),
        j = (0, A.bG)([nQ.A], () => null != C && nQ.A.isPinned(C.id), [C]),
        _ = r.useMemo(
            () => ({
                type: ns.U.APP_CHANNEL,
                channelId: i.id,
                guildId: i.guild_id ?? void 0,
                ...(null != o ? { instanceKey: o } : null),
            }),
            [i.id, i.guild_id, o],
        ),
        S = (0, n_.A)(x, _),
        v = null != x ? (0, te.VA)(x, _) : null,
        T = (0, n5.Y6)(v),
        N = (0, te.x1)(S) && S.data.proxyTicketRefreshing,
        R = (0, n$.A)(i, "AppChannelHeaderOverflowMenu", { includeSettings: !1 }),
        M = s ? R.edit : null,
        O = s ? R.devicePermissions : null,
        P = s ? R.showOverlay : null,
        D = null != M || null != O,
        { canPopout: k, isPoppedOut: w, popOut: G, popIn: U } = (0, n3.A)(S),
        F = (0, A.bG)([nN.Ay], () => nN.Ay.getSection(i.id) === ec.YvQ.MEMBERS, [i.id]),
        H = (0, A.bG)([n8.A], () => n8.A.getGuildId()),
        V = r.useCallback(() => {
            (eM.Ay.trackWithMetadata(ec.HAw.MEMBER_LIST_TOGGLED, {
                channel_id: i.id,
                guild_id: H,
                member_list_open: !F,
            }),
                y.A.toggleMembersSection());
        }, [i.id, F, H]),
        B = r.useCallback(() => {
            null == S || N || n0.A.refreshProxyTicket(S.id, { refresh: !0 });
        }, [S, N]),
        W = q.intl.string(q.t["UKOtz+"]),
        Y = (0, te.x1)(S),
        z = Y
            ? w
                ? (0, l.jsx)(nM.Dr, {
                      id: "pop-in-app",
                      label: q.intl.string(q.t["NKV/MO"]),
                      icon: nO.WindowReturnIcon,
                      leadingAccessory: { type: "icon", icon: nO.WindowReturnIcon },
                      action: U,
                  })
                : k
                  ? (0, l.jsx)(nM.Dr, {
                        id: "pop-out-app",
                        label: q.intl.string(q.t["3Zypbv"]),
                        icon: nP.WindowLaunchIcon,
                        leadingAccessory: { type: "icon", icon: nP.WindowLaunchIcon },
                        action: G,
                    })
                  : null
            : null,
        X =
            null != (n = (0, te.x1)(S) && !w ? (0, n2.fl)(S.id) : null) && (0, n9.Ub)(n)
                ? (0, l.jsx)(nM.Dr, {
                      id: "full-screen-app",
                      label: q.intl.string(q.t.OIDkcp),
                      icon: nU.FullscreenEnterIcon,
                      leadingAccessory: { type: "icon", icon: nU.FullscreenEnterIcon },
                      action: () => (0, n9.tl)(n),
                  })
                : null,
        K =
            T && null == S && null != v
                ? (0, l.jsx)(nM.Dr, {
                      id: "launch-app",
                      label: q.intl.string(q.t.PPYvuv),
                      action: () => (0, n5.vk)(v),
                      icon: nD.PlayIcon,
                      leadingAccessory: { type: "icon", icon: nD.PlayIcon },
                  })
                : null,
        $ = Y
            ? (0, l.jsx)(nM.Dr, {
                  id: "reload-app",
                  label: q.intl.string(q.t.kHie4V),
                  action: B,
                  icon: nk.RefreshIcon,
                  leadingAccessory: { type: "icon", icon: nk.RefreshIcon },
                  disabled: N,
              })
            : null,
        Q = Y
            ? (0, l.jsx)(nM.Dr, {
                  id: "stop-app",
                  label: q.intl.string(q.t.wP5B4S),
                  action: () => (0, n1.A)(S.id),
                  icon: nw.StopIcon,
                  leadingAccessory: { type: "icon", icon: nw.StopIcon },
              })
            : null,
        J =
            p && Y && null != S.data.iframeId
                ? (0, l.jsx)(nM.Dr, {
                      id: "view-app-launch-trace",
                      label: q.intl.string(q.t["9DOyj6"]),
                      icon: nG.SpeedometerIcon,
                      leadingAccessory: { type: "icon", icon: nG.SpeedometerIcon },
                      action: () =>
                          (0, m.mM)(async () => {
                              let { default: e } = await Promise.all([
                                  t.e(528932),
                                  t.e(677444),
                                  t.e(510016),
                                  t.e(439426),
                              ]).then(t.bind(t, 677969));
                              return (n) => (0, l.jsx)(e, { ...n, frameId: S.id, returnRef: h });
                          }),
                  })
                : null,
        Z = null != K || null != $ || null != Q,
        ee = null != z || null != X || null != P,
        en = D || null != d || null != f;
    return (0, l.jsx)(nF.Y, {
        targetElementRef: h,
        shouldShow: c,
        animation: nF.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: (e, n) => {
            if ("user:escape" === n && (0, nR.vq)(document.activeElement, HTMLIFrameElement)) return nL.o;
            u(!1);
        },
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsxs)(nH.W, {
                "data-menu-migrated": !0,
                navId: "app-channel-header-overflow",
                onClose: n,
                onSelect: n,
                "aria-label": q.intl.string(q.t.Xm41aV),
                children: [
                    Z ? (0, l.jsxs)(nM.rX, { children: [K, $, Q] }) : null,
                    ee ? (0, l.jsxs)(nM.rX, { children: [z, X, P] }) : null,
                    en
                        ? (0, l.jsxs)(nM.rX, {
                              children: [
                                  null != d
                                      ? (0, l.jsx)(nM.Dr, {
                                            id: "reorder-views",
                                            label: q.intl.string(nf.default["i/26hH"]),
                                            icon: nV.ArrowsUpDownIcon,
                                            leadingAccessory: { type: "icon", icon: nV.ArrowsUpDownIcon },
                                            action: d,
                                        })
                                      : null,
                                  M,
                                  O,
                                  null != f
                                      ? (0, l.jsx)(nM.Dr, {
                                            id: "app-info",
                                            label: q.intl.string(q.t.Sh2z9g),
                                            icon: nB.CircleInformationIcon,
                                            action: () =>
                                                (0, n6.openUserProfileModal)({
                                                    userId: f.id,
                                                    guildId: i.guild_id,
                                                    channelId: i.id,
                                                }),
                                            leadingAccessory: { type: "icon", icon: nB.CircleInformationIcon },
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    b && null != C
                        ? (0, l.jsx)(nM.rX, {
                              children: j
                                  ? (0, l.jsx)(nM.Dr, {
                                        id: "unpin-personal-app",
                                        label: q.intl.string(nf.default.fQk4Zq),
                                        icon: nW.PinUprightSlashIcon,
                                        leadingAccessory: { type: "icon", icon: nW.PinUprightSlashIcon },
                                        action: () => (0, nZ.Kv)(C.id),
                                    })
                                  : (0, l.jsx)(nM.Dr, {
                                        id: "pin-personal-app",
                                        label: q.intl.string(nf.default.ACVCM1),
                                        icon: nY.PinUprightIcon,
                                        leadingAccessory: { type: "icon", icon: nY.PinUprightIcon },
                                        action: () => (0, nZ.x9)(C.id, C.name),
                                    }),
                          })
                        : null,
                    E && null == a
                        ? null
                        : (0, l.jsxs)(nM.rX, {
                              children: [
                                  E
                                      ? null
                                      : (0, l.jsx)(nM.Dr, {
                                            id: "toggle-member-list",
                                            label: F ? q.intl.string(q.t.Axvx8c) : q.intl.string(q.t.gxChDx),
                                            icon: L.GroupIcon,
                                            leadingAccessory: { type: "icon", icon: L.GroupIcon },
                                            action: V,
                                        }),
                                  a,
                              ],
                          }),
                    null != J || null != g
                        ? (0, l.jsxs)(nM.rX, {
                              children: [
                                  null != J
                                      ? (0, l.jsx)(nM.Dr, {
                                            id: "debug",
                                            label: q.intl.string(q.t.KBoWg9),
                                            iconLeft: nz.WrenchIcon,
                                            leadingAccessory: { type: "icon", icon: nz.WrenchIcon },
                                            children: J,
                                        })
                                      : null,
                                  g,
                              ],
                          })
                        : null,
                ],
            });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nC.Ay.Icon, {
                ...e,
                ref: h,
                onClick: () => u((e) => !e),
                tooltip: t ? null : W,
                icon: nX.MoreHorizontalIcon,
                "aria-label": W,
                selected: t,
            });
        },
    });
}
var tt = t(723766);
function ti(e) {
    let { channel: n, isLurking: t } = e,
        i = (0, nj.w$)(n, "AppChannelHeaderActions"),
        s = r.useMemo(
            () => ({ type: ns.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        a = (0, n_.A)(n.application_id ?? null, s),
        o = (0, nv.HP)(n.id),
        d = (0, A.bG)([nN.Ay], () => nN.Ay.getSection(n.id) === ec.YvQ.SEARCH, [n.id]),
        c = (0, nh.A)(n),
        u = (0, nA.A)(n),
        h = q.intl.string(q.t.VkMnR2);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            i ? (0, l.jsx)(nI, { channel: n }) : null,
            (0, l.jsx)(nb, { frame: a }),
            o || d ? null : (0, l.jsx)(nT, { channelId: n.id }),
            (0, l.jsx)(tn, {
                channel: n,
                isConjured: i,
                notificationItems: t ? null : (0, l.jsxs)(l.Fragment, { children: [c, u] }),
            }),
            (0, l.jsx)(nC.Ay.Icon, {
                icon: nu.XSmallIcon,
                tooltip: h,
                "aria-label": h,
                onClick: () => (0, tt.A)(n, { exit: !0 }),
            }),
        ],
    });
}
var tl = t(671104),
    tr = t(914667);
function ts(e) {
    let { channel: n, frameId: t, iframeId: i, isLurking: s, config: o } = e,
        d = r.useRef(null),
        c = r.useRef(null),
        u = r.useCallback(() => {
            let e = d.current,
                n = c.current;
            if (null == e || null == n) return;
            let i = e.getBoundingClientRect(),
                l = n.getBoundingClientRect(),
                r = Math.round(i.height),
                s = "rtl" === window.getComputedStyle(e).direction,
                a = s ? 0 : Math.max(0, Math.ceil(i.right - l.left)),
                o = s ? Math.max(0, Math.ceil(l.right - i.left)) : 0;
            (0, tl.Kz)(t, { height: r > 0 ? r : 48, top: 0, right: a, left: o });
        }, [t]);
    r.useLayoutEffect(() => {
        u();
        let e = d.current,
            n = c.current;
        if ("function" != typeof ResizeObserver || null == e || null == n)
            return () => {
                (0, tl.Kz)(t, { height: 0, top: 0, right: 0, left: 0 });
            };
        let i = new ResizeObserver(() => u());
        return (
            i.observe(e),
            i.observe(n),
            () => {
                (i.disconnect(), (0, tl.Kz)(t, { height: 0, top: 0, right: 0, left: 0 }));
            }
        );
    }, [t, i, u]);
    let h = (0, no.Fg)(o.backgroundColor, o.tone),
        A = "light" === h.theme ? ec.NJ8.LIGHT : "dark" === h.theme ? ec.NJ8.DARK : void 0,
        p = null != h.backgroundColor ? { "--custom-conjure-header-overlay-bg": h.backgroundColor } : void 0;
    return (0, l.jsx)("div", {
        ref: d,
        className: tr.M0,
        children: (0, l.jsx)(x.N, {
            theme: A,
            children: (e) =>
                (0, l.jsx)("div", {
                    ref: c,
                    role: "toolbar",
                    "aria-label": q.intl.string(q.t.BIYAqa),
                    className: a()(tr.ne, e, {
                        [tr.Io]: "pill" === h.surface,
                        [tr.Vx]: "tinted-glass" === h.surface,
                        [tr.JO]: "transparent" === h.surface,
                        [tr.QJ]: "solid" === h.surface,
                    }),
                    style: p,
                    children: (0, l.jsx)(ti, { channel: n, isLurking: s }),
                }),
        }),
    });
}
var ta = t(944349),
    to = t(144399),
    td = t(66456),
    tc = t(771293),
    tu = t(513845),
    th = t(522265),
    tA = t(104299),
    tp = t(343030),
    tm = t(150861),
    tg = t(11411),
    tf = t(378859),
    tI = t(206600),
    tx = t(130745),
    tE = t(486020),
    tC = t(728846);
function ty(e) {
    let { applicationId: n, frameId: t, topOffset: i } = e,
        s = (0, td.A)(t, !0),
        a = (0, m.Rv)(),
        o = r.useCallback(() => (0, tu.R2)(n, { refresh: !0 }), [n]);
    return null == s || a
        ? null
        : (0, nr.createPortal)(
              (0, l.jsx)("div", {
                  className: tC.DK,
                  style: { top: s.top + i, left: s.left, width: s.width },
                  children: (0, l.jsx)(to.x, { onReload: o }),
              }),
              document.body,
          );
}
function tb(e) {
    let { applicationId: n, channel: t, viewId: i, showChatToasts: s, showHeaderOverlay: a, surface: o } = e,
        d = r.useMemo(() => (null != i ? { customId: i } : void 0), [i]),
        { frame: c, state: u } = (0, tI.A)({ applicationId: n, surface: o, launch: d });
    ((0, tc.A)(n, o), (0, tx.A)(t.id));
    let h = (0, nd.l)(c?.id),
        p = (0, no.n8)(c?.id),
        m = (0, A.bG)([np.A], () => np.A.isLurking(t.guild_id), [t.guild_id]),
        g = u === tI.n.Launched ? c.id : null,
        f = u === tI.n.Launched ? c.data.iframeId : null;
    switch (
        (r.useEffect(() => {
            null != g && null != f && (0, tl.y8)(g);
        }, [g, f]),
        u)
    ) {
        case tI.n.Launched: {
            let e = a && null != p && (0, no.nj)(p.mode) ? p : null;
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(tg.A, {
                        frameId: c.id,
                        level: tp.A.WithinAppContent,
                        className: tC.Z7,
                        overlay:
                            null != e
                                ? (0, l.jsx)(ts, {
                                      channel: t,
                                      frameId: c.id,
                                      iframeId: c.data.iframeId,
                                      isLurking: m,
                                      config: e,
                                  })
                                : void 0,
                    }),
                    h ? (0, l.jsx)(ty, { applicationId: n, frameId: c.id, topOffset: 48 * (null != e) }) : null,
                    s
                        ? (0, l.jsx)(ta.A, {
                              channelId: t.id,
                              applicationId: n,
                              surface: o,
                              topOffset: 48 * (null != e),
                              onOpenChat: () => (0, nv.ci)(t.getGuildId(), t.id),
                          })
                        : null,
                ],
            });
        }
        case tI.n.RenderingElsewhere:
            return (0, l.jsx)(tf.A, { className: tC.wk, description: q.intl.string(q.t["2KIDX+"]) });
        case tI.n.NoApplication:
            return (0, l.jsx)(tf.A, { className: tC.wk, description: q.intl.string(q.t.izggZO) });
        case tI.n.DoesNotSupportSurface:
            return (0, l.jsx)(tf.A, { className: tC.wk, description: q.intl.string(q.t["iUWcU/"]) });
        case tI.n.Error:
            return (0, l.jsx)(tf.A, {
                className: tC.wk,
                heading: q.intl.string(q.t.VquUff),
                error: q.intl.string(q.t["Sd9D/R"]),
            });
        case tI.n.AwaitingLaunch:
        case tI.n.Loading:
            return (0, l.jsx)(tf.j, { className: tC.wk });
    }
}
function tj(e) {
    let { applicationId: n, onLaunch: t } = e,
        { data: i } = (0, na.YY)(n);
    return (0, l.jsx)(tf.A, {
        className: tC.wk,
        icon:
            i?.icon != null
                ? (0, l.jsx)("img", {
                      alt: "",
                      src: tE.Ay.getApplicationIconURL({ id: i.id, icon: i.icon, size: 64 }),
                      className: tC.Z2,
                  })
                : i?.conjureProjectId != null
                  ? (0, l.jsx)(tA.A, {
                        applicationId: i.id,
                        name: i.name,
                        glyphSize: (0, th.w)(64).glyphSize,
                        className: tC.Z2,
                    })
                  : null,
        heading: i?.name,
        action: (0, l.jsx)(I.$, { text: q.intl.string(q.t.PPYvuv), onClick: t }),
    });
}
function t_(e) {
    let { applicationId: n, channel: t, viewId: i } = e,
        s = r.useMemo(
            () => ({
                type: ns.U.APP_CHANNEL,
                channelId: t.id,
                guildId: t.guild_id,
                ...(null != i ? { instanceKey: i } : null),
            }),
            [t.id, t.guild_id, i],
        ),
        a = (0, h.zy)().state?.appChannelClosed ?? !1,
        { isClosed: o, launch: d } = (0, n5.Ay)({ applicationId: n, surface: s, shouldStartClosed: () => a });
    return o ? (0, l.jsx)(tj, { applicationId: n, onLaunch: d }) : (0, l.jsx)(tb, { ...e, surface: s });
}
function tS(e) {
    let n,
        t,
        i,
        s,
        { channel: a, viewId: o, showHeaderOverlay: d = !1 } = e,
        c = (0, nc.JG)(a),
        u = a.application_id ?? c;
    (0, tm.A)(a);
    let h = (0, nj.w$)(a, "AppChannel"),
        p =
            ((n = a.id),
            (t = (0, nv.HP)(n)),
            (i = (0, A.bG)([e2.Ay], () => e2.Ay.hasUnread(n) || e2.Ay.wasUnreadOnSelect(n), [n])),
            (s = r.useRef(!0)),
            r.useEffect(() => {
                s.current = !0;
            }, [n]),
            r.useEffect(() => {
                h &&
                    i &&
                    s.current &&
                    ((s.current = !1), null == nN.Ay.getSidebarState(n) && (0, nv.ci)(a.getGuildId(), n));
            }, [h, i, a, n]),
            r.useEffect(() => {
                function e(e) {
                    e.channelId === n && (s.current = !1);
                }
                return (E.h.subscribe("MESSAGE_CREATE", e), () => E.h.unsubscribe("MESSAGE_CREATE", e));
            }, [n]),
            t);
    return null == u
        ? (0, l.jsx)(tf.A, {
              className: tC.wk,
              heading: q.intl.string(q.t.tU5fiM),
              description: q.intl.string(q.t.E94mJf),
          })
        : (0, l.jsx)(t_, {
              applicationId: u,
              channel: a,
              viewId: o,
              showChatToasts: h && !p && a.type !== ec.rbe.DM,
              showHeaderOverlay: d,
          });
}
var tv = t(976860);
function tT(e) {
    let { channel: n } = e;
    return (0, l.jsx)(I.$, {
        onClick: function () {
            let e = n.getGuildId();
            (er._.dispatch(ec.jej.SEARCH_RESULTS_CLOSE), (0, tv.pX)(ec.BVt.CHANNEL(e, n.id)), (0, nv.ci)(e, n.id));
        },
        variant: "secondary",
        size: "sm",
        text: q.intl.string(q.t.vLgj1J),
    });
}
var tN = t(128376);
let tR = /^\/channels\/[^/]+\/(\d+)\/\d+$/;
var tL = t(568598),
    tM = t(628983),
    tO = t(164617),
    tP = t(582242);
let tD = (0, t(833643).A)({
    createPromise: () =>
        Promise.all([
            t.e(665509),
            t.e(70379),
            t.e(417333),
            t.e(424199),
            t.e(386164),
            t.e(596104),
            t.e(125729),
            t.e(50136),
            t.e(968201),
            t.e(615643),
            t.e(888326),
            t.e(695765),
            t.e(927719),
            t.e(513677),
            t.e(361079),
            t.e(777489),
            t.e(749004),
            t.e(343180),
            t.e(3952),
            t.e(887093),
            t.e(978353),
            t.e(224336),
            t.e(863232),
            t.e(332447),
            t.e(11301),
            t.e(544571),
            t.e(959880),
            t.e(77333),
            t.e(850947),
            t.e(910471),
            t.e(813451),
            t.e(430858),
            t.e(364827),
            t.e(16034),
            t.e(942374),
            t.e(827789),
            t.e(960235),
            t.e(486137),
            t.e(646284),
            t.e(733115),
            t.e(80421),
            t.e(206027),
            t.e(393336),
            t.e(830228),
            t.e(393471),
            t.e(637492),
            t.e(198329),
            t.e(399082),
            t.e(752278),
            t.e(678157),
            t.e(755936),
            t.e(147662),
            t.e(990067),
            t.e(385154),
            t.e(130795),
            t.e(313537),
            t.e(953665),
            t.e(397270),
            t.e(406222),
            t.e(761597),
            t.e(869316),
            t.e(373122),
            t.e(221856),
            t.e(686367),
            t.e(971508),
            t.e(397451),
            t.e(920913),
            t.e(274501),
            t.e(965152),
            t.e(692990),
            t.e(305834),
            t.e(723625),
            t.e(745959),
            t.e(858529),
            t.e(599411),
            t.e(481987),
            t.e(595653),
            t.e(958038),
            t.e(719466),
            t.e(832728),
            t.e(406174),
            t.e(27355),
            t.e(264236),
            t.e(126437),
            t.e(268582),
            t.e(481647),
            t.e(749248),
            t.e(713708),
            t.e(721690),
            t.e(849616),
            t.e(704434),
            t.e(832817),
            t.e(776273),
            t.e(149522),
            t.e(161379),
            t.e(900361),
            t.e(913823),
            t.e(416143),
            t.e(720646),
            t.e(902055),
            t.e(844695),
            t.e(988077),
            t.e(232551),
            t.e(282833),
            t.e(385078),
            t.e(123216),
            t.e(561216),
            t.e(50015),
            t.e(391763),
            t.e(287383),
            t.e(829177),
            t.e(592028),
            t.e(21921),
            t.e(572963),
            t.e(106943),
            t.e(631644),
            t.e(196723),
            t.e(425906),
            t.e(811310),
            t.e(893928),
            t.e(100611),
            t.e(763096),
            t.e(422891),
            t.e(182408),
            t.e(958428),
            t.e(592731),
            t.e(170653),
            t.e(942724),
            t.e(894747),
            t.e(161275),
            t.e(761253),
            t.e(844780),
            t.e(317225),
            t.e(398793),
            t.e(676418),
            t.e(790244),
            t.e(940258),
            t.e(482861),
            t.e(838090),
            t.e(32661),
            t.e(858164),
            t.e(362274),
            t.e(857467),
            t.e(331549),
            t.e(977547),
            t.e(570849),
            t.e(45072),
            t.e(139970),
            t.e(173764),
            t.e(554241),
            t.e(430689),
            t.e(124060),
            t.e(41250),
            t.e(780262),
            t.e(146566),
            t.e(132737),
            t.e(571210),
            t.e(521930),
            t.e(203930),
            t.e(166495),
            t.e(53374),
            t.e(890440),
            t.e(308555),
            t.e(376883),
            t.e(696123),
            t.e(885434),
            t.e(834386),
            t.e(56021),
            t.e(599201),
            t.e(132191),
            t.e(586127),
            t.e(491001),
            t.e(718573),
            t.e(784103),
            t.e(121435),
            t.e(444376),
            t.e(508371),
            t.e(488990),
            t.e(509793),
            t.e(346102),
            t.e(854622),
            t.e(545587),
            t.e(188379),
            t.e(310612),
            t.e(791154),
            t.e(647211),
            t.e(220507),
            t.e(887884),
            t.e(810034),
            t.e(936320),
            t.e(344502),
            t.e(836863),
            t.e(817852),
            t.e(614784),
            t.e(360781),
            t.e(8563),
            t.e(179049),
            t.e(538887),
            t.e(831145),
            t.e(187856),
            t.e(384498),
            t.e(468076),
            t.e(963829),
            t.e(88342),
            t.e(271244),
            t.e(37977),
            t.e(606949),
            t.e(73500),
            t.e(655708),
            t.e(470068),
            t.e(146070),
            t.e(867767),
            t.e(472627),
            t.e(668802),
            t.e(375441),
            t.e(9991),
            t.e(256001),
            t.e(693832),
            t.e(237834),
            t.e(783276),
            t.e(525750),
            t.e(590365),
            t.e(924862),
            t.e(647177),
            t.e(989088),
            t.e(565617),
            t.e(130674),
            t.e(600607),
            t.e(136149),
            t.e(688047),
            t.e(870663),
            t.e(912773),
            t.e(817989),
            t.e(88599),
            t.e(311802),
            t.e(177102),
            t.e(499865),
            t.e(499941),
            t.e(698965),
            t.e(203589),
            t.e(68904),
            t.e(147626),
            t.e(138048),
            t.e(86721),
            t.e(919307),
            t.e(613867),
            t.e(741678),
            t.e(662355),
            t.e(689393),
            t.e(727779),
            t.e(875842),
            t.e(126780),
            t.e(412743),
            t.e(996218),
            t.e(631358),
            t.e(717602),
            t.e(488934),
            t.e(280371),
            t.e(644193),
            t.e(459414),
            t.e(437065),
            t.e(891585),
            t.e(88160),
            t.e(577084),
            t.e(636373),
            t.e(872648),
            t.e(570673),
            t.e(338282),
            t.e(565065),
            t.e(382465),
            t.e(294857),
            t.e(826240),
            t.e(474488),
            t.e(888050),
            t.e(89190),
            t.e(15481),
            t.e(464242),
            t.e(851243),
            t.e(432209),
            t.e(952548),
            t.e(225622),
            t.e(632756),
            t.e(727606),
            t.e(893917),
            t.e(491793),
            t.e(41991),
            t.e(729012),
            t.e(209518),
            t.e(335395),
            t.e(882777),
            t.e(214285),
            t.e(945413),
            t.e(402026),
            t.e(163235),
            t.e(371482),
            t.e(366931),
            t.e(244450),
            t.e(564850),
            t.e(941040),
            t.e(124791),
            t.e(648344),
            t.e(170104),
            t.e(889638),
            t.e(446693),
            t.e(455924),
            t.e(382661),
            t.e(553984),
            t.e(454625),
            t.e(952577),
            t.e(18832),
            t.e(90373),
            t.e(59413),
            t.e(943780),
            t.e(902564),
            t.e(807771),
            t.e(987478),
            t.e(782969),
            t.e(265914),
            t.e(704727),
            t.e(312610),
            t.e(374916),
            t.e(235313),
            t.e(995950),
            t.e(248330),
            t.e(257197),
            t.e(803332),
            t.e(373004),
            t.e(288738),
            t.e(13974),
            t.e(938149),
            t.e(408362),
            t.e(490188),
            t.e(115754),
            t.e(480436),
            t.e(371133),
            t.e(852617),
            t.e(357462),
            t.e(190790),
            t.e(744385),
            t.e(797618),
            t.e(29664),
            t.e(230834),
            t.e(737021),
            t.e(775951),
            t.e(305474),
            t.e(759449),
            t.e(874342),
            t.e(533015),
            t.e(976516),
            t.e(400501),
            t.e(508469),
            t.e(985794),
            t.e(253220),
            t.e(421658),
            t.e(695358),
            t.e(767837),
            t.e(159127),
            t.e(493344),
            t.e(450048),
            t.e(936614),
            t.e(938813),
            t.e(996868),
            t.e(908834),
            t.e(368062),
            t.e(252552),
            t.e(667092),
            t.e(608032),
            t.e(859991),
            t.e(587244),
            t.e(77473),
            t.e(709371),
            t.e(509856),
            t.e(599719),
            t.e(539319),
            t.e(258398),
            t.e(603998),
            t.e(708692),
            t.e(858337),
            t.e(680986),
            t.e(823300),
            t.e(28561),
            t.e(324622),
            t.e(250478),
            t.e(559669),
            t.e(547801),
            t.e(795093),
            t.e(837687),
            t.e(446800),
            t.e(896137),
            t.e(679211),
            t.e(366651),
            t.e(303730),
            t.e(981237),
            t.e(356821),
            t.e(957506),
            t.e(579245),
            t.e(194667),
            t.e(947502),
            t.e(963584),
            t.e(538513),
            t.e(677420),
            t.e(920481),
            t.e(692484),
            t.e(97210),
            t.e(652212),
            t.e(186212),
            t.e(325047),
            t.e(993610),
            t.e(332875),
            t.e(490010),
            t.e(329004),
            t.e(121570),
            t.e(906723),
            t.e(678050),
            t.e(531741),
            t.e(644816),
            t.e(636652),
            t.e(919726),
            t.e(617823),
            t.e(571180),
            t.e(691671),
            t.e(472786),
            t.e(415545),
            t.e(689389),
            t.e(622324),
            t.e(465157),
            t.e(500823),
            t.e(3131),
            t.e(27773),
            t.e(660249),
            t.e(830221),
            t.e(440142),
            t.e(825486),
            t.e(363618),
            t.e(928662),
            t.e(143549),
            t.e(260218),
            t.e(362422),
            t.e(427625),
            t.e(26617),
            t.e(612287),
            t.e(154630),
            t.e(161104),
            t.e(720064),
            t.e(860177),
            t.e(284898),
            t.e(2329),
            t.e(784813),
            t.e(831445),
            t.e(630582),
            t.e(209729),
            t.e(22921),
            t.e(733416),
            t.e(820683),
            t.e(523276),
            t.e(658216),
            t.e(235996),
            t.e(343266),
            t.e(434691),
            t.e(677101),
            t.e(60086),
            t.e(789573),
            t.e(479710),
            t.e(628752),
            t.e(28852),
            t.e(305557),
            t.e(321640),
            t.e(86169),
            t.e(938579),
            t.e(299660),
            t.e(834552),
            t.e(752516),
            t.e(324761),
            t.e(493014),
            t.e(603808),
            t.e(36227),
            t.e(144141),
            t.e(935948),
            t.e(226863),
            t.e(33420),
            t.e(993103),
            t.e(948720),
            t.e(439480),
            t.e(856753),
            t.e(94575),
            t.e(521574),
            t.e(175938),
            t.e(356296),
            t.e(732272),
            t.e(174016),
            t.e(93907),
            t.e(778209),
            t.e(944801),
            t.e(24922),
            t.e(220287),
            t.e(945699),
            t.e(649520),
            t.e(374758),
            t.e(562168),
            t.e(319390),
            t.e(848625),
            t.e(257776),
            t.e(374990),
            t.e(92295),
            t.e(474907),
            t.e(468783),
            t.e(708757),
            t.e(401518),
            t.e(458886),
            t.e(698547),
            t.e(24889),
            t.e(412255),
            t.e(355949),
            t.e(935483),
            t.e(458273),
            t.e(932606),
            t.e(593020),
            t.e(163069),
            t.e(63340),
            t.e(349644),
            t.e(896804),
            t.e(802496),
            t.e(414591),
            t.e(652111),
            t.e(334119),
            t.e(807476),
            t.e(854037),
            t.e(172883),
            t.e(923934),
            t.e(427527),
            t.e(522261),
            t.e(39038),
            t.e(241232),
            t.e(411353),
            t.e(169103),
            t.e(901922),
            t.e(603303),
            t.e(902938),
            t.e(702813),
            t.e(144989),
            t.e(954289),
            t.e(295998),
            t.e(480945),
            t.e(437961),
            t.e(678195),
            t.e(780611),
            t.e(201243),
            t.e(43358),
            t.e(9205),
            t.e(720590),
            t.e(68532),
            t.e(141049),
            t.e(852983),
            t.e(428367),
            t.e(179745),
            t.e(228850),
            t.e(529570),
            t.e(469853),
            t.e(672877),
            t.e(188689),
            t.e(720045),
            t.e(940248),
            t.e(671367),
            t.e(93286),
            t.e(83835),
            t.e(836150),
            t.e(568881),
            t.e(472789),
            t.e(431714),
            t.e(888782),
            t.e(421060),
            t.e(527687),
            t.e(776793),
            t.e(885533),
            t.e(84250),
            t.e(484974),
            t.e(803191),
            t.e(867541),
            t.e(78601),
            t.e(283799),
            t.e(780407),
            t.e(687142),
            t.e(86467),
            t.e(365074),
            t.e(342234),
            t.e(81189),
            t.e(294607),
            t.e(24914),
            t.e(137937),
            t.e(100126),
            t.e(892759),
            t.e(91145),
            t.e(332335),
            t.e(287358),
            t.e(760989),
            t.e(699011),
            t.e(217876),
            t.e(200203),
            t.e(675367),
            t.e(973819),
            t.e(111346),
            t.e(170417),
            t.e(963333),
            t.e(904774),
            t.e(86293),
            t.e(559754),
            t.e(168768),
            t.e(624643),
            t.e(124647),
            t.e(15428),
            t.e(151081),
            t.e(350949),
            t.e(224386),
            t.e(724303),
            t.e(271217),
            t.e(277016),
            t.e(396325),
            t.e(781949),
            t.e(275289),
            t.e(662829),
            t.e(288688),
            t.e(602016),
            t.e(339325),
            t.e(517149),
            t.e(482511),
            t.e(53102),
            t.e(655552),
            t.e(717479),
            t.e(774021),
            t.e(534439),
            t.e(697367),
            t.e(604336),
            t.e(407327),
            t.e(489949),
            t.e(639163),
            t.e(155971),
            t.e(70008),
            t.e(74855),
            t.e(512162),
            t.e(884601),
            t.e(866008),
            t.e(163918),
            t.e(598264),
            t.e(273937),
            t.e(150200),
            t.e(285350),
            t.e(775627),
            t.e(138042),
            t.e(829961),
            t.e(769369),
            t.e(961531),
            t.e(742726),
            t.e(710014),
            t.e(561622),
            t.e(517583),
            t.e(830873),
            t.e(655602),
            t.e(31366),
            t.e(732316),
            t.e(175644),
            t.e(749736),
            t.e(897073),
            t.e(369501),
            t.e(378626),
            t.e(180149),
            t.e(16954),
            t.e(717460),
            t.e(461437),
            t.e(143302),
            t.e(44761),
            t.e(398254),
            t.e(428967),
            t.e(877999),
            t.e(439585),
            t.e(795752),
            t.e(451296),
            t.e(280098),
            t.e(897597),
            t.e(966016),
            t.e(643104),
            t.e(146149),
            t.e(998882),
            t.e(898358),
            t.e(847158),
            t.e(462279),
            t.e(561454),
            t.e(549333),
            t.e(536478),
            t.e(967874),
            t.e(332009),
            t.e(404732),
            t.e(288685),
            t.e(940199),
            t.e(154791),
            t.e(10622),
            t.e(231140),
            t.e(911802),
            t.e(955861),
            t.e(226968),
            t.e(660833),
            t.e(159617),
            t.e(700811),
            t.e(924530),
            t.e(283166),
            t.e(697116),
            t.e(9833),
            t.e(725344),
            t.e(966598),
            t.e(128781),
            t.e(632607),
            t.e(418545),
            t.e(236999),
            t.e(703869),
            t.e(220803),
            t.e(228011),
            t.e(426760),
            t.e(557267),
            t.e(86336),
            t.e(528966),
            t.e(263587),
            t.e(228966),
            t.e(204591),
            t.e(969743),
            t.e(515398),
            t.e(996028),
            t.e(454588),
            t.e(340462),
            t.e(608249),
            t.e(694138),
            t.e(528916),
            t.e(637479),
            t.e(260206),
            t.e(735395),
            t.e(786128),
            t.e(123363),
            t.e(269442),
            t.e(102698),
            t.e(956814),
            t.e(697585),
            t.e(774698),
            t.e(132124),
            t.e(42972),
            t.e(314479),
            t.e(292837),
            t.e(564526),
            t.e(198699),
            t.e(484861),
            t.e(648165),
            t.e(508921),
            t.e(850140),
            t.e(434018),
            t.e(543267),
            t.e(263724),
            t.e(727141),
            t.e(611922),
            t.e(945651),
            t.e(752695),
            t.e(889447),
            t.e(370186),
            t.e(830224),
            t.e(671250),
            t.e(848671),
            t.e(100284),
            t.e(150656),
            t.e(79171),
            t.e(107970),
            t.e(240195),
            t.e(139809),
            t.e(765198),
            t.e(666109),
            t.e(668925),
            t.e(951705),
            t.e(557783),
            t.e(413542),
            t.e(463686),
            t.e(692835),
            t.e(955741),
            t.e(421225),
            t.e(223535),
            t.e(405797),
            t.e(907280),
            t.e(393024),
            t.e(224457),
            t.e(387671),
            t.e(208862),
            t.e(183752),
            t.e(145006),
            t.e(750179),
            t.e(997110),
            t.e(666088),
            t.e(123721),
            t.e(822943),
            t.e(249224),
            t.e(906079),
            t.e(802304),
            t.e(5877),
            t.e(809145),
            t.e(157317),
            t.e(878741),
            t.e(885977),
            t.e(791679),
            t.e(245553),
            t.e(855151),
            t.e(483432),
            t.e(135338),
            t.e(836166),
            t.e(444113),
            t.e(25159),
            t.e(172413),
            t.e(51967),
            t.e(347754),
        ]).then(t.bind(t, 610683)),
    webpackId: 610683,
    name: "CapGuildThreadButton",
});
function tk(e) {
    let { channel: n } = e;
    return n.isThread() ? (0, l.jsx)(tD, { channel: n }) : null;
}
var tw = t(906137),
    tG = t(355622),
    tU = t(689874),
    tF = t(47167),
    tH = t(77142),
    tV = t(355028),
    tB = t(192074),
    tW = t(828175),
    tY = t(844043);
function tz(e) {
    let { channel: n, onClose: t } = e,
        i = (0, n4.q)(n),
        s = (0, nc.JG)(n),
        a = n.application_id ?? s ?? null,
        o = (0, tF.Ay)(n),
        d = (0, nj.w$)(n, "ConjureDMAppSidebar"),
        c = (0, nK.A)(n),
        { frameTargets: u, canReorder: h } = (0, tB.Ay)(c),
        A = (0, nc.NS)(n.id),
        p = (0, tB.vS)(u, null, A),
        m = null != p ? (0, tV.F_)(p) : null,
        g = p?.view?.id ?? p?.appChannel,
        I = r.useMemo(
            () => ({
                type: ns.U.APP_CHANNEL,
                channelId: n.id,
                guildId: n.guild_id ?? void 0,
                ...(null != g ? { instanceKey: g } : null),
            }),
            [n.id, n.guild_id, g],
        ),
        x = (0, n_.A)(a, I),
        E = r.useCallback(
            (e) => {
                (0, nc.MM)(n.id, e.view?.id ?? e.appChannel);
            },
            [n.id],
        ),
        C = null != c && h ? () => (0, tY.A)(c) : void 0,
        y = i?.name ?? c?.name ?? o ?? "";
    return (0, l.jsx)(tH.A, {
        title: y,
        icon: f.AppsIcon,
        viewSwitcher:
            null != c
                ? (0, l.jsx)(tW.A, { projectName: c.name, targets: u, activeKey: m, onSelect: E, onReorderViews: C })
                : null,
        toolbarActions: (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(nb, { frame: x }),
                (0, l.jsx)(tn, { channel: n, isConjured: d, instanceKey: g, onReorderViews: C }),
            ],
        }),
        onClose: t,
        children: (0, l.jsx)(tS, { channel: n, viewId: g }, n.id),
    });
}
var tX = t(70688),
    tq = t(91242),
    tK = t(499466);
function t$(e) {
    let { channel: n } = e,
        t = (0, A.bG)([tq.A], () => tq.A.getFramesForChannel(n.id).find((e) => (0, te.x1)(e)), [n.id]),
        i = (0, na.YY)(t?.applicationId).data,
        r = (0, tK.m0)({ guildId: n.guild_id, location: "ConjureHostedAppCloseButton" });
    if (null == t || i?.conjureProjectId == null || !r) return null;
    let s = q.intl.string(nf.default["/TlGcK"]);
    return (0, l.jsx)(nC.Ay.Icon, {
        icon: tX.DoorExitIcon,
        tooltip: s,
        "aria-label": s,
        onClick: () => (0, n1.A)(t.id),
    });
}
var tQ = t(828488),
    tJ = t(268218),
    tZ = t(726249),
    t0 = t(334738),
    t1 = t(208882),
    t2 = t(938764),
    t3 = t(519480),
    t6 = t(352123),
    t7 = t(302125),
    t8 = t(130696);
let t9 = function (e) {
    let { guild: n, onAddGuild: i } = e,
        s = r.useCallback(() => {
            (0, m.mM)(async () => {
                let { default: e } = await Promise.all([
                    t.e(683621),
                    t.e(711162),
                    t.e(159957),
                    t.e(728136),
                    t.e(680029),
                    t.e(635864),
                    t.e(447864),
                    t.e(794704),
                ]).then(t.bind(t, 137811));
                return (t) =>
                    (0, l.jsx)(e, {
                        ...t,
                        guild: n,
                        source: ec.PE1.HUB_DIRECTORY,
                        analyticsLocation: { section: ec.JJy.HUB_WELCOME_CTA },
                    });
            });
        }, [n]);
    return (0, l.jsxs)("div", {
        className: t8.h2,
        children: [
            (0, l.jsx)("img", { className: t8.hd, alt: "", src: t(668778) }),
            (0, l.jsx)(M.D, {
                className: t8._U,
                variant: "heading-xl/semibold",
                children: q.intl.format(q.t.vyvrpC, { guildName: n.name }),
            }),
            (0, l.jsx)(v.E, { variant: "body-md/normal", className: t8.YI, children: q.intl.string(q.t.WypE0i) }),
            null != i
                ? (0, l.jsx)(t7.E, {
                      className: t8.c5,
                      iconUrl: t(928202),
                      header: q.intl.string(q.t.hyK15i),
                      completed: !1,
                      onClick: i,
                  })
                : null,
            (0, l.jsx)(t7.E, {
                className: t8.c5,
                iconUrl: t(799258),
                header: q.intl.string(q.t.L4bwJ9),
                completed: !1,
                onClick: s,
            }),
        ],
    });
};
var t4 = t(683438),
    t5 = t(516521),
    ie = t(761508),
    it = t(765671),
    ii = t(23815),
    il = t(939249),
    ir = t(22231),
    is = t(778858),
    ia = t(573435),
    io = t(101555),
    id = t(682163),
    ic = t(714991),
    iu = t(776231),
    ih = t(345942),
    iA = t(71393),
    ip = t(537975),
    im = t(682557),
    ig = t(524058);
let iI = r.memo(function (e) {
    let { onClick: n } = e;
    return (0, l.jsxs)(il.D, {
        onClick: n,
        className: ig.Eo,
        children: [
            (0, l.jsx)("img", { alt: "", src: "/assets/0b31557cff3db10f.svg" }),
            (0, l.jsx)(v.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                className: ig.Kk,
                children: q.intl.string(q.t.H9jxS1),
            }),
        ],
    });
});
function ix(e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        o = r.useRef(null),
        { canEdit: d } = (0, t6.A)(n);
    return (0, l.jsx)("div", {
        className: a()(ig.fc, { [ig.QX]: i }),
        children: (0, l.jsxs)(io.Ay, {
            children: [
                d
                    ? (0, l.jsx)(eN.m, {
                          text: q.intl.string(q.t.XnuOvN),
                          children: (0, l.jsx)(io.$n, {
                              onClick: () => {
                                  (0, m.mM)(async () => {
                                      let { default: e } = await Promise.all([t.e(533651), t.e(988869)]).then(
                                          t.bind(t, 201700),
                                      );
                                      return (t) => (0, l.jsx)(e, { ...t, entry: n });
                                  });
                              },
                              "aria-label": q.intl.string(q.t.XnuOvN),
                              children: (0, l.jsx)(ir.PencilIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: ig.IQ,
                              }),
                          }),
                      })
                    : null,
                (0, l.jsx)(im.A, {
                    targetElementRef: o,
                    onRequestOpen: () => s(!0),
                    onRequestClose: () => s(!1),
                    entry: n,
                    hideEditButton: !0,
                    children: (e) => {
                        let { onClick: n, ...t } = e;
                        return (0, l.jsx)(eN.m, {
                            text: q.intl.string(q.t["UKOtz+"]),
                            children: (0, l.jsx)(io.$n, {
                                ...t,
                                onClick: (e) => {
                                    n(e);
                                },
                                ref: o,
                                "aria-label": q.intl.string(q.t["UKOtz+"]),
                                children: (0, l.jsx)(nX.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: ig.IQ,
                                }),
                            }),
                        });
                    },
                }),
            ],
        }),
    });
}
let iE = r.memo(function (e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        a = null != (0, A.bG)([iA.A], () => iA.A.getGuild(n.guildId)),
        o = tE.Ay.getGuildSplashURL({ id: n.guildId, splash: n.splash, size: 300 * (0, iu.mZ)() }),
        d = tE.Ay.getGuildIconURL({ id: n.guildId, icon: n.icon, size: 40 }) ?? void 0,
        c = q.intl.string(q.t.VJlc0S);
    return (
        a && (c = q.intl.string(q.t.cqWE2Z)),
        (0, l.jsxs)("div", {
            className: ig.Nr,
            onContextMenu: function (e) {
                (0, b.L3)(e, async () => {
                    let { default: e } = await Promise.resolve().then(t.bind(t, 283354));
                    return (t) => (0, l.jsx)(e, { ...t, entry: n });
                });
            },
            children: [
                (0, l.jsxs)("div", {
                    className: ig.MY,
                    children: [
                        (0, l.jsx)("div", {
                            className: ig.Yi,
                            children: null != o && (0, l.jsx)("img", { src: o, alt: "", className: ig.j0 }),
                        }),
                        (0, l.jsx)("div", {
                            className: ig.$f,
                            children: (0, l.jsx)(ia.Ay, {
                                mask: ia.Ay.Masks.SQUIRCLE,
                                width: 48,
                                height: 48,
                                children: (0, l.jsx)("div", {
                                    className: ig.SA,
                                    children: (0, l.jsx)(id.Ay, {
                                        className: ig.rZ,
                                        iconSrc: d,
                                        guild: (0, ip.xi)(n),
                                        size: id.Ay.Sizes.MEDIUM,
                                        active: !0,
                                    }),
                                }),
                            }),
                        }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: ig.OA,
                    children: [
                        (0, l.jsxs)("div", {
                            className: ig.DD,
                            children: [
                                (0, l.jsx)(ic.A, { className: ig.n2, guild: n }),
                                (0, l.jsx)(v.E, {
                                    className: ig.J5,
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                        (0, l.jsx)(v.E, {
                            className: ig.h_,
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: n.description,
                        }),
                        (0, l.jsxs)("div", {
                            className: ig.Fj,
                            children: [
                                null != n.approximatePresenceCount &&
                                    (0, l.jsxs)("div", {
                                        className: ig.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: ig.JX }),
                                            (0, l.jsx)(v.E, {
                                                variant: "body-xs/normal",
                                                color: "text-default",
                                                children: q.intl.format(q.t["LC+S+m"], {
                                                    membersOnline: n.approximatePresenceCount,
                                                }),
                                            }),
                                        ],
                                    }),
                                null != n.approximateMemberCount &&
                                    (0, l.jsxs)("div", {
                                        className: ig.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: ig.Li }),
                                            (0, l.jsx)(v.E, {
                                                variant: "body-xs/normal",
                                                color: "text-default",
                                                children: q.intl.format(q.t.zRl6XR, {
                                                    count: n.approximateMemberCount,
                                                }),
                                            }),
                                        ],
                                    }),
                            ],
                        }),
                        (0, l.jsx)("div", {
                            className: ig.PD,
                            children: (0, l.jsx)(I.$, {
                                loading: i,
                                variant: a ? "secondary" : "active",
                                onClick: async function () {
                                    s(!0);
                                    try {
                                        a
                                            ? (0, ih.u)(n.guildId)
                                            : await is.A.joinGuild(n.guildId, { source: ec.Q4z.DIRECTORY_ENTRY });
                                    } finally {
                                        s(!1);
                                    }
                                },
                                text: c,
                                fullWidth: !0,
                            }),
                        }),
                    ],
                }),
                (0, l.jsx)(ix, { entry: n }),
            ],
        })
    );
});
var iC = t(946116),
    iy = t(844086),
    ib = t(770679);
function ij(e) {
    let { searchQuery: n, setSearchQuery: t, handleClearSearch: i, handleSearchKeyPress: r } = e,
        { ref: s, width: o } = (0, it.Ay)();
    return (0, l.jsxs)("div", {
        ref: s,
        className: ib.wx,
        children: [
            (0, l.jsx)("div", { className: ib.y2, children: (0, l.jsx)(ii.A, {}) }),
            (0, l.jsx)("div", {
                className: ib.AZ,
                children: (0, l.jsxs)("div", {
                    className: a()(ib.VW, { [ib.eO]: null != o && o <= 800 }),
                    children: [
                        (0, l.jsx)(M.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: q.intl.string(q.t.IT7qoC),
                        }),
                        (0, l.jsx)(v.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            className: ib.R_,
                            children: q.intl.string(q.t["5PoYts"]),
                        }),
                        (0, l.jsx)("div", {
                            className: ib.MT,
                            children: (0, l.jsx)(t4.I, {
                                query: n,
                                "aria-label": q.intl.string(q.t.nL2wKD),
                                placeholder: q.intl.string(q.t.nL2wKD),
                                onChange: t,
                                onClear: i,
                                onKeyDown: r,
                            }),
                        }),
                    ],
                }),
            }),
        ],
    });
}
let i_ = function (e) {
    let {
        channel: n,
        directoryEntries: t,
        handleCreateOrAddGuild: i,
        searchQuery: s,
        setSearchQuery: a,
        handleClearSearch: o,
        handleSearchKeyPress: d,
        currentCategoryId: c,
        handleSelectCategory: u,
        categoryCounts: h,
        allEntriesCount: A,
        isLoading: p,
    } = e;
    return (0, l.jsx)("div", {
        className: iy.$$,
        children: (0, l.jsxs)(t5.Gt, {
            className: iy.XG,
            children: [
                (0, l.jsx)(ij, { searchQuery: s, setSearchQuery: a, handleClearSearch: o, handleSearchKeyPress: d }),
                (0, l.jsx)(t5.Ch, {
                    orientation: "horizontal",
                    children: (0, l.jsxs)(ie.V, {
                        className: ib.$H,
                        type: "top",
                        look: "brand",
                        selectedItem: c,
                        onItemSelect: function (e) {
                            u(e);
                        },
                        children: [
                            (0, l.jsx)(
                                ie.V.Item,
                                { className: ib.YU, id: iC.mU.ALL, children: `${q.intl.string(q.t.hEAa2a)} (${A})` },
                                iC.mU.ALL,
                            ),
                            (0, iC.g2)(n.id).map((e) => {
                                let { value: n, label: t } = e;
                                return (0, l.jsx)(
                                    ie.V.Item,
                                    { className: ib.YU, id: n, children: `${t} ${null != h[n] ? `(${h[n]})` : ""}` },
                                    n,
                                );
                            }),
                        ],
                    }),
                }),
                p && null == t
                    ? (0, l.jsx)(g.y, { className: iy.u1 })
                    : t?.map((e, n) =>
                          (0, l.jsxs)(
                              r.Fragment,
                              {
                                  children: [
                                      void 0 !== e.header
                                          ? (0, l.jsx)(v.E, {
                                                variant: "body-md/semibold",
                                                className: ib.bV,
                                                children: e.header,
                                            })
                                          : null,
                                      (0, l.jsxs)("div", {
                                          className: iy.vY,
                                          children: [
                                              e.entries.map((e) => (0, l.jsx)(iE, { entry: e }, e.guildId)),
                                              e.appendEndCard && null != i ? (0, l.jsx)(iI, { onClick: i }) : null,
                                          ],
                                      }),
                                  ],
                              },
                              n,
                          ),
                      ),
            ],
        }),
    });
};
var iS = t(370876),
    iv = t(28863),
    iT = t(95362),
    iN = t(792831),
    iR = t(211862);
let iL = function (e) {
    let n,
        {
            searchQuery: t,
            setSearchQuery: i,
            mostRecentQuery: r,
            handleClearSearch: s,
            handleSearchKeyPress: a,
            handleCreateOrAddGuild: o,
            searchResults: d,
            searchFetching: c,
        } = e;
    if (c) n = (0, l.jsx)("div", { className: iy.$$, children: (0, l.jsx)(g.y, { className: iy.u1 }) });
    else if (0 === d.length) {
        let e =
            null != o
                ? q.intl.format(q.t.qWFupn, {
                      addServerHook: function (e, n) {
                          return (0, l.jsx)(iv.Anchor, { onClick: o, children: e }, n);
                      },
                  })
                : q.intl.string(q.t.vYyEnv);
        n = (0, l.jsxs)("div", {
            className: iR.Je,
            children: [
                (0, l.jsx)(M.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: q.intl.string(q.t["6HXiuE"]),
                }),
                (0, l.jsx)(v.E, { variant: "body-md/normal", color: "text-default", className: iR.av, children: e }),
            ],
        });
    } else n = (0, l.jsx)("div", { className: iy.vY, children: d.map((e) => (0, l.jsx)(iE, { entry: e }, e.guildId)) });
    return (0, l.jsx)("div", {
        className: iy.$$,
        children: (0, l.jsxs)(iT.Ar, {
            className: iy.XG,
            children: [
                (0, l.jsxs)("div", {
                    className: iR.wL,
                    children: [
                        (0, l.jsxs)("div", {
                            className: iR.Dr,
                            children: [
                                (0, l.jsx)(il.D, {
                                    onClick: s,
                                    className: iR.UE,
                                    children: (0, l.jsx)(iN.A, { direction: iN.A.Directions.LEFT }),
                                }),
                                (0, l.jsx)(M.D, {
                                    variant: "heading-xl/semibold",
                                    className: iR.s7,
                                    children: q.intl.format(q.t.UkOHRd, { numResults: d.length, query: r }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(t4.I, {
                            query: t,
                            "aria-label": q.intl.string(q.t.nL2wKD),
                            placeholder: q.intl.string(q.t.nL2wKD),
                            onChange: i,
                            onClear: s,
                            onKeyDown: a,
                        }),
                    ],
                }),
                n,
            ],
        }),
    });
};
var iM = t(650583);
let iO = function (e) {
    let { channel: n, guild: i } = e,
        {
            currentCategoryId: s,
            directoryEntries: a,
            categoryCounts: o,
            allEntriesCount: d,
            isLoading: c,
        } = (0, A.cf)([t3.A], () => {
            let e = t3.A.getCurrentCategoryId(n.id),
                t = t3.A.getDirectoryEntries(n.id, e === iC.mU.ALL ? null : e),
                i = t3.A.getDirectoryCategoryCounts(n.id);
            return {
                currentCategoryId: e,
                directoryEntries: t,
                categoryCounts: i,
                allEntriesCount: t3.A.getDirectoryAllEntriesCount(n.id),
                isLoading: t3.A.isFetching(),
            };
        });
    r.useEffect(
        () => () => {
            let e = e2.Ay.lastMessageId(n.id);
            null != e &&
                (0, t0.I_)(
                    n.id,
                    { object: ec.ZSU.ACK_GUILD_DIRECTORY_CHANNEL_VIEWED, objectType: ec.btD.ACK_AUTOMATIC },
                    !0,
                    !0,
                    e,
                );
        },
        [n.id],
    );
    let u = r.useMemo(
            () =>
                null != a
                    ? (function (e, n) {
                          if (n !== iC.mU.ALL) return [{ entries: (0, iS._t)(e), appendEndCard: !0 }];
                          let t = [],
                              i = (0, iS.A3)(e),
                              l = new Set(i.map((e) => e.guildId));
                          i.length > 0 && t.push({ header: q.intl.string(q.t.CbaapP), entries: i, appendEndCard: !1 });
                          let r = e.filter((e) => !l.has(e.guildId));
                          return (
                              (r = (0, iS.DN)(r)).length > 0 &&
                                  t.push({ header: q.intl.string(q.t.wxbhEe), entries: r, appendEndCard: !0 }),
                              t
                          );
                      })(Object.values(a), s)
                    : null,
            [a, s],
        ),
        {
            mostRecentQuery: h,
            searchFetching: p,
            searchResults: f,
        } = (0, A.cf)([t2.A], () => {
            let { mostRecentQuery: e, fetching: t } = t2.A.getSearchState(n.id);
            return { mostRecentQuery: e, searchFetching: t, searchResults: t2.A.getSearchResults(n.id, e) };
        }),
        [I, x] = r.useState(h),
        E = "" !== h,
        C = { mostRecentQuery: h },
        y = r.useRef(C);
    (r.useEffect(() => {
        y.current = C;
    }),
        r.useEffect(() => {
            let { mostRecentQuery: e } = y.current;
            (t1.Yc(n.id), t1.YS(n.id), x(e));
        }, [n.id]),
        r.useEffect(() => {
            el.default.track(ec.HAw.GUILD_DIRECTORY_CHANNEL_VIEWED, {
                directory_channel_id: n.id,
                directory_guild_id: i.id,
                primary_category_id: s,
            });
        }, [n.id, i.id, s]));
    let b = (0, t6.b)(n),
        j = r.useMemo(
            () =>
                b
                    ? () => {
                          (0, m.mM)(async () => {
                              let { default: e } = await Promise.all([
                                  t.e(122326),
                                  t.e(533651),
                                  t.e(554970),
                                  t.e(140606),
                                  t.e(419580),
                                  t.e(197804),
                                  t.e(756856),
                                  t.e(118822),
                              ]).then(t.bind(t, 668822));
                              return (t) =>
                                  (0, l.jsx)(e, {
                                      ...t,
                                      directoryGuildName: i.name,
                                      directoryGuildId: i.id,
                                      directoryChannelId: n.id,
                                      currentCategoryId: s === iC.mU.ALL ? null : s,
                                  });
                          });
                      }
                    : void 0,
            [b, i.name, i.id, n.id, s],
        );
    function _(e) {
        0 !== I.trim().length &&
            e.key === iM.dh.ENTER &&
            (t1.Se(n.id, I),
            el.default.track(ec.HAw.GUILD_DIRECTORY_SEARCH, { directory_channel_id: n.id, directory_guild_id: i.id }));
    }
    function S() {
        (x(""), t1.BA(n.id));
    }
    return E
        ? (0, l.jsx)(iL, {
              searchQuery: I,
              setSearchQuery: x,
              mostRecentQuery: h,
              handleSearchKeyPress: _,
              handleClearSearch: S,
              handleCreateOrAddGuild: j,
              searchResults: f,
              searchFetching: p,
          })
        : null == u && null == s
          ? (0, l.jsx)("div", { className: iy.$$, children: (0, l.jsx)(g.y, { className: iy.u1 }) })
          : u?.length === 0 && null == s
            ? (0, l.jsx)("div", { className: iy.$$, children: (0, l.jsx)(t9, { guild: i, onAddGuild: j }) })
            : (0, l.jsx)(i_, {
                  channel: n,
                  searchQuery: I,
                  setSearchQuery: x,
                  handleSearchKeyPress: _,
                  handleClearSearch: S,
                  handleCreateOrAddGuild: j,
                  currentCategoryId: s,
                  handleSelectCategory: function (e) {
                      t1.uU(n.id, e);
                  },
                  directoryEntries: u,
                  categoryCounts: o,
                  allEntriesCount: d,
                  isLoading: c,
              });
};
var iP = t(826673),
    iD = t(93055),
    ik = t(5206),
    iw = t(353428),
    iG = t(288254),
    iU = t(873614),
    iF = t(732787),
    iH = t.n(iF),
    iV = t(163126),
    iB = t(182061),
    iW = t(886393),
    iY = t(307623),
    iz = t(660273),
    iX = t(804006),
    iq = t(707792),
    iK = t(41402),
    i$ = t(271456),
    iQ = t(200273),
    iJ = t(565846),
    iZ = t(57907),
    i0 = t(375500),
    i1 = t(707653),
    i2 = t(50268),
    i3 = t(378570),
    i6 = t(431725),
    i7 = t(713608),
    i8 = t(473503),
    i9 = t(474196),
    i4 = t(267102),
    i5 = t(474397),
    le = t(486974),
    ln = t(177451);
function lt(e) {
    let { channel: n } = e,
        t = r.useContext(el.Ig),
        i = (0, i4.aL)(),
        s = q.intl.string(ln.default["Beo/7v"]),
        { firstMessage: a } = (0, i8.OA)(n),
        o = a?.messageSnapshots?.[0],
        d = o?.moderatorReport?.reported_user_id;
    return n.isModeratorReportChannel() && null != d
        ? (0, l.jsx)(nC.Ay.Icon, {
              onClick: function () {
                  null != d &&
                      ((0, i3.iN)(n.id),
                      (0, i5.A)(),
                      (0, i9.z)(n.guild_id, d, n.id, {
                          modViewPanel: le.g.INFO,
                          sourceLocation: location ?? t.location,
                      }),
                      i.dispatch(ec.jej.POPOUT_CLOSE));
              },
              tooltip: s,
              icon: i7.ModerationIcon,
              "aria-label": s,
          })
        : null;
}
var li = t(780338),
    ll = t(782603),
    lr = t(607508),
    ls = t(914703),
    la = t(37411);
function lo(e) {
    let { channel: n } = e,
        t = (0, lr.X)(n),
        [i, s] = r.useState(!1),
        a = r.useRef(null),
        o = (0, A.bG)([np.A], () => null != n.guild_id && np.A.isLurking(n.guild_id));
    if (
        (r.useEffect(() => {
            function e() {
                return s(!0);
            }
            return (
                er._.subscribe(ec.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e),
                () => {
                    er._.unsubscribe(ec.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e);
                }
            );
        }, []),
        o)
    )
        return null;
    let d = q.intl.string(q.t.h850Ss);
    return (0, l.jsx)(nF.Y, {
        targetElementRef: a,
        shouldShow: i,
        animation: nF.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => s(!1),
        renderPopout: (e) =>
            (0, l.jsx)(ls.A, { ...e, channel: n, navId: "thread-context", label: q.intl.string(q.t["1NBjqb"]) }),
        children: (e, n) => {
            let { isShown: i } = n;
            return (0, l.jsx)(nC.Ay.Icon, {
                ...e,
                ref: a,
                onClick: () => s((e) => !e),
                tooltip: i ? null : d,
                icon: t === la.CP.NO_MESSAGES ? li.BellSlashIcon : ll.BellIcon,
                "aria-label": d,
                selected: i,
            });
        },
    });
}
var ld = t(747926);
function lc(e) {
    let { channel: n } = e,
        [t, i] = r.useState(!1),
        s = r.useRef(null);
    function a() {
        i((e) => !e);
    }
    let o = q.intl.string(q.t["UKOtz+"]);
    return (0, l.jsx)(nF.Y, {
        targetElementRef: s,
        shouldShow: t,
        animation: nF.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => i(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(lu, { ...e, channel: n });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nC.Ay.Icon, {
                ...e,
                ref: s,
                onClick: a,
                tooltip: t ? null : o,
                icon: nX.MoreHorizontalIcon,
                "aria-label": o,
                selected: t,
            });
        },
    });
}
function lu(e) {
    let { channel: n, closePopout: t, onSelect: i } = e,
        r = (0, iz.A)(n, "Sidebar Overflow"),
        s = (0, iX.A)(n, "Sidebar Overflow"),
        a = (0, iK.A)(n),
        o = (0, iZ.A)(n),
        d = (0, i0.A)(n),
        c = (0, iB.A)(n),
        u = (0, iq.A)(n),
        h = (0, iJ.A)(n.id),
        A = (0, iQ.A)(n),
        p = (0, iY.A)(n),
        m = (0, iW.A)(n),
        g = (0, i2.A)({ id: n.id, label: q.intl.string(q.t.DQ797g) }),
        f = (0, i1.A)(n),
        I = (0, i$.A)(n),
        x = (0, iV.$)(1e3);
    function E() {
        (0, i3.iN)(n.id);
    }
    function C(e) {
        let t = iH()(() => {
            (er._.unsubscribe(ec.jej.CHANNEL_TEXT_AREA_FOCUSED, i), e());
        }, 250);
        function i(e) {
            e.channelId === n.id && t();
        }
        (er._.subscribe(ec.jej.CHANNEL_TEXT_AREA_FOCUSED, i),
            x.addEventListener("abort", () => {
                er._.unsubscribe(ec.jej.CHANNEL_TEXT_AREA_FOCUSED, i);
            }));
    }
    return (0, l.jsxs)(nH.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: t,
        "aria-label": q.intl.string(q.t["1NBjqb"]),
        onSelect: i,
        children: [
            (0, l.jsxs)(nM.rX, {
                children: [r, (0, l.jsx)(nM.Dr, { id: "open", label: q.intl.string(q.t.IxVmZi), action: E })],
            }),
            (0, l.jsxs)(nM.rX, { children: [o, d] }),
            (0, l.jsxs)(nM.rX, { children: [A, a, h, I] }),
            (0, l.jsxs)(nM.rX, {
                children: [
                    (0, l.jsx)(nM.Dr, {
                        id: "search",
                        label: q.intl.string(q.t["5h0QOP"]),
                        icon: nP.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: nP.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                er._.dispatch(ec.jej.FOCUS_SEARCH, { prefillCurrentChannel: !1 });
                            }),
                                E());
                        },
                    }),
                    (0, l.jsx)(nM.Dr, {
                        id: "pins",
                        label: q.intl.string(q.t["2BSH7n"]),
                        icon: nP.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: nP.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                er._.dispatch(ec.jej.TOGGLE_CHANNEL_PINS);
                            }),
                                E());
                        },
                    }),
                ],
            }),
            (0, l.jsxs)(nM.rX, { children: [f, c, u, p] }),
            (0, l.jsx)(nM.rX, { children: s }),
            (0, l.jsxs)(nM.rX, { children: [m, g] }),
        ],
    });
}
function lh(e) {
    let { channel: n, baseChannelId: t } = e,
        i = (0, l.jsx)(nC.Ay.Icon, {
            icon: nu.XSmallIcon,
            tooltip: q.intl.string(q.t.cpT0Cq),
            onClick: () => (0, ld.xu)((0, i6.j0)(n), t ?? n.parent_id),
        });
    return n.isMediaThread()
        ? i
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  n.isForumPost() ? null : (0, l.jsx)(lo, { channel: n }),
                  n.isModeratorReportChannel() ? (0, l.jsx)(lt, { channel: n }) : null,
                  (0, l.jsx)(lc, { channel: n }),
                  i,
              ],
          });
}
var lA = t(31717),
    lp = t(853742),
    lm = t(85190);
function lg(e) {
    let { channelId: n } = e,
        i = (0, A.bG)([eU.A], () => eU.A.getChannel(n)),
        s = (0, A.bG)([eU.A], () => eU.A.getChannel(i?.parent_id)),
        a = (0, A.bG)([iA.A], () => iA.A.getGuild(i?.getGuildId())),
        o = (0, tF.Ay)(i),
        d = (0, iG.Uf)(i),
        c = r.useRef(!1);
    if (
        (r.useEffect(() => {
            null == i || c.current || ((c.current = !0), (0, lp.rH)(i));
        }, [i]),
        null == i || null == a)
    )
        return null;
    if (null != d) return (0, l.jsx)(iU.A, { guild: a, channelId: d });
    let u = (0, l.jsx)(lh, { channel: i });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ex.A, { channel: i, draftType: lA.C.ChannelMessage }),
            (0, l.jsx)(nC.Ay, {
                toolbar: u,
                "aria-label": q.intl.string(q.t.Pwe8tN),
                children: (0, iw.zF)({
                    channel: i,
                    parentChannel: s,
                    channelName: o,
                    guild: a,
                    inSidebar: !0,
                    handleContextMenu: function (e) {
                        (0, b.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                t.e(926132),
                                t.e(491001),
                                t.e(965789),
                                t.e(231140),
                                t.e(771150),
                                t.e(420105),
                            ]).then(t.bind(t, 949488));
                            return (n) => (0, l.jsx)(e, { ...n, channel: i });
                        });
                    },
                    handleClick: function () {
                        null != i && (0, tv.uh)(i.guild_id, i.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: lm.T,
                children: (0, l.jsx)(ik.A, { channel: i, guild: a, chatInputType: tG.oU.SIDEBAR }, n),
            }),
        ],
    });
}
var lf = t(925166),
    lI = t(76268),
    lx = t(605117),
    lE = t(857253),
    lC = t(872363);
let ly = function (e, n) {
    E.h.dispatch({ type: "GUILD_PROMPT_VIEWED", prompt: e, guildId: n });
};
var lb = t(561446),
    lj = t(300233),
    l_ = t(499211),
    lS = t(727419),
    lv = t(529942),
    lT = t(739455),
    lN = t(709017);
function lR(e) {
    let { guildId: n } = e;
    return (0, l.jsx)("div", {
        className: lN.t7,
        children: (0, l.jsxs)("div", {
            className: lN.Zj,
            children: [
                (0, l.jsx)("img", { src: "/assets/ca761ca633a6781b.svg", alt: "" }),
                (0, l.jsxs)("div", {
                    className: lN.xw,
                    children: [
                        (0, l.jsx)(M.D, { variant: "heading-xl/semibold", children: q.intl.string(q.t["8gJGPs"]) }),
                        (0, l.jsx)(v.E, {
                            variant: "body-sm/normal",
                            className: lN.G3,
                            children: q.intl.string(q.t.GpOWIi),
                        }),
                        (0, l.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: lN.__invalid_button,
                            children: (0, l.jsx)(I.$, {
                                variant: "primary",
                                text: q.intl.string(q.t["I/XhUn"]),
                                onClick: function () {
                                    ((0, lv.rf)(n),
                                        lS.A.open(n, ec.BEX.ROLE_SUBSCRIPTIONS, void 0, ec.nd0.ROLE_SUBSCRIPTION_TIERS),
                                        (0, lT.Fx)(n));
                                },
                            }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
var lL = t(599941),
    lM = t(29385),
    lO = t(950344),
    lP = t(316369),
    lD = t(31637),
    lk = t(325348);
function lw(e) {
    let { guildId: n, channelId: t } = e,
        i = (0, lM.e)({ guildId: n, channelId: t }),
        s = (0, lL.uk)(n),
        a = (0, lL.Tq)(n),
        o = (0, A.bG)([iA.A], () => iA.A.getGuild(n), [n]),
        d = o?.name,
        c = (0, A.bG)([eU.A], () => eU.A.getChannel(t)),
        u = (0, tF.Ay)(c),
        h = r.useMemo(() => {
            let e = {};
            for (let n of s) for (let t of n.subscription_listings_ids) e[t] = n.id;
            return e;
        }, [s]);
    return ((0, lO.A)({
        guildId: n,
        location: ec.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
        relevantSubscriptionListingIds: i.map((e) => e.id),
    }),
    null == o)
        ? (0, l.jsx)("div", {
              className: lk.__invalid_spinnerContainer,
              children: (0, l.jsx)(g.y, { className: lk.__invalid_spinner }),
          })
        : (0, l.jsxs)(iT.Ar, {
              className: lk.$$,
              children: [
                  (0, l.jsx)(M.D, {
                      variant: "heading-xl/semibold",
                      className: lk.DX,
                      children: q.intl.format(q.t.xHMpym, { serverName: d, channelName: u }),
                  }),
                  (0, l.jsx)(v.E, {
                      className: lk.Lv,
                      variant: "body-md/normal",
                      color: "text-default",
                      children: a?.description,
                  }),
                  (0, l.jsx)(lP.A, {
                      children: i
                          .filter((e) => null != h[e.id])
                          .map((e) =>
                              (0, l.jsx)(
                                  lD.A,
                                  {
                                      guildId: n,
                                      listingId: e.id,
                                      groupListingId: h[e.id],
                                      analyticsLocation: ec.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
                                  },
                                  e.id,
                              ),
                          ),
                  }),
              ],
          });
}
var lG = t(256331),
    lU = t(856896);
function lF() {
    let e = (0, A.bG)([lG.A], () => lG.A.isHighlightingEnabled()),
        n = e ? "Hide Highlights" : "Highlight Conversations";
    return (0, l.jsx)(nC.In, {
        onClick: lU.Eg,
        tooltip: n,
        icon: nS.ChatIcon,
        iconSize: 20,
        "aria-label": n,
        role: "switch",
        "aria-checked": e,
        selected: e,
    });
}
function lH(e) {
    let { channelId: n } = e,
        t = (0, A.bG)([nN.Ay], () => nN.Ay.getSection(n)),
        i = (0, A.bG)([n8.A], () => n8.A.getGuildId()),
        r = t === ec.YvQ.MEMBERS;
    return (0, l.jsx)(nC.In, {
        tooltip: r ? q.intl.string(q.t.Axvx8c) : q.intl.string(q.t.gxChDx),
        icon: L.GroupIcon,
        onClick: function () {
            (eM.Ay.trackWithMetadata(ec.HAw.MEMBER_LIST_TOGGLED, { channel_id: n, guild_id: i, member_list_open: !r }),
                y.A.toggleMembersSection());
        },
        selected: r,
    });
}
var lV = t(187360),
    lB = t(287074),
    lW = t(306788),
    lY = t(863922),
    lz = t(391820),
    lX = t(521732);
function lq(e) {
    let { channel: n } = e,
        t = (0, ni.ni)(n),
        i = (0, A.bG)([lz.A], () => lz.A.shouldShowTopicsBar());
    return (0, l.jsx)(nC.Ay.Icon, {
        icon: lW.TopicsIcon,
        onClick: function () {
            (el.default.track(ec.HAw.SUMMARIES_SIDEBAR_TOGGLED, {
                summaries_sidebar_open: !i,
                source: lX.er.TOOLBAR_BUTTON,
                guild_id: n.guild_id,
                channel_id: n.id,
                channel_type: n.type,
            }),
                (0, lY.Oz)());
        },
        tooltip: i ? q.intl.string(q.t.nGs3kO) : q.intl.string(q.t.bIm2sF),
        selected: i,
        "aria-expanded": i,
        disabled: t,
    });
}
var lK = t(947094),
    l$ = t(919577),
    lQ = t(207777),
    lJ = t(422844),
    lZ = t(435470),
    l0 = t(892110),
    l1 = t(45494);
function l2(e) {
    let { channel: n } = e,
        t = (0, lZ.S4)(n),
        i = (0, A.bG)([lK.A], () => lK.A.hasHidden(n.id)),
        r = (0, l0.l)(n.id),
        { sortOrder: s, tagFilter: a, tagSetting: o } = (0, lJ.R)(n.id),
        d = (0, A.bG)(
            [lQ.A, l1.A],
            () => !!(lQ.A.getThreadIds(n.id, s, a, o).length > 0) || !!(l1.A.getThreads(n.id, s, a, o).length > 0),
            [n.id, s, a, o],
        ),
        c = n.isMediaChannel();
    if (!t || r || (c && d)) return null;
    let u = i
        ? c
            ? q.intl.string(q.t["WP/IE1"])
            : q.intl.string(q.t.zfq9V4)
        : c
          ? q.intl.string(q.t.p60yF1)
          : q.intl.string(q.t.SNOqYC);
    return (0, l.jsx)(nC.In, {
        tooltip: u,
        icon: nB.CircleInformationIcon,
        onClick: function () {
            return l$.A.hideAdminOnboarding(n.id, !i);
        },
        selected: !i,
    });
}
var l3 = t(290136),
    l6 = t(975571),
    l7 = t(307687);
function l8() {
    let e = q.intl.string(l7.default.pdipXI);
    return (0, l.jsx)(nC.In, {
        tooltip: e,
        icon: l3.CircleQuestionIcon,
        onClick: function () {
            window.open(l6.A.getArticleURL(ec.MVz.LFG_CHANNELS), "_blank");
        },
    });
}
var l9 = t(742589),
    l4 = t(43105),
    l5 = t(428689),
    re = t(978940),
    rn = t(387755),
    rt = t(597798),
    ri = t(641703),
    rl = t(384059),
    rr = t(379848),
    rs = t(753727),
    ra = t(625075),
    ro = t(222692),
    rd = t(442353),
    rc = t(470710),
    ru = t(186111),
    rh = t(24898),
    rA = t(994500),
    rp = t(977997),
    rm = t(487887),
    rg = t(49999),
    rf = t(731854);
class rI extends r.PureComponent {
    iconRef = r.createRef();
    componentDidMount() {
        er._.subscribe(ec.jej.CALL_START, this.handleVoiceClick);
    }
    componentWillUnmount() {
        er._.unsubscribe(ec.jej.CALL_START, this.handleVoiceClick);
    }
    renderVideoCallButton() {
        let e,
            {
                inCall: n,
                callActive: t,
                callUnavailable: i,
                isBlocked: r,
                channel: s,
                mode: a,
                isProvisional: o,
            } = this.props;
        if (n || (t && a === ec._Of.VOICE)) return null;
        let d = s.isManaged(),
            c = null,
            u = !1;
        return (
            o
                ? ((u = !0), (c = q.intl.string(q.t.izMR7o)))
                : rh.Ay.supports(rf.O5.VIDEO)
                  ? r
                      ? ((c = q.intl.string(q.t.PHzjvX)), (u = !0))
                      : t && a === ec._Of.VIDEO
                        ? ((e = this.handleJoinVideoCall),
                          (c = d ? q.intl.string(q.t.S0W8Z5) : q.intl.string(q.t.W68MhH)))
                        : ((e = this.handleStartVideoCall),
                          (c = d ? q.intl.string(q.t.S0W8Z5) : q.intl.string(q.t.oCqlGG)))
                  : ra.k.getConfig({ location: "PrivateChannelCallButton" }).videoEnabled
                    ? ((u = !0), (e = this.handleBrowserNotSupported), (c = q.intl.string(q.t.UVpg3U)))
                    : ((u = !0), (c = q.intl.string(q.t.UoW002))),
            (0, l.jsx)(nC.Ay.Icon, { icon: l5.VideoIcon, onClick: e, disabled: u || i, tooltip: c })
        );
    }
    renderVoiceCallButton() {
        let e,
            {
                inCall: n,
                callActive: t,
                callUnavailable: i,
                isBlocked: r,
                channel: s,
                dismissibleContentTypes: a,
                isProvisional: o,
            } = this.props;
        if (n) return null;
        let d = s.isManaged(),
            c = !1;
        o
            ? ((c = !0), (e = q.intl.string(q.t.izMR7o)))
            : i
              ? ((e = d ? q.intl.string(q.t.LW2Ghr) : q.intl.string(q.t.rF7lN5)), (c = !0))
              : r
                ? ((e = q.intl.string(q.t.PHzjvX)), (c = !0))
                : (e = t
                      ? d
                          ? q.intl.string(q.t.S0W8Z5)
                          : q.intl.string(q.t.fdEeb5)
                      : d
                        ? q.intl.string(q.t.S0W8Z5)
                        : q.intl.string(q.t.focH1t));
        let u = (0, l.jsx)(nC.Ay.Icon, {
            ref: this.iconRef,
            icon: re.PhoneCallIcon,
            onClick: this.handleVoiceClick,
            disabled: c,
            tooltip: e,
        });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                u,
                (0, l.jsx)(rr.Ay, {
                    contentTypes: a,
                    children: (e) => {
                        let { visibleContent: n, markAsDismissed: t } = e;
                        return n === p.M.ACTIVITY_GDM_CALL_TOOLTIP
                            ? (0, l.jsx)(l4.A, {
                                  targetElementRef: this.iconRef,
                                  title: q.intl.string(q.t.HOPqzR),
                                  body: q.intl.format(q.t.xAW71b, { helpdeskUrl: rm.DY }),
                                  position: "bottom",
                                  align: "center",
                                  caretConfig: { align: "center" },
                                  onRequestClose: () => t(rg.i.USER_DISMISS),
                              })
                            : null;
                    },
                }),
            ],
        });
    }
    render() {
        return (0, l.jsxs)(r.Fragment, { children: [this.renderVoiceCallButton(), this.renderVideoCallButton()] });
    }
    handleStartCall = (e, n) => {
        let { channel: t, notFriend: i, appContext: l } = this.props,
            r = i ? t.getRecipientId() : null;
        function s() {
            return (
                (0, rl.lO)(D.A.CHANNEL_HEADER, n ? rl.OP.START_VIDEO_CALL : rl.OP.START_CALL, t.id),
                rn.A.call(t.id, n, !i && !t.isManaged() && !e?.shiftKey, r)
            );
        }
        n ? (0, rd.A)(s, l) : s();
    };
    handleJoinCall = (e) => {
        ((0, rl.lO)(D.A.CHANNEL_HEADER, e ? rl.OP.JOIN_VIDEO_CALL : rl.OP.JOIN_CALL, this.props.channel.id),
            rt.default.selectVoiceChannel(this.props.channel.id, e));
    };
    handleVoiceClick = (e) => {
        let { callUnavailable: n, callActive: t, dismissibleContentTypes: i } = this.props;
        if (
            (i.includes(p.M.ACTIVITY_GDM_CALL_TOOLTIP) &&
                (0, iP.Dr)(p.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: rg.i.AUTO }),
            n)
        );
        else if (t) return this.handleJoinCall(!1);
        else return this.handleStartCall(e, !1);
    };
    handleStartVideoCall = (e) => {
        this.handleStartCall(e, !0);
    };
    handleJoinVideoCall = () => {
        let { appContext: e } = this.props,
            n = () => this.handleJoinCall(!0);
        (0, rd.A)(n, e);
    };
    handleBrowserNotSupported = () => {
        (0, ro.A)();
    };
}
function rx(e) {
    let { channel: n } = e,
        t = (0, rs.A)(),
        i = (0, A.bG)([tM.A], () => tM.A.getMode(n.id)),
        r = (0, A.bG)([rp.A], () => rp.A.isInChannel(n.id)),
        s = (0, A.bG)([P.Ay], () => P.Ay.useReducedMotion),
        { callActive: a, callUnavailable: o } = (0, A.cf)([rc.A], () => ({
            callActive: rc.A.isCallActive(n.id),
            callUnavailable: rc.A.isCallUnavailable(n.id),
        })),
        d = n.getRecipientId(),
        { notFriend: c, isBlocked: u } = (0, A.cf)([rA.A], () => ({
            notFriend: n.type === ec.rbe.DM && null != d && !rA.A.isFriend(d),
            isBlocked: n.type === ec.rbe.DM && null != d && rA.A.isBlocked(d),
        })),
        h = (0, A.bG)([et.default], () => et.default.getUser(d)),
        m = (0, i4.Us)(),
        g = [],
        f = (0, ri.A)(n.id),
        I = (0, A.bG)([ru.A], () => ru.A.hasLayers());
    return (f && !I && g.push(p.M.ACTIVITY_GDM_CALL_TOOLTIP), t || h?.bot)
        ? null
        : (0, l.jsx)(rI, {
              channel: n,
              mode: i,
              inCall: r,
              callActive: a,
              isProvisional: h?.isProvisional ?? !1,
              callUnavailable: o,
              notFriend: c,
              isBlocked: u,
              appContext: m,
              dismissibleContentTypes: g,
              useReducedMotion: s,
          });
}
var rE = t(142920),
    rC = t(765178),
    ry = t(231483),
    rb = t(544231),
    rj = t(338510),
    r_ = t(151119),
    rS = t(278941),
    rv = t(665909),
    rT = t(327337);
let rN = r.memo(function (e) {
    let { channel: n } = e,
        i = (0, rj.u)(n.id),
        s = (0, r_.S)(n.id),
        a = (0, rS.e)(n.id),
        o = (0, m.Rv)(),
        d = (0, A.bG)([ru.A], () => ru.A.hasLayers()),
        c = r.useCallback(
            () => (s ? q.intl.string(q.t["16QyDv"]) : null != a ? q.intl.string(q.t.kCN9i0) : null),
            [s, a],
        ),
        u = r.useMemo(() => (s || null != a) && !o && !d, [s, a, o, d]),
        [h, p] = r.useState(c());
    (r.useEffect(() => {
        (null != a &&
            null != i &&
            (rC.O.announce(q.intl.string(q.t.acsXuG)),
            setTimeout(() => {
                (0, rb.xi)(n.id, [a.id]);
            }, 5e3),
            (0, rv.QF)({
                channelId: n.id,
                senderId: n.getRecipientId(),
                warningId: a.id,
                warningType: a.type,
                isNudgeWarning: null != a,
                viewName: rv.gN.SAFETY_TOOLS_NUDGE_TOOLTIP,
            })),
            s &&
                (rC.O.announce(q.intl.string(q.t["1dxCqG"])),
                setTimeout(() => {
                    (0, rb.bg)(n.id);
                }, 5e3)));
    }, [n, a, i, s]),
        (0, B.Ay)(() => {
            null != i &&
                (0, rv.QF)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    isNudgeWarning: null != a,
                    viewName: rv.gN.SAFETY_TOOLS_BUTTON,
                });
        }),
        r.useEffect(() => {
            let e = c();
            null != e && p(e);
        }, [s, a, c]));
    let g = r.useCallback(() => {
        (null != a && (0, rb.xi)(n.id, [a.id]),
            null != i &&
                ((0, m.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            t.e(456510),
                            t.e(506627),
                            t.e(770940),
                            t.e(302033),
                            t.e(120884),
                        ]).then(t.bind(t, 556127));
                        return (t) => {
                            let { onClose: r, transitionState: s } = t;
                            return (0, l.jsx)(e, {
                                otherUserId: n.getRecipientId(),
                                channelId: n.id,
                                warningId: i.id,
                                warningType: i.type,
                                onClose: r,
                                transitionState: s,
                            });
                        };
                    },
                    { modalKey: rT.V },
                ),
                (0, rv._$)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    cta: rv.Wm.USER_SAFETY_TOOLS_BUTTON_CLICK,
                    isNudgeWarning: null != a,
                })));
    }, [a, i, n]);
    return null == i
        ? null
        : (0, l.jsx)(eN.m, {
              forceOpen: u,
              text: h,
              position: "bottom",
              children: (0, l.jsx)(nC.Ay.Icon, {
                  icon: ry.ShieldIcon,
                  onClick: g,
                  tooltip: q.intl.string(q.t.rpc2qv),
                  tooltipDisabled: null != a,
              }),
          });
});
var rR = t(262763),
    rL = t(406704),
    rM = t(576705);
let rO = r.memo(function (e) {
    let { channel: n } = e,
        t = (0, rs.A)(),
        i = (0, A.bG)([rp.A], () => rp.A.isInChannel(n.id)),
        s = (0, A.bG)([rp.A], () => !u().isEmpty(rp.A.getVoiceStatesForChannel(n.id))),
        a = (0, A.bG)([rM.A], () => rM.A.can(ec.xBc.CONNECT, n)),
        { needSubscriptionToAccess: o } = (0, l_.A)(n.id),
        d = (0, rL.Id)(n),
        { enabled: c } = rL.io.useExperiment({ guildId: n.guild_id, location: "63250c_1" }, { autoTrackExposure: !1 }),
        h = r.useCallback(() => {
            rR.A.handleVoiceConnect({ channel: n, connected: i, needSubscriptionToAccess: o, locked: !1 });
        }, [n, i, o]);
    return (r.useEffect(() => {
        if (c)
            return (
                er._.subscribe(ec.jej.CALL_START, h),
                () => {
                    er._.unsubscribe(ec.jej.CALL_START, h);
                }
            );
    }, [h, c]),
    c && !t && !i && a && d && n.isVocalThread())
        ? (0, l.jsx)(nC.Ay.Icon, {
              icon: re.PhoneCallIcon,
              onClick: h,
              tooltip: s ? q.intl.string(q.t.fdEeb5) : q.intl.string(q.t.focH1t),
          })
        : null;
});
var rP = t(812991),
    rD = t(741534),
    rk = t(527212);
function rw() {
    let [e, n] = (0, r.useState)(window.innerWidth >= 1132);
    return (
        (0, r.useEffect)(() => {
            function e() {
                n(window.innerWidth >= 1132);
            }
            return (e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e));
        }, []),
        e
    );
}
function rG(e) {
    let { channel: n, showCallOrActivityPanel: t } = e,
        i = (0, A.bG)([nN.Ay], () => nN.Ay.getSection(n.id, n?.isDM())),
        r = (0, rk.Ay)(n.getRecipientId()),
        s = rw(),
        a = (0, nc.NA)(n.id),
        o = i === ec.YvQ.PROFILE && s && !a;
    return (0, l.jsx)(nC.In, {
        disabled: !s || t,
        tooltip: !s || t ? q.intl.string(q.t.YneDgF) : o ? q.intl.string(q.t.niD64e) : q.intl.string(q.t["+FAsHq"]),
        icon: rP.UserCircleStatusIcon,
        onClick: function () {
            if (a) {
                ((0, nc.gu)(n.id),
                    (0, rD.am)({ displayProfile: r, isProfileOpen: !0 }),
                    i !== ec.YvQ.PROFILE && y.A.toggleUserProfileSidebarSection());
                return;
            }
            ((0, rD.am)({ displayProfile: r, isProfileOpen: !o }), y.A.toggleUserProfileSidebarSection());
        },
        selected: o && !t,
    });
}
let rU = {};
class rF extends A.Ay.PersistedStore {
    static displayName = "GuildPromptsStore";
    static persistKey = "GuildPromptsStore";
    initialize(e) {
        for (let n in e) {
            let t = e[n];
            rU[n] = new Set(t);
        }
    }
    hasViewedPrompt(e, n) {
        let t = rU[n];
        return null != t && !!t.has(e);
    }
    getState() {
        return rU;
    }
}
let rH = new rF(E.h, {
    GUILD_PROMPT_VIEWED: function (e) {
        let { prompt: n, guildId: t } = e,
            i = rU[t];
        return null == i ? ((rU[t] = new Set()), rU[t].add(n), !0) : !i.has(n) && (i.add(n), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: n } = e;
        return null != rU[n.id] && !n.unavailable && (delete rU[n.id], !0);
    },
});
var rV = (((i = {}).REAL_NAME_PROMPT = "REAL_NAME_PROMPT"), i),
    rB = t(376943),
    rW = t(394953),
    rY = t(941504),
    rz = t(683063),
    rX = t(403581),
    rq = t(241541),
    rK = t(709066),
    r$ = t(87664),
    rQ = t(247676),
    rJ = t(695526),
    rZ = t(927813),
    r0 = t(812020),
    r1 = t(686124),
    r2 = t(46653),
    r3 = t(851746),
    r6 = t(103411);
function r7() {
    let e = (0, r6.m)(),
        n = (0, A.bG)([r3.A], () => r3.A.getReferralsRemaining());
    return {
        isBaseEligible: e && null != n && n > 0,
        currentUserId: (0, A.bG)([r2.default], () => r2.default.getId()),
    };
}
var r8 = t(315629),
    r9 = t(610709),
    r4 = t(303682),
    r5 = t(224370),
    se = t(544879);
function sn(e) {
    let {
            analyticsLocation: n,
            markAsDismissed: t,
            className: i,
            title: r = q.intl.string(q.t["DMie/y"]),
            body: s = q.intl.string(q.t.u0HAhn),
            ctaText: o = q.intl.string(q.t.Lm2nFc),
            onPrimaryAction: d,
        } = e,
        { analyticsLocations: c } = (0, k.Ay)(n);
    return (0, l.jsxs)(r8.h, {
        color: "nitro-pink",
        className: a()(r5.kL, i),
        "data-testid": "contextual-referral-embed-card",
        children: [
            (0, l.jsxs)("div", {
                className: r5.lj,
                children: [
                    (0, l.jsx)("img", { className: r5.Dp, src: se.A, alt: "", role: "presentation" }),
                    (0, l.jsxs)("div", {
                        className: r5.Qq,
                        children: [
                            (0, l.jsx)(M.D, {
                                variant: "heading-xs/semibold",
                                color: "text-default",
                                className: r5.DD,
                                children: r,
                            }),
                            (0, l.jsx)(v.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                className: r5.rf,
                                children: s,
                            }),
                        ],
                    }),
                    (0, l.jsx)(il.D, {
                        className: r5.VN,
                        "aria-label": q.intl.string(q.t.H2NPrR),
                        onClick: function () {
                            t(rg.i.USER_DISMISS);
                        },
                        children: (0, l.jsx)(nu.XSmallIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: r5.v0,
                children: (0, l.jsx)(I.$, {
                    variant: "secondary",
                    size: "sm",
                    text: o,
                    onClick: function () {
                        (t(rg.i.TAKE_ACTION), null != d)
                            ? d(c)
                            : (0, r9.jM)({
                                  startingScreen: r4.SelectFriendsModalScreens.SELECT_FRIENDS,
                                  analyticsLocations: c,
                              });
                    },
                }),
            }),
        ],
    });
}
var st = t(349420);
let si = { cooldownDurationMs: 60 * rZ.A.Millis.DAY };
function sl(e) {
    let { channel: n } = e,
        t = (function (e) {
            let { isBaseEligible: n, currentUserId: t } = r7(),
                i = (0, A.yK)(
                    [rA.A, et.default, r0.A],
                    () =>
                        n
                            ? e.recipients.filter((e) => {
                                  if (e === t || null == et.default.getUser(e) || rA.A.isBlockedOrIgnored(e)) return !1;
                                  let n = r0.A.getUserAffinity(e);
                                  return null != n && null != n.communicationRank && n.communicationRank <= 20;
                              })
                            : [],
                    [e.recipients, t, n],
                );
            return (0, r1.A)(i);
        })(n);
    return (0, l.jsx)(rr.zJ, {
        contentType: t ? p.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: si,
        groupName: rg.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== p.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(sn, {
                      className: st.K,
                      analyticsLocation: D.A.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST,
                      markAsDismissed: t,
                  });
        },
    });
}
t(667532);
var sr = t(403362);
t(696101);
let ss = [],
    sa = eo.Ay.getEnableHardwareAcceleration();
function so(e) {
    let { user: n, channel: i, status: s, activities: a } = e,
        o = (0, A.bG)([en.A], () => null != en.A.getTypingUsers(i.id)[n.id]),
        d = (0, A.bG)([et.default], () => et.default.getCurrentUser()),
        c = (0, A.bG)([Z.A], () => Z.A.isMobileOnline(n.id)),
        u = (0, A.bG)([rA.A], () => rA.A.getNickname(n.id)),
        h = (0, r$.A)(n.id),
        p = r.useRef(null);
    function m(e) {
        (0, b.L3)(e, async () => {
            let { default: e } = await Promise.all([
                t.e(463317),
                t.e(926132),
                t.e(893190),
                t.e(146652),
                t.e(189673),
                t.e(797558),
                t.e(576432),
                t.e(451162),
                t.e(576665),
                t.e(624198),
                t.e(245996),
                t.e(700792),
                t.e(552172),
                t.e(529422),
                t.e(823427),
                t.e(309291),
                t.e(307059),
                t.e(843326),
            ]).then(t.bind(t, 183245));
            return (t) => (0, l.jsx)(e, { ...t, user: n, channel: i });
        });
    }
    function g() {
        let e = `@${ea.Ay.getUserTag(n, { decoration: "never" })}`,
            t = `<@${n.id}>`;
        (er._.dispatch(ec.jej.TEXTAREA_FOCUS, { channelId: i.id }),
            er._.dispatchToLastSubscribed(ec.jej.INSERT_TEXT, { plainText: e, rawText: t }),
            O.A.startTyping(i.id));
    }
    let f = (0, w.r)({ user: n }),
        [I, x] = r.useState(!1);
    return (0, l.jsx)($.A, {
        targetElementRef: p,
        user: n,
        channelId: i.id,
        position: S.Fr ? "window_center" : "left",
        spacing: 16,
        onShiftClick: g,
        shouldShow: I,
        onRequestClose: () => x(!1),
        children: (e) => {
            let { onClick: t, onMouseDown: r, ...A } = e;
            return (0, l.jsx)(
                ed.A,
                {
                    ref: p,
                    user: n,
                    currentUser: d,
                    isOwner: n.id === i.ownerId,
                    ownerTooltipText: q.intl.string(q.t["MRXZ+x"]),
                    shouldAnimateStatus: sa,
                    isTyping: o,
                    status: s,
                    activities: a,
                    applicationStream: h,
                    channel: i,
                    onContextMenu: m,
                    selected: I,
                    isMobile: c,
                    nick: u,
                    nameplate: f,
                    onClick: (e) => {
                        e.shiftKey ? g?.() : x((e) => !e);
                    },
                    onMouseDown: (e) => {
                        I ? e.stopPropagation() : r?.(e);
                    },
                    ...A,
                },
                n.id,
            );
        },
    });
}
function sd(e, n) {
    if (e.listItems.length !== n.listItems.length) return !1;
    for (let t = 0; t < e.listItems.length; t++) {
        let i = e.listItems[t],
            l = n.listItems[t];
        if (i.user !== l.user || i.status !== l.status || i.activities !== l.activities) return !1;
    }
    return !0;
}
function sc(e) {
    let { channel: n } = e,
        t = et.default.getCurrentUser(),
        i = t?.isStaff(),
        { analyticsLocations: s } = (0, k.Ay)(D.A.MEMBER_LIST),
        { listItems: a } = (0, A.bG)(
            [rA.A, et.default, Z.A],
            () => {
                var e, t;
                let i =
                        ((e = n.recipients),
                        (t = et.default),
                        u()(e)
                            .map(t.getUser)
                            .unshift(t.getCurrentUser())
                            .filter(sr.Vq)
                            .sortBy((e) => e.username.toLowerCase())
                            .value()),
                    l = {};
                for (let e of i)
                    rA.A.isFriend(e.id) || e.id === et.default.getCurrentUser()?.id
                        ? (l[e.id] = {
                              status: Z.A.getStatus(e.id) ?? ec.clD.OFFLINE,
                              activities: Z.A.getActivities(e.id) ?? ss,
                          })
                        : (l[e.id] = { status: ec.clD.OFFLINE, activities: ss });
                let r = [];
                for (let e of i) {
                    let n = { user: e, status: l[e.id].status, activities: l[e.id].activities };
                    r.push(n);
                }
                return { listItems: r };
            },
            [n],
            sd,
        );
    r.useEffect(() => {
        el.default.track(ec.HAw.MEMBER_LIST_VIEWED, { channel_id: n.id, channel_type: n.type, guild_id: n.guild_id });
    }, [n.guild_id, n.id, n.type]);
    let o = i && a.every((e) => e.user.isStaff()),
        d = (0, m.Rv)(),
        c = (0, rQ.A)(),
        h = (0, rJ.qH)(),
        p = n.isMultiUserDM() && "entitled" === h && c > 10;
    return (0, l.jsx)(k.f5, {
        value: s,
        children: (0, l.jsx)("div", {
            className: eh.kL,
            children: (0, l.jsx)("aside", {
                className: eh.yg,
                children: (0, l.jsxs)(iT.Ip, {
                    className: eh.ol,
                    fade: !0,
                    children: [
                        (0, l.jsx)(sl, { channel: n }),
                        (0, l.jsxs)(G.A, {
                            className: eh.nN,
                            children: [
                                p
                                    ? (0, l.jsx)(rz.u, {
                                          title: q.intl.string(q.t.u1ilug),
                                          body: q.intl.format(q.t["mr27w/"], { number: 25 }),
                                          position: "left",
                                          align: "center",
                                          spacing: 16,
                                          children: (0, l.jsxs)("span", {
                                              className: eh.BY,
                                              children: [
                                                  (0, l.jsx)(rX.NitroWheelIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                      className: eh.K4,
                                                      "aria-hidden": !0,
                                                  }),
                                                  `${q.intl.string(q.t["9Oq93m"])}\u{2014}${a.length}`,
                                              ],
                                          }),
                                      })
                                    : `${q.intl.string(q.t["9Oq93m"])}\u{2014}${a.length}`,
                                o && (0, l.jsx)(rK.A, { type: rK.A.Types.STAFF_ONLY_DM }),
                            ],
                        }),
                        a.map((e) =>
                            (0, l.jsx)(
                                so,
                                { user: e.user, status: e.status, activities: e.activities, channel: n },
                                e.user.id,
                            ),
                        ),
                        a.length < c
                            ? (0, l.jsx)("div", {
                                  className: eh.Uf,
                                  children: (0, l.jsx)(rE.NE, {
                                      channel: n,
                                      text: q.intl.string(q.t.NB5DFD),
                                      icon: rq.GroupPlusIcon,
                                      variant: "secondary",
                                      fullWidth: !0,
                                      allowFrictionlessGDMUpsell: !d,
                                      entryPointType: rE.YW.MEMBER_LIST,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        }),
    });
}
var su = t(351894),
    sh = t(425887),
    sA = t(456206),
    sp = t(138298),
    sm = t(940382),
    sg = t(129095),
    sf = t(718734),
    sI = t(163328),
    sx = t(425557),
    sE = t(270003),
    sC = t(150934),
    sy = t(452027),
    sb = t(95477),
    sj = t(281595),
    s_ = t(465532),
    sS = t(579872),
    sv = t(654006),
    sT = t(408018),
    sN = t(979456),
    sR = t(102077),
    sL = t(915089),
    sM = t(314307),
    sO = t(636922),
    sP = t(931664),
    sD = t(631576),
    sk = t(596344),
    sw = t(522602),
    sG = t(710272),
    sU = t(518960),
    sF = t(753738);
function sH(e, n) {
    return { type: e, message: n ?? null };
}
function sV(e, n) {
    return null == e || (0 === e.type && null != n.content && n.content.trim().length > 0) ? null : (e.message ?? null);
}
var sB = t(971389),
    sW = t(474078),
    sY = t(620632),
    sz = t(152367),
    sX = t(408278),
    sq = t(147087),
    sK = t(998218);
function s$(e) {
    return null != e && "" !== e.trim();
}
function sQ(e) {
    for (let n of e) {
        let e = (function (e) {
            if (s$(e.rawTitle)) return e.rawTitle;
            if (s$(e.rawDescription)) return e.rawDescription;
            let n = e.fields?.find((e) => {
                let { rawName: n, rawValue: t } = e;
                return s$(n) || s$(t);
            });
            return null != n
                ? `${n.rawName}
${n.rawValue}`
                : null;
        })(n);
        if (null != e) return e;
    }
    return null;
}
var sJ = t(55294),
    sZ = t(143161),
    s0 = t(909833);
let s1 = tG.oU.THREAD_CREATION;
function s2(e) {
    let { parentChannelId: n, parentMessageId: t, location: i } = e,
        r = (0, A.bG)([eU.A], () => eU.A.getChannel(n)),
        { analyticsLocations: s } = (0, k.Ay)(D.A.CREATE_THREAD);
    return null == r
        ? null
        : (0, l.jsx)(k.f5, {
              value: s,
              children: (0, l.jsx)(e3.Ah, {
                  children: (0, l.jsxs)("section", {
                      "aria-label": q.intl.string(q.t.rBIGBL),
                      className: sZ.kL,
                      children: [
                          (0, l.jsx)(ex.A, { channel: r, draftType: lA.C.FirstThreadMessage }),
                          (0, l.jsx)(s3, { parentChannelId: n }),
                          (0, l.jsx)(s6, { parentChannel: r, parentMessageId: t, location: i }),
                      ],
                  }),
              }),
          });
}
function s3(e) {
    let { parentChannelId: n } = e,
        t = r.useCallback(() => {
            let e = lA.A.getThreadSettings(n),
                t = lA.A.getDraft(n, lA.C.FirstThreadMessage).trim(),
                i = sw.A.getUploads(n, lA.C.FirstThreadMessage);
            (e?.name != null && e?.name !== "") || 0 !== t.length || 0 !== i.length
                ? sS.A.show({
                      title: q.intl.string(q.t["6kDZh1"]),
                      body: q.intl.string(q.t.NgS9jX),
                      confirmText: q.intl.string(q.t["7WGI4H"]),
                      confirmVariant: "critical-primary",
                      cancelText: q.intl.string(q.t["olcKd/"]),
                      onConfirm: () => {
                          (0, ld.bA)(n);
                      },
                  })
                : (0, ld.bA)(n);
        }, [n]);
    return (0, l.jsxs)(nC.Ay, {
        toolbar: (0, l.jsx)(nC.Ay.Icon, { icon: nu.XSmallIcon, tooltip: q.intl.string(q.t.cpT0Cq), onClick: t }),
        children: [
            (0, l.jsx)(nC.Ay.Icon, { icon: sI.ThreadIcon, disabled: !0, "aria-label": q.intl.string(q.t["7Xm5QI"]) }),
            (0, l.jsx)(nC.Ay.Title, { children: q.intl.string(q.t["4WNcpu"]) }),
        ],
    });
}
function s6(e) {
    let n,
        { parentChannel: t, parentMessageId: i, location: s } = e,
        o = (0, A.bG)([P.Ay], () => P.Ay.messageGroupSpacing),
        d =
            ((n = r.useContext(e3.EH)),
            r.useCallback(() => {
                n.bumpDispatchPriority();
            }, [n])),
        {
            threadSettings: c,
            setThreadSettings: u,
            updateThreadSettings: h,
        } = (function (e, n) {
            let t = (0, A.bG)([lA.A], () => lA.A.getThreadSettings(e.id) ?? {}, [e.id]),
                [i, l] = r.useState(t),
                s = r.useCallback(
                    (t) => {
                        (l((e) => ({ ...e, ...t })), s_.A.changeThreadSettings(e.id, { ...t, parentMessageId: n }));
                    },
                    [e.id, n],
                );
            return { threadSettings: i, setThreadSettings: l, updateThreadSettings: s };
        })(t, i),
        { textAreaState: p, setTextAreaState: m } = (function (e, n) {
            let [t, i] = r.useState((0, sT.N3)());
            return (
                r.useEffect(() => {
                    function t(t) {
                        let l = lA.A.getDraft(e.id, lA.C.FirstThreadMessage);
                        ((0 === l.length || !0 === t) && i((0, sT.ur)(l)), n(lA.A.getThreadSettings(e.id) ?? {}));
                    }
                    return (
                        t(!0),
                        lA.A.addChangeListener(t),
                        () => {
                            lA.A.removeChangeListener(t);
                        }
                    );
                }, [e.id, n]),
                { textAreaState: t, setTextAreaState: i }
            );
        })(t, u),
        g = (0, sB.EN)(t),
        {
            isGeneratingAI: f,
            enableAIFeatures: I,
            getThreadNameInputAccessory: x,
        } = (function (e) {
            let {
                    parentChannel: n,
                    parentMessageId: t,
                    updateThreadSettings: i,
                    threadSettings: s,
                    textAreaState: a,
                } = e,
                [o, d] = r.useState(!1),
                [c, u] = r.useState(!1),
                h = (0, sq.b)(),
                A = r.useCallback(async () => {
                    if (h) {
                        d(!0);
                        try {
                            let e = null;
                            if (null != t) {
                                let i = sk.A.getMessage(n.id, t);
                                e = (function (e) {
                                    if (null == e) return null;
                                    if (s$(e.content)) {
                                        if ("" === e.content.replace(sK.A.URL_REGEX, "").trim()) {
                                            let n = sQ(e.embeds);
                                            if (null != n) return n.slice(0, 2e3);
                                        }
                                        return e.content.slice(0, 2e3);
                                    }
                                    let n = sQ(e.embeds);
                                    if (null != n) return n.slice(0, 2e3);
                                    let t = e.poll?.question?.text;
                                    return s$(t) ? t.slice(0, 2e3) : null;
                                })(i?.getContentMessage());
                            } else a.textValue.trim().length >= 10 && (e = a.textValue);
                            if (null != e) {
                                let n = await (async function (e) {
                                    try {
                                        let n = await sY.Bo.post({
                                            url: ec.Rsh.AI_TITLE,
                                            body: { content: e },
                                            oldFormErrors: !0,
                                            rejectWithError: (0, sY.fT)(),
                                        });
                                        return n.body?.title ?? null;
                                    } catch (e) {
                                        return null;
                                    }
                                })(e);
                                null != n && "" !== n.trim() && i({ name: n });
                            }
                        } finally {
                            d(!1);
                        }
                    }
                }, [n.id, t, i, h, a.textValue]);
            (r.useEffect(() => {
                (u(!1), d(!1), n.id === s.parentChannelId && t !== s.parentMessageId && i({ name: "" }));
            }, [t, i, n.id, s.parentChannelId, s.parentMessageId]),
                r.useEffect(() => {
                    (null != s.name && "" !== s.name.trim()) || c || (h && null != t && (u(!0), A()));
                }, [n.id, t, i, s.name, c, h, A]));
            let p = r.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        if (h)
                            return {
                                icon: sz.MagicWandIcon,
                                onClick: A,
                                "aria-label": q.intl.string(q.t.ZF2oBs),
                                disabled: e || o || (null == t && a.textValue.trim().length < 10),
                                tooltip: q.intl.string(q.t.ZF2oBs),
                                loading: o,
                            };
                    },
                    [h, A, o, t, a.textValue],
                ),
                m = r.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        return h
                            ? (0, l.jsx)(eN.m, {
                                  text: q.intl.string(q.t.ZF2oBs),
                                  children: (0, l.jsx)(sX.K, {
                                      icon: sz.MagicWandIcon,
                                      variant: "secondary",
                                      size: "sm",
                                      "aria-label": q.intl.string(q.t.ZF2oBs),
                                      onClick: A,
                                      disabled: e || o || (null == t && a.textValue.trim().length < 10),
                                      loading: o,
                                      type: "button",
                                  }),
                              })
                            : null;
                    },
                    [h, o, t, a.textValue, A],
                );
            return {
                isGeneratingAI: o,
                generateAIName: A,
                enableAIFeatures: h,
                renderAiGenerateButton: m,
                getThreadNameInputAccessory: p,
            };
        })({ parentChannel: t, parentMessageId: i, updateThreadSettings: h, threadSettings: c, textAreaState: p }),
        {
            nameError: E,
            messageError: C,
            submit: y,
            submitting: b,
        } = (function (e) {
            let {
                    parentChannel: n,
                    parentMessageId: t,
                    threadSettings: i,
                    privateThreadMode: l,
                    textAreaState: s,
                    location: a,
                    enableAIFeatures: o,
                } = e,
                [d, c] = r.useState(null),
                [u, h] = r.useState(null),
                [A, p] = r.useState(!1),
                m = (0, sJ.Ay)({
                    parentChannel: n,
                    parentMessageId: t,
                    threadSettings: i,
                    privateThreadMode: l,
                    location: a,
                    onThreadCreated: ld.GS,
                    useDefaultThreadName: !0,
                });
            return {
                nameError: d,
                messageError: u,
                submit: r.useCallback(
                    async (e, l, r) => {
                        if (A) return { shouldClear: !1, shouldRefocus: !1 };
                        (p(!0),
                            null == e && (e = s.textValue),
                            (e = e.trim()),
                            (null == l || 0 === l.length) &&
                                (l = sP.A.getStickerPreview(n.id, s1.drafts.type)?.map((e) => e.id)),
                            (null == r || 0 === r.length) && (r = sw.A.getUploads(n.id, lA.C.FirstThreadMessage)));
                        let a = (i.name ?? "").trim(),
                            d = (o || null == t) && 0 === a.length,
                            u = "" === e && (null == l || 0 === l.length) && 0 === r.length;
                        if (
                            (c(d ? sH(0, q.intl.string(q.t.uXA573)) : null),
                            h(u ? sH(0, q.intl.string(q.t.kesTVT)) : null),
                            d || u)
                        )
                            return (p(!1), { shouldClear: !1, shouldRefocus: !0 });
                        let { valid: g } = await (0, sG.i)({
                            content: e,
                            hasStickers: null != l && l.length > 0,
                            hasAttachments: r.length > 0,
                            type: s1,
                            channel: null == t ? n : null,
                        });
                        if (!g) return (p(!1), { shouldClear: !1, shouldRefocus: !0 });
                        try {
                            await m(e, l, r);
                        } catch (e) {
                            if (e.body?.code === ec.t02.AUTOMOD_TITLE_BLOCKED) {
                                var f;
                                c(((f = e.body), sH(1, (0, sF.cw)(f, n?.id))));
                            } else
                                e.body?.code === ec.t02.INVALID_FORM_BODY &&
                                    e.body?.errors?.name != null &&
                                    c(sH(2, q.intl.string(q.t.uXA573)));
                            return (p(!1), { shouldClear: !1, shouldRefocus: !0 });
                        }
                        return ((0, sD.x5)(n.id, s1.drafts.type), p(!1), { shouldClear: !0, shouldRefocus: !1 });
                    },
                    [m, s.textValue, i.name, t, n, A, o],
                ),
                submitting: A,
            };
        })({
            parentChannel: t,
            parentMessageId: i,
            threadSettings: c,
            privateThreadMode: g,
            textAreaState: p,
            location: s,
            enableAIFeatures: I,
        }),
        j = (0, sB.Iy)(c, g) ? sx.ThreadLockIcon : sI.ThreadIcon;
    return (0, l.jsx)("div", {
        className: sZ.TE,
        onMouseDown: d,
        onFocus: d,
        children: (0, l.jsx)("div", {
            className: a()(sZ.Og, `group-spacing-${o}`),
            children: (0, l.jsxs)("form", {
                onSubmit: (e) => {
                    (e.preventDefault(), y());
                },
                className: sZ.Zd,
                children: [
                    (0, l.jsx)(iT.Ip, {
                        className: sZ.XG,
                        fade: !0,
                        children: (0, l.jsxs)("div", {
                            className: sZ.bv,
                            children: [
                                (0, l.jsxs)(sM.Ay, {
                                    channelId: "create-thread-null",
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: a()(s0.P0, sZ.P0),
                                            children: (0, l.jsx)(j, { className: s0.Kk }),
                                        }),
                                        (0, l.jsxs)(sE.n, {
                                            children: [
                                                (0, l.jsx)(s8, {
                                                    parentChannel: t,
                                                    parentMessageId: i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    error: E,
                                                    disabled: b,
                                                    isGeneratingAI: f,
                                                    enableAIFeatures: I,
                                                    getThreadNameInputAccessory: x,
                                                }),
                                                (0, l.jsx)(s7, {
                                                    startedFromMessage: null != i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    privateThreadMode: g,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(s4, { parentChannel: t, parentMessageId: i }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: sZ.Eh,
                        children: [
                            (0, l.jsx)(s9, {
                                parentChannel: t,
                                textAreaState: p,
                                setTextAreaState: m,
                                submit: y,
                                error: C,
                            }),
                            (0, l.jsx)(sv.Ay, {
                                channel: t,
                                isThreadCreation: !0,
                                className: sZ.RL,
                                isInTextChannel: !0,
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function s7(e) {
    let { startedFromMessage: n, threadSettings: t, updateThreadSettings: i, privateThreadMode: r } = e,
        s = (0, sB.Iy)(t, r),
        a = (0, l.jsx)(sC.S, {
            disabled: r === sB.jk.PrivateOnly,
            checked: s,
            onChange: (e) => i({ isPrivate: e }),
            label: q.intl.string(q.t.TRPp3g),
        });
    return n || r === sB.jk.Disabled
        ? null
        : (0, l.jsx)(sy.D, {
              label: q.intl.string(q.t.F1zyvU),
              helperText: s ? q.intl.string(q.t.EWXycz) : void 0,
              children: a,
          });
}
function s8(e) {
    let {
            parentChannel: n,
            parentMessageId: t,
            threadSettings: i,
            updateThreadSettings: r,
            error: s,
            disabled: a,
            isGeneratingAI: o,
            enableAIFeatures: d,
            getThreadNameInputAccessory: c,
        } = e,
        u = i.name ?? "",
        h = sV(s, { content: u }),
        A = (0, sB.l1)(n, t),
        p = null != t && !d,
        m = (0, sL.GV)(),
        g = d ? q.intl.string(q.t["Nb2/RE"]) : "" !== A ? A : q.intl.string(q.t["Nb2/RE"]);
    return (0, l.jsx)(sb.k, {
        label: q.intl.string(p ? q.t.JPvIiL : q.t.j3XWjD),
        trailing: c(a),
        value: u,
        id: m,
        placeholder: g,
        maxLength: 100,
        onChange: function (e) {
            (r({ name: (0, sW.A)(e, !1) }), "" !== e ? O.A.startTyping(n.id) : O.A.stopTyping(n.id));
        },
        onBlur: function () {
            let e = (0, sW.A)(u, !0);
            e !== u && r({ name: e });
        },
        error: h,
        disabled: a || o,
    });
}
function s9(e) {
    let { parentChannel: n, textAreaState: t, setTextAreaState: i, submit: s, error: o } = e,
        [d, c] = r.useState(!0),
        u = r.useRef(null),
        h = r.useCallback((e) => {
            (c(!0), e?.wasEnterPressed && (e?.event?.preventDefault(), u.current?.submit()));
        }, []),
        p = r.useCallback(() => c(!1), []),
        m = r.useCallback(
            (e, t, l) => {
                (s_.A.saveDraft(n.id, t, lA.C.FirstThreadMessage),
                    i(
                        (e) => (
                            "" !== t && e.textValue !== t ? O.A.startTyping(n.id) : "" === t && O.A.stopTyping(n.id),
                            { textValue: t, richValue: l }
                        ),
                    ));
            },
            [n.id, i],
        ),
        g = r.useCallback(
            (e) => {
                let { value: n, uploads: t, stickers: i } = e;
                return s(n, i, t);
            },
            [s],
        );
    ((0, e3.Vo)({ event: ec.jej.TEXTAREA_FOCUS, handler: h }), (0, e3.Vo)({ event: ec.jej.TEXTAREA_BLUR, handler: p }));
    let f = (0, A.bG)([rM.A], () => rM.A.can(ec.xBc.ATTACH_FILES, n)),
        I = sV(o, { content: t.textValue });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(sR.A, { channelId: n.id, type: s1, canAttachFiles: f }),
            (0, l.jsx)("div", { className: sZ.xN, children: (0, l.jsx)(sj.U, { error: I }) }),
            (0, l.jsx)(sN.Ay, {
                type: s1,
                channel: n,
                placeholder: q.intl.string(q.t.taZfIC),
                textValue: t.textValue,
                richValue: t.richValue,
                focused: d,
                className: a()(sZ.gM, sZ.Yy),
                innerClassName: a()(sZ.SL, { [sZ.cr]: null != I }),
                onFocus: h,
                onBlur: p,
                onChange: m,
                onSubmit: g,
                promptToUpload: sU.R,
                setEditorRef: (e) => {
                    u.current = e;
                },
            }),
        ],
    });
}
function s4(e) {
    let { parentChannel: n, parentMessageId: t } = e,
        i = (0, A.bG)([sk.A], () => (null == t ? null : sk.A.getMessage(n.id, t))),
        r = n7.hH.useSetting();
    return null != i
        ? (0, l.jsx)(sO.A, {
              className: sZ.IL,
              message: i,
              channel: n,
              compact: r,
              renderThreadAccessory: !1,
              trackAnnouncementViews: !0,
          })
        : null;
}
var s5 = t(494208),
    ae = t(101304),
    an = t(332456),
    at = t(889812),
    ai = t(973854),
    al = t(62502);
function ar(e) {
    var n;
    let i,
        { channelId: s, baseChannelId: a, channelViewSource: o = "Split View" } = e,
        d = (0, A.bG)([eU.A], () => eU.A.getChannel(s)),
        c = (0, A.bG)([iA.A], () => iA.A.getGuild(d?.getGuildId())),
        h = (0, tF.Ay)(d),
        p = (0, iG.Uf)(d);
    ((n = d),
        (i = (0, A.bG)([rp.A], () => null != n && !u().isEmpty(rp.A.getVoiceStatesForChannel(n.id)))),
        r.useEffect(() => {
            i &&
                null != n &&
                (E.h.dispatch({ type: "SIDEBAR_CLOSE", baseChannelId: n.parent_id }),
                (0, i3.N9)(n, { source: la.H9.VOICE_AUTO_OPEN }));
        }, [i, n]));
    let m = r.useRef(!1);
    if (
        (r.useEffect(() => {
            if (null == d || m.current) return;
            m.current = !0;
            let e = (0, an.C)(eU.A.getChannel(d.id), !0);
            ((0, eM.zV)(ec.HAw.CHANNEL_OPENED, { ...e, ...(0, at.q)(d.id), channel_view: o }),
                (0, ai.A)({ channelId: d.id }));
        }, [d, o]),
        null == d || null == c)
    )
        return null;
    if (null != p) return (0, l.jsx)(iU.A, { guild: c, channelId: p });
    let g = (0, l.jsx)(lh, { channel: d, baseChannelId: a });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ex.A, { channel: d, draftType: lA.C.ChannelMessage }),
            (0, l.jsx)(nC.Ay, {
                toolbar: g,
                "aria-label": q.intl.string(q.t.Pwe8tN),
                children: (0, iw.zF)({
                    channel: d,
                    channelName: h,
                    guild: c,
                    inSidebar: !0,
                    handleContextMenu: function (e) {
                        (0, b.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                t.e(926132),
                                t.e(491001),
                                t.e(965789),
                                t.e(231140),
                                t.e(771150),
                                t.e(420105),
                            ]).then(t.bind(t, 949488));
                            return (n) => (0, l.jsx)(e, { ...n, channel: d });
                        });
                    },
                    handleClick: function () {
                        null != d && (0, i3.iN)(d.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: al.T,
                children: (0, l.jsx)(ik.A, { channel: d, guild: c, chatInputType: tG.oU.SIDEBAR }, s),
            }),
        ],
    });
}
var as = t(210714),
    aa = t(51906),
    ao = t(707554),
    ad = t(140735),
    ac = t(590180),
    au = t(287727),
    ah = t(562153),
    aA = t(215530),
    ap = t(365958),
    am = t(736653),
    ag = t(311016),
    af = t(971217),
    aI = t(713517),
    ax = t(397562),
    aE = t(183555),
    aC = t(718019),
    ay = t(522411),
    ab = t(915614),
    aj = t(743987),
    a_ = t(900179),
    aS = t(946356),
    av = t(465829),
    aT = t(603131),
    aN = t(587168),
    aR = t(442228),
    aL = t(827428);
function aM(e) {
    let { context: n, analyticsLocations: t, handleOpenProfile: i } = e;
    return (0, l.jsx)("div", {
        className: aL.l,
        children: (0, l.jsx)(I.$, {
            variant: "secondary",
            size: "md",
            fullWidth: !0,
            text: q.intl.string(q.t["+Xp3hq"]),
            onClick: function () {
                (i(), (0, rD.Wn)({ action: "PRESS_VIEW_PROFILE", analyticsLocations: t, ...n }));
            },
        }),
    });
}
var aO = t(518477),
    aP = t(996988),
    aD = t(207634),
    ak = t(561419),
    aw = t(396095);
function aG(e) {
    let { user: n, channel: t } = e,
        i = __OVERLAY__ || !(0, ag.A)(n.id),
        s = (0, rk.Ay)(n.id),
        o = (0, am.Ay)(),
        d = r.useRef(Date.now()),
        { analyticsLocations: c } = (0, k.Ay)(D.A.USER_PROFILE_SIDEBAR),
        u = (0, aE.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, ax.A)(c, s, aO.R7.SIDEBAR);
    let h = r.useRef(null),
        { isHoveringOrFocusing: A, isHovering: p } = (0, aI.A)(h);
    function m() {
        (0, n6.openUserProfileModal)({ sourceAnalyticsLocations: c, hideRestrictedProfile: !0, ...u });
    }
    return (0, l.jsx)(k.f5, {
        value: c,
        children: (0, l.jsx)(aE.of, {
            value: u,
            openedAt: d.current,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsxs)(aS.A, {
                ref: h,
                user: n,
                displayProfile: s,
                themeType: aP.d.SIDEBAR,
                themeOverride: o,
                className: a()(ak.BK, "user-profile-sidebar-redesign"),
                children: [
                    (0, l.jsxs)(iT.d_, {
                        className: ak.BE,
                        children: [
                            (0, l.jsx)(aN.A, { children: (0, l.jsx)(aT.C, { user: n }) }),
                            (0, l.jsxs)("div", {
                                className: ak.wx,
                                children: [
                                    (0, l.jsx)(ab.A, {
                                        user: n,
                                        displayProfile: s,
                                        themeType: aP.d.SIDEBAR,
                                        specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                        animateOnHoverOrFocusOnly: !A,
                                    }),
                                    (0, l.jsx)(aC.A, {
                                        user: n,
                                        displayProfile: s,
                                        channelId: t.id,
                                        avatarSize: aD.T[aP.d.SIDEBAR].avatarSize,
                                        onOpenProfile: i ? void 0 : m,
                                    }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: aw.rf,
                                children: [
                                    (0, l.jsx)(av.Ay, {
                                        user: n,
                                        guildId: t.guild_id,
                                        displayName: ah.Ay.getName(null, t.id, n),
                                        onClickName: i ? void 0 : m,
                                        pronouns: s?.pronouns,
                                        trailing: (0, l.jsx)(ay.A, { displayProfile: s, themeType: aP.d.SIDEBAR }),
                                    }),
                                    (0, l.jsx)(aR.A, {
                                        userId: n.id,
                                        userBio: s?.bio,
                                        isHoveringOrFocusing: A,
                                        animateOnHoverOrFocusOnly: !0,
                                        hideRestrictedProfile: !0,
                                    }),
                                    (0, l.jsx)(a_.A, {
                                        heading: q.intl.string(q.t["A//N4k"]),
                                        headingColor: "text-strong",
                                        children: (0, l.jsx)(aj.A, { userId: n.id }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    !i && (0, l.jsx)(aM, { handleOpenProfile: m, analyticsLocations: c, context: u }),
                    s?.profileEffect != null && (0, l.jsx)(af.A, { skuId: s?.profileEffect?.skuId, isHovering: p }),
                ],
            }),
        }),
    });
}
var aU = t(331322),
    aF = t(249790),
    aH = t(254828),
    aV = t(783123),
    aB = t(966430);
function aW(e) {
    let { user: n, channel: t, onHide: i } = e,
        s = (0, rk.Ay)(n.id),
        a = (0, am.Ay)(),
        o = (0, A.bG)([rA.A], () => rA.A.isBlocked(n.id)),
        { analyticsLocations: d } = (0, k.Ay)(o ? D.A.BLOCKED_PROFILE_PANEL : D.A.IGNORED_PROFILE_PANEL),
        c = (0, aE.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, ax.A)(d, s, aO.R7.SIDEBAR);
    let u = r.useRef(null);
    return (0, l.jsx)(k.f5, {
        value: d,
        children: (0, l.jsx)(aE.of, {
            value: c,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsx)(aS.A, {
                ref: u,
                user: n,
                displayProfile: s,
                themeType: aP.d.SIDEBAR,
                themeOverride: a,
                className: "user-profile-sidebar-redesign",
                children: (0, l.jsx)(iT.d_, {
                    children: (0, l.jsxs)("div", {
                        className: aB.kL,
                        children: [
                            (0, l.jsx)("img", {
                                alt: "",
                                src: "/assets/5682f76b7c3741bd.svg",
                                className: aB.VH,
                                "aria-hidden": !0,
                            }),
                            (0, l.jsxs)("div", {
                                className: aB.rf,
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: aB.N1,
                                        children: [
                                            (0, l.jsx)(aF.A, { user: n }),
                                            (0, l.jsx)(M.D, {
                                                variant: "heading-lg/semibold",
                                                children: q.intl.string(q.t.b33pLD),
                                            }),
                                            (0, l.jsx)(v.E, {
                                                variant: "body-sm/medium",
                                                children: q.intl.format(o ? q.t["8F+WNz"] : q.t["/cZp5s"], {
                                                    username: ah.Ay.getName(t.guild_id, t.id, n),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(aU.B, {
                                        align: "center",
                                        children: [
                                            (0, l.jsx)(aV.A, {
                                                isBlocked: o,
                                                onClick: () => {
                                                    (i(),
                                                        (0, rD.Wn)({
                                                            action: o ? "VIEW_BLOCKED_PROFILE" : "VIEW_IGNORED_PROFILE",
                                                            analyticsLocations: d,
                                                            ...c,
                                                        }));
                                                },
                                            }),
                                            (0, l.jsx)(aH.A, {
                                                userId: n.id,
                                                onClick: () => {
                                                    (i(),
                                                        (0, rD.Wn)({
                                                            action: "DONT_SHOW_AGAIN_IGNORED_PROFILE",
                                                            analyticsLocations: d,
                                                            ...c,
                                                        }));
                                                },
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            }),
        }),
    });
}
var aY = t(575675),
    az = t(717421),
    aX = t(31956),
    aq = t(744808),
    aK = t(679492),
    a$ = t(439053),
    aQ = t(312381),
    aJ = t(200035),
    aZ = t(193738),
    a0 = t(706482),
    a1 = t(804329),
    a2 = t(695366),
    a3 = t(922590),
    a6 = t(821269),
    a7 = t(263775),
    a8 = t(326084),
    a9 = t(834708),
    a4 = t(945810);
let a5 = (0, a4.mj)({
    name: "2026-10-contextual-referrals-user-dm-sidebar",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var oe = t(158390),
    on = t(906573);
let ot = new oe.A(30 * rZ.A.Millis.SECOND, 5 * rZ.A.Millis.MINUTE, !0),
    oi = 0;
var ol = t(504492);
function or(e) {
    let { targetUserId: n } = e,
        { isInTreatment: t } = {
            isInTreatment: a5.useConfig({ location: "ContextualReferralUserDMSidebarEmbed" }).showEmbed,
        },
        i = (0, A.bG)([et.default], () => et.default.getUser(n) ?? null, [n]),
        s = (0, a9.d)(i),
        a = t && s,
        {
            isDismissed: o,
            hasFetched: d,
            version: c,
            dismiss: u,
        } = (function (e) {
            let {
                isDismissed: n,
                hasFetched: t,
                version: i,
            } = (0, A.cf)([on.A], () => {
                let n = Number(on.A.getVersion());
                return {
                    isDismissed: null != e && on.A.isDismissedFor(e),
                    hasFetched: on.A.hasFetched(),
                    version: Number.isFinite(n) ? n : 0,
                };
            });
            return (
                r.useEffect(() => {
                    null != e &&
                        (async function () {
                            if (on.A.shouldFetch() && !(Date.now() < oi)) {
                                E.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_START" });
                                try {
                                    let e = await sY.Bo.get({
                                        url: ec.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                        oldFormErrors: !0,
                                        rejectWithError: !0,
                                    });
                                    (ot.succeed(),
                                        (oi = 0),
                                        E.h.dispatch({
                                            type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_SUCCESS",
                                            version: String(e.body?.version ?? "0"),
                                            targetIds: Array.isArray(e.body?.target_ids)
                                                ? e.body.target_ids.map((e) => String(e))
                                                : [],
                                        }));
                                } catch {
                                    ((oi = Date.now() + ot.fail()),
                                        E.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_FAILURE" }));
                                }
                            }
                        })();
                }, [e]),
                {
                    isDismissed: n,
                    hasFetched: t,
                    version: i,
                    dismiss: r.useCallback(() => {
                        null != e &&
                            (on.A.isDismissedFor(e) ||
                                (E.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISS", targetId: e }),
                                sY.Bo.post({
                                    url: ec.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                    body: { target_id: e },
                                    oldFormErrors: !0,
                                    rejectWithError: !1,
                                }).catch(() => {})));
                    }, [e]),
                }
            );
        })(a ? n : null);
    return a && d && !o && null != i ? (0, l.jsx)(os, { targetUser: i, version: c, onDismiss: u }) : null;
}
function os(e) {
    let { targetUser: n, version: i, onDismiss: s } = e,
        a = (0, r1.A)([n.id]),
        [o, d] = (0, a7.RF)(a ? p.M.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED : null, i + 1, rg.m.SIDEBAR, !0),
        c = r.useCallback(
            (e) => {
                (d(e), s());
            },
            [d, s],
        ),
        u = r.useCallback(
            (e) => {
                (el.default.track(ec.HAw.REFERRAL_PROGRAM_SHARE_CTA_CLICKED, { location_stack: e }),
                    (0, m.mM)(async () => {
                        let [{ TrialsSharedConfirmationModal: e }, i] = await Promise.all([
                                Promise.resolve().then(t.bind(t, 810852)),
                                (0, a8.xm)([n.id]),
                            ]),
                            r = i.get(n.id) ?? a8.o.FAIL;
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                results: [{ recipient: n, status: r }],
                                isReminderConfirmation: !1,
                                showRecipientList: !1,
                                recipientName: ea.Ay.getName(n),
                            });
                    }));
            },
            [n],
        );
    if (null == o) return null;
    let h = ea.Ay.getName(n);
    return (0, l.jsx)(sn, {
        className: ol.K,
        analyticsLocation: D.A.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR,
        markAsDismissed: c,
        title: q.intl.string(q.t.KXbhzo),
        body: q.intl.formatToPlainString(q.t.tJvaQ8, { recipientName: h }),
        ctaText: q.intl.string(q.t.JSSBzo),
        onPrimaryAction: u,
    });
}
var oa = t(433380),
    oo = t(673843),
    od = t(634110),
    oc = t(351906),
    ou = t(851767),
    oh = t(987112),
    oA = t(559506),
    op = t(361311),
    om = t(477534),
    og = t(791556),
    of = t(501193),
    oI = t(383448),
    ox = t(646986),
    oE = t(494213),
    oC = t(243166),
    oy = t(828150),
    ob = t(805251),
    oj = t(123292),
    o_ = t(698253),
    oS = t(174947),
    ov = t(840411);
let oT = (0, a4.mj)({
    name: "2026-07-smag-dm-sidebar-nitro-recommendation",
    kind: "user",
    defaultConfig: { isEnabled: !1 },
    variations: { 0: { isEnabled: !1 }, 1: { isEnabled: !0 } },
});
var oN = t(387325),
    oR = t(416415),
    oL = t(88940),
    oM = t(394300),
    oO = t(575593),
    oP = t(329921),
    oD = t(44120),
    ok = t(778705),
    ow = t(317560),
    oG = t(306984),
    oU = t(661492),
    oF = t(146423),
    oH = t(662349),
    oV = t(802290),
    oB = t(479026),
    oW = t(636374),
    oY = t(699976),
    oz = t(682901),
    oX = t(733484),
    oq = t(880465);
function oK(e) {
    let n,
        {
            sku: t,
            wishlistOwner: i,
            wishlistId: s,
            style: o,
            skuPreviewStyle: d,
            skuAssetHoverClassName: c,
            disableRiveHover: u,
            onDetailsClick: h,
            onPurchaseClick: A,
            onItemClick: p,
            renderChildren: m,
            isNew: g,
            shopUnpublishedAt: f,
        } = e,
        { trackUserProfileWishlistAction: I } = (0, aE.NJ)(),
        x = r.useId(),
        E = (0, oL.A)(f),
        C = oY.y.SIZE_78,
        y = oY.Z[C],
        b = r.useCallback(() => {
            (p?.(),
                I({
                    action: aO.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: s,
                    productLines: new Set([t.productLine]),
                }),
                h());
        }, [t, s, h, p, I]),
        j = r.useCallback(() => {
            (p?.(),
                I({
                    action: aO.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: s,
                    productLines: new Set([t.productLine]),
                }),
                A());
        }, [A, p, t.id, s, t.productLine, I]),
        {
            onBodyClick: _,
            onOverlayClick: S,
            showOverlayButton: v,
            routesToGift: T,
            label: N,
            icon: R,
        } = (0, oW.P)({ wishlistOwner: i, isOwned: !1, shortText: !0, onDetailsClick: b, onPurchaseClick: j }),
        [L, M] = r.useState(!1);
    return (0, l.jsx)("div", {
        className: oX.kL,
        children: (0, l.jsxs)(oF.A, {
            disableHoverOrFocus: !0,
            disableRiveHover: u,
            sku: t,
            user: i,
            spec: y,
            cardStyle: a()(oX.Nr, o),
            skuPreviewStyle: a()(oX.ho, d),
            skuAssetClassName: L ? c : void 0,
            onClick: _,
            "aria-label":
                ((n = T ? (0, oU.T)(t) : q.intl.formatToPlainString(q.t.ZBB4Ty, { productName: (0, oU.T)(t) })),
                !0 === g ? q.intl.formatToPlainString(q.t.s9RZ1r, { label: n }) : n),
            "aria-describedby": null != E ? x : void 0,
            topLeftContent: null != E ? (0, l.jsx)(oV.A, { id: x, countdown: E, variant: "sidebar" }) : void 0,
            onHoverOrFocusChange: M,
            children: [
                !0 === g && (0, l.jsx)(oP.N, { className: oX.Pf }),
                v &&
                    (0, l.jsx)(oH.A, {
                        spec: y,
                        onClick: S,
                        isHoveringOrFocusing: L,
                        label: N,
                        icon: N.length < 6 ? R : void 0,
                    }),
                m?.(v && L),
            ],
        }),
    });
}
function o$(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        { analyticsLocations: a } = (0, k.Ay)(
            ...(i ?? []),
            D.A.SLAYER_STOREFRONT_BREADCRUMB_WISHLIST_ITEM_CARD_GIFT_BUTTON,
        ),
        o = r.useCallback(() => {
            (0, oG.a)(
                n,
                { isGift: !0, giftRecipient: t, giftingOrigin: oz.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: a },
            );
        }, [n, t, a]),
        d = r.useCallback(() => {
            (0, ow.R)({
                skuId: n.id,
                applicationId: n.applicationId,
                isStorefront: !1,
                giftRecipient: t,
                giftingOrigin: oz.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [n.id, n.applicationId, t, a]);
    return (0, l.jsx)(oK, {
        sku: n,
        analyticsLocations: a,
        wishlistOwner: t,
        onDetailsClick: d,
        onPurchaseClick: o,
        ...s,
    });
}
function oQ(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        o = r.useCallback(() => {
            (0, oD.A)({
                skuId: n.id,
                isGift: !0,
                giftingOrigin: oz.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: i ?? [],
                giftRecipient: t,
            });
        }, [n.id, t, i]),
        d = (0, oB.e)({ sku: n, giftRecipient: t, giftingOrigin: oz.vQ.USER_PROFILE_WISHLIST, analyticsLocations: i }),
        c = r.useMemo(
            () =>
                a()(oX.ML, {
                    [oX.M]: n?.tenantMetadata?.collectibles?.type === oO.R.AVATAR_DECORATION,
                    [oX.Hm]: n?.tenantMetadata?.collectibles?.type === oO.R.PROFILE_EFFECT,
                    [oX.hH]: n?.tenantMetadata?.collectibles?.type === oO.R.PROFILE_FRAME,
                    [oX.qF]: n?.tenantMetadata?.collectibles?.type === oO.R.NAMEPLATE,
                    [oX.l2]: n?.tenantMetadata?.collectibles?.type === oO.R.BUNDLE,
                }),
            [n?.tenantMetadata?.collectibles?.type],
        );
    return (0, l.jsx)(oK, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        onDetailsClick: d,
        onPurchaseClick: o,
        skuPreviewStyle: c,
        ...s,
    });
}
function oJ(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, source: s, style: o, ...d } = e,
        c = r.useCallback(() => {
            let e = n.id;
            (0, ok.A)({
                isGift: !0,
                giftRecipient: t,
                giftingOrigin: oz.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: e,
                analyticsLocations: i ?? [],
            });
        }, [n.id, t, i]),
        u = s === od.uS.POPULAR,
        h = q.intl.string(q.t.HbJ7eD);
    return (0, l.jsx)(oK, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        source: s,
        onDetailsClick: c,
        onPurchaseClick: c,
        skuPreviewStyle: a()(oq.MO, { [oX.F5]: u }),
        style: o,
        disableRiveHover: !0,
        renderChildren: (e) =>
            u
                ? (0, l.jsx)("div", {
                      className: a()(oX.fi, { [oX.sp]: e }),
                      children: (0, l.jsx)(v.E, {
                          className: a()(oX.p7, { [oX.SW]: h.length >= 10, [oX.ot]: h.length >= 12 }),
                          variant: "body-xs/semibold",
                          lineClamp: 1,
                          children: h,
                      }),
                  })
                : null,
        ...d,
    });
}
function oZ(e) {
    let { sku: n, ...t } = e;
    switch (n.productLine) {
        case ec.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, l.jsx)(o$, { sku: n, ...t });
        case ec.EZt.COLLECTIBLES:
            return (0, l.jsx)(oQ, { sku: n, ...t });
        case ec.EZt.PREMIUM:
            return (0, l.jsx)(oJ, { sku: n, ...t });
        default:
            return null;
    }
}
var o0 = t(927578),
    o1 = t(573238),
    o2 = t(342442),
    o3 = t(658946),
    o6 = t(419731),
    o7 = t(535089),
    o8 = t(815637);
function o9(e) {
    let { unownedWishlistItems: n, profileOwner: t, onClick: i, wishlistId: s, isNitroRecEnabled: a } = e,
        { analyticsLocations: o } = (0, k.Ay)(),
        { labelsEnabled: d, reorderEnabled: c } = (0, oN.Zf)("UserProfileSidebarWishlistBreadcrumb"),
        u = et.default.getCurrentUser(),
        { trackUserProfileAction: h, trackUserProfileWishlistAction: p } = (0, aE.NJ)(),
        m = (0, r.useId)(),
        { hasNewWishlistItems: g, newWishlistItemCount: f } = (0, o1.A)(t),
        I = (0, r.useCallback)(() => {
            h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: aO.RP.WISHLIST });
        }, [h]),
        { isItemNew: x, onItemPress: E } = (function (e, n) {
            let t = (0, A.bG)(
                    [ou.A],
                    () => {
                        let n = ou.A.getProfileReadState(e);
                        return null == n ? void 0 : (n[o2.o.WISHLIST] ?? null);
                    },
                    [e],
                ),
                [i, l] = r.useState(void 0);
            void 0 === i && void 0 !== t && l(t);
            let [s, a] = r.useState(() => new Set()),
                o = r.useCallback((e) => !s.has(e.skuId) && (0, o6.f3)(e.addedAt, i), [s, i]),
                d = r.useCallback(
                    (t) => {
                        (a((e) => new Set(e).add(t.skuId)), o(t) && n(), (0, o3.UR)(e));
                    },
                    [e, o, n],
                );
            return { isItemNew: o, onItemPress: d };
        })(t.id, I),
        C = (0, r.useCallback)(() => {
            (g && h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: aO.RP.WISHLIST }), i());
        }, [g, i, h]),
        y = (0, r.useMemo)(() => n ?? [], [n]),
        b = null != u && u.id !== t.id,
        j = (0, oR.Ay)(y, b),
        _ = c && b ? j : y,
        S = b && (0, oR.Oh)(y, j, 3),
        v = (0, r.useCallback)(
            (e) => {
                let { wishlistId: n, action: t, productLines: i } = e;
                null != n && p({ wishlistId: n, action: t, productLines: i });
            },
            [p],
        ),
        T = (0, r.useMemo)(() => {
            let e = _.slice(0, 3).map((e) => ({ item: e, source: od.uS.WISHLIST }));
            if (a && e.length < 3) {
                let n = _.some((e) => o0.Ay.isPremiumSku(e.skuId));
                if (!o0.Ay.isPremiumAtLeast(t.premiumType, oz.PremiumTypes.TIER_2) && !n) {
                    let n = oM.A.fromSKU((0, ov.rI)());
                    null != n && e.push({ item: n, source: od.uS.POPULAR });
                }
            }
            return e;
        }, [_, a, t.premiumType]),
        N = (0, r.useMemo)(
            () =>
                y
                    .slice(0, 3)
                    .filter(oS.xZ)
                    .map((e) => e.shopUnpublishedAt),
            [y],
        ),
        R = (0, oL.N)(N),
        L = (0, r.useMemo)(
            () =>
                new Set(
                    T.map((e) => {
                        let { item: n } = e;
                        return n.skuProductLine;
                    }),
                ),
            [T],
        ),
        O = (0, o7.A)({ wishlistId: s ?? null, onAction: v, productLines: L }),
        P = (0, r.useMemo)(
            () =>
                T.map((e, n) => {
                    let { item: i, source: r } = e;
                    return null == i.sku
                        ? null
                        : (0, l.jsx)(
                              oZ,
                              {
                                  sku: i.sku,
                                  index: n,
                                  wishlistOwner: t,
                                  wishlistId: s,
                                  analyticsLocations: o,
                                  onViewWishlist: C,
                                  source: r,
                                  onItemClick: r === od.uS.WISHLIST ? () => E(i) : void 0,
                                  isNew: r === od.uS.WISHLIST && x(i),
                                  shopUnpublishedAt: d && r === od.uS.WISHLIST ? i.shopUnpublishedAt : void 0,
                              },
                              i.skuId,
                          );
                }).filter(sr.Vq),
            [o, C, t, T, s, x, E, d],
        ),
        D = g && P.length > 0,
        w = (0, r.useRef)(!1);
    (0, r.useEffect)(() => {
        D && !w.current && ((w.current = !0), h({ action: "VIEW_NEW_CONTENT_SIDEBAR" }));
    }, [D, h]);
    let G = S ? (0, l.jsx)(oN.m4, { location: "UserProfileSidebarWishlistReorderOpportunity" }) : null;
    return 0 === P.length
        ? G
        : (0, l.jsxs)("section", {
              "aria-labelledby": m,
              children: [
                  R && (0, l.jsx)(oN.m4, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                  G,
                  (0, l.jsxs)(aS.A.Overlay, {
                      ref: O,
                      className: o8.kL,
                      children: [
                          (0, l.jsxs)("div", {
                              className: o8.wx,
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: o8.qd,
                                      children: [
                                          (0, l.jsx)(M.D, {
                                              variant: "body-sm/medium",
                                              id: m,
                                              children: q.intl.string(q.t["7lZ31J"]),
                                          }),
                                          g &&
                                              (0, l.jsx)(ob.E, {
                                                  type: { text: q.intl.formatToPlainString(q.t.akCCqu, { count: f }) },
                                                  variant: "primary",
                                              }),
                                      ],
                                  }),
                                  (_.length > 3 || g) &&
                                      (0, l.jsx)(oj.Q, {
                                          variant: "secondary",
                                          textVariant: "body-xs/normal",
                                          onClick: C,
                                          text: q.intl.string(q.t.y6PSA3),
                                      }),
                              ],
                          }),
                          (0, l.jsx)(ao.F, { children: (0, l.jsx)("div", { className: o8.vY, children: P }) }),
                      ],
                  }),
              ],
          });
}
function o4(e) {
    let { isLoading: n, unownedWishlistItems: t, canSeeWishlist: i = !1, ...r } = e,
        s = oT.useConfig({ location: "UserProfileSidebarWishlistBreadcrumb" }).isEnabled && i;
    if (n || r.profileOwner.bot || ((null == t || 0 === t.length) && !s)) return null;
    let a = et.default.getCurrentUser()?.id,
        o = null != a && a !== r.profileOwner.id;
    return (0, l.jsx)(o_.P, {
        isGifting: o,
        children: (0, l.jsx)(o9, { ...r, unownedWishlistItems: t, isNitroRecEnabled: s }, r.profileOwner.id),
    });
}
function o5(e) {
    let { user: n, currentUser: t, displayProfile: i, channel: s, isHoveringOrFocusing: a, onOpenProfile: o } = e,
        { relationshipType: d, originApplicationId: c } = (0, A.cf)([rA.A], () => ({
            relationshipType: rA.A.getRelationshipType(n.id),
            originApplicationId: rA.A.getOriginApplicationId(n.id),
        })),
        u = (0, a3.fi)(n.id),
        h = (0, a6.q)({ userId: n.id }),
        p = (0, A.bG)([oc.A], () => oc.A.hidePersonalInformation),
        m = (0, A.bG)([ou.A], () => ou.A.getUserProfile(n.id)?.application),
        g = i?.widgets != null && i.widgets.length > 0,
        { defaultWishlistId: f } = (0, A.cf)([ou.A], () => ({ defaultWishlistId: ou.A.getFirstWishlistId(n.id) })),
        { wishlist: I, isFetching: x } = (0, od.fw)({ wishlistId: f, userId: n.id });
    (0, oo.A)(I);
    let E = r.useMemo(() => I?.items.filter((e) => !e.isOwned) ?? null, [I]);
    return (0, l.jsxs)("div", {
        className: aw.rf,
        children: [
            (0, l.jsx)(oA.A, { userId: n.id }),
            (0, l.jsxs)("div", {
                className: aw.pq,
                children: [
                    (0, l.jsx)(av.Ay, {
                        user: n,
                        guildId: s.guild_id,
                        displayName: ah.Ay.getName(null, s.id, n),
                        onClickName: o,
                        displayNameTrailing: p
                            ? null
                            : (0, l.jsx)(oC.A, { userId: n.id, isVisible: a, onOpenProfile: o }),
                        pronouns: i?.pronouns,
                        trailing: (0, l.jsx)(ay.A, { displayProfile: i, themeType: aP.d.SIDEBAR }),
                    }),
                    (0, l.jsx)(og.A, { user: n, onOpenProfile: (e) => o?.({ tabSection: e }) }),
                ],
            }),
            d === ec.eA$.PENDING_INCOMING &&
                (0, l.jsx)(aS.A.Overlay, {
                    children: (0, l.jsx)(om.A, { user: n, channelId: s.id, applicationId: c }),
                }),
            u.map((e) =>
                (0, l.jsx)(
                    aS.A.Overlay,
                    {
                        children: (0, l.jsx)(om.A, {
                            user: n,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: s.id,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, l.jsx)(oI.A, { user: n }),
            i?.private &&
                (0, l.jsx)(aS.A.Overlay, { children: (0, l.jsx)(of.A, { username: ah.Ay.getName(null, s.id, n) }) }),
            n.isProvisional &&
                (0, l.jsx)(aS.A.Overlay, {
                    className: aw.Lw,
                    children: (0, l.jsx)(a_.A, {
                        heading: q.intl.string(q.t.Iyka0U),
                        headingIcon: a2.CircleErrorIcon,
                        headingColor: "text-strong",
                        children: (0, l.jsx)(oa.T, { userId: n.id }),
                    }),
                }),
            (0, l.jsx)(aR.A, {
                userId: n.id,
                userBio: i?.bio,
                hidePersonalInformation: p,
                isHoveringOrFocusing: a,
                animateOnHoverOrFocusOnly: !0,
                hideRestrictedProfile: !0,
            }),
            (0, l.jsx)(a_.A, {
                heading: n.bot ? q.intl.string(q.t["A//N4k"]) : q.intl.string(q.t.a6XYD9),
                headingColor: "text-strong",
                children: (0, l.jsx)(aj.A, { userId: n.id }),
            }),
            (0, l.jsxs)("div", {
                className: aw.kR,
                children: [
                    (0, l.jsx)(oy.A, {
                        user: n,
                        onOpenProfile: o,
                        includeWishlist: !1,
                        exposureLocation: "UserProfileSidebar",
                    }),
                    g && (0, l.jsx)(oE.A, { user: n, widgets: i?.widgets, onOpenUserProfileModal: o }),
                    (0, l.jsx)(ox.A, { user: n, currentUser: t, onOpenUserProfileModal: o }),
                    m?.popularApplicationCommandIds != null &&
                        (0, l.jsx)(oh.A, {
                            applicationId: m.id,
                            commandIds: m.popularApplicationCommandIds,
                            channel: s,
                        }),
                    h.length > 0 &&
                        (0, l.jsx)(a_.A, {
                            heading: q.intl.string(q.t["Uv/eTx"]),
                            headingColor: "text-strong",
                            children: (0, l.jsx)(op.A, { applicationIds: h }),
                        }),
                    (0, l.jsx)(o4, {
                        profileOwner: n,
                        unownedWishlistItems: E,
                        wishlistId: f,
                        isLoading: x,
                        onClick: () => {
                            o?.({ tabSection: aO.RP.WISHLIST });
                        },
                        canSeeWishlist: null != I,
                    }),
                    s.isDM() && (0, l.jsx)(or, { targetUserId: n.id }),
                ],
            }),
        ],
    });
}
function de(e) {
    let { user: n, currentUser: t, channel: i } = e,
        s = __OVERLAY__,
        o = (0, rk.Ay)(n.id),
        d = (0, am.Ay)(),
        c = r.useRef(void 0),
        u = r.useRef(void 0);
    u.current !== n.id && ((u.current = n.id), (c.current = Date.now()));
    let { analyticsLocations: h } = (0, k.Ay)(D.A.USER_PROFILE_SIDEBAR),
        A = (0, aE.pb)({ layout: "SIDEBAR", userId: n.id, channelId: i.id });
    (0, ax.A)(h, o, aO.R7.SIDEBAR);
    let p = r.useRef(null),
        { isHoveringOrFocusing: m, isHovering: g } = (0, aI.A)(p),
        f = (0, aK.fC)(),
        I = (0, au.A)(o?.profileFrame?.skuId);
    (0, aX.A)({ skuId: o?.profileFrame?.skuId, openedAt: c.current, context: A, analyticsLocations: h });
    let x = (0, az.z)({ opacity: +(null != f.interactionType), config: { duration: 150 } });
    function E(e) {
        (0, n6.openUserProfileModal)({ sourceAnalyticsLocations: h, hideRestrictedProfile: !0, ...A, ...e });
    }
    return (0, l.jsx)(k.f5, {
        value: h,
        children: (0, l.jsx)(aE.of, {
            value: A,
            openedAt: c.current,
            fetchStartedAt: o?.fetchStartedAt,
            fetchEndedAt: o?.fetchEndedAt,
            isLoaded: o?.isLoaded,
            children: (0, l.jsx)(aK.Hl, {
                value: f,
                children: (0, l.jsxs)(aS.A, {
                    ref: p,
                    user: n,
                    displayProfile: o,
                    themeType: aP.d.SIDEBAR,
                    themeOverride: d,
                    profileFrameSkuIdOverride: o?.profileFrame?.skuId,
                    className: a()(ak.BK, "user-profile-sidebar-redesign"),
                    isPrivate: o?.private === !0,
                    children: [
                        o?.private === !0 && (0, l.jsx)(aQ.A, {}),
                        null != f.interactionType && (0, l.jsx)(aY.animated.div, { style: x, className: ak.tB }),
                        (0, l.jsxs)(iT.d_, {
                            className: ak.BE,
                            children: [
                                (0, l.jsxs)(aN.A, {
                                    children: [
                                        (0, l.jsx)(aZ.A, { user: n }),
                                        n.bot ? (0, l.jsx)(aJ.$, { user: n }) : (0, l.jsx)(a0.yo, { user: n }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: ak.wx,
                                    children: [
                                        (0, l.jsx)(ab.A, {
                                            user: n,
                                            displayProfile: o,
                                            themeType: aP.d.SIDEBAR,
                                            specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                            animateOnHoverOrFocusOnly: !m,
                                            className: ak.vK,
                                        }),
                                        (0, l.jsx)(a$.A, { className: ak.oR }),
                                        (0, l.jsx)(aC.A, {
                                            user: n,
                                            displayProfile: o,
                                            channelId: i.id,
                                            avatarSize: aD.T[aP.d.SIDEBAR].avatarSize,
                                            onOpenProfile: s ? void 0 : E,
                                        }),
                                        (0, l.jsx)(a1.A, {
                                            user: n,
                                            channelId: i.id,
                                            themeType: aP.d.SIDEBAR,
                                            disableToolbar: n.bot,
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(o5, {
                                    user: n,
                                    currentUser: t,
                                    displayProfile: o,
                                    channel: i,
                                    isHoveringOrFocusing: null == f.interactionType && m,
                                    onOpenProfile: s ? void 0 : E,
                                }),
                            ],
                        }),
                        !s && (0, l.jsx)(aM, { context: A, analyticsLocations: h, handleOpenProfile: E }),
                        o?.profileEffect != null && (0, l.jsx)(af.A, { skuId: o?.profileEffect?.skuId, isHovering: g }),
                        null != I && (0, l.jsx)(aq.A, { frame: I, fadeIn: !1 }),
                    ],
                }),
            }),
        }),
    });
}
var dn = t(901600);
function dt(e) {
    let { channel: n } = e,
        [t] = n.recipients,
        i = (0, A.bG)([et.default], () => et.default.getUser(t)),
        s = (0, A.bG)([et.default], () => et.default.getCurrentUser()),
        a = rw(),
        [o, d] = (0, aA.A)(t),
        [c, u] = r.useState(!1),
        h = (0, rk.Ay)(t),
        p = h?.profileFrame?.skuId,
        m = (0, au.A)(p),
        g = (0, A.bG)([ac.A], () => ac.A.getProductFetch(p));
    if (
        (r.useEffect(() => {
            let e = {
                type: "sidebar",
                withMutualFriendsCount: i?.bot !== !0,
                withMutualFriends: i?.bot !== !0,
                withMutualGuilds: !0,
                channelId: n.id,
            };
            null != i ? (0, aa.yO)((0, ap.A)(i, e)) : (0, aa.yO)((0, ap.A)(t, void 0, e));
        }, [i, t, n.id]),
        null == i ||
            null == s ||
            !a ||
            (!c && h?.isLoaded !== !0) ||
            (!c && null != p && p !== m?.skuId && g?.state !== "success" && g?.state !== "error"))
    )
        return null;
    c || u(!0);
    let f = `user-profile-sidebar-heading-${i.id}`,
        I = ah.Ay.getName(null, n.id, i);
    return (0, l.jsx)("aside", {
        "aria-labelledby": f,
        className: dn.H,
        children: (0, l.jsx)(ao.F, {
            component: (0, l.jsx)(ad.A, {
                children: (0, l.jsx)(ao.H, { id: f, children: q.intl.format(q.t.KRe1Fk, { name: I }) }),
            }),
            children:
                null == i || null == s
                    ? null
                    : o
                      ? (0, l.jsx)(aW, { user: i, currentUser: s, onHide: d, ...e })
                      : i.isNonUserBot()
                        ? (0, l.jsx)(aG, { user: i, currentUser: s, ...e })
                        : (0, l.jsx)(de, { user: i, currentUser: s, ...e }),
        }),
    });
}
var di = t(235761),
    dl = t(926995),
    dr = t(506164),
    ds = t(522556);
function da(e) {
    let { guild: n, channel: t, className: i } = e,
        r = (0, di.af)(n, (0, dl.Mn)(t));
    return null == r
        ? (0, l.jsx)(ds.A, { guild: n, channelId: t.id, className: i })
        : (0, l.jsx)(ds.k, {
              className: i,
              children: (0, l.jsx)(dr.A, {
                  ...r,
                  guildId: n?.id,
                  channelId: t.id,
                  "data-testid": `age-gate-${r.modalType}`,
              }),
          });
}
var dd = t(225315),
    dc = t(684407),
    du = t(95701),
    dh = t(919638),
    dA = t(495867),
    dp = t(812771),
    dm = t(350835),
    dg = t(506309),
    df = t(598748),
    dI = t(681154),
    dx = t(975460),
    dE = t(587895),
    dC = t(429913),
    dy = t(201718),
    db = t(339580),
    dj = t(633075),
    d_ = t(917445),
    dS = t(382483),
    dv = t(385113);
let dT = r.createContext({ markAsVisible: () => {}, useInjectEntriesWithPreviewData: (e) => e });
function dN(e) {
    let [n, t] = r.useState(new Set()),
        i = r.useCallback((e) => {
            t((n) => (n.has(e) ? n : new Set(n).add(e)));
        }, []),
        s = r.useMemo(
            () => ({
                markAsVisible: i,
                useInjectEntriesWithPreviewData: (e) =>
                    (function (e, n) {
                        let t,
                            i,
                            l,
                            s,
                            a,
                            o,
                            d,
                            c,
                            u,
                            h,
                            p,
                            m,
                            g,
                            f,
                            I,
                            x,
                            { appsWithConfigs: E, isLoadingConfigs: C } =
                                ((t = n7.Q_.useSetting()),
                                r.useEffect(() => {
                                    (0, dS.Wq)().catch(() => {});
                                }, []),
                                r.useEffect(() => {
                                    t && (0, dS.i$)().catch(() => {});
                                }, [t]),
                                (i = (0, A.bG)([dv.A], () => dv.A.getFeaturedFetchState())),
                                (l = (0, A.bG)([dv.A], () => dv.A.getDeveloperFetchState())),
                                (s = (0, A.yK)([dv.A], () => dv.A.getFeaturedApplicationIds())),
                                (a = (0, A.yK)([dv.A], () => dv.A.getDeveloperApplicationIds())),
                                {
                                    appsWithConfigs: r.useMemo(() => new Set([...s, ...a]), [s, a]),
                                    isLoadingConfigs:
                                        i === dv.e.NOT_FETCHED ||
                                        i === dv.e.FETCHING ||
                                        (t && (l === dv.e.NOT_FETCHED || l === dv.e.FETCHING)),
                                }),
                            {
                                widgetApps: y,
                                userIdsWhoMightHaveWidgetData: b,
                                isFetchingApplications: j,
                            } = ((o = r.useMemo(
                                () =>
                                    e
                                        ?.filter((e) => e.content_type === dI.ContentInventoryEntryType.PLAYED_GAME)
                                        .filter((e) => n.has(e.id)) ?? [],
                                [e, n],
                            )),
                            (d = r.useMemo(() => [...new Set(o.map((e) => e.extra.application_id))], [o])),
                            (c = (0, A.bG)(
                                [dE.A],
                                () =>
                                    d.length > 0 &&
                                    d.some(
                                        (e) =>
                                            dE.A.isFetchingApplication(e) ||
                                            (null == dE.A.getApplication(e) && !dE.A.didFetchingApplicationFail(e)),
                                    ),
                            )),
                            (u = (0, dC.A)(d)),
                            (h = r.useMemo(
                                () =>
                                    Object.fromEntries(
                                        u
                                            .filter(sr.Vq)
                                            .map((e) => [e.id, (0, dx.t)(e)])
                                            .filter(sr.QE)
                                            .filter((e) => {
                                                let [n, t] = e;
                                                return E.has(t.id);
                                            }),
                                    ),
                                [E, u],
                            )),
                            (p = r.useMemo(
                                () => [
                                    ...new Set(o.filter((e) => e.extra.application_id in h).map((e) => e.author_id)),
                                ],
                                [o, h],
                            )),
                            { widgetApps: h, userIdsWhoMightHaveWidgetData: p, isFetchingApplications: c }),
                            { identitiesByUserId: _, isLoadingIdentities: S } =
                                ((m = (0, A.cf)([db.A], () =>
                                    Object.fromEntries(b.map((e) => [e, db.A.getUserIdentities(e)]).filter(sr.QE)),
                                )),
                                (g = (0, A.bG)([db.A], () =>
                                    b.some((e) => db.A.getFetchState(e) === db.e.NOT_FETCHED || db.A.isFetchingUser(e)),
                                )),
                                r.useEffect(() => {
                                    b.length > 0 && dy.P.fetchMany(...b.map((e) => [e]));
                                }, [b]),
                                { identitiesByUserId: m, isLoadingIdentities: g }),
                            { profilesByUserId: v, isLoadingProfiles: T } =
                                ((f = (0, A.cf)([ou.A], () =>
                                    Object.fromEntries(b.map((e) => [e, ou.A.getUserProfile(e) ?? null]).filter(sr.QE)),
                                )),
                                (I = (0, A.yK)([ou.A], () =>
                                    b.filter((e) => null == ou.A.getUserProfile(e) && !ou.A.isFetchingProfile(e)),
                                )),
                                (x = (0, A.bG)([ou.A], () => b.some((e) => ou.A.isFetchingProfile(e)))),
                                r.useEffect(() => {
                                    for (let e of I) (0, d_.A)(e);
                                }, [I]),
                                { profilesByUserId: f, isLoadingProfiles: I.length > 0 || x }),
                            N = (0, A.cf)(
                                [dv.A],
                                () => Object.fromEntries([...E].map((e) => [e, dv.A.getConfig(e)]).filter(sr.QE)),
                                [E],
                            ),
                            R = C || j || S || T,
                            L = r.useMemo(() => {
                                if (!R && void 0 !== e)
                                    return e.map((e) => {
                                        if (e.content_type !== dI.ContentInventoryEntryType.PLAYED_GAME) return e;
                                        let n = y[e.extra.application_id] ?? null;
                                        if (null == n) return e;
                                        let t = N[n.id] ?? null;
                                        if (null == t || null == t.surfaces[df.m.ACTIVITY_ACCESSORY]) return e;
                                        let i = _[e.author_id]?.find((e) => e.application_id === n.id) ?? null;
                                        if (i?.profile == null) return e;
                                        let l = v[e.author_id]?.widgets?.some((e) => (0, dj.E)(e, n.id)) ?? !1;
                                        return {
                                            ...e,
                                            applicationWidgetPreview: { widgetApplicationId: n.id, hasWidget: l },
                                        };
                                    });
                            }, [R, e, y, N, _, v]),
                            [M, O] = r.useState(L);
                        return (
                            r.useEffect(() => {
                                R || O(L);
                            }, [R, L]),
                            M
                        );
                    })(e, n),
            }),
            [i, n],
        );
    return (0, l.jsx)(dT.Provider, { value: s, children: e.children });
}
var dR = t(900797),
    dL = t(847374),
    dM = t(320448),
    dO = t(890856),
    dP = t(396696),
    dD = t(435738),
    dk = t(38055);
let dw = "content-inventory-feed",
    dG = `${dw}-settings`,
    dU = `${dw}-toggle`;
var dF = t(569709);
function dH(e) {
    return !e.currentTarget.contains(e.target);
}
let dV = r.memo(function (e) {
        let n,
            { title: i, onToggleExpand: s, expanded: o, expandedCount: d } = e,
            u = (0, A.bG)([dD.A], () => dD.A.hidden),
            h = (0, c.omit)((0, j.rm)(dG), ["role", "tabIndex"]),
            p = (0, c.omit)((0, j.rm)(dU), ["role", "tabIndex"]),
            m = u || d > 3,
            g = r.useCallback((e) => {
                dH(e) ||
                    (0, b.L3)(e, async () => {
                        let { MemberListContentSettingsMenu: e } = await Promise.resolve().then(t.bind(t, 38055));
                        return () => (0, l.jsx)(e, { closePopout: b.Z_ });
                    });
            }, []),
            f = r.useCallback(
                (e) => {
                    if (!dH(e)) return u ? (0, dP.Il)() : s();
                },
                [u, s],
            ),
            I = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("span", { children: [i, " \u2014 ", d] }),
                    (0, l.jsx)(dk.A, { ...h }),
                    (0, l.jsx)("span", { className: dF.AN }),
                    m
                        ? ((n = u
                              ? (0, l.jsx)(dR.ChevronSmallUpIcon, { className: dF.wT })
                              : o
                                ? (0, l.jsx)(dL.ChevronSmallDownIcon, { className: dF.wT })
                                : (0, l.jsx)(dM.ChevronSmallRightIcon, { className: dF.wT })),
                          (0, l.jsx)("span", { className: dF.wT, children: n }))
                        : null,
                ],
            });
        return (0, l.jsx)(G.A, {
            className: eh.lL,
            children: m
                ? (0, l.jsx)(dO.s, {
                      ...p,
                      className: a()(dF.N1, { [dF.jJ]: m }),
                      "aria-label": q.intl.formatToPlainString(q.t.Uaqbke, { title: i, count: d }),
                      "aria-expanded": !u && o,
                      onClick: f,
                      onContextMenu: g,
                      children: I,
                  })
                : (0, l.jsx)("div", { className: dF.N1, onContextMenu: g, children: I }),
        });
    }),
    dB = function () {
        return null;
    };
var dW = t(963307),
    dY = t(424994);
let dz = el.default.track;
function dX(e, n) {
    dz(ec.HAw.RANKING_ITEM_INTERACTED_MUST_BE_SAMPLED, {
        request_id: n.requestId,
        item_id: n.entry.id,
        surface_type: dY.UG.GUILD_MEMBER_LIST,
        channel_id: n.channelId,
        guild_id: n.guildId,
        interaction_type: e,
        destination_channel_id: n.destinationChannelId,
        destination_guild_id: n.destinationGuildId,
        rich_presence_name: n.richPresenceName,
    });
}
var dq = t(468581),
    dK = t(808666),
    d$ = t(414499),
    dQ = t(55730),
    dJ = t(765379),
    dZ = t(359549),
    d0 = t(284525),
    d1 = t(212613),
    d2 = t(583846),
    d3 = t(506326),
    d6 = t(646514),
    d7 = t(342952),
    d8 = t(315710),
    d9 = t(276293),
    d4 = t(935063),
    d5 = t(778712),
    ce = t(696986),
    cn = t(97808),
    ct = t(738188),
    ci = t(31300),
    cl = t(308528),
    cr = t(401843),
    cs = t(375499),
    ca = t(429433),
    co = t(324688);
let cd = (0, du.createChannelRecord)({ id: "1", type: ec.rbe.DM });
function cc(e) {
    let {
            placeholder: n,
            onEnter: t,
            setEditorRef: i,
            showEmojiButton: s = !1,
            renderAttachButton: o,
            autoFocus: d = !0,
            onFocus: c,
            channel: u,
            className: h,
        } = e,
        [A, p] = r.useState(""),
        [m, g] = r.useState((0, sT.x7)("")),
        f = tG.oU.ATOMIC_REACTOR_REPLY_INPUT,
        I = r.useRef(null);
    return (0, l.jsx)(sN.Ay, {
        ref: I,
        placeholder: n,
        editorClassName: h,
        className: a()(co.N8, h),
        showRemainingCharsAfterCount: -1,
        allowNewLines: !1,
        maxCharacterCount: 200,
        channel: u ?? cd,
        onChange: (e, n, t) => {
            (p(n), g(t));
        },
        type: s ? { ...f, emojis: { button: !0 } } : f,
        textValue: A,
        richValue: m,
        onSubmit: (e) => {
            let { value: n } = e;
            return n.length > 200
                ? Promise.resolve({ shouldClear: !1, shouldRefocus: !0 })
                : (t(n), p(""), g((0, sT.x7)("")), Promise.resolve({ shouldClear: !0, shouldRefocus: !1 }));
        },
        setEditorRef: i,
        focused: d,
        onFocus: c,
        disableThemedBackground: !0,
        emojiPickerCloseOnModalOuterClick: !0,
        disabled: !1,
        autoCompletePosition: (function () {
            if (null == I.current) return "top";
            let e = I.current.getBoundingClientRect(),
                n = window.innerHeight;
            return e.top < n / 2 ? "bottom" : "top";
        })(),
        renderAttachButton: o,
    });
}
function cu(e) {
    var n;
    let { onSelectEmoji: t, onClick: i } = e,
        s = (0, am.Ay)(),
        [a, o] = r.useState(!1),
        d = r.useRef(null),
        c = r.useRef(null);
    return (
        (n = () => o(!1)),
        r.useEffect(() => {
            function e(e) {
                "Escape" === e.key && n();
            }
            function t(e) {
                null != e.target && (d?.current?.contains(e?.target) || n());
            }
            return (
                document.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (document.removeEventListener("keydown", e), document.removeEventListener("mousedown", t));
                }
            );
        }, [n, d]),
        (0, l.jsx)(nF.Y, {
            targetElementRef: c,
            align: "right",
            position: "top",
            shouldShow: a,
            disablePointerEvents: !1,
            renderPopout: () =>
                (0, l.jsx)(x.N, {
                    theme: s,
                    children: (e) =>
                        (0, l.jsx)("div", {
                            className: e,
                            ref: d,
                            children: (0, l.jsx)(ca.C, {
                                messageId: "",
                                channel: cd,
                                closePopout: () => {
                                    o(!1);
                                },
                                onSelectEmoji: (e) => {
                                    let { emoji: n, willClose: i, isBurst: l } = e;
                                    null != n && (t({ emoji: n, willClose: i, isBurst: l }), o(!1));
                                },
                            }),
                        }),
                }),
            children: () =>
                (0, l.jsx)(eN.m, {
                    text: q.intl.string(q.t.lfIHs4),
                    children: (0, l.jsx)("div", {
                        ref: c,
                        className: co.mJ,
                        children: (0, l.jsx)(cs.A, {
                            active: !1,
                            tabIndex: 0,
                            onClick: () => {
                                (i?.(), o(!0));
                            },
                        }),
                    }),
                }),
        })
    );
}
var ch = t(402216),
    cA = t(822123),
    cp = t(409626),
    cm = t(692969),
    cg = t(711589),
    cf = t(59127),
    cI = t(832163),
    cx = t(533562),
    cE = t(805901),
    cC = t(565645);
t(577383);
var cy = t(7584);
(t(850992), t(690521));
var cb = t(806931),
    cj = t(307731),
    c_ = t(866780);
function cS(e) {
    let { emoji: n, isDisabled: t = !1, onClick: i, className: s } = e,
        o = r.useRef(null),
        d = (0, aI.M)(o);
    return (0, l.jsx)("span", {
        ref: o,
        children: (0, l.jsx)(il.D, {
            onClick: i,
            focusProps: { enabled: !t },
            children: (0, l.jsx)(cE.c, {
                config: cs.B,
                from: { value: 0 },
                to: { value: +!!d },
                children: (e) => {
                    let { value: i } = e;
                    return (0, l.jsx)(aY.animated.div, {
                        style: { transform: i.to([0, 1], [1, 1.14]).to((e) => `scale(${e})`) },
                        children: (0, l.jsx)(cC.A, {
                            className: a()(c_.Zg, s, { [c_.c4]: t }),
                            emojiId: n.id,
                            emojiName: n?.surrogates,
                            animated: n.animated,
                        }),
                    });
                },
            }),
        }),
    });
}
(cj.EmojiIntention.CHAT,
    [
        cy.Ay.getByName("thumbsup"),
        cy.Ay.getByName("eyes"),
        cy.Ay.getByName("laughing"),
        cy.Ay.getByName("watermelon"),
        cy.Ay.getByName("fork_and_knife"),
        cy.Ay.getByName("yum"),
    ].filter(sr.Vq));
var cv = t(636585),
    cT = t(543465),
    cN = t(607567),
    cR = t(325158),
    cL = t(20805),
    cM = t(22869),
    cO = t(623671),
    cP = t(428249),
    cD = t(327098),
    ck = t(576757),
    cw = t(202195),
    cG = t(823545),
    cU = t(345394);
let cF = function (e) {
    let { children: n } = e,
        [t, i] = (0, a7.kn)([p.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP]),
        [s, a] = r.useState(!1),
        o = r.useRef(null);
    r.useEffect(() => {
        let e = setTimeout(() => {
            a(!0);
        }, 300);
        return () => clearTimeout(e);
    }, []);
    let d = r.useCallback(() => {
        i(rg.i.USER_DISMISS);
    }, [i]);
    return t !== p.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP
        ? n
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { ref: o, children: n }),
                  (0, l.jsx)(l4.A, {
                      targetElementRef: o,
                      shouldShow: s,
                      onRequestClose: d,
                      position: "left",
                      title: q.intl.string(q.t.V5y3qZ),
                      body: q.intl.string(q.t.eSDHDk),
                      graphic: { type: "image", src: cU.A },
                  }),
              ],
          });
};
var cH = t(315246),
    cV = t(866323),
    cB = t(994484);
let cW = (e) => {
    let { shown: n, sent: t, className: i } = e,
        r = (0, A.bG)([P.Ay], () => P.Ay.useReducedMotion),
        s = (0, cV.p)(
            n,
            {
                from: { transform: r ? "translateY(0)" : "translateY(16px)", opacity: 0 },
                enter: { transform: "translateY(0)", opacity: 1 },
                leave: { transform: r ? "translateY(0)" : "translateY(16px)", opacity: 0 },
                config: { mass: 1, tension: 500, friction: 18, clamp: !0 },
                delay: 200,
            },
            "animate-always",
        );
    return (0, l.jsx)(l.Fragment, {
        children: s(
            (e, n) =>
                n &&
                (0, l.jsx)(aY.animated.div, {
                    className: i,
                    style: e,
                    children: t
                        ? (0, l.jsx)(cB.y, { text: q.intl.string(q.t.fjcCk5), variant: "success" })
                        : (0, l.jsx)(cB.y, { text: q.intl.string(q.t["5z/hlE"]) }),
                }),
        ),
    });
};
var cY = t(381941),
    cz = t(231188);
let cX = (0, tJ.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(419121),
                t.e(489020),
                t.e(919789),
                t.e(669130),
                t.e(735042),
                t.e(802890),
                t.e(574858),
                t.e(74886),
                t.e(143882),
                t.e(656997),
                t.e(101105),
                t.e(263406),
                t.e(1955),
                t.e(341161),
                t.e(410526),
                t.e(202985),
                t.e(603619),
                t.e(175927),
                t.e(470126),
                t.e(227853),
                t.e(286615),
                t.e(311541),
                t.e(795854),
                t.e(870088),
                t.e(118995),
                t.e(571163),
                t.e(586662),
                t.e(831377),
                t.e(709976),
                t.e(672224),
                t.e(953343),
                t.e(279774),
                t.e(763945),
                t.e(261204),
                t.e(686731),
                t.e(807432),
                t.e(873532),
                t.e(590088),
                t.e(807003),
                t.e(46083),
                t.e(889957),
                t.e(244289),
                t.e(906470),
                t.e(736663),
                t.e(361243),
                t.e(82937),
                t.e(987221),
                t.e(157064),
                t.e(156957),
                t.e(918786),
                t.e(701335),
                t.e(257935),
                t.e(724086),
                t.e(358937),
                t.e(448738),
                t.e(206189),
                t.e(804439),
                t.e(795345),
                t.e(894292),
                t.e(153302),
                t.e(88683),
                t.e(239204),
                t.e(923981),
                t.e(619747),
                t.e(972281),
                t.e(307107),
                t.e(896622),
                t.e(466592),
                t.e(73946),
                t.e(228271),
                t.e(130708),
                t.e(847445),
                t.e(547510),
                t.e(966366),
                t.e(983513),
                t.e(76928),
                t.e(699250),
                t.e(528311),
                t.e(156422),
                t.e(665509),
                t.e(70379),
                t.e(417333),
                t.e(513677),
                t.e(863232),
                t.e(332447),
                t.e(11301),
                t.e(959880),
                t.e(77333),
                t.e(850947),
                t.e(910471),
                t.e(813451),
                t.e(430858),
                t.e(364827),
                t.e(16034),
                t.e(942374),
                t.e(827789),
                t.e(960235),
                t.e(486137),
                t.e(646284),
                t.e(733115),
                t.e(80421),
                t.e(206027),
                t.e(393471),
                t.e(637492),
                t.e(198329),
                t.e(752278),
                t.e(678157),
                t.e(755936),
                t.e(147662),
                t.e(990067),
                t.e(385154),
                t.e(130795),
                t.e(313537),
                t.e(397270),
                t.e(406222),
                t.e(761597),
                t.e(373122),
                t.e(221856),
                t.e(686367),
                t.e(971508),
                t.e(397451),
                t.e(920913),
                t.e(274501),
                t.e(965152),
                t.e(692990),
                t.e(305834),
                t.e(745959),
                t.e(858529),
                t.e(599411),
                t.e(481987),
                t.e(595653),
                t.e(958038),
                t.e(719466),
                t.e(832728),
                t.e(406174),
                t.e(27355),
                t.e(282833),
                t.e(77473),
                t.e(547801),
                t.e(538513),
                t.e(677420),
                t.e(186212),
                t.e(325047),
                t.e(919726),
                t.e(415545),
                t.e(374758),
                t.e(144179),
                t.e(401980),
                t.e(946430),
                t.e(949013),
                t.e(309763),
                t.e(820667),
            ]).then(t.bind(t, 128790)),
        webpackId: 128790,
    }),
    cq = r.createContext(void 0);
function cK(e) {
    let { children: n } = e,
        t = r.useRef(null),
        i = r.useId();
    return (
        (0, d8.tj)(t),
        (0, l.jsx)(cq.Provider, {
            value: i,
            children: (0, l.jsx)("div", {
                ref: t,
                className: cz.SW,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": i,
                tabIndex: -1,
                children: n,
            }),
        })
    );
}
function c$(e) {
    let { children: n, backgroundImgSrc: t, className: i, style: r = {} } = e,
        { primaryColor: s, secondaryColor: o } = (0, cG.A)(t);
    return (
        null != t && (r.background = `linear-gradient(45deg, ${s}, ${o})`),
        (0, l.jsx)(x.N, {
            theme: ec.NJ8.DARK,
            disableAdaptiveTheme: !0,
            children: (e) => (0, l.jsx)("div", { className: a()(cz.ZK, e, i), style: r, children: n }),
        })
    );
}
function cQ(e) {
    let { children: n } = e;
    return (0, l.jsx)("div", { className: cz.$m, children: n });
}
function cJ(e) {
    var n;
    let t,
        i,
        s,
        a,
        { channel: o, user: c, onReaction: u, entry: h, buttons: m = [], header: g, onVoiceChannelPreview: f } = e,
        [x, E] = r.useState(!1),
        [y, b] = r.useState(null),
        j = (0, A.bG)(
            [rM.A],
            () => null != o && ec.kvI.CONTENT_ENTRY_EMBEDS.has(o.type) && rM.A.can(ec.xBc.SEND_MESSAGES, o),
        ),
        [_, S] = r.useState(!1),
        [T, N] = r.useState(!1),
        { voiceBar: R, joinVoiceButton: L } = (function (e) {
            let { channel: n, entry: t, onVoiceChannelPreview: i } = e,
                { streamPreviewUrl: s, channel: a } = (0, cw.A)(t),
                o = (0, tF.Ay)(a),
                { needSubscriptionToAccess: d } = (0, l_.A)(n?.id),
                c = (0, A.bG)([iA.A], () => (null != a ? iA.A.getGuild(a.guild_id) : void 0)),
                u = (0, A.yK)([cN.Ay], () => (null != a ? cN.Ay.getVoiceStatesForChannel(a) : []), [a]),
                h = (0, A.bG)([rp.A], () => rp.A.isInChannel(a?.id)),
                p = r.useMemo(() => {
                    for (let e of u) {
                        let n = eU.A.getDMFromUserId(e.user.id),
                            t = null != n && cT.Ay.isChannelMuted(null, n),
                            i = rA.A.isBlockedOrIgnored(e.user.id);
                        if (t || i) return !0;
                    }
                    return !1;
                }, [u]);
            if (null == a || null == c) return { voiceBar: void 0, joinVoiceButton: void 0 };
            let m = null != s;
            function g(e) {
                let { children: n, text: t, hasRestrictedOrMutedVCParticipant: i } = e,
                    r = i
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(ct.WarningIcon, {
                                      size: "custom",
                                      width: 13,
                                      height: 13,
                                      className: cz.vb,
                                  }),
                                  q.intl.string(q.t.d6DpXI),
                              ],
                          })
                        : t;
                return (0, l.jsx)(
                    eN.m,
                    {
                        "aria-label": i ? q.intl.string(q.t.d6DpXI) : (t ?? !1),
                        __unsupportedReactNodeAsText: r,
                        shouldShow: !0,
                        children: n,
                    },
                    "voice-preview",
                );
            }
            return {
                voiceBar: (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsxs)("div", {
                            className: cz.kP,
                            children: [
                                (0, l.jsx)(g, {
                                    text: q.intl.string(q.t.WIVYqJ),
                                    hasRestrictedOrMutedVCParticipant: p,
                                    children: (0, l.jsxs)(il.D, {
                                        "aria-label": q.intl.string(q.t.WIVYqJ),
                                        onClick: function () {
                                            null != a && (C.A.updateChatOpen(a.id, !0), (0, i3.iN)(a.id), i?.(a));
                                        },
                                        className: cz.I3,
                                        children: [
                                            (0, l.jsx)(id.Ay, {
                                                guild: c,
                                                size: id.Ay.Sizes.SMOL,
                                                className: cz.O9,
                                                active: !0,
                                            }),
                                            (0, l.jsx)(dM.ChevronSmallRightIcon, {
                                                size: "xxs",
                                                color: d6.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(nE.VoiceNormalIcon, {
                                                size: "xs",
                                                color: d6.A.colors.TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(v.E, {
                                                variant: "body-sm/medium",
                                                color: "text-default",
                                                className: cz.NR,
                                                children: o,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, l.jsx)(cv.A, {
                                    guildId: c.id,
                                    users: u,
                                    max: 3,
                                    renderUser: (e, n) =>
                                        (0, l.jsx)(cn.eu, {
                                            src: e.user.getAvatarURL(c.id, 16),
                                            size: d5._3.SIZE_16,
                                            "aria-label": "avatar",
                                            className: n,
                                        }),
                                    renderMoreUsers: (e) =>
                                        (0, l.jsx)("div", {
                                            className: cz.V9,
                                            children: (0, l.jsx)(v.E, {
                                                variant: "footnote/semibold",
                                                color: "text-default",
                                                children: e,
                                            }),
                                        }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(ce.h, { size: 16 }),
                    ],
                }),
                joinVoiceButton: h
                    ? null
                    : (0, l.jsx)(g, {
                          hasRestrictedOrMutedVCParticipant: p,
                          children: (0, l.jsx)(I.$, {
                              onClick: function () {
                                  null != a &&
                                      rR.A.handleVoiceConnect({
                                          channel: a,
                                          connected: h,
                                          needSubscriptionToAccess: d,
                                          routeDirectlyToChannel: !0,
                                      });
                              },
                              fullWidth: !0,
                              text: m ? q.intl.string(q.t.I6JG46) : q.intl.string(q.t.VJlc0S),
                              icon: m ? ci.ScreenIcon : nE.VoiceNormalIcon,
                              variant: "active",
                              size: "md",
                          }),
                      }),
            };
        })({ channel: o, entry: h, onVoiceChannelPreview: f }),
        { embeddedActivity: M } = (0, cD.A)(h),
        O =
            ((n = M),
            (t = (0, A.bG)([iA.A], () => iA.A.getGuild((0, ev.D)(n?.location)))),
            (i = (0, A.bG)([eU.A], () => eU.A.getChannel((0, ev.H)(n?.location)))),
            (s = (0, A.yK)([et.default], () => n?.participants?.map((e) => et.default.getUser(e.userId)) ?? [])),
            (a = (0, tF.Ay)(i)),
            null != n && null != t && null != i && du.k3.has(i.type)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: cz.kP,
                              children: [
                                  (0, l.jsxs)(il.D, {
                                      "aria-label": q.intl.string(q.t["W/A4Qp"]),
                                      onClick: () => (0, i3.iN)(i.id),
                                      className: cz.I3,
                                      children: [
                                          (0, l.jsx)(id.Ay, {
                                              guild: t,
                                              size: id.Ay.Sizes.SMOL,
                                              className: cz.O9,
                                              active: !0,
                                          }),
                                          (0, l.jsx)(dM.ChevronSmallRightIcon, {
                                              size: "xxs",
                                              color: d6.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                          }),
                                          (0, l.jsx)(d9.TextIcon, { size: "xs", color: d6.A.colors.TEXT_DEFAULT }),
                                          (0, l.jsx)(v.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              className: cz.NR,
                                              children: a,
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(cv.A, {
                                      guildId: t.id,
                                      users: s,
                                      max: 3,
                                      renderUser: (e, n) =>
                                          (0, l.jsx)(cn.eu, {
                                              src: e.getAvatarURL(t.id, 16),
                                              size: d5._3.SIZE_16,
                                              "aria-label": "avatar",
                                              className: n,
                                          }),
                                      renderMoreUsers: (e) =>
                                          (0, l.jsx)("div", {
                                              className: cz.V9,
                                              children: (0, l.jsx)(v.E, {
                                                  variant: "footnote/semibold",
                                                  color: "text-default",
                                                  children: e,
                                              }),
                                          }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)(ce.h, { size: 16 }),
                      ],
                  })
                : null),
        P = null != L && 0 === m.length ? [L] : m,
        D = P.length > 0,
        k = P.length >= 2,
        [w, G] = r.useState(!D),
        U = ah.Ay.getName(o?.guild_id, o?.id, c),
        F = (0, tF.Ay)(o, !0),
        H =
            null != o && x
                ? q.intl.formatToPlainString(q.t["8lzR/R"], { channel: F })
                : q.intl.formatToPlainString(q.t["4c+CAx"], { channel: `@${U}` }),
        V = x ? q.intl.string(q.t.Z2CUgn) : q.intl.string(q.t.XLGiTG);
    async function B(e) {
        let n,
            { emoji: t } = e;
        if (null != t) {
            if (
                (el.default.track(ec.HAw.CONTENT_POPOUT_EMOJI_CLICKED, {
                    surface_type: dY.UG.GUILD_MEMBER_LIST,
                    channel_id: o?.id,
                    guild_id: o?.guild_id,
                }),
                (0, iP.Dr)(p.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP),
                S(!0),
                N(!1),
                x)
            )
                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"), (n = o));
            else {
                let e = await cl.default.getOrEnsurePrivateChannel(c.id);
                n = eU.A.getChannel(e) ?? null;
            }
            return (
                d()(null != n, "Send channel must be defined"),
                W({
                    reply: `:${t.name}:`,
                    sendToChannel: n,
                    onComplete: (e, n) => {
                        (N(!0),
                            setTimeout(() => {
                                (S(!1), u(e, n));
                            }, 600));
                    },
                    interactionType: dY.PA.REACTION_EMOJI_REACT_SENT,
                    requiresChannelReadiness: !1,
                })
            );
        }
    }
    async function W(e) {
        let { reply: n, sendToChannel: t, onComplete: i, interactionType: l, requiresChannelReadiness: r } = e;
        (y?.focus(),
            await (0, cP.d)({
                channel: t,
                content: n,
                entry: h,
                whenReady: r,
                doNotNotifyOnError: !1,
                location: cY.Hx.CONTENT_INVENTORY_MEMBERLIST,
            }),
            i?.(l, t));
    }
    let Y = g ?? R ?? O;
    function z() {
        (E((e) => !e), w && y?.focus());
    }
    function X(e) {
        (G(e), e && y?.focus());
    }
    return (0, l.jsxs)("div", {
        style: { pointerEvents: _ ? "none" : "all" },
        children: [
            (0, l.jsx)(cW, { sent: T, shown: _, className: cz.Jt }),
            Y ??
                (0, l.jsx)(cF, {
                    children: (0, l.jsxs)("div", {
                        className: cz.T7,
                        children: [
                            (0, l.jsx)(cZ, { channel: o, onClickSuggestion: B }),
                            (0, l.jsx)(cu, { onSelectEmoji: B }),
                        ],
                    }),
                }),
            (0, l.jsxs)("div", {
                className: w ? cz.P2 : cz.VE,
                children: [
                    (0, l.jsx)(cc, {
                        placeholder: H,
                        onEnter: async function (e) {
                            let n;
                            if (((0, iP.Dr)(p.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP), x))
                                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"),
                                    (n = o));
                            else {
                                let e = await cl.default.openPrivateChannel({ recipientIds: c.id }),
                                    t = eU.A.getChannel(e);
                                (d()(null != t, "DM channel must be defined"), (n = t));
                            }
                            let t =
                                n.type === ec.rbe.DM
                                    ? dY.PA.DM_REACTION_MESSAGE_SENT
                                    : dY.PA.CHANNEL_REACTION_MESSAGE_SENT;
                            return W({
                                reply: e,
                                sendToChannel: n,
                                interactionType: t,
                                onComplete: u,
                                requiresChannelReadiness: !0,
                            });
                        },
                        setEditorRef: (e) => b(e),
                        channel: x ? o : void 0,
                        showEmojiButton: null != Y,
                        className: cz.N8,
                        autoFocus: !1,
                        renderAttachButton: j
                            ? () =>
                                  (0, l.jsx)(eN.m, {
                                      text: V,
                                      children: (0, l.jsx)(il.D, {
                                          className: cz.wD,
                                          onClick: z,
                                          children: x
                                              ? (0, l.jsx)(d9.TextIcon, { size: "custom", width: 20, height: 20 })
                                              : (0, l.jsx)(d4.AtIcon, { size: "custom", width: 20, height: 20 }),
                                      }),
                                  })
                            : void 0,
                    }),
                    D &&
                        (0, l.jsx)(il.D, {
                            onClick: () => X(!1),
                            className: cz.i3,
                            children: (0, l.jsx)(nu.XSmallIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: d6.A.colors.ICON_STRONG,
                            }),
                        }),
                ],
            }),
            !1 === w &&
                (0, l.jsxs)("div", {
                    className: cz.fh,
                    children: [
                        !k &&
                            (0, l.jsx)(
                                I.$,
                                {
                                    fullWidth: !0,
                                    variant: "secondary",
                                    onClick: () => X(!0),
                                    size: "md",
                                    text: q.intl.string(q.t.OAJQlP),
                                },
                                "toggleMessageMode",
                            ),
                        P,
                    ],
                }),
        ],
    });
}
let cZ = (e) => {
    let { channel: n, onClickSuggestion: t } = e,
        [i, s] = r.useState(!1);
    r.useEffect(() => {
        s(!0);
    }, []);
    let a = !!P.Ay.keyboardModeEnabled && !i,
        o = (0, cA.Fj)(n?.guild_id)
            .slice(0, 5)
            .map((e) =>
                null == e.id
                    ? { emoji: e, url: e.url }
                    : { emoji: e, url: (0, tE._O)({ id: e.id, animated: e.animated, size: 58 }) },
            );
    return (0, l.jsx)(l.Fragment, {
        children: o.map((e) => {
            let { emoji: n, url: r } = e;
            return null != r
                ? (0, l.jsx)(
                      "div",
                      {
                          children: (0, l.jsx)(eN.m, {
                              asContainer: !0,
                              text: q.intl.formatToPlainString(q.t.kilW3l, { emojiName: n.name }),
                              position: "top",
                              "aria-label": q.intl.formatToPlainString(q.t.kilW3l, { emojiName: n.name }),
                              shouldShow: !a && void 0,
                              children: (0, l.jsx)(cS, {
                                  emoji: n,
                                  isDisabled: !i,
                                  onClick: () => t({ emoji: n }),
                                  className: cz.Zg,
                              }),
                          }),
                      },
                      n.name,
                  )
                : null;
        }),
    });
};
function c0(e) {
    let { channel: n, userDescription: t, entry: i, disableGameProfileLinks: r, onUserPopoutClosed: s } = e,
        o = n?.guild_id,
        { displayParticipants: d, participant1: c, participant2: u, numOtherParticipants: h } = (0, ck.A)(i, 3),
        p = (0, A.bG)([et.default], () => et.default.getUser(i.author_id)),
        { streamPreviewUrl: m } = (0, cw.A)(i),
        g = [c, u];
    return (0, l.jsxs)("div", {
        className: cz.MH,
        children: [
            (0, l.jsxs)("div", {
                className: cz.WP,
                children: [
                    (0, l.jsx)(d7.A, {
                        maxUsers: 3,
                        users: d,
                        guildId: o,
                        size: d5._3.SIZE_24,
                        hideOverflowCount: !0,
                        disableUsernameTooltip: !0,
                        onUserPopoutRequestClose: s,
                    }),
                    (0, l.jsx)(ce.h, { size: 8, horizontal: !0 }),
                    (0, l.jsx)(M.D, {
                        variant: "heading-xs/medium",
                        className: a()(cz.Xn, cz.zA),
                        children: q.intl.format(t, {
                            user0: ah.Ay.getName(o, n?.id, g[0]),
                            user1: ah.Ay.getName(o, n?.id, g[1]),
                            countOthers: h,
                            countOthersHook: (e, n) =>
                                (0, l.jsx)(
                                    v.E,
                                    { variant: "body-sm/medium", className: a()(cz.Mj, cz.nk), children: e },
                                    n,
                                ),
                            name0Hook: (e, t) =>
                                (0, l.jsx)(
                                    cM.A,
                                    {
                                        textClassName: a()(cz.Mj, cz.nk),
                                        text: e,
                                        user: g[0],
                                        channel: n,
                                        onPopoutClosed: s,
                                        enableDisplayNameStyles: !0,
                                    },
                                    t,
                                ),
                            name1Hook: (e, t) =>
                                (0, l.jsx)(
                                    cM.A,
                                    {
                                        textClassName: a()(cz.Mj, cz.nk),
                                        text: e,
                                        user: g[1],
                                        channel: n,
                                        onPopoutClosed: s,
                                        enableDisplayNameStyles: !0,
                                    },
                                    t,
                                ),
                        }),
                    }),
                ],
            }),
            null != m && (0, l.jsx)(ch.Ay, { size: ch.Ay.Sizes.SMALL }),
            null != p && (0, l.jsx)(cH.A, { user: p, channel: n, guildId: o, entry: i, disableGameProfileLinks: r }),
        ],
    });
}
function c1(e) {
    let { children: n, onClick: t } = e;
    return null == t ? n : (0, l.jsx)(il.D, { className: cz.Zw, onClick: t, children: n });
}
function c2(e) {
    let {
            title: n,
            subtitle: t,
            badges: i,
            children: s,
            onClickThumbnail: o,
            onClickTitle: d,
            onClickSubtitle: c,
            headerIcons: u,
            disableGameProfileLinks: h = !1,
            showCoverImage: p = !0,
            onUserPopoutClosed: m,
            trackRankingItemInteraction: g,
            ...f
        } = e,
        { entry: I } = f,
        x = (0, cL.zD)(I),
        E = x ? I.extra?.application_id : void 0,
        C = (0, cx.W)();
    null != C && (E = C);
    let y = (0, cm.A)(
            {
                location: "ContentPopout",
                applicationId: h ? void 0 : E,
                source: cp.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: I.author_id,
            },
            { onOpened: () => g?.(dY.PA.OPENED_GAME_PROFILE) },
        ),
        { largeImage: b, smallImage: j } = (0, cR.nO)({
            entry: I,
            showCoverImage: p,
            trackingSource: "memberlist_content_popout",
        }),
        _ = (0, A.bG)([cI.A], () => cI.A.getDetectableIdsToApplicationIds()),
        S = x ? y : void 0,
        T = r.useContext(cq);
    return (0, l.jsxs)("div", {
        className: cz.au,
        children: [
            (0, l.jsx)(c0, { disableGameProfileLinks: h, ...f, onUserPopoutClosed: m }),
            (0, l.jsxs)(c$, {
                backgroundImgSrc: b?.src,
                children: [
                    (0, l.jsxs)("div", {
                        className: cz.CG,
                        children: [
                            (0, l.jsx)("div", {
                                className: cz.Fb,
                                children: (0, l.jsx)(cO.d, {
                                    image: b,
                                    smallImage: j,
                                    aspectRatio: p ? "none" : void 0,
                                    onClick: o ?? S,
                                    size: cO.w.SIZE_72,
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: cz.iC,
                                children: [
                                    (0, l.jsx)(c1, {
                                        onClick: d ?? S,
                                        children: (0, l.jsx)(M.D, {
                                            id: T,
                                            variant: "heading-sm/medium",
                                            className: a()(cz.$2, { [cz.bC]: null != u }),
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(c1, {
                                              onClick: c ?? S,
                                              children: (0, l.jsx)(v.E, {
                                                  variant: "body-sm/normal",
                                                  className: cz.LG,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(ce.h, { size: 8 }),
                                    i,
                                ],
                            }),
                            (0, l.jsx)("div", { className: cz.hO, children: u }),
                        ],
                    }),
                    s,
                ],
            }),
            null != E && null != _[E]
                ? (0, l.jsx)(cX, {
                      className: cz.zu,
                      applicationId: E,
                      userIds: [I.author_id],
                      location: "content_popout",
                      guildId: f.channel?.guild_id,
                      channelId: f.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: oY.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
function c3(e) {
    let {
            title: n,
            subtitle: t,
            badges: i,
            children: s,
            stream: a,
            onClickThumbnail: o,
            onClickTitle: d,
            onClickSubtitle: c,
            onUserPopoutClosed: u,
            trackRankingItemInteraction: h,
            ...p
        } = e,
        { actionString: m, canWatch: g } = (0, cg.K)(a),
        { entry: f } = p,
        I = (0, cL.zD)(f),
        x = I ? f.extra?.application_id : void 0,
        E = (0, cx.W)();
    null != E && (x = E);
    let C = (0, cm.A)(
            {
                location: "ContentPopout",
                applicationId: x,
                source: cp.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: f.author_id,
            },
            { onOpened: () => h?.(dY.PA.OPENED_GAME_PROFILE) },
        ),
        y = I ? C : void 0,
        { activity: b, activityApplication: j, fallbackApplication: _ } = (0, cD.A)(f),
        { largeImage: S, smallImage: T } = (0, cR.D8)(b, j ?? _),
        { largeImage: N } = (0, cR.nO)({ entry: f, trackingSource: "memberlist_streaming_content_popout" }),
        R = (0, A.bG)([cI.A], () => cI.A.getDetectableIdsToApplicationIds()),
        L = r.useContext(cq);
    return (0, l.jsxs)("div", {
        className: cz.au,
        children: [
            (0, l.jsx)(c0, { ...p, onUserPopoutClosed: u }),
            (0, l.jsxs)(c$, {
                backgroundImgSrc: N?.src,
                className: cz.uR,
                children: [
                    (0, l.jsx)(c1, {
                        onClick: g
                            ? () => {
                                  (rt.default.selectVoiceChannel(a.channelId), (0, cr.Nl)(a));
                              }
                            : void 0,
                        children: (0, l.jsxs)("div", {
                            className: cz.nh,
                            children: [
                                (0, l.jsx)(cf.A, { className: cz.j7, stream: a }),
                                g &&
                                    (0, l.jsx)("div", {
                                        className: cz.NE,
                                        children: (0, l.jsx)(v.E, {
                                            variant: "body-md/normal",
                                            color: "text-overlay-light",
                                            children: m,
                                        }),
                                    }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: cz.$6,
                        children: [
                            null != S &&
                                (0, l.jsx)("div", {
                                    className: cz.Fb,
                                    children: (0, l.jsx)(cO.d, {
                                        image: S,
                                        smallImage: T,
                                        onClick: o ?? y,
                                        size: cO.w.SIZE_72,
                                    }),
                                }),
                            (0, l.jsxs)("div", {
                                className: cz.gv,
                                children: [
                                    (0, l.jsx)(c1, {
                                        onClick: d ?? y,
                                        children: (0, l.jsx)(M.D, {
                                            id: L,
                                            variant: "heading-sm/semibold",
                                            className: cz.nk,
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(c1, {
                                              onClick: c ?? y,
                                              children: (0, l.jsx)(v.E, {
                                                  variant: "body-sm/normal",
                                                  className: cz.zA,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(ce.h, { size: 8 }),
                                    i,
                                ],
                            }),
                        ],
                    }),
                    s,
                ],
            }),
            null != x && null != R[x]
                ? (0, l.jsx)(cX, {
                      className: cz.zu,
                      applicationId: x,
                      userIds: [f.author_id],
                      location: "content_popout",
                      guildId: p.channel?.guild_id,
                      channelId: p.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: oY.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
var c6 = t(299846);
let c7 = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r, disableActivityProfileLinks: s } = e,
        { user: a, details: o, activity: d, embeddedActivity: c } = (0, c6.u)(t);
    function u() {
        (0, d1.hg)(t.extra.application_id);
    }
    let { data: h } = (0, na.YY)(t.extra.application_id),
        A = (0, dZ.Ay)({ application: h, analyticsLocations: [D.A.MEMBER_LIST_ACTIVITY_CONTENT_POPOUT] });
    if (null == a) return null;
    let p = (0, l.jsx)(d3.iT, { location: d3.N5.POPOUT, entry: t }),
        m = (0, l.jsx)(c2, {
            channel: n,
            userDescription: (0, d2.JM)(t) ? q.t.vPg1JT : q.t.rPqqts,
            title: t.extra.activity_name,
            subtitle: o,
            badges: p,
            entry: t,
            showCoverImage: !1,
            onClickTitle: s ? void 0 : u,
            onClickSubtitle: s ? void 0 : u,
            onClickThumbnail: s ? void 0 : u,
        }),
        g = (0, dQ.A)(d, ec.jUm.JOIN) || (0, dJ.A)(d),
        x = g
            ? (0, l.jsx)(d0.A, {
                  embeddedActivity: c,
                  activity: d,
                  user: a,
                  variant: "primary",
                  size: "md",
                  icon: dK.DoorEnterIcon,
              })
            : null,
        E =
            null == A
                ? null
                : (0, l.jsx)(I.$, {
                      variant: "primary",
                      size: "md",
                      fullWidth: !0,
                      onClick: A,
                      text: q.intl.string(q.t["jaYS/h"]),
                      icon: d$.CloudIcon,
                  }),
        C =
            null != E || s
                ? null
                : (0, l.jsx)(I.$, {
                      variant: "primary",
                      size: "md",
                      fullWidth: !0,
                      onClick: u,
                      text: q.intl.string(q.t.GDWYR8),
                      icon: f.AppsIcon,
                  }),
        y = [E, g && !s ? x : C].filter(sr.Vq);
    return (0, l.jsxs)(cK, {
        children: [
            m,
            (0, l.jsx)(cQ, {
                children: (0, l.jsx)(cJ, {
                    onReaction: i,
                    onVoiceChannelPreview: r,
                    user: a,
                    channel: n,
                    entry: t,
                    buttons: y,
                }),
            }),
        ],
    });
};
var c8 = t(322789),
    c9 = t(808380),
    c4 = t(687966),
    c5 = t(39623),
    ue = t(960076),
    un = t(73963),
    ut = t(404598),
    ui = t(139286);
function ul(e) {
    let { application: n, analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, k.Ay)(t),
        r = (0, dZ.Ay)({ application: n, analyticsLocations: i });
    return (
        (0, ui.A)({
            name: ut.ImpressionNames.CLOUD_PLAY_CTA,
            type: ut.ImpressionTypes.VIEW,
            properties: { location_stack: i },
        }),
        (0, l.jsx)(
            I.$,
            {
                variant: "primary",
                size: "md",
                icon: d$.CloudIcon,
                text: q.intl.string(q.t["jaYS/h"]),
                onClick: function () {
                    r?.();
                },
                fullWidth: !0,
            },
            "cloud-play",
        )
    );
}
var ur = t(607781),
    us = t(648246),
    ua = t(308335),
    uo = t(790381),
    ud = t(266080),
    uc = t(522978),
    uu = t(417869);
function uh(e) {
    let n = (0, A.bG)([uu.A], () => uu.A.getAccounts().some((n) => n.type === e)),
        t = r.useCallback(() => {
            if (null == e) return null;
            (0, uc.A)({ platformType: e, location: "Member List Content Popout" });
        }, [e]);
    if (null != e) return n ? void 0 : t;
}
var uA = t(18282);
let up = [...c8.n, d3.Yq],
    um = {
        [c9.Y.DESKTOP]: null,
        [c9.Y.LINUX]: null,
        [c9.Y.MACOS]: null,
        [c9.Y.ROBLOX]: null,
        [c9.Y.NINTENDO]: null,
        [c9.Y.IOS]: null,
        [c9.Y.ANDROID]: null,
        [c9.Y.XBOX]: ud.A,
        [c9.Y.PLAYSTATION]: uo.A,
    },
    ug = function (e) {
        let {
                channel: n,
                entry: t,
                disableGameProfileLinks: i,
                onReaction: r,
                onVoiceChannelPreview: s,
                onUserPopoutClosed: a,
                trackRankingItemInteraction: o,
            } = e,
            { user: d, details: c, appName: u, activity: h, embeddedActivity: A } = (0, c6.u)(t),
            { streamPreviewUrl: p, stream: m } = (0, cw.A)(t),
            g = t.extra.platform,
            f = t.extra.application_id,
            I = null != g ? um[g] : null,
            x = uh(g === c9.Y.XBOX ? ec.fg2.XBOX : g === c9.Y.PLAYSTATION ? ec.fg2.PLAYSTATION : void 0),
            { data: E } = (0, na.YY)(f),
            C = (0, un.A)(f),
            { analyticsLocations: y } = (0, k.Ay)(D.A.MEMBER_LIST_GAMING_CONTENT_POPOUT),
            b = (0, dZ.JC)(E),
            j = (0, ua.o)(h?.application_id ?? A?.applicationId ?? E?.id);
        if (null == d) return null;
        let _ = (0, l.jsx)(d3.mG, {
                location: null == p ? d3.N5.POPOUT : d3.N5.STREAMING_POPOUT,
                children: up.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
            }),
            S =
                null == m
                    ? (0, l.jsx)(c2, {
                          channel: n,
                          headerIcons:
                              null == I
                                  ? null
                                  : (0, l.jsx)(uA.A, { onClick: x, Icon: I, "aria-label": q.intl.string(q.t.YR4cHH) }),
                          userDescription: (0, d2.JM)(t) ? q.t.vPg1JT : q.t.rPqqts,
                          title: u,
                          subtitle: c,
                          badges: _,
                          entry: t,
                          disableGameProfileLinks: i,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(ur.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      })
                    : (0, l.jsx)(c3, {
                          channel: n,
                          title: t.extra.game_name,
                          subtitle: c,
                          badges: _,
                          userDescription: q.t["6oWFUN"],
                          entry: t,
                          stream: m,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(ur.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      }),
            v =
                !j && b
                    ? (0, l.jsx)(
                          ul,
                          { application: E, analyticsLocation: D.A.MEMBER_LIST_GAMING_CONTENT_POPOUT },
                          "cloud-play",
                      )
                    : null,
            T = [
                null == v && ((0, dQ.A)(h, ec.jUm.JOIN) || (0, dJ.A)(h))
                    ? (0, l.jsx)(
                          d0.A,
                          { activity: h, user: d, variant: "primary", size: "md", icon: c4.GameControllerIcon },
                          "join",
                      )
                    : null,
                (0, ue.A)(h)
                    ? (0, l.jsx)(us.A, { activity: h, size: "md", variant: "primary", icon: c5.EyeIcon }, "watch")
                    : null,
                v,
            ].filter(sr.Vq);
        return (0, l.jsxs)(cK, {
            children: [
                S,
                (0, l.jsx)(cQ, {
                    children: (0, l.jsx)(cJ, {
                        onReaction: r,
                        onVoiceChannelPreview: s,
                        user: d,
                        channel: n,
                        entry: t,
                        buttons: T,
                    }),
                }),
            ],
        });
    },
    uf = (0, t(196765).v)((e) => ({ activeEntryId: null, setActiveEntryId: (n) => e({ activeEntryId: n }) }));
function uI(e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e,
        { data: s } = (0, na.YY)(n.extra.application_id),
        { analyticsLocations: a } = (0, k.Ay)(D.A.CLOUD_PLAY_POPOVER),
        o = (0, dZ.Ay)({ application: s, analyticsLocations: a }),
        d = (0, iP.HX)(p.M.CLOUD_PLAY_NEW_BADGE),
        c = null != o && !d && t,
        { activeEntryId: u, setActiveEntryId: h } = uf(),
        A = u === n.id,
        m = c && A ? [p.M.CLOUD_PLAY_POPOVER] : [],
        [g, f] = (0, a7.kn)(m),
        I = g === p.M.CLOUD_PLAY_POPOVER;
    (r.useEffect(() => {
        c && null === u && h(n.id);
    }, [u, c, n.id, h]),
        r.useEffect(
            () => () => {
                I && (f(rg.i.USER_DISMISS), h(null));
            },
            [I, f, h],
        ));
    let [x, E] = r.useState(!1);
    return (
        I && !x && E(!0),
        (0, ui.A)(
            {
                name: ut.ImpressionNames.CLOUD_PLAY_CTA,
                type: ut.ImpressionTypes.VIEW,
                properties: { location_stack: a },
            },
            { disableTrack: !x },
            [x],
        ),
        (0, l.jsx)(l4.A, {
            title: q.intl.string(q.t["+WNDtV"]),
            body: q.intl.string(q.t["5QKxGI"]),
            targetElementRef: i,
            shouldShow: I,
            position: "left",
            caretConfig: { align: "center" },
            gradientColor: "pink",
            graphic: {
                type: "image",
                src: "https://cdn.discordapp.com/assets/content/5915cd247ac6483ec4affbfd6004c9f0379475a4de474e3d2021fc013022a823.svg",
            },
            actions: [
                {
                    icon: d$.CloudIcon,
                    text: q.intl.string(q.t["jaYS/h"]),
                    onClick: function () {
                        o?.();
                    },
                },
            ],
            onRequestClose: function () {
                (f(rg.i.USER_DISMISS), h(null));
            },
        })
    );
}
let ux = function (e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e;
    return (0, l.jsx)(uI, { entry: n, targetElementRef: i, isFirstApplicationOccurrence: t });
};
var uE = t(363670),
    uC = t(205327),
    uy = t(52133),
    ub = t(835723),
    uj = t(172710),
    u_ = t(655116),
    uS = t(763758),
    uv = t(286617),
    uT = t(533207),
    uN = t(121090),
    uR = t(261020),
    uL = t(693879),
    uM = t(809854),
    uO = t(272984),
    uP = t(170699);
function uD(e) {
    let { activity: n } = e,
        t = n.timestamps,
        { now: i } = (0, uM.e)(),
        { durationTimestamp: s, seekBarStyles: a } = r.useMemo(() => {
            let { start: e, end: t } = n.timestamps ?? {};
            if (null == e || null == t) return {};
            let l = Math.min(t, i),
                r = t - e,
                s = Math.floor((Math.max(l - e, 0) / r) * 100);
            return { seekBarStyles: { width: `${s}%` }, durationTimestamp: (0, d2.W6)({ start: 0 }, r) };
        }, [n, i]);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              className: uP.lu,
              children: [
                  (0, l.jsx)(uL.z, { entry: t }),
                  (0, l.jsx)("div", { className: uP.Lt, children: (0, l.jsx)("div", { className: uP.Vp, style: a }) }),
                  (0, l.jsx)(v.E, {
                      className: uP.vE,
                      variant: "body-xs/normal",
                      tabularNumbers: !0,
                      color: void 0,
                      children: s,
                  }),
              ],
          });
}
function uk(e) {
    let n,
        t,
        i,
        r,
        { channel: s, entry: a, closePopout: o, onReaction: d, onVoiceChannelPreview: c } = e,
        { activity: u, currentEntry: h, artist: p, title: m, user: g, isPodcast: f } = (0, uE.u7)(a),
        x = uh(ec.fg2.SPOTIFY),
        E = (0, A.bG)(
            [u_.A, r2.default],
            () => (u?.type === dm.$.LISTENING && null != g ? (0, uv.A)(u_.A, r2.default, g, u) : void 0),
            [u, g],
            uy.A,
        );
    if (null == u || null == h) return null;
    let C = p,
        y = [];
    if (h.media.provider === uC.X.SPOTIFY) {
        let { external_id: e, external_parent_id: s } = h.media;
        ((t = f ? () => (0, uR.n)(uO.M0.EPISODE, e) : () => (0, uj.Mp)(u)),
            f ? "" !== s && (i = r = () => (0, uR.n)(uO.M0.SHOW, s)) : (r = () => (0, uj.QX)(u, g.id)),
            (n = () => {
                null != x ? x() : t?.();
            }),
            f ||
                (C = (0, l.jsx)(uS.A, {
                    artists: p,
                    canOpen: null != u.sync_id,
                    linkClassName: cz.zA,
                    onOpenSpotifyArtist: function (e) {
                        null != u && null != g && (0, uj.mN)(u, g.id, e);
                    },
                })),
            E?.syncDisabled === !1 &&
                y.push(
                    (0, l.jsx)(
                        I.$,
                        {
                            variant: "primary",
                            size: "md",
                            fullWidth: !0,
                            text: q.intl.string(q.t.eU3inB),
                            icon: ub.UserPlayIcon,
                            onClick: function () {
                                null != E && ((0, uT.A)(E, uO.Qp.USER_ACTIVITY_SYNC), o());
                            },
                        },
                        "listen-along",
                    ),
                ));
    }
    let b = (0, l.jsx)(c2, {
        onClickThumbnail: r,
        channel: s,
        entry: a,
        headerIcons:
            h.media.provider === uC.X.SPOTIFY
                ? (0, l.jsx)(uA.A, { onClick: n, "aria-label": q.intl.string(q.t.rRffNz), Icon: uN.A })
                : null,
        userDescription: (0, d2.JM)(a) ? q.t.Tzx5D2 : q.t.CcVI1T,
        title: m,
        onClickTitle: t,
        subtitle: C,
        onClickSubtitle: i,
        badges: null,
        children: u.timestamps?.start != null && (0, l.jsx)(uD, { activity: u }),
    });
    return (0, l.jsxs)(cK, {
        children: [
            b,
            (0, l.jsx)(cQ, {
                children: (0, l.jsx)(cJ, {
                    onReaction: d,
                    onVoiceChannelPreview: c,
                    user: g,
                    channel: s,
                    entry: a,
                    buttons: y,
                }),
            }),
        ],
    });
}
var uw = t(903134),
    uG = t(56121),
    uU = t(263577),
    uF = t(868065),
    uH = t(804779);
let uV = [d3.Y8],
    uB = [uG.j.WEEK],
    uW = r.memo(function (e) {
        let { entry: n, channel: t, selected: i } = e,
            { largeImage: r } = (0, cR.nO)({ entry: n, trackingSource: "memberlist_top_artist_content_row" }),
            s = (0, d2.TQ)(n);
        return null != s && (0, sr.S1)(s, uB)
            ? (0, l.jsxs)(uF.Zp, {
                  selected: i,
                  children: [
                      (0, l.jsxs)(uF.UA, {
                          children: [
                              (0, l.jsx)(uF.Hp, { entry: n, channelId: t.id, guildId: t.guild_id }),
                              (0, l.jsx)(uF.ZB, { children: n.extra.artist.name }),
                              (0, l.jsx)(d3.mG, {
                                  location: d3.N5.CARD,
                                  children: uV.map((e, t) => (0, l.jsx)(e, { entry: n }, t)),
                              }),
                          ],
                      }),
                      (0, l.jsx)(uU.V, { src: r?.src, size: 48, className: uH.xn }),
                  ],
              })
            : null;
    });
var uY = t(210528);
let uz = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        { parent_title: s, provider: a } = t.extra.media,
        o = t.extra.artist.name,
        d = (0, A.bG)([et.default], () => et.default.getUser(t.author_id)),
        c = (0, d2.TQ)(t),
        u = uh(ec.fg2.SPOTIFY);
    if (null == d || !(0, sr.S1)(c, uB)) return null;
    function h() {
        let e = uO.M0.ALBUM,
            n = uY.A.isProtocolRegistered()
                ? uO.RQ.PLAYER_OPEN(e, t.extra.media.external_parent_id)
                : uO.RQ.WEB_OPEN(e, t.extra.media.external_parent_id);
        window.open(n);
    }
    return (0, l.jsxs)(cK, {
        children: [
            (0, l.jsx)(c2, {
                onClickTitle: h,
                onClickSubtitle: function () {
                    let e = uO.M0.ARTIST,
                        n = uY.A.isProtocolRegistered()
                            ? uO.RQ.PLAYER_OPEN(e, t.extra.artist.external_id)
                            : uO.RQ.WEB_OPEN(e, t.extra.artist.external_id);
                    window.open(n);
                },
                onClickThumbnail: h,
                channel: n,
                entry: t,
                headerIcons:
                    a === uC.X.SPOTIFY
                        ? (0, l.jsx)(uA.A, { onClick: u, Icon: uN.A, "aria-label": q.intl.string(q.t["0ZB/XE"]) })
                        : null,
                userDescription: q.t.CcVI1T,
                title: s,
                subtitle: o,
                badges: (0, l.jsx)(d3.mG, {
                    location: d3.N5.POPOUT,
                    children: uV.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
            }),
            (0, l.jsx)(cQ, {
                children: (0, l.jsx)(cJ, { onReaction: i, onVoiceChannelPreview: r, user: d, channel: n, entry: t }),
            }),
        ],
    });
};
var uX = t(977001);
let uq = function (e) {
    let { channel: n, entry: t, disableGameProfileLinks: i, onReaction: r, onVoiceChannelPreview: s } = e,
        { user: a, details: o, appName: d } = (0, c6.u)(t),
        c = (0, d2.ty)(t),
        u = (0, d2.TQ)(t);
    if (null == a || null == c || null == u || !(0, uX._E)(u)) return null;
    let h = null != t.extra.platform ? um[t.extra.platform] : null;
    return (0, l.jsxs)(cK, {
        children: [
            (0, l.jsx)(c2, {
                channel: n,
                headerIcons: null == h ? null : (0, l.jsx)(uA.A, { Icon: h, "aria-label": q.intl.string(q.t.YR4cHH) }),
                entry: t,
                userDescription: q.t.rPqqts,
                title: d,
                subtitle: o,
                badges: (0, l.jsx)(d3.mG, {
                    location: d3.N5.POPOUT,
                    children: uX.ac.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
                disableGameProfileLinks: i,
            }),
            (0, l.jsx)(cQ, {
                children: (0, l.jsx)(cJ, { onReaction: r, onVoiceChannelPreview: s, user: a, channel: n, entry: t }),
            }),
        ],
    });
};
var uK = t(514243),
    u$ = t(347306),
    uQ = t(421682);
let uJ = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        s = (0, A.bG)([et.default], () => et.default.getUser(t.author_id)),
        a = uh(ec.fg2.CRUNCHYROLL);
    function o() {
        if (null == t.extra.url) return;
        let e = sK.A.safeParseWithQuery(t.extra.url);
        null != e && null != e.protocol && null != e.hostname && (0, uQ.h)({ href: sK.A.format(e), trusted: !1 });
    }
    return null == s
        ? null
        : (0, l.jsxs)(cK, {
              children: [
                  (0, l.jsx)(c2, {
                      channel: n,
                      entry: t,
                      userDescription: (0, d2.JM)(t) ? q.t["LH+Z3y"] : q.t.YuKgml,
                      title: t.extra.media_title,
                      subtitle: t.extra.media_subtitle,
                      headerIcons: (0, l.jsx)(uA.A, {
                          onClick: a,
                          Icon: u$.CrunchyrollNeutralIcon,
                          "aria-label": q.intl.string(q.t.jdJYXw),
                      }),
                      badges: (0, l.jsx)(d3.mG, {
                          location: d3.N5.POPOUT,
                          children: uK.R.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                      }),
                      onClickTitle: o,
                      onClickThumbnail: o,
                  }),
                  (0, l.jsx)(cQ, {
                      children: (0, l.jsx)(cJ, {
                          onReaction: i,
                          onVoiceChannelPreview: r,
                          user: s,
                          channel: n,
                          entry: t,
                      }),
                  }),
              ],
          });
};
function uZ(e) {
    return e?.type === dW.S9.CONTENT_INVENTORY
        ? e.entry.content_type === dI.ContentInventoryEntryType.PLAYED_GAME && null != e.entry.applicationWidgetPreview
            ? 104
            : 72
        : 0;
}
function u0(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case dI.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(c8.A, { ...t, entry: n });
        case dI.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uK.A, { ...t, entry: n });
        case dI.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uX.Ay, { ...t, entry: n });
        case dI.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uW, { ...t, entry: n });
        case dI.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(uE.Ay, { ...t, entry: n });
        case dI.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(dq.A, { ...t, entry: n });
        default:
            return null;
    }
}
function u1(e) {
    let { entry: n, targetElementRef: t, ...i } = e;
    return n.content_type === dI.ContentInventoryEntryType.PLAYED_GAME
        ? (0, l.jsx)(ux, {
              entry: n,
              targetElementRef: t,
              isFirstApplicationOccurrence: i.isFirstApplicationOccurrence ?? !1,
          })
        : null;
}
function u2(e) {
    let { closePopout: n, ...t } = e;
    return (0, l.jsx)(u3, {
        onReaction: (e, i) => {
            (t.trackRankingItemInteraction(e, { destinationChannelId: i.id, destinationGuildId: i.guild_id }), n());
        },
        closePopout: n,
        onVoiceChannelPreview: (e) => {
            t.trackRankingItemInteraction(dY.PA.VOICE_CHANNEL_PREVIEWED, {
                destinationChannelId: e.id,
                destinationGuildId: e.guild_id,
            });
        },
        ...t,
    });
}
function u3(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case dI.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(ug, { ...t, entry: n });
        case dI.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uJ, { ...t, entry: n });
        case dI.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uq, { ...t, entry: n });
        case dI.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uz, { ...t, entry: n });
        case dI.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(uk, { ...t, entry: n });
        case dI.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(c7, { ...t, entry: n });
        default:
            return null;
    }
}
let u6 = r.memo(function (e) {
    let { index: n, ref: i, ...s } = e,
        a = r.useRef(null),
        [o, d] = r.useState("default"),
        [c, h] = r.useState(!1),
        p = (0, j.rm)(`${n}`),
        m = et.default.getCurrentUser()?.isStaff(),
        { isRich: g, appName: f } = (0, c6.u)(s.entry);
    !(function (e) {
        let { markAsVisible: n } = r.useContext(dT);
        r.useEffect(() => n(e), [n, e]);
    })(s.entry.id);
    let I = r.useMemo(
            () => ({
                entry: s.entry,
                channelId: s.channel.id,
                guildId: s.channel.guild_id,
                requestId: s.requestId,
                richPresenceName: g ? f : void 0,
            }),
            [f, s.channel.guild_id, s.channel.id, s.entry, s.requestId, g],
        ),
        x = r.useRef(!1),
        [E, C] = r.useState(!1),
        [y, _] = r.useState(!1),
        S = (0, A.bG)([P.Ay], () => P.Ay.keyboardModeEnabled);
    (r.useEffect(() => {
        E && S && _(!0);
    }, [E, S]),
        r.useLayoutEffect(() => {
            null != a.current && h(!0);
        }, []));
    let v = r.useCallback(
            (e) => {
                m &&
                    (0, b.L3)(e, async () => {
                        let { default: e } = await t.e(789346).then(t.bind(t, 949881));
                        return () => (0, l.jsx)(e, { entry: s.entry, requestId: s.requestId });
                    });
            },
            [s, m],
        ),
        T = r.useCallback(() => {
            d(String(Date.now()));
        }, []),
        N = r.useCallback(
            function (e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                dX(e, { ...I, ...n });
            },
            [I],
        ),
        R = r.useMemo(
            () =>
                u().throttle(
                    (e) => {
                        dX(dY.PA.CARD_POPOUT_OPEN, e);
                    },
                    2e3,
                    { leading: !0, trailing: !1 },
                ),
            [],
        ),
        L = r.useCallback(() => {
            ((x.current = !1),
                setTimeout(() => {
                    x.current || (C(!1), _(S));
                }, 100));
        }, [S]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            c && (0, l.jsx)(u1, { ...s, targetElementRef: a }),
            (0, l.jsx)("div", {
                ref: i,
                onMouseEnter: () => {
                    ((x.current = !0),
                        setTimeout(() => {
                            (x.current && C(!0), R(I));
                        }, 100));
                },
                onMouseLeave: L,
                children: (0, l.jsx)(nF.Y, {
                    targetElementRef: a,
                    renderPopout: (e) => {
                        let { closePopout: n } = e;
                        return (0, l.jsx)(uw.J.Provider, {
                            value: L,
                            children: (0, l.jsx)(u2, {
                                closePopout: n,
                                updatePopoutPosition: T,
                                trackRankingItemInteraction: N,
                                ...s,
                            }),
                        });
                    },
                    position: "left",
                    shouldShow: E,
                    positionKey: o,
                    onRequestOpen: () => R(I),
                    onRequestClose: () => {
                        y && L();
                    },
                    spacing: 8,
                    children: (e, n) => {
                        let { isShown: t } = n;
                        return (0, l.jsx)(il.D, {
                            ...e,
                            ...p,
                            role: "button",
                            innerRef: a,
                            focusProps: { offset: { top: 4, bottom: 4, left: 4, right: 4 } },
                            onClick: () => {
                                E || C(!0);
                            },
                            onContextMenu: v,
                            children: (0, l.jsx)(u0, {
                                ...s,
                                selected: t,
                                hovered: x.current,
                                trackRankingItemInteraction: N,
                            }),
                        });
                    },
                }),
            }),
        ],
    });
});
var u7 = t(531685),
    u8 = t(99066),
    u9 = t(376261),
    u4 = t(574520),
    u5 = t(99753),
    he = t(136722),
    hn = t(949744);
let ht = [],
    hi = new Set(),
    hl = new Set();
var hr = t(214693);
let hs = new Set([
    dI.ContentInventoryEntryType.PLAYED_GAME,
    dI.ContentInventoryEntryType.WATCHED_MEDIA,
    dI.ContentInventoryEntryType.TOP_GAME,
    dI.ContentInventoryEntryType.TOP_ARTIST,
    dI.ContentInventoryEntryType.LISTENED_SESSION,
    dI.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var ha = t(498642);
let ho = (0, a4.mj)({
    name: "2026-10-contextual-referrals-server-channel-member-list",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var hd = t(293860);
let hc = { cooldownDurationMs: 60 * rZ.A.Millis.DAY };
function hu(e) {
    let { guildId: n } = e,
        t = (function (e) {
            let { isInTreatment: n } = {
                    isInTreatment: ho.useConfig({ location: "ContextualReferralServerChannelMemberListEmbed" })
                        .showEmbed,
                },
                { isBaseEligible: t } = r7(),
                i = (0, A.bG)([ha.A], () => ha.A.getMemberCount(e), [e]);
            return null != e && !!t && !!n && null != i && !(i >= 200);
        })(n);
    return (0, l.jsx)(rr.zJ, {
        contentType: t ? p.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: hc,
        groupName: rg.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== p.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(sn, {
                      className: hd.K,
                      analyticsLocation: D.A.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST,
                      markAsDismissed: t,
                      title: q.intl.string(q.t.GCMMir),
                      body: q.intl.string(q.t["0gqEHu"]),
                  });
        },
    });
}
var hh = t(728321),
    hA = t(282006);
let hp = eo.Ay.getEnableHardwareAcceleration(),
    hm = { origin: { x: 38, y: 11 }, targetWidth: 232, targetHeight: 40, offset: { x: 0, y: 0 } },
    hg = r.memo(function (e) {
        let {
                colorString: n,
                colorStrings: i,
                colorRoleName: s,
                colorRoleId: a,
                isOwner: o,
                nick: d,
                user: c,
                currentUser: u,
                activities: h,
                applicationStream: A,
                status: p,
                channel: m,
                guildId: g,
                isTyping: f,
                isMobileOnline: I,
                isVROnline: x,
                premiumSince: E,
                nameplate: C,
                ...y
            } = e,
            j = r.useRef(null),
            [_, v] = r.useState(!1),
            T = null != E ? new Date(E) : null,
            { analyticsLocations: N } = (0, k.Ay)(),
            R = r.useCallback(
                (e) => {
                    (0, b.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                                t.e(463317),
                                t.e(893190),
                                t.e(189673),
                                t.e(797558),
                                t.e(576432),
                                t.e(451162),
                                t.e(576665),
                                t.e(624198),
                                t.e(245996),
                                t.e(144472),
                                t.e(700792),
                                t.e(552172),
                                t.e(529422),
                                t.e(823427),
                                t.e(309291),
                                t.e(307059),
                                t.e(343116),
                                t.e(470314),
                                t.e(70515),
                                t.e(404524),
                                t.e(654148),
                                t.e(666939),
                                t.e(281165),
                                t.e(184841),
                            ]).then(t.bind(t, 107632)),
                            n = rp.A.isInChannel(eF.Ay.getVoiceChannelId(), c.id);
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                user: c,
                                guildId: g,
                                channel: m,
                                showMediaItems: n,
                                analyticsLocations: N,
                            });
                    });
                },
                [c, g, m, N],
            ),
            L = r.useCallback(() => {
                let e = `@${ea.Ay.getUserTag(c, { decoration: "never" })}`,
                    n = `<@${c.id}>`;
                (er._.dispatch(ec.jej.TEXTAREA_FOCUS, { channelId: m.id }),
                    er._.dispatchToLastSubscribed(ec.jej.INSERT_TEXT, { plainText: e, rawText: n }),
                    O.A.startTyping(m.id));
            }, [c, m.id]),
            M = r.useCallback(
                (e) => {
                    null != g &&
                        (e.stopPropagation(),
                        (0, U.K4)({
                            guildId: g,
                            location: { section: ec.JJy.MEMBER_LIST, object: ec.ZSU.BOOST_GEM_ICON },
                        }));
                },
                [g],
            );
        return (0, l.jsx)($.A, {
            targetElementRef: j,
            user: c,
            guildId: g,
            channelId: m.id,
            roleId: a,
            position: S.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: L,
            shouldShow: _,
            onRequestClose: () => {
                v(!1);
            },
            children: (e) => {
                let { onClick: t, onMouseDown: r, ...a } = e;
                return (0, l.jsx)(ed.A, {
                    ref: j,
                    className: eh.Dc,
                    onContextMenu: R,
                    shouldAnimateStatus: hp,
                    user: c,
                    currentUser: u,
                    nick: d,
                    status: p,
                    activities: h,
                    applicationStream: A,
                    isOwner: o,
                    premiumSince: T,
                    colorString: n,
                    colorStrings: i,
                    colorRoleName: s,
                    isTyping: f,
                    channel: m,
                    guildId: g,
                    isMobile: I,
                    isVR: x,
                    onClickPremiumGuildIcon: M,
                    selected: _,
                    itemProps: y,
                    nameplate: C,
                    onClick: (e) => {
                        e.shiftKey ? L?.() : v((e) => !e);
                    },
                    onMouseDown: (e) => {
                        _ ? e.stopPropagation() : r?.(e);
                    },
                    ...a,
                });
            },
        });
    }),
    hf = r.memo(function (e) {
        let { colorRoleId: n, ...t } = e,
            { channel: i, user: r, index: s } = e,
            a = (0, j.rm)(`${s}`),
            o = (0, A.bG)([en.A], () => en.A.isTyping(i.id, r.id)),
            d = (0, A.bG)([et.default], () => et.default.getCurrentUser()),
            c = (0, A.bG)([Y.A], () => (null != n ? Y.A.getRole(i.guild_id, n)?.name : void 0), [i, n]),
            u = (0, w.r)({ user: r, guildId: i.guild_id });
        return (0, l.jsx)(hg, { ...t, ...a, isTyping: o, currentUser: d, colorRoleName: c, nameplate: u });
    });
function hI(e) {
    let { index: n } = e,
        t = (0, j.rm)(`${n}`);
    return (0, l.jsx)(ed.A, { itemProps: t });
}
class hx extends r.Component {
    _list = null;
    _firstApplicationIdOccurrences = null;
    _lastRowsVersion;
    lastReportedAnalyticsChannel;
    shouldComponentUpdate(e) {
        return (
            e.channel.id !== this.props.channel.id ||
            e.version !== this.props.version ||
            e.groups.length !== this.props.groups.length
        );
    }
    componentDidMount() {
        (this.updateSubscription(), this.trackMemberListViewed());
    }
    componentDidUpdate(e) {
        (e.channel.id !== this.props.channel.id && this.updateSubscription(),
            this.trackMemberListViewed(),
            this.updateMaxContentFeedRowSeen());
    }
    setList = (e) => {
        ((this._list = e), (this.props.listRef.current = e));
    };
    renderSection = (e) => {
        let { section: n } = e,
            { groups: t, channel: i } = this.props,
            s = t[n];
        if (s?.id === dw) return (0, r.createElement)(dV, { ...s, key: `section-${n}` });
        if (0 === n) {
            let { key: e } = s;
            return (0, l.jsx)(
                hh.A,
                {
                    tutorialId: "whos-online",
                    position: "left",
                    inlineSpecs: hm,
                    children: (0, r.createElement)(hA.Y, {
                        ...s,
                        key: `section-${e}`,
                        guildId: i.guild_id,
                        className: eh.lL,
                    }),
                },
                `section-${n}`,
            );
        }
        return (0, r.createElement)(hA.Y, { ...s, key: `section-${n}`, guildId: i.guild_id, className: eh.lL });
    };
    getRowProps = (e) => {
        let { groups: n, rows: t } = this.props,
            i = n[e.section];
        if (null == i) return null;
        let { index: l } = i;
        return null == l || "row" !== e.type ? null : t[l + 1 + e.row];
    };
    getFirstApplicationIdOccurrences = () => {
        let { rows: e, version: n } = this.props;
        if (null != this._firstApplicationIdOccurrences && this._lastRowsVersion === n)
            return this._firstApplicationIdOccurrences;
        let t = new Set(),
            i = new Set();
        for (let n of e)
            if (null != n && n.type === dW.S9.CONTENT_INVENTORY) {
                let { entry: e } = n;
                if ("application_id" in e.extra && null != e.extra.application_id) {
                    let n = e.extra.application_id;
                    t.has(n) || (t.add(n), i.add(e.id));
                }
            }
        return ((this._firstApplicationIdOccurrences = i), (this._lastRowsVersion = n), i);
    };
    renderRow = (e) => {
        let { section: n, row: t, rowIndex: i } = e,
            { channel: r } = this.props,
            s = this.getRowProps(e);
        if (null != s) {
            if (s.type === dW.S9.MEMBER && "user" in s) {
                let {
                    colorString: e,
                    colorStrings: n,
                    colorRoleId: t,
                    user: a,
                    status: o,
                    isOwner: d,
                    isMobileOnline: c,
                    isVROnline: u,
                    nick: h,
                    activities: A,
                    applicationStream: p,
                    premiumSince: m,
                } = s;
                return (0, l.jsx)(
                    hf,
                    {
                        colorString: e,
                        colorStrings: n,
                        colorRoleId: t,
                        user: a,
                        status: o,
                        isOwner: d,
                        nick: h,
                        activities: A,
                        applicationStream: p,
                        channel: r,
                        guildId: r.guild_id,
                        premiumSince: m,
                        isMobileOnline: c,
                        isVROnline: u,
                        index: i,
                    },
                    `member-${s.user.id}`,
                );
            }
            if (s.type === dW.S9.CONTENT_INVENTORY) {
                let e = `content-inventory-${s.entry.id}`;
                null != s.entry.original_id && (e += `-${s.entry.original_id}`);
                let n = this.getFirstApplicationIdOccurrences().has(s.entry.id);
                return (0, l.jsx)(
                    u6,
                    { ...s, channel: this.props.channel, index: i, isFirstApplicationOccurrence: n },
                    e,
                );
            }
            if (s.type === dW.S9.HIDDEN_CONTENT_INVENTORY) return (0, l.jsx)(dB, {}, "content-inventory-hidden-entry");
        }
        return (0, l.jsx)(hI, { index: i }, `placeholder-${n}:${t}`);
    };
    handleScroll = () => {
        (this.updateSubscription(), this.updateMaxContentFeedRowSeen());
    };
    updateMaxContentFeedRowSeen = u().debounce(() => {
        let e = this._list;
        if (null == e) return;
        let { offsetHeight: n, scrollTop: t } = e.getScrollerState(),
            i = t + n - this.props.sectionHeight;
        this.props.updateMaxContentFeedRowSeen(i);
    }, 50);
    getContentFeedGroup = () => {
        let e = this.props.groups[0];
        if (e?.id === dw) return e;
    };
    hasContentFeed = () => null != this.getContentFeedGroup();
    getRowHeightComputer = () => {
        let e = this.getContentFeedGroup(),
            { rowHeight: n } = this.props;
        if (null != e) {
            let { rows: t } = this.props,
                i = e.index;
            return function (e, l) {
                return 0 === e ? uZ(t[i + 1 + l]) : n;
            };
        }
        return n;
    };
    getContentFeedHeight = () => {
        let e = this.getContentFeedGroup();
        return null != e ? e.feedHeight + this.props.sectionHeight : 0;
    };
    getContentFeedAdjustedDimensions(e) {
        let { height: n, rowHeight: t, y: i } = e,
            l = this.getContentFeedHeight(),
            r = Math.max(0, n - Math.max(0, l - i)),
            s = Math.floor(r / t);
        return { height: r, rowHeight: t, rowsVisible: s, y: Math.max(0, i - l) };
    }
    getDimensions() {
        let e = this._list;
        if (null == e) return { y: 0, height: 0, rowHeight: 0 };
        let { offsetHeight: n, scrollTop: t } = e.getScrollerState(),
            { rowHeight: i } = this.props,
            l = Math.floor(n / i);
        return this.getContentFeedAdjustedDimensions({ height: n, rowHeight: i, rowsVisible: l, y: t });
    }
    updateSubscription = u().debounce(() => {
        if (null == this._list) return;
        let { channel: e } = this.props,
            { rowHeight: n, y: t, height: i } = this.getDimensions();
        (0, V.NJ)({ guildId: e.guild_id, channelId: e.id, y: t, height: i, rowHeight: n });
    }, 50);
    trackMemberListViewed = () => {
        if (this.lastReportedAnalyticsChannel === this.props.channel.id) return;
        let e = this._list?.getItems(),
            { rowsVisible: n } = this.getDimensions();
        if (void 0 === n || 0 === n || null == e) return;
        this.hasContentFeed() && (e = e.filter((e) => 0 !== e.section));
        let t = e
            .map((e) => this.getRowProps(e))
            .slice(0, n + 1)
            .filter(sr.Vq);
        if (0 === t.length) return;
        let i = t.reduce(
            (e, n) => (
                n.type !== dW.S9.MEMBER ||
                    (e.num_users_visible++,
                    n.isMobileOnline && e.num_users_visible_with_mobile_indicator++,
                    null != n.activities &&
                        n.activities.length > 0 &&
                        (e.num_users_visible_with_activity++,
                        n.activities.some((e) => e.type === dm.$.PLAYING) && e.num_users_visible_with_game_activity++),
                    null != n.user.avatarDecoration && e.num_users_visible_with_avatar_decoration++,
                    n.user.collectibles?.nameplate != null && e.num_users_visible_with_nameplate++),
                e
            ),
            {
                num_users_visible: 0,
                num_users_visible_with_mobile_indicator: 0,
                num_users_visible_with_game_activity: 0,
                num_users_visible_with_activity: 0,
                num_users_visible_with_avatar_decoration: 0,
                num_users_visible_with_nameplate: 0,
            },
        );
        ((this.lastReportedAnalyticsChannel = this.props.channel.id),
            eM.Ay.trackWithMetadata(ec.HAw.MEMBER_LIST_VIEWED, { ...i }));
    };
    render() {
        let { groups: e, listId: n, channel: t, sectionHeight: i } = this.props;
        return (0, l.jsx)(N.sk, {
            children: (r) =>
                (0, l.jsx)(sL.V0, {
                    children: (s) =>
                        (0, l.jsx)("aside", {
                            className: a()(eh.yg, eh.ML),
                            "aria-labelledby": s,
                            children: (0, l.jsx)(ao.F, {
                                component: (0, l.jsx)(ad.A, {
                                    children: (0, l.jsx)(ao.H, {
                                        id: s,
                                        children: q.intl.format(q.t.JBQxV6, {
                                            channel: (0, tF.m1)(t, et.default, rA.A),
                                        }),
                                    }),
                                }),
                                children: (0, l.jsx)(j.PR, {
                                    children: (t) => {
                                        let { ref: s, role: o, ...d } = t;
                                        return (0, l.jsx)(
                                            R.OZ,
                                            {
                                                role: o,
                                                "aria-label": q.intl.string(q.t["9Oq93m"]),
                                                ref: (e) => {
                                                    ((this._list = e),
                                                        (this.props.listRef.current = e),
                                                        (s.current = e?.getScrollerNode() ?? null));
                                                },
                                                className: a()(eh.ol, { [eh.Ij]: S.Fr }),
                                                paddingTop: 0,
                                                sectionHeight: i,
                                                rowHeight: this.getRowHeightComputer(),
                                                renderSection: this.renderSection,
                                                renderRow: this.renderRow,
                                                sections: e.map((e) => e.count),
                                                onScroll: this.handleScroll,
                                                fade: !0,
                                                ...d,
                                                ...r,
                                            },
                                            n,
                                        );
                                    },
                                }),
                            }),
                        }),
                }),
        });
    }
}
function hE(e) {
    let { channel: n, className: t } = e,
        { analyticsLocations: i } = (0, k.Ay)(D.A.MEMBER_LIST),
        s = (0, A.bG)([P.Ay], () => P.Ay.keyboardModeEnabled),
        o = (0, A.cf)([dW.Ay], () => dW.Ay.getProps(n.guild_id, n.id)),
        {
            rows: d,
            groups: c,
            version: u,
            updateMaxRowSeen: h,
        } = (function (e) {
            let {
                    memberStoreProps: { groups: n, rows: t, version: i },
                    channelId: l,
                    guildId: s,
                } = e,
                [a, o] = r.useState(!1),
                {
                    requestId: d,
                    entries: c,
                    impressionCappedEntryIds: u,
                } = (function (e) {
                    var n, t;
                    let i,
                        l,
                        s = (function (e) {
                            let { entries: n, channelId: t } = e,
                                i = (0, A.bG)([eU.A], () => eU.A.getChannel(t)),
                                l = i?.guild_id,
                                s = r.useRef(new Set()),
                                a = r.useMemo(() => {
                                    let e = new Set(n?.map((e) => e.author_id));
                                    return ((0, uy.v)([...s.current], [...e]) || (s.current = e), s.current);
                                }, [n]);
                            r.useEffect(() => {
                                null != l &&
                                    Array.from(a).forEach((e) => {
                                        hn.A.requestMember(l, e);
                                    });
                            }, [a, l]);
                            let o = (0, A.yK)(
                                    [J.Ay],
                                    () => {
                                        if (null == l) return ht;
                                        let e = [];
                                        for (let n of a) J.Ay.isMember(l, n) && e.push(n);
                                        return e;
                                    },
                                    [a, l],
                                ),
                                d = r.useMemo(() => {
                                    if (null == i || 0 === o.length) return hi;
                                    let e = new Set();
                                    for (let n of o) {
                                        let t = es.cc({ user: n, context: i });
                                        he.zy(t, X.xB.VIEW_CHANNEL) && e.add(n);
                                    }
                                    return e;
                                }, [o, i]);
                            return r.useMemo(() => n?.filter((e) => d.has(e.author_id)), [n, d]);
                        })({
                            entries:
                                ((n = (0, hr.A)({ id: dY.X1.GLOBAL_FEED })),
                                (i = (0, A.yK)([u4.A], () => n?.filter((e) => !u4.A.isAuthorLeftVoice(e)) ?? [], [n])),
                                null == n ? void 0 : i),
                            channelId: e,
                        }),
                        { entries: a, filteredIds: o } =
                            ((t = r.useMemo(() => s?.filter((e) => hs.has(e.content_type)), [s])),
                            (l = (0, A.bG)(
                                [dD.A, u5.A],
                                () => {
                                    let e = u5.A.getDebugImpressionCappingDisabled();
                                    return !(0, u8.sE)("useFilterImpressionCappedContent") || e
                                        ? hl
                                        : dD.A.getImpressionCappedItemIds();
                                },
                                [t],
                            )),
                            r.useMemo(() => {
                                if (null == t) return { entries: t, filteredIds: hl };
                                let e = new Set();
                                return {
                                    entries: t.filter((n) => !!(0, d2.JM)(n) || !l.has(n.id) || (e.add(n.id), !1)),
                                    filteredIds: e,
                                };
                            }, [t, l])),
                        d = (0, A.bG)([u5.A], () => u5.A.getFeedRequestId(dY.X1.GLOBAL_FEED)),
                        c = r.useContext(dT).useInjectEntriesWithPreviewData(a),
                        u = r.useMemo(() => new Set(a?.map(u4.$)), [a]);
                    return {
                        requestId: d,
                        entries: r.useMemo(
                            () =>
                                c?.filter(
                                    (e) =>
                                        e.content_type !== dI.ContentInventoryEntryType.LAUNCHED_ACTIVITY ||
                                        u.has((0, u4.$)(e)),
                                ),
                            [c, u],
                        ),
                        impressionCappedEntryIds: o,
                    };
                })(l),
                h = (0, A.bG)([dD.A], () => dD.A.hidden),
                p = (0, A.bG)([u7.A], () => u7.A.isFocused()),
                m = (0, A.bG)([eU.A], () => eU.A.getChannel(l)),
                g = (0, A.bG)([iA.A], () => iA.A.getGuild(s), [s]),
                f = ((0, u9.T)(g) ?? !1) && m?.isForumChannel() === !1,
                [I, x, C, y] = r.useMemo(() => {
                    let e;
                    if (null == c || 0 === c.length || null == d || !f) return [n, t, i];
                    let r = a ? c.length : 3,
                        u = c.slice(0, r);
                    e = h
                        ? [{ type: dW.S9.HIDDEN_CONTENT_INVENTORY }]
                        : u.map((e) => ({ type: dW.S9.CONTENT_INVENTORY, entry: e, requestId: d }));
                    let A = {
                        id: dw,
                        type: dW.S9.CONTENT_INVENTORY_GROUP,
                        key: dw,
                        count: e.length,
                        index: t.length,
                        title: q.intl.string(q.t["6gwSFY"]),
                        onToggleExpand: function () {
                            o((e) => {
                                let n = !e;
                                return (
                                    el.default.track(ec.HAw.MEMBERLIST_CONTENT_FEED_TOGGLED, {
                                        channel_id: l,
                                        guild_id: s,
                                        expanded: n,
                                    }),
                                    n
                                );
                            });
                        },
                        expanded: a,
                        expandedCount: c.length,
                        feedHeight: e.map(uZ).reduce((e, n) => e + n, 0),
                    };
                    return [[A, ...n], [...t, A, ...e], Math.random(), e];
                }, [l, c, a, n, s, d, t, i, h, f]),
                b = r.useRef(0),
                j = r.useRef(c),
                _ = r.useRef(void 0),
                S = r.useRef({ impressionCappedEntryIds: u }),
                v = r.useCallback(
                    (e) => {
                        let n = Math.floor(e / 72),
                            t = Math.min(y?.length ?? 0, n);
                        b.current = Math.max(b.current, t);
                    },
                    [y],
                );
            return (
                r.useEffect(() => {
                    j.current = c;
                }, [c]),
                r.useEffect(() => {
                    S.current = { impressionCappedEntryIds: u };
                }, [u]),
                r.useEffect(
                    () => (
                        (b.current = 0),
                        (_.current = Date.now()),
                        () => {
                            if (null == d || null == _.current || Date.now() - _.current < 3e3) return;
                            let e = j.current?.map((e) => e.id) ?? [],
                                n = e.slice(0, b.current);
                            !h &&
                                p &&
                                f &&
                                (dz(ec.HAw.RANKING_ITEMS_SEEN_MUST_BE_SAMPLED, {
                                    request_id: d,
                                    first_shown_at: _.current,
                                    item_ids: n,
                                    surface_type: dY.UG.GUILD_MEMBER_LIST,
                                    channel_id: l,
                                    guild_id: s,
                                    all_item_ids: e,
                                    impression_capped_item_ids: [...S.current.impressionCappedEntryIds],
                                }),
                                (0, u8.sE)("useInjectContentInventoryFeed") &&
                                    E.h.dispatch({ type: "CONTENT_INVENTORY_TRACK_ITEM_IMPRESSIONS", itemIds: n }));
                        }
                    ),
                    [d, l, s, h, p, f],
                ),
                { groups: I, rows: x, version: C, updateMaxRowSeen: v }
            );
        })({ memberStoreProps: o, channelId: n.id, guildId: n.guild_id }),
        p = r.useRef(null),
        m = r.useRef(null);
    r.useEffect(() => {
        "u" < typeof document ||
            (null != document.activeElement &&
                document.activeElement !== document.body &&
                m.current?.focus({ preventScroll: !0 }));
    }, []);
    let g = (0, dg.W)("lg") + (0, dg.W)("xxs"),
        f = r.useCallback(
            (e, n) => {
                let t = p.current;
                if (null == t) return;
                let i = n === dG || n === dU ? 0 : parseInt(n, 10),
                    [l, r] = t.getSectionRowFromIndex(i);
                t.scrollToIndex({
                    section: l,
                    row: r,
                    padding: 42 * (0 === l && 0 === r),
                    callback: () => {
                        requestAnimationFrame(() => document.querySelector(e)?.focus({ preventScroll: !0 }));
                    },
                });
            },
            [42],
        ),
        I = r.useCallback(
            () =>
                new Promise((e) => {
                    let n = p.current;
                    if (null == n) return e();
                    n.scrollToTop({ callback: () => requestAnimationFrame(() => e()) });
                }),
            [],
        ),
        x = r.useCallback(
            () =>
                new Promise((e) => {
                    let n = p.current;
                    if (null == n) return e();
                    n.scrollToBottom({
                        callback() {
                            requestAnimationFrame(() => setTimeout(e, 100));
                        },
                    });
                }),
            [],
        ),
        C = (0, _.Ay)({ id: `members-${n.id}`, setFocus: f, isEnabled: s, scrollToStart: I, scrollToEnd: x });
    return (0, l.jsx)(k.f5, {
        value: i,
        children: (0, l.jsxs)("div", {
            ref: m,
            tabIndex: -1,
            className: a()(eh.kL, t),
            children: [
                (0, l.jsx)(hu, { guildId: n.guild_id }),
                (0, l.jsx)(j.hD, {
                    navigator: C,
                    children: (0, l.jsx)(hx, {
                        ...e,
                        ...o,
                        version: u,
                        groups: c,
                        rows: d,
                        listRef: p,
                        updateMaxContentFeedRowSeen: h,
                        sectionHeight: 18 + g,
                        rowHeight: 42,
                    }),
                }),
            ],
        }),
    });
}
function hC(e) {
    let { channel: n, className: t } = e,
        i = r.useDeferredValue(n);
    return r.useMemo(() => (0, l.jsx)(dN, { children: (0, l.jsx)(hE, { channel: i, className: t }) }), [i, t]);
}
var hy = t(888904);
let hb = () => (
    r.useEffect(() => {
        eM.Ay.trackWithMetadata(ec.HAw.GUILD_OUTAGE_VIEWED, {});
    }, []),
    (0, l.jsxs)("div", {
        className: hy.kL,
        children: [
            (0, l.jsxs)(l9.A, {
                keepToastsBelow: !0,
                toolbar: (0, l.jsx)(r.Fragment, {}),
                children: [
                    (0, l.jsx)(l9.A.Icon, { icon: d9.TextIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(l9.A.Title, { children: q.intl.string(q.t["8LKchl"]) }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: hy.Qs,
                children: [
                    (0, l.jsx)(M.D, {
                        className: hy.Zd,
                        variant: "heading-lg/medium",
                        children: q.intl.string(q.t.m9gRVN),
                    }),
                    (0, l.jsx)(v.E, {
                        className: hy.fh,
                        variant: "body-md/normal",
                        children: q.intl.string(q.t.wC3j56),
                    }),
                ],
            }),
        ],
    })
);
var hj = t(909735),
    h_ = t(377045),
    hS = t(108926),
    hv = t(746080);
t(886707);
var hT = t(516607),
    hN = t(999900);
function hR() {
    return (0, l.jsx)("div", { className: hN.wG, children: (0, l.jsx)(g.y, {}) });
}
let hL = (0, tJ.Fe)({
    createPromise: () =>
        Promise.all([
            t.e(229511),
            t.e(599660),
            t.e(487146),
            t.e(426136),
            t.e(221933),
            t.e(470006),
            t.e(500194),
            t.e(245553),
            t.e(131992),
            t.e(351598),
            t.e(920365),
            t.e(605967),
            t.e(704374),
            t.e(777848),
            t.e(846083),
            t.e(689160),
            t.e(623685),
            t.e(722652),
            t.e(421225),
            t.e(218911),
            t.e(856656),
        ]).then(t.bind(t, 100462)),
    webpackId: 100462,
    renderLoader: hR,
    name: "ForumChannel",
});
function hM() {
    return Promise.all([
        t.e(366451),
        t.e(368991),
        t.e(732130),
        t.e(655282),
        t.e(272807),
        t.e(593779),
        t.e(65206),
        t.e(656997),
        t.e(828849),
        t.e(944121),
        t.e(375971),
        t.e(792818),
        t.e(720243),
        t.e(655910),
        t.e(794188),
        t.e(543876),
        t.e(684119),
        t.e(114785),
        t.e(619079),
        t.e(834541),
        t.e(907467),
        t.e(102170),
        t.e(28094),
        t.e(371547),
        t.e(928039),
        t.e(389684),
        t.e(494653),
        t.e(934081),
        t.e(253768),
        t.e(249727),
        t.e(686047),
        t.e(700792),
        t.e(552172),
        t.e(90085),
        t.e(387530),
        t.e(984105),
        t.e(229292),
        t.e(309291),
        t.e(144179),
        t.e(829260),
        t.e(469709),
        t.e(555732),
        t.e(321243),
        t.e(228590),
        t.e(124916),
        t.e(79216),
        t.e(545006),
        t.e(419360),
        t.e(949013),
        t.e(202669),
        t.e(256373),
        t.e(587732),
        t.e(499353),
        t.e(297663),
        t.e(40811),
        t.e(420577),
        t.e(961246),
        t.e(360536),
        t.e(704374),
        t.e(300619),
        t.e(622962),
        t.e(465694),
        t.e(874821),
        t.e(13107),
        t.e(932011),
        t.e(769014),
        t.e(815057),
        t.e(432243),
        t.e(241411),
        t.e(48986),
        t.e(45916),
        t.e(678827),
        t.e(606913),
        t.e(314117),
        t.e(291553),
        t.e(277749),
        t.e(61924),
        t.e(215980),
        t.e(842492),
        t.e(230761),
        t.e(530314),
        t.e(586546),
        t.e(792461),
    ]).then(t.bind(t, 540462));
}
let hO = (0, tJ.Fe)({ createPromise: hM, webpackId: 540462, name: "ChannelCall", renderLoader: hR });
function hP() {
    return Promise.all([
        t.e(834541),
        t.e(366451),
        t.e(368991),
        t.e(732130),
        t.e(655282),
        t.e(272807),
        t.e(593779),
        t.e(65206),
        t.e(656997),
        t.e(828849),
        t.e(944121),
        t.e(375971),
        t.e(792818),
        t.e(720243),
        t.e(494653),
        t.e(389684),
        t.e(655910),
        t.e(794188),
        t.e(543876),
        t.e(153965),
        t.e(700792),
        t.e(552172),
        t.e(90085),
        t.e(387530),
        t.e(984105),
        t.e(229292),
        t.e(309291),
        t.e(144179),
        t.e(829260),
        t.e(469709),
        t.e(555732),
        t.e(321243),
        t.e(228590),
        t.e(124916),
        t.e(79216),
        t.e(545006),
        t.e(419360),
        t.e(949013),
        t.e(202669),
        t.e(256373),
        t.e(587732),
        t.e(499353),
        t.e(297663),
        t.e(40811),
        t.e(420577),
        t.e(961246),
        t.e(360536),
        t.e(704374),
        t.e(300619),
        t.e(465694),
        t.e(874821),
        t.e(13107),
        t.e(769014),
        t.e(432243),
        t.e(241411),
        t.e(48986),
        t.e(45916),
        t.e(678827),
        t.e(606913),
        t.e(314117),
        t.e(291553),
        t.e(277749),
        t.e(61924),
        t.e(215980),
        t.e(842492),
        t.e(230761),
        t.e(530314),
        t.e(564001),
        t.e(206328),
    ]).then(t.bind(t, 293785));
}
let hD = (0, tJ.Fe)({ createPromise: hP, webpackId: 293785, name: "StageChannelCall", renderLoader: hR }),
    hk = (0, tJ.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(969016),
                t.e(382516),
                t.e(213704),
                t.e(791679),
                t.e(855151),
                t.e(18420),
                t.e(527552),
                t.e(583518),
                t.e(671367),
                t.e(428235),
                t.e(966016),
                t.e(462984),
                t.e(322274),
                t.e(820076),
                t.e(79171),
                t.e(955741),
                t.e(886191),
                t.e(662368),
            ]).then(t.bind(t, 869084)),
        webpackId: 869084,
        name: "SearchResults",
        renderLoader: function () {
            return (0, l.jsx)(sA.A, {});
        },
    }),
    hw = (0, tJ.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(952817),
                t.e(424216),
                t.e(877730),
                t.e(611899),
                t.e(18420),
                t.e(527552),
                t.e(213704),
                t.e(487873),
                t.e(765626),
                t.e(683302),
                t.e(728136),
                t.e(507775),
                t.e(636002),
                t.e(428235),
                t.e(966016),
                t.e(508263),
                t.e(462984),
                t.e(218489),
                t.e(322274),
                t.e(466913),
                t.e(71719),
                t.e(213848),
            ]).then(t.bind(t, 956972)),
        webpackId: 956972,
        name: "GuildMemberModViewSidebar",
    }),
    hG = (0, tJ.Fe)({
        createPromise: () =>
            Promise.all([t.e(276604), t.e(269178), t.e(51919), t.e(53923), t.e(90445)]).then(t.bind(t, 839964)),
        webpackId: 839964,
        name: "FriendsSidebar",
    });
function hU(e) {
    let { channel: n, guild: t, showTopic: i } = e,
        r = (0, rY.ZF)(n, "channel_header_label");
    return (0, l.jsxs)(l.Fragment, {
        children: [r ? (0, l.jsx)(rY.yw, { channel: n }) : null, i ? (0, iw.EP)(n, t, r ? "bar" : "dot") : null],
    });
}
class hF extends r.PureComponent {
    state = { topicExpanded: !1, threadSidebarWidth: void 0, isThreadSidebarFloating: !1 };
    componentDidMount() {
        ((0, as.d0)("guild_channel"), this.maybePreloadChannelCall());
    }
    componentDidUpdate(e) {
        (null != this.props.channel &&
            null != e.channel &&
            this.props.channel.id !== e.channel.id &&
            this.state.topicExpanded &&
            this.setState({ topicExpanded: !1 }),
            this.props.channel?.type !== e.channel?.type && this.maybePreloadChannelCall(),
            this.openChannelModal());
    }
    isChatInSidebar() {
        let { channel: e } = this.props;
        return null != e && (0, du.ZV)(e.type);
    }
    isAppChannelSearchInSidebar() {
        return this.props.channel?.type === ec.rbe.GUILD_APP && !this.props.isAppChannelChatExpanded;
    }
    maybePreloadChannelCall() {
        let e = this.props.channel?.type;
        e === ec.rbe.GUILD_VOICE || (e === ec.rbe.GUILD_STAGE_VOICE && this.props.isStageUnifiedCall)
            ? hM()
            : e === ec.rbe.GUILD_STAGE_VOICE && hP();
    }
    handleTitleParentClick = () => {
        let { parentChannel: e } = this.props;
        null != e && (0, i3.iN)(e.id);
    };
    _handleContextMenu = (e, n) => {
        switch (n.type) {
            case ec.rbe.GUILD_VOICE:
            case ec.rbe.GUILD_ANNOUNCEMENT:
            case ec.rbe.GUILD_TEXT:
            case ec.rbe.GUILD_FORUM:
            case ec.rbe.GUILD_MEDIA:
            case ec.rbe.GUILD_APP:
                this.openChannelContextMenu(e, n);
                break;
            case ec.rbe.ANNOUNCEMENT_THREAD:
            case ec.rbe.PUBLIC_THREAD:
            case ec.rbe.PRIVATE_THREAD:
                this.openThreadContextMenu(e, n);
                break;
            case ec.rbe.DM:
                this.openDMContextMenu(e, n);
        }
    };
    handleContextMenu = (e) => {
        (d()(null != this.props.channel, "Missing channel in Channel.handleContextMenu"),
            this._handleContextMenu(e, this.props.channel));
    };
    handleParentContextMenu = (e) => {
        (d()(null != this.props.parentChannel, "Missing parentChannel in Channel.handleParentContextMenu"),
            this._handleContextMenu(e, this.props.parentChannel));
    };
    handleThreadSidebarResize = (e, n) => {
        this.setState({ threadSidebarWidth: e, isThreadSidebarFloating: n });
    };
    openUserProfile = () => {
        let { channel: e } = this.props;
        (d()(e?.isPrivate(), "Missing private channel in Channel.openUserProfile"),
            (0, n6.openUserProfileModal)({
                userId: e.getRecipientId(),
                guildId: e.guild_id,
                channelId: e.id,
                sourceAnalyticsLocations: [D.A.CHANNEL_HEADER],
            }));
    };
    openChannelContextMenu(e, n) {
        let { guild: i } = this.props;
        (d()(null != n, "Missing channel in Channel.openChannelContextMenu"),
            d()(null != i, "Missing guild in Channel.openChannelContextMenu"),
            (0, b.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    t.e(926132),
                    t.e(309004),
                    t.e(430997),
                    t.e(379995),
                    t.e(544058),
                    t.e(591377),
                    t.e(35723),
                    t.e(256372),
                    t.e(29542),
                    t.e(135610),
                ]).then(t.bind(t, 834881));
                return (t) => (0, l.jsx)(e, { ...t, channel: n, guild: i });
            }));
    }
    openThreadContextMenu(e, n) {
        (d()(null != n, "Missing channel in Channel.openChannelContextMenu"),
            (0, b.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    t.e(926132),
                    t.e(491001),
                    t.e(965789),
                    t.e(231140),
                    t.e(771150),
                    t.e(420105),
                ]).then(t.bind(t, 949488));
                return (t) => (0, l.jsx)(e, { ...t, channel: n });
            }));
    }
    openDMContextMenu(e, n) {
        d()(null != n, "Missing channel in Channel.openDMContextMenu");
        let i = et.default.getUser(n.getRecipientId());
        (d()(null != i, "Missing user in Channel.openDMContextMenu"),
            (0, b.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    t.e(463317),
                    t.e(926132),
                    t.e(893190),
                    t.e(146652),
                    t.e(491001),
                    t.e(189673),
                    t.e(797558),
                    t.e(576432),
                    t.e(451162),
                    t.e(576665),
                    t.e(245996),
                    t.e(965789),
                    t.e(700792),
                    t.e(552172),
                    t.e(529422),
                    t.e(823427),
                    t.e(150773),
                    t.e(309291),
                    t.e(307059),
                    t.e(17244),
                    t.e(298199),
                    t.e(861649),
                    t.e(439778),
                ]).then(t.bind(t, 385913));
                return (t) => (0, l.jsx)(e, { ...t, user: i, channelSelected: !0, channel: n });
            }));
    }
    renderJoinRequestInterviewButtons = () => {
        let { channel: e } = this.props;
        return e?.hasFlag(hv.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)
            ? (0, l.jsx)(lb.A, { channelId: e.id, showTrailingDivider: !0 })
            : null;
    };
    renderClipsEnabledIndicatorToolbarItem = () => {
        let { inCall: e, voiceChannel: n } = this.props;
        return e ? (0, l.jsx)(tU.A, { channelId: null != n ? n.id : null }) : null;
    };
    renderStreamQualityLiveIndicatorToolbarItem = () => {
        let { selectedParticipant: e, premiumIndicatorEnabled: n } = this.props;
        return e?.type !== cb.lp.STREAM
            ? null
            : (0, l.jsx)(
                  lC.A,
                  { size: ch.Ay.Sizes.LARGE, participant: e, showQuality: !0, premiumIndicator: n },
                  "live-indicator",
              );
    };
    renderHeaderToolbar = () => {
        let {
            channel: e,
            parentChannel: n,
            isLurking: t,
            showCall: i,
            showActivityPanel: r,
            showFramePanel: s,
            dmAppChannelApplicationId: a,
            dmAvailableAppId: o,
        } = this.props;
        d()(null != e, "Missing channel in Channel.renderHeaderToolbar");
        let c = [];
        if (e.isSystemDM()) return c;
        switch (e.type) {
            case ec.rbe.GUILD_STAGE_VOICE:
            case ec.rbe.GUILD_VOICE:
                break;
            case ec.rbe.DM:
                if (null != o) {
                    let n = null != a,
                        t = q.intl.string(n ? nf.default.dfMGct : nf.default.qpnmTJ);
                    c.push(
                        (0, l.jsx)(
                            l9.A.Icon,
                            {
                                icon: f.AppsIcon,
                                tooltip: t,
                                "aria-label": t,
                                selected: n,
                                onClick: () => (n ? (0, nc.gu)(e.id) : (0, nc.YF)(e.id)),
                            },
                            "toggle-dm-app",
                        ),
                    );
                }
                (c.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    c.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    c.push((0, l.jsx)(rx, { channel: e }, "calls")),
                    c.push((0, l.jsx)(lB.A, { channel: e }, "pins")),
                    c.push((0, l.jsx)(rE.Ay, { channel: e, tooltip: q.intl.string(q.t["PWkO7+"]) }, "invite")),
                    c.push((0, l.jsx)(rG, { channel: e, showCallOrActivityPanel: i || r || s }, "profile")),
                    c.push((0, l.jsx)(rN, { channel: e }, "safety_tools")));
                break;
            case ec.rbe.GROUP_DM:
                (c.push(this.renderJoinRequestInterviewButtons()),
                    c.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    c.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    c.push((0, l.jsx)(rx, { channel: e }, "calls")),
                    c.push((0, l.jsx)(lB.A, { channel: e }, "pins")),
                    e.isManaged() ||
                        c.push((0, l.jsx)(rE.Ay, { channel: e, tooltip: q.intl.string(q.t.NB5DFD) }, "invite")),
                    c.push((0, l.jsx)(lH, { channelId: e.id }, "members")));
                break;
            case ec.rbe.ANNOUNCEMENT_THREAD:
            case ec.rbe.PRIVATE_THREAD:
            case ec.rbe.PUBLIC_THREAD:
                (c.push((0, l.jsx)(tk, { channel: e }, "cap")),
                    e.isModeratorReportChannel() && c.push((0, l.jsx)(lt, { channel: e })),
                    null == n || n.isForumLikeChannel() || c.push((0, l.jsx)(s5.A, { channel: n }, "browser")),
                    e.isVocalThread() && c.push((0, l.jsx)(rO, { channel: e }, "thread-call")),
                    c.push((0, l.jsx)(lo, { channel: e }, "notifications")),
                    c.push((0, l.jsx)(lB.A, { channel: e }, "pins")),
                    e.isArchivedThread() || c.push((0, l.jsx)(lH, { channelId: e.id }, "members")),
                    null != n && (0, eC.pk)(e) && c.push((0, l.jsx)(lq, { channel: e }, "summaries")),
                    c.push((0, l.jsx)(ae.A, { channel: e }, "threads-overflow")));
                break;
            case ec.rbe.GUILD_ANNOUNCEMENT:
            case ec.rbe.GUILD_TEXT:
                (c.push((0, l.jsx)(s5.A, { channel: e }, "browser")),
                    t || c.push((0, l.jsx)(lV.A, { channel: e }, "notifications")),
                    c.push((0, l.jsx)(lB.A, { channel: e }, "pins")),
                    (0, tQ.PD)(e.guild_id, "channel_header") && c.push((0, l.jsx)(lF, {}, "conversations")),
                    c.push((0, l.jsx)(lH, { channelId: e.id }, "members")),
                    (0, eC.pk)(e) && c.push((0, l.jsx)(lq, { channel: e }, "summaries")),
                    c.push((0, l.jsx)(t$, { channel: e }, "conjure-close")));
                break;
            case ec.rbe.GUILD_APP:
                if (this.props.isAppChannelChatExpanded) {
                    (c.push((0, l.jsx)(s5.A, { channel: e }, "browser")),
                        t || c.push((0, l.jsx)(lV.A, { channel: e }, "notifications")),
                        c.push((0, l.jsx)(lB.A, { channel: e }, "pins")),
                        c.push((0, l.jsx)(lH, { channelId: e.id }, "members")));
                    break;
                }
                c.push((0, l.jsx)(ti, { channel: e, isLurking: t }, "app-channel-actions"));
                break;
            case ec.rbe.GUILD_FORUM:
            case ec.rbe.GUILD_MEDIA:
                (e.isGameInvitesChannel() && c.push((0, l.jsx)(l8, {}, "game-invite-channel-learn-more")),
                    t ||
                        (c.push((0, l.jsx)(l2, { channel: e }, "forum-onboarding")),
                        c.push((0, l.jsx)(lV.A, { channel: e }, "notifications"))),
                    __OVERLAY__ || c.push((0, l.jsx)(lH, { channelId: e.id }, "members")));
                break;
            case ec.rbe.GUILD_DIRECTORY:
                c.push((0, l.jsx)(lH, { channelId: e.id }, "members"));
        }
        return c;
    };
    renderMobileToolbar = () => {
        let { channel: e } = this.props;
        d()(null != e, "Missing channel in Channel.renderHeaderToolbar");
        let n = [];
        if (e.isSystemDM()) return n;
        switch (e.type) {
            case ec.rbe.GUILD_STAGE_VOICE:
            case ec.rbe.GUILD_VOICE:
            case ec.rbe.DM:
                break;
            case ec.rbe.GROUP_DM:
                n.push((0, l.jsx)(lH, { channelId: e.id }, "members"));
                break;
            case ec.rbe.ANNOUNCEMENT_THREAD:
            case ec.rbe.PRIVATE_THREAD:
            case ec.rbe.PUBLIC_THREAD:
                e.isArchivedThread() || n.push((0, l.jsx)(lH, { channelId: e.id }, "members"));
                break;
            case ec.rbe.GUILD_ANNOUNCEMENT:
            case ec.rbe.GUILD_TEXT:
            case ec.rbe.GUILD_FORUM:
            case ec.rbe.GUILD_MEDIA:
            case ec.rbe.GUILD_DIRECTORY:
                n.push((0, l.jsx)(lH, { channelId: e.id }, "members"));
        }
        return n;
    };
    renderFollowButton = () => {
        let { showFollowButton: e, channel: n } = this.props;
        return e && null != n
            ? (0, l.jsx)("div", {
                  className: hN.u8,
                  children: (0, l.jsx)(I.$, {
                      variant: "secondary",
                      size: "sm",
                      text: q.intl.string(q.t["3aOv+h"]),
                      onClick: () =>
                          (0, m.mM)(async () => {
                              let { default: e } = await Promise.all([t.e(836178), t.e(670774)]).then(
                                  t.bind(t, 464035),
                              );
                              return (t) => (0, l.jsx)(e, { channel: n, ...t });
                          }),
                  }),
              })
            : null;
    };
    renderHeaderBar = () => {
        let { channel: e, pseudoGuildContent: n } = this.props;
        d()(null != e, "Missing channel in Channel.renderHeaderBar");
        let t = n?.Header;
        return (0, l.jsx)("div", {
            className: hN.SC,
            children:
                null != t
                    ? (0, l.jsx)(t, {
                          channel: e,
                          onContextMenu: this.handleContextMenu,
                          renderDefault: this.renderDefaultHeaderBar,
                      })
                    : this.renderDefaultHeaderBar(),
        });
    };
    renderDefaultHeaderBar = () => {
        let {
            channel: e,
            channelName: n,
            parentChannel: t,
            guild: i,
            guildId: r,
            showActivityPanel: s,
            showFramePanel: o,
            hasVideo: c,
            showHeaderGuildBreadcrumb: u,
            isAppChannelChatExpanded: h,
            appChannelHeaderConfig: A,
        } = this.props;
        (d()(null != e, "Missing channel in Channel.renderDefaultHeaderBar"),
            d()(null != n, "Should not be null if channel is not null."));
        let p = e.isDM() && !e.isSystemDM() ? this.openUserProfile : u ? () => (0, i3.iN)(e.id) : void 0,
            m = t?.guild_id != null && t?.id != null ? this.handleTitleParentClick : void 0,
            g = this.shouldRenderCall(),
            f = s || o,
            E =
                h ||
                g ||
                f ||
                e.type !== ec.rbe.GUILD_APP ||
                A?.mode !== "default" ||
                null == A.backgroundColor ||
                "transparent" === A.backgroundColor
                    ? null
                    : (0, no.Fg)(A.backgroundColor, A.tone),
            C = g || f || E?.backgroundColor != null,
            y = c && g ? ec.NJ8.DARK : E?.theme === "light" ? ec.NJ8.LIGHT : E?.theme === "dark" ? ec.NJ8.DARK : void 0,
            b = (0, l.jsx)(x.N, {
                theme: y,
                children: (s) =>
                    (0, l.jsxs)(
                        l9.A,
                        {
                            guildId: r,
                            channelId: e.id,
                            channelType: e.type,
                            hideSearch: e.isDirectory() || this.isAppChannelSearchInSidebar(),
                            toolbar: this.renderHeaderToolbar(),
                            mobileToolbar: this.renderMobileToolbar(),
                            className: a()(hN.DD, s, { [hN.zh]: e.type === ec.rbe.GROUP_DM }),
                            transparent: C,
                            hidden: o,
                            keepToastsBelow: !0,
                            "aria-label": q.intl.string(q.t.BIYAqa),
                            children: [
                                u && (0, l.jsx)(iw.i$, { channel: e, guild: i, caretPosition: "right" }),
                                (0, iw.zF)({
                                    channel: e,
                                    channelName: n,
                                    parentChannel: t,
                                    guild: i,
                                    hasVideo: c,
                                    isAppChannelChatExpanded: h,
                                    handleContextMenu: this.handleContextMenu,
                                    handleParentContextMenu: this.handleParentContextMenu,
                                    handleClick: p,
                                    handleParentClick: m,
                                    renderFollowButton: this.renderFollowButton,
                                }),
                                (0, l.jsx)(hU, { channel: e, guild: i, showTopic: !h && !u }),
                                h
                                    ? (0, l.jsx)("div", { className: hN.u8, children: (0, l.jsx)(tT, { channel: e }) })
                                    : u
                                      ? (0, l.jsx)("div", {
                                            className: hN.u8,
                                            children: (0, l.jsx)(I.$, {
                                                onClick: () => (0, tv.uh)(e.guild_id, e.id),
                                                variant: "secondary",
                                                size: "sm",
                                                text: q.intl.string(q.t.k5WiPf),
                                            }),
                                        })
                                      : null,
                            ],
                        },
                        `header-${e.id}`,
                    ),
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                E?.backgroundColor != null
                    ? (0, l.jsx)("div", { style: { background: E.backgroundColor }, children: b })
                    : b,
                (0, l.jsx)(sh.A, { channelId: e.id }),
            ],
        });
    };
    shouldRenderCall() {
        let { showCall: e, channelIsContentGated: n, spoilerGatingChannelId: t } = this.props;
        return !n && null == t && e;
    }
    renderCall() {
        let { channel: e, isStageUnifiedCall: n } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderCall"), !this.shouldRenderCall())) return null;
        switch (e.type) {
            case ec.rbe.GUILD_STAGE_VOICE:
                if (!n) return (0, l.jsx)(hD, { channel: e, popoutType: tO.N.NO_POPOUT }, e.id);
            case ec.rbe.GUILD_VOICE:
            case ec.rbe.DM:
            case ec.rbe.GROUP_DM:
            case ec.rbe.PUBLIC_THREAD:
            case ec.rbe.PRIVATE_THREAD:
                let t = this.props.height - 200;
                return (0, l.jsx)(
                    hO,
                    {
                        channel: e,
                        renderExternalHeader: this.renderHeaderBar,
                        maxHeight: t,
                        popoutType: tO.N.NO_POPOUT,
                    },
                    `call-${e.id}`,
                );
            default:
                return null;
        }
    }
    renderEmbeddedActivityPanel() {
        let { channel: e } = this.props,
            n = this.shouldRenderCall();
        if ((d()(null != e, "Missing channel in Channel.renderEmbeddedActivityPanel"), n)) return null;
        let t = this.props.height - 200;
        return (0, l.jsx)(ne, { maxHeight: t, renderExternalHeader: this.renderHeaderBar });
    }
    renderChat() {
        let {
            channel: e,
            guild: n,
            needSubscriptionToAccess: t,
            channelIsContentGated: i,
            spoilerGatingChannelId: r,
            showCall: s,
        } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderChat"), t))
            return (d()(null != n, "premium channels must exist within a guild"),
            e?.isRoleSubscriptionTemplatePreviewChannel())
                ? (0, l.jsx)(lR, { guildId: n.id })
                : (0, l.jsx)(lj.H, { guildId: n.id, children: (0, l.jsx)(lw, { channelId: e.id, guildId: n.id }) });
        if (i) return (0, l.jsx)(da, { guild: n, channel: e });
        if (null != r) return (0, l.jsx)(iU.A, { guild: n, channelId: r });
        if (e.isGuildVocal() || (e.isVocalThread() && s)) return null;
        if (e.isDirectory())
            return (
                d()(null != n, "directory channels must exist within a guild"), (0, l.jsx)(iO, { channel: e, guild: n })
            );
        if (e.isForumLikeChannel()) {
            d()(null != n, "forum channels must exist within a guild");
            let t = {
                isThreadSidebarFloating: this.state.isThreadSidebarFloating,
                threadSidebarWidth: this.state.threadSidebarWidth,
            };
            return (0, l.jsx)(hL, { channel: e, guild: n, sidebarState: t }, e.id);
        }
        return e.type !== ec.rbe.GUILD_APP || this.props.isAppChannelChatExpanded
            ? (0, l.jsx)(ik.A, { channel: e, guild: n, chatInputType: tG.oU.NORMAL }, null != n ? n.id : "home")
            : (0, l.jsx)(tS, { channel: e, showHeaderOverlay: this.props.hideAppChannelHeader }, e.id);
    }
    renderSidebar() {
        let { channel: e, needSubscriptionToAccess: n, section: t, pseudoGuildContent: i } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderSidebar"), __OVERLAY__ || n)) return null;
        let r = i?.SidePanel;
        return null == r
            ? this.renderDefaultSidebar()
            : (0, l.jsx)(r, { channel: e, section: t, renderDefault: this.renderDefaultSidebar });
    }
    renderDefaultSidebar = () => {
        let {
            channel: e,
            parentChannel: n,
            guild: t,
            section: i,
            showCall: r,
            showActivityPanel: s,
            showFramePanel: a,
        } = this.props;
        if (
            (d()(null != e, "Missing channel in Channel.renderDefaultSidebar"),
            i === ec.YvQ.PROFILE && e.isPrivate() && !r && !s && !a && null == this.props.dmAppChannelApplicationId)
        )
            return (0, l.jsx)(dt, { channel: e }, `private-channel-profile-${e.id}`);
        if (i === ec.YvQ.MEMBERS)
            switch (e.type) {
                case ec.rbe.GROUP_DM:
                    return (0, l.jsx)(sc, { channel: e }, `private-channel-recipients-${e.id}`);
                case ec.rbe.GUILD_DIRECTORY:
                case ec.rbe.GUILD_FORUM:
                case ec.rbe.GUILD_MEDIA:
                case ec.rbe.GUILD_ANNOUNCEMENT:
                case ec.rbe.GUILD_TEXT:
                case ec.rbe.GUILD_APP:
                    let o = !0 === ec.kvI.GUILD_THREADS_ONLY.has(e.type) ? e.id : (e.guild_id ?? e.id);
                    return (0, l.jsx)(hC, { channel: e }, `channel-members-${o}`);
                case ec.rbe.ANNOUNCEMENT_THREAD:
                    if (null != n) return (0, l.jsx)(hC, { channel: n }, `channel-members-${n.id}`);
                    break;
                case ec.rbe.PUBLIC_THREAD:
                case ec.rbe.PRIVATE_THREAD:
                    if (!e.isArchivedThread() && null != t)
                        return (0, l.jsx)(ef, { channel: e, guild: t }, `channel-members-${e.id}`);
            }
        else if (
            i === ec.YvQ.SEARCH &&
            !this.isAppChannelSearchInSidebar() &&
            null == this.props.dmAppChannelApplicationId
        )
            return (0, l.jsx)(hk, { guildId: t?.id, channelId: e.id });
        return null;
    };
    openChannelModal() {
        let {
            channel: e,
            guildId: n,
            hasModalOpen: i,
            showWelcomeModal: r,
            isLurking: s,
            isUnavailable: a,
            showRealNameModal: o,
        } = this.props;
        return (
            null == e ||
                null == n ||
                a ||
                i ||
                (o &&
                    (0, m.mM)(
                        async () => {
                            let { default: e } = await t.e(638763).then(t.bind(t, 201510));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => ly(rV.REAL_NAME_PROMPT, n), modalKey: "Guild Hub Real Name Modal" },
                    ),
                r &&
                    (0, m.mM)(
                        async () => {
                            let { default: e } = await Promise.all([t.e(99643), t.e(217388)]).then(t.bind(t, 538471));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => (0, dd.ry)(n, s), modalKey: "Guild Welcome Screen Modal" },
                    )),
            null
        );
    }
    renderThreadSidebar() {
        let e,
            {
                channel: n,
                section: t,
                channelSidebarState: i,
                guildSidebarState: r,
                width: s,
                channelIsContentGated: a,
                spoilerGatingChannelId: o,
                dmAppChannelApplicationId: d,
            } = this.props,
            c = null != d && null != n,
            u = this.isAppChannelSearchInSidebar() && t === ec.YvQ.SEARCH;
        if (null == r && null == i && !u && !c) return null;
        if (c) {
            if (a || null != o) return null;
            e = (0, l.jsx)(tz, { channel: n, onClose: () => (0, nc.gu)(n.id) });
        } else if (u && null != n) {
            if (a || null != o) return null;
            e = (0, l.jsx)(hS.A, { channelId: n.id, baseChannelId: n.id });
        } else if (t === ec.YvQ.SIDEBAR_CHAT && null != i) {
            if (a || null != o) return null;
            switch (i.type) {
                case sm.PE.CREATE_THREAD:
                    if (n?.isForumLikeChannel()) return null;
                    e = (0, l.jsx)(s2, {
                        parentChannelId: i.parentChannelId,
                        parentMessageId: i.parentMessageId,
                        location: i.location,
                    });
                    break;
                case sm.PE.VIEW_MOD_REPORT:
                    e = (0, l.jsx)(ar, { channelId: i.channelId, baseChannelId: i.baseChannelId });
                    break;
                case sm.PE.VIEW_CHANNEL: {
                    let t = eU.A.getChannel(i.channelId);
                    if (t?.isThread()) {
                        let t = n?.isForumLikeChannel() ? lg : ar;
                        e = (0, l.jsx)(t, { channelId: i.channelId });
                        break;
                    }
                    if (this.isChatInSidebar()) {
                        e = (0, l.jsx)(hS.A, { channelId: i.channelId, baseChannelId: i.channelId });
                        break;
                    }
                    return null;
                }
                case sm.PE.VIEW_MESSAGE_REQUEST:
                default:
                    return null;
            }
        }
        if (null != r && null == e)
            if (r.type !== sm.QV.GUILD_MEMBER_MOD_VIEW) return null;
            else {
                let { guildId: e, userId: n, moderatorReportId: t } = r.details;
                return (0, l.jsx)("div", {
                    style: { width: 480 },
                    className: hN.uC,
                    children: (0, l.jsx)(hw, {
                        guildId: e,
                        userId: n,
                        moderatorReportId: t,
                        onClose: () => sp.A.closeGuildSidebar(e),
                    }),
                });
            }
        if (null == e) return null;
        let h = s - 240 - (n?.type != null && ec.kvI.GUILD_THREADS_ONLY.has(n.type) ? 528 : 450);
        return (
            (h += 375),
            (0, l.jsx)(dp.A, {
                sidebarType:
                    n?.type != null && ec.kvI.GUILD_THREADS_ONLY.has(n.type) ? dp.X.PostSidebar : dp.X.ThreadSidebar,
                maxWidth: h,
                defaultWidth: c ? Math.min(560, Math.max(460, Math.floor(0.55 * h))) : void 0,
                persistOnResizeOnly: c,
                capturePointer: this.isChatInSidebar() || c,
                onWidthChange: this.handleThreadSidebarResize,
                children: e,
            })
        );
    }
    render() {
        let {
                channel: e,
                guild: n,
                formattedChannelName: t,
                isUnavailable: i,
                layout: r,
                section: s,
                hasModalOpen: o,
                guildSidebarState: d,
                hasTextActivityInPanelMode: c,
                friendsSidebarExperimentEnabled: u,
                canShowFriendsSidebar: h,
                friendsSidebarAppBarToggleEnabled: A,
                friendsSidebarCollapsed: p,
            } = this.props,
            { threadSidebarWidth: m, isThreadSidebarFloating: g } = this.state,
            f = h && r !== ec.DUB.FULL_SCREEN && (!A || !p),
            I = this.shouldRenderCall();
        if (i) return (0, l.jsx)(hb, {});
        if (null == e) return (0, l.jsx)(h_.A, { channelId: this.props.channelId });
        let x =
                (null != this.props.dmAppChannelApplicationId &&
                    !this.props.channelIsContentGated &&
                    null == this.props.spoilerGatingChannelId) ||
                s === ec.YvQ.SIDEBAR_CHAT ||
                (this.isAppChannelSearchInSidebar() && s === ec.YvQ.SEARCH),
            E = (0, hj.UN)("Channel"),
            C = null != d && !x,
            y = ((0, du.nO)(e.type) || this.props.isAppChannelChatExpanded) && !o,
            b = n?.name,
            j = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("div", {
                        "data-has-border": e.type !== ec.rbe.GUILD_VOICE || !I,
                        className: a()(hN.TE, {
                            [hN.js]: (x && !E) || C,
                            [hN.Rs]: x ? !E || g : C || f,
                            [hN.jl]: x && g,
                        }),
                        children: [
                            y
                                ? (0, l.jsx)(ex.A, {
                                      style: { right: x ? m : void 0 },
                                      className: hN.x4,
                                      channel: e,
                                      draftType: lA.C.ChannelMessage,
                                  })
                                : null,
                            I || c || this.props.hideAppChannelHeader ? null : this.renderHeaderBar(),
                            this.renderCall(),
                            this.renderEmbeddedActivityPanel(),
                            (0, l.jsxs)("div", {
                                className: a()(hN.Qs, { [hN.Oo]: r === ec.DUB.NO_CHAT }),
                                children: [this.renderChat(), this.renderSidebar()],
                            }),
                        ],
                    }),
                    this.renderThreadSidebar(),
                ],
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tZ.HI, { location: b, subsection: t ?? void 0 }),
                u ? (0, l.jsx)("div", { className: hN.zP, children: j }) : j,
                f && (0, l.jsx)(hG, {}),
            ],
        });
    }
}
let hH = (0, eE.A)(hF),
    hV = r.memo(function (e) {
        var n, t, i;
        let s,
            { providedChannel: a } = e,
            [o, d] = r.useState(null),
            c = (0, A.bG)([eF.Ay], () => eF.Ay.getChannelId()),
            g = (0, A.bG)([eF.Ay], () => eF.Ay.getVoiceChannelId()),
            f = (0, A.bG)([eU.A], () => a ?? eU.A.getChannel(c), [c, a]),
            I = (0, iD.DZ)(),
            x = (0, iD.e4)(f),
            b = (0, A.bG)([n8.A], () => n8.A.getGuildId()),
            j = (0, su.X)(b)?.content,
            _ = (0, tP.A)(),
            S = (0, A.bG)([eU.A], () => eU.A.getChannel(g), [g]),
            v = x?.parent_id,
            T = (0, A.bG)([eU.A], () => eU.A.getChannel(v), [v]),
            N = (0, A.bG)([iA.A], () => iA.A.getGuild(x?.guild_id), [x]),
            { needSubscriptionToAccess: R } = (0, l_.A)(x?.id ?? void 0),
            L = (0, A.bG)(
                [tM.A],
                () => {
                    let e = null != c ? tM.A.getParticipants(c) : [],
                        n = null != c ? tM.A.getActivityParticipants(c) : [];
                    return e.length - n.length > 0;
                },
                [c],
            ),
            M = (0, lE.A)(),
            O = (0, A.bG)([eF.Ay], () => (M?.channelId ?? eF.Ay.getVoiceChannelId()) === x?.id),
            P = (0, A.bG)([eb.Ay], () => (null != x ? eb.Ay.getSelfEmbeddedActivityForChannel(x.id) : null), [x]),
            D = (0, A.bG)([dA.A], () => dA.A.isConnected()),
            k = (0, ey.Ay)(D),
            w = D && !1 === k;
        r.useEffect(() => {
            O &&
                w &&
                null != P &&
                null != x &&
                C.A.selectParticipant(
                    x.id,
                    (0, tL.Qt)({ applicationId: P.applicationId, instanceId: P.compositeInstanceId }),
                );
        }, [w, x, O, P]);
        let G = (0, A.bG)([eb.Ay], () => eb.Ay.getCurrentEmbeddedActivity()),
            U = (0, A.bG)([eb.Ay], () => eb.Ay.getActivityPanelMode()),
            F = null != G && !(0, eT.A)(x?.id) && U === eJ.Gd.PANEL,
            H = (0, h.zy)().state?.hideThreadCallUI === !0,
            { threadVoiceActive: V, isUserInThisVoice: B } = (0, A.cf)([rp.A], () =>
                null != x && x.isVocalThread()
                    ? {
                          threadVoiceActive: !u().isEmpty(rp.A.getVoiceStatesForChannel(x.id)),
                          isUserInThisVoice: rp.A.isInChannel(x.id),
                      }
                    : { threadVoiceActive: !1, isUserInThisVoice: !1 },
            ),
            W = null != x && x.isPrivate() && !F && L,
            Y = x?.isGuildVocal() || W || (V && (B || !H)),
            z = (0, sf.e)(x, "channel"),
            X = (0, A.bG)([tq.A], () => {
                let e = (0, te.ny)(tq.A.getMainFrame());
                return e?.data.layoutMode === te.y0.FOCUSED && e.intent === te.sV.MAIN;
            }),
            { welcomeModalChannelId: q } = (0, h.zy)(),
            K = (0, A.bG)([np.A], () => null != x && np.A.isLurking(x.guild_id), [x]),
            $ = (0, A.bG)([dc.A], () => dc.A.hasSeen(x?.guild_id, K), [x, K]),
            Q = (0, A.bG)(
                [tM.A, eb.Ay],
                () =>
                    null != eb.Ay.getConnectedActivityLocation() && eb.Ay.getActivityPanelMode() === eJ.Gd.PANEL
                        ? eb.Ay.getFocusedLayout() === eJ.E8.NO_CHAT
                            ? ec.DUB.NO_CHAT
                            : ec.DUB.NORMAL
                        : null != c
                          ? tM.A.getLayout(c)
                          : ec.DUB.NORMAL,
                [c],
            ),
            ee =
                ((n = N?.id),
                (s = (0, A.bG)([iA.A, rH, et.default, J.Ay], () => {
                    let e = iA.A.getGuild(n);
                    if (
                        e?.features.has(ec.GuildFeatures.HUB) !== !0 ||
                        !0 === rH.hasViewedPrompt(rV.REAL_NAME_PROMPT, e.id)
                    )
                        return null;
                    let t = et.default.getCurrentUser();
                    if (null == t) return null;
                    let i = J.Ay.getMember(e.id, t?.id);
                    return i?.nick == null;
                })),
                r.useEffect(() => {
                    null != n && null != s && (s || ly(rV.REAL_NAME_PROMPT, n));
                }, [s, n]),
                !0 === s),
            en =
                ((t = N?.id),
                (0, A.bG)([eU.A, iA.A, eF.Ay], () => {
                    let e = iA.A.getGuild(t);
                    if (
                        !(
                            e?.features.has(ec.GuildFeatures.WELCOME_SCREEN_ENABLED) === !0 &&
                            e.features.has(ec.GuildFeatures.COMMUNITY)
                        ) ||
                        e.features.has(ec.GuildFeatures.GUILD_SERVER_GUIDE)
                    )
                        return !1;
                    let n = eU.A.getChannel(q);
                    return q === eF.Ay.getChannelId(t) && null != n && n.getGuildId() === e.id && (0, du.ke)(n.type);
                })),
            { section: ei, channelSidebarState: el } = (0, A.cf)(
                [nN.Ay],
                () => ({ section: nN.Ay.getSection(c, x?.isDM()), channelSidebarState: nN.Ay.getSidebarState(c) }),
                [c, x],
            ),
            es = N?.id,
            ea = (0, A.bG)([nN.Ay], () => nN.Ay.getGuildSidebarState(es), [es]),
            eo = (0, rW.lI)(),
            ed = (0, nl.qz)() && x?.type === ec.rbe.GUILD_APP;
        ((i = x?.id),
            r.useEffect(() => {
                if (ed && null != i)
                    return tN.A.addRouteRewriter((e, n) => {
                        let { pathname: t, search: l, state: r } = e;
                        return "POP" === n || (0, nl.Dw)(l) || tR.exec(t)?.[1] !== i
                            ? null
                            : { path: (0, nl.gu)(t), state: r };
                    });
            }, [i, ed]));
        let eu = ed && el?.type === sm.PE.VIEW_CHANNEL && el.channelId === x.id,
            eh = (0, tF.Ay)(x),
            eA = (0, tF.Ay)(x, !0),
            ep = (0, A.bG)([tM.A], () => (null != x ? tM.A.getSelectedParticipant(x.id) : null)),
            em = (0, ni.vL)(x),
            eg = (0, iG.Uf)(x),
            ef = null != x && g === x.id,
            eI = null != x && x.isGuildStageVoice(),
            { sidebarEnabled: ex, appBarToggleEnabled: eE } = lf.A.useConfig({ location: "Channel" }),
            ej = (0, lx.c)(),
            e_ = (0, A.bG)(
                [dh.A, n8.A],
                () => {
                    let e = x?.guild_id ?? n8.A.getGuildId();
                    return null != e && dh.A.isUnavailable(e);
                },
                [x],
            ),
            eS = ex && (0, lI.A)() && null != x && !e_ && !x.isGuildVocal();
        (r.useEffect(() => (y.A.setFriendsSidebarAvailable(eS), () => y.A.setFriendsSidebarAvailable(!1)), [eS]),
            (function (e) {
                let { onTransition: n } = e;
                r.useEffect(() => {
                    async function e(e) {
                        let { location: t } = e,
                            i = (0, ev.H)(t);
                        if (null == i || !(0, eT.A)(i)) return;
                        eF.Ay.getVoiceChannelId() !== i && (await (0, nn.A)({ channelId: i }));
                        let l = eU.A.getChannel(i),
                            r = l?.guild_id;
                        setTimeout(() => {
                            ((0, nt.A)(r, t), n?.());
                        }, 0);
                    }
                    return (
                        er._.subscribe(ec.jej.OPEN_EMBEDDED_ACTIVITY, e),
                        () => {
                            er._.unsubscribe(ec.jej.OPEN_EMBEDDED_ACTIVITY, e);
                        }
                    );
                }, [n]);
            })({ onTransition: void 0 }),
            r.useEffect(() => {
                let e = (0, tv.JK)();
                if (e?.location?.state?.stageInviteKey === hT.J2) {
                    let { channelId: n } = (0, rB.vu)(e?.location?.pathname) ?? {};
                    null != n && d(n);
                }
            }, []));
        let eN = { channel: x, inCurrentVoiceChannel: ef },
            eR = r.useRef(eN);
        (r.useEffect(() => {
            eR.current = eN;
        }),
            r.useEffect(() => {
                let { channel: e, inCurrentVoiceChannel: n } = eR.current;
                null != o && null != e && eI && e.id === o && !n && ((0, sg.av)(e), d(null));
            }, [o, eI]));
        let eL = (0, eC.cI)(x),
            eM = null != x && x.isPrivate(),
            eO = (0, ey.Ay)(eM),
            eP = (0, ey.Ay)(x?.id);
        r.useEffect(() => {
            let e = eO && !eM,
                n = eO && eM && x?.id !== eP;
            (e || n) && (0, iP.Dr)(p.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: rg.i.AUTO });
        }, [x?.id, eP, eM, eO]);
        let eD = (0, m.Rv)(),
            ek = (0, nc.JG)(x),
            ew = (0, nc.NA)(x?.id),
            eG = null != ek && ew,
            eH = eG ? ek : null;
        (r.useEffect(() => {
            let e = x?.type === ec.rbe.DM ? x.id : null;
            return () => {
                null != e && (0, nc.gu)(e);
            };
        }, [x?.id, x?.type]),
            r.useEffect(() => {
                if (!eG || null == x) return;
                let e = (e) => {
                    let { ids: n } = e,
                        t = nN.Ay.getCurrentSearchContextId();
                    null != t && n.includes(t) && (0, nc.gu)(x.id);
                };
                return (
                    E.h.subscribe("SEARCH_MESSAGES_START", e),
                    () => {
                        E.h.unsubscribe("SEARCH_MESSAGES_START", e);
                    }
                );
            }, [eG, x]));
        let eV = I || eo,
            eB = (function (e, n) {
                let t = e?.type !== ec.rbe.GUILD_APP || n ? null : (e.application_id ?? null),
                    i = e?.id,
                    l = e?.guild_id,
                    s = r.useMemo(() => ({ type: ns.U.APP_CHANNEL, channelId: i ?? "", guildId: l ?? void 0 }), [i, l]),
                    a = (0, n_.A)(t, s),
                    o = (0, te.x1)(a) ? a : null,
                    d = (0, n5.Y6)(o?.id ?? null),
                    { isPoppedOut: c } = (0, n3.A)(o),
                    u = (0, no.n8)(o?.id ?? null);
                return { active: null != o && !d && !c && (0, no.nj)(u?.mode), config: u, frame: o };
            })(x, ed),
            eW = eB.active && !eV && !Y && !F && !X && !em && null == eg,
            eY = (0, l.jsx)(hH, {
                guildId: x?.guild_id,
                channelId: c,
                channel: x,
                channelName: eh,
                formattedChannelName: eA,
                parentChannel: T,
                voiceChannel: S,
                layout: Q,
                needSubscriptionToAccess: R,
                isLurking: K,
                hasModalOpen: eD,
                section: ei,
                channelSidebarState: eu ? void 0 : el,
                guildSidebarState: ea,
                guild: N,
                showCall: !R && Y,
                isStageUnifiedCall: z,
                showActivityPanel: F,
                showFramePanel: X,
                channelIsContentGated: em,
                spoilerGatingChannelId: eg,
                isMobile: (0, A.bG)([Z.A], () => x?.type === ec.rbe.DM && Z.A.isMobileOnline(x.getRecipientId()), [x]),
                isUnavailable: e_,
                showRealNameModal: ee,
                showWelcomeModal: !$ && en,
                showFollowButton:
                    (x?.type === ec.rbe.GUILD_ANNOUNCEMENT && N?.features.has(ec.GuildFeatures.NEWS)) || !1,
                ...(0, A.cf)([rp.A], () => ({ hasVideo: null != x && rp.A.hasVideo(x.id) }), [x]),
                inCall: ef,
                selectedParticipant: ep,
                showChannelSummaries: eL,
                showHeaderGuildBreadcrumb: eV,
                isAppChannelChatExpanded: ed,
                hideAppChannelHeader: eW,
                appChannelHeaderConfig: eB.config,
                premiumIndicatorEnabled: !1,
                hasTextActivityInPanelMode: F,
                embeddedActivity: G,
                friendsSidebarExperimentEnabled: ex,
                canShowFriendsSidebar: eS,
                friendsSidebarAppBarToggleEnabled: eE,
                friendsSidebarCollapsed: ej,
                dmAppChannelApplicationId: eH,
                dmAvailableAppId: ek,
                pseudoGuildContent: j,
            });
        return "@cap" === b && _ ? (0, l.jsx)(tw.C9, { children: eY }) : eY;
    });
