(t.r(n), t.d(n, { Channel: () => hT, default: () => hN }), t(321073));
var i,
    l = t(477900),
    s = t(582128),
    r = t(503698),
    a = t.n(r),
    o = t(284009),
    d = t.n(o),
    c = t(435558),
    u = t.n(c),
    h = t(806163),
    A = t(855986),
    m = t(554146),
    p = t(192308),
    g = t(289873),
    f = t(43990),
    x = t(821609),
    I = t(367513),
    E = t(604681),
    C = t(442433);
t(183994);
var y = t(837381),
    b = t(116903),
    j = t(607399),
    _ = t(834730),
    S = t(194261),
    T = t(312138),
    v = t(475825),
    N = t(177953),
    R = t(534514),
    L = t(414798),
    O = t(775602),
    M = t(793574),
    P = t(688810),
    D = t(449582),
    w = t(485947),
    k = t(371347),
    U = t(69282),
    G = t(657048),
    F = t(361610),
    H = t(964486),
    B = t(36124),
    V = t(317525),
    W = t(219065),
    Y = t(818348),
    z = t(146587);
let X = [];
var q = t(342296),
    $ = t(616356),
    K = t(696451),
    Q = t(290863),
    Z = t(894768),
    J = t(741961),
    ee = t(287809),
    en = t(303727),
    et = t(129230),
    ei = t(203982),
    el = t(488926),
    es = t(427262),
    er = t(253400),
    ea = t(148480),
    eo = t(652215),
    ed = t(162866),
    ec = t(4577);
let eu = er.Ay.getEnableHardwareAcceleration(),
    eh = s.memo(function (e) {
        let { channel: n, sectionId: i, userId: r, guildOwnerId: a } = e,
            o = s.useRef(null),
            d = (0, A.bG)([J.A], () => J.A.isTyping(n.id, r)),
            c = (0, A.bG)([K.Ay], () => K.Ay.getMember(n.guild_id, r)),
            u = (0, A.bG)(
                [V.A],
                () => (c?.colorRoleId != null ? V.A.getRole(n.guild_id, c.colorRoleId)?.name : void 0),
                [n.guild_id, c],
            ),
            h = (0, A.bG)([ee.default], () => ee.default.getUser(r)),
            m = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            p = h?.id === m?.id,
            g = (0, A.bG)([Q.A, Z.A], () => (p ? Z.A.getStatus() : Q.A.getStatus(r, n.guild_id))),
            f = (0, A.bG)([Q.A], () => Q.A.isMobileOnline(r)),
            x = (0, A.yK)([Q.A, Z.A], () => (p ? Z.A.getActivities() : Q.A.getActivities(r, n.guild_id))),
            I = (0, A.bG)([$.A], () => $.A.getAnyStreamForUser(r)),
            E = (0, y.rm)(r),
            b = (0, A.bG)([W.A], () => W.A.canUserViewChannel(n.id, i, r)),
            _ = h?.id != null && h.id === a,
            S = s.useCallback(
                (e) => {
                    null != h &&
                        (0, C.L3)(e, async () => {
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
            T = s.useCallback(() => {
                if (null == h) return;
                let e = `@${es.Ay.getUserTag(h, { decoration: "never" })}`,
                    t = `<@${h.id}>`;
                (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: n.id }),
                    ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: t }),
                    L.A.startTyping(n.id));
            }, [h, n]),
            v = s.useCallback(
                (e) => {
                    (e.stopPropagation(),
                        (0, k.K4)({
                            guildId: n.guild_id,
                            location: { section: eo.JJy.THREAD_MEMBER_LIST, object: eo.ZSU.BOOST_GEM_ICON },
                        }));
                },
                [n.guild_id],
            ),
            N = (0, D.r)({ user: h, guildId: n.guild_id }),
            [R, O] = s.useState(!1);
        if (null == h) return null;
        let M = c?.premiumSince;
        return (0, l.jsx)(q.A, {
            targetElementRef: o,
            user: h,
            guildId: n.guild_id,
            channelId: n.id,
            position: j.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: T,
            shouldShow: R,
            onRequestClose: () => O(!1),
            children: (e) => {
                let { onClick: t, onMouseDown: i, ...s } = e;
                return (0, l.jsx)(ea.A, {
                    ref: o,
                    onContextMenu: S,
                    shouldAnimateStatus: eu,
                    user: h,
                    currentUser: m,
                    nick: c?.nick,
                    status: g,
                    activities: x,
                    colorString: c?.colorString,
                    colorStrings: c?.colorStrings,
                    colorRoleName: u,
                    isTyping: d,
                    channel: n,
                    guildId: n.guild_id,
                    isMobile: f,
                    selected: R,
                    applicationStream: I,
                    premiumSince: null == M ? null : new Date(M),
                    onClickPremiumGuildIcon: v,
                    itemProps: E,
                    lostPermissionTooltipText: b ? void 0 : z.intl.string(z.t["/QcoTz"]),
                    isOwner: _,
                    nameplate: N,
                    onClick: (e) => {
                        e.shiftKey ? T?.() : O((e) => !e);
                    },
                    onMouseDown: (e) => {
                        R ? e.stopPropagation() : i?.(e);
                    },
                    ...s,
                });
            },
        });
    }),
    eA = s.memo(function (e) {
        let { id: n, label: t, count: i, guildId: s } = e,
            r = (0, U.Xx)({ roleId: n, guildId: s, size: 16 });
        return n === eo.clD.UNKNOWN
            ? (0, l.jsx)("div", { className: ec.lL, children: (0, l.jsx)("div", { className: ec.k1 }) })
            : (0, l.jsxs)(w.A, {
                  className: ec.lL,
                  "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: t, count: i }),
                  children: [
                      null != r ? (0, l.jsx)(G.A, { className: ec.UT, ...r }) : null,
                      (0, l.jsxs)("span", { "aria-hidden": !0, children: [t, " \u2014 ", i] }),
                  ],
              });
    }),
    em = s.memo(function (e) {
        let { channel: n } = e;
        return n.type === eo.rbe.PRIVATE_THREAD
            ? (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)("div", { className: ed.yF }),
                      (0, l.jsxs)(_.E, {
                          variant: "body-xs/semibold",
                          color: "text-default",
                          className: ed.Uz,
                          children: [
                              (0, l.jsx)(S.LockIcon, { size: "xxs", color: "currentColor" }),
                              "\xa0",
                              z.intl.string(z.t.BTLTAs),
                          ],
                      }),
                      (0, l.jsx)(_.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          className: ed.GA,
                          children: z.intl.string(z.t.Hsd8hC),
                      }),
                  ],
              })
            : null;
    });
function ep(e) {
    var n;
    let t,
        i,
        r,
        o,
        d,
        { channel: c, guild: h } = e,
        m = `members-${c.id}`,
        { analyticsLocations: p } = (0, P.Ay)(M.A.MEMBER_LIST),
        g = (function (e, n) {
            (0, H.Ay)(() => {
                n?.id != null && (0, F.Ey)(n.id, e, B.L);
            });
            let t = (0, A.bG)([V.A], () => (null != n ? V.A.getSortedRoles(n.id) : [])),
                { version: i, members: l } = (0, A.cf)([W.A], () => ({
                    version: W.A.getMemberListVersion(e),
                    members: W.A.getMemberListSections(e),
                })),
                r = null == n,
                a = s.useMemo(() => {
                    if (r) return X;
                    let e = t.filter((e) => e.hoist).map((e) => ({ id: e.id, label: e.name }));
                    return (
                        e.push(
                            { id: Y.cl.ONLINE, label: z.intl.string(z.t.WbGtnH) },
                            { id: Y.cl.OFFLINE, label: z.intl.string(z.t.Vv0abJ) },
                        ),
                        e.map((e) => {
                            let { id: n, label: t } = e;
                            return { label: t, userIds: l?.[n]?.userIds ?? [], id: n, roleId: n };
                        })
                    );
                }, [t, l, i, r]);
            return null != l ? a : X;
        })(c.id, h),
        f = g.filter((e) => e.userIds.length > 0).reverse()[0],
        { navigator: x, listRef: I } =
            ((n = m),
            (t = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled)),
            (i = s.useRef(null)),
            (r = s.useCallback(
                (e, n) => {
                    let t = i.current;
                    if (null == t) return;
                    let l = parseInt(n, 10),
                        [s, r] = t.getSectionRowFromIndex(l),
                        a = 42 * (0 === s && 0 === r);
                    t.scrollToIndex({
                        section: s,
                        row: r,
                        padding: a,
                        callback: () => {
                            requestAnimationFrame(() => document.querySelector(e)?.focus({ preventScroll: !0 }));
                        },
                    });
                },
                [42],
            )),
            (o = s.useCallback(
                () =>
                    new Promise((e) => {
                        let n = i.current;
                        if (null == n) return e();
                        n.scrollToTop({ callback: () => requestAnimationFrame(() => e()) });
                    }),
                [],
            )),
            (d = s.useCallback(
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
                navigator: (0, b.Ay)({ id: n, setFocus: r, isEnabled: t, scrollToStart: o, scrollToEnd: d }),
                listRef: i,
            }),
        E = 0 === g.length || g.every((e) => 0 === e.userIds.length);
    if (
        (s.useEffect(() => {
            et.default.track(eo.HAw.MEMBER_LIST_VIEWED, {
                channel_id: c.id,
                channel_type: c.type,
                guild_id: c.guild_id,
            });
        }, [c.guild_id, c.id, c.type]),
        E)
    )
        return (0, l.jsx)(eg, { channel: c });
    let C = u().omit(x.containerProps, ["ref"]),
        j = el.wT(h);
    return (0, l.jsx)(P.f5, {
        value: p,
        children: (0, l.jsx)(y.hD, {
            navigator: x,
            children: (0, l.jsx)(T.sk, {
                children: (e) =>
                    (0, l.jsx)("div", {
                        className: a()(ec.yg, ec.ML, ed.kL),
                        children: (0, l.jsx)(
                            v.OZ,
                            {
                                ref: I,
                                className: ec.ol,
                                paddingTop: 0,
                                sectionHeight: 42,
                                renderSection: (e) => {
                                    let { section: n } = e,
                                        t = g[n];
                                    return (0, l.jsx)(
                                        eA,
                                        { id: t.id, label: t.label, count: t.userIds.length, guildId: h.id },
                                        t.id,
                                    );
                                },
                                rowHeight: 42,
                                renderRow: (e) => {
                                    let { section: n, row: t } = e,
                                        { userIds: i, id: s } = g[n];
                                    return (0, l.jsx)(
                                        eh,
                                        { channel: c, sectionId: s, userId: i[t], guildOwnerId: j },
                                        i[t],
                                    );
                                },
                                footerHeight: (e) => 80 * (g[e] === f && c.type === eo.rbe.PRIVATE_THREAD),
                                renderFooter: (e) =>
                                    g[e.section] === f ? (0, l.jsx)(em, { channel: c }, "footer") : null,
                                innerAriaLabel: z.intl.string(z.t["9Oq93m"]),
                                innerTag: "ul",
                                sections: g.map((e) => e.userIds.length),
                                fade: !0,
                                ...C,
                                ...e,
                            },
                            m,
                        ),
                    }),
            }),
        }),
    });
}
function eg(e) {
    let { channel: n } = e;
    return (0, l.jsxs)("div", {
        className: a()(ed.p$, ed.kL, ec.yg, ec.ML, ec.ol),
        children: [
            (0, l.jsx)(_.E, {
                className: ed.ks,
                variant: "body-xs/semibold",
                color: "interactive-text-default",
                children: z.intl.string(z.t["9Oq93m"]),
            }),
            (0, l.jsxs)("div", {
                className: ed.hs,
                children: [
                    (0, l.jsx)("div", {
                        className: ed.AI,
                        children: (0, l.jsx)(N.GroupIcon, { size: "lg", color: "currentColor" }),
                    }),
                    (0, l.jsx)(en.A, { className: ed.WA }),
                ],
            }),
            (0, l.jsx)(R.D, {
                variant: "heading-sm/semibold",
                children: n.isForumPost() ? z.intl.string(z.t.p0UgNQ) : z.intl.string(z.t["9/n5vz"]),
            }),
            (0, l.jsx)(_.E, {
                className: ed.WO,
                variant: "body-sm/normal",
                color: "text-default",
                children: z.intl.string(z.t.emw8UP),
            }),
        ],
    });
}
var ef = t(738876),
    ex = t(456412),
    eI = t(432371),
    eE = t(475743),
    eC = t(933958),
    ey = t(164636),
    eb = t(293432),
    ej = t(811024),
    e_ = t(969151),
    eS = t(108959),
    eT = t(866665),
    ev = t(446576),
    eN = t(817281),
    eR = t(149468),
    eL = t(587837),
    eO = t(850891),
    eM = t(964404),
    eP = t(693409),
    eD = t(383831),
    ew = t(128286),
    ek = t(734057),
    eU = t(309010),
    eG = t(991898),
    eF = t(685399),
    eH = t(216418),
    eB = t(620148),
    eV = t(732637),
    eW = t(104171),
    eY = t(47294),
    ez = t(594007),
    eX = t(16961),
    eq = t(73153),
    e$ = t(652934),
    eK = t(735168),
    eQ = t(5867),
    eZ = t(138017),
    eJ = t(715482),
    e0 = t(315502),
    e1 = t(217366),
    e2 = t(234320),
    e3 = t(248310);
function e6(e) {
    let { channelId: n, className: t, ...i } = e,
        r = s.useRef(null),
        a = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout() === eQ.E8.RESIZABLE),
        o = s.useCallback(() => {
            let e = a ? eQ.E8.NO_CHAT : eQ.E8.RESIZABLE;
            (0, eG.i5)(e);
        }, [a]),
        { unreadCount: d, mentionCount: u } = (function (e) {
            let n = (0, A.bG)([J.A], () => !(0, c.isEmpty)(J.A.getTypingUsers(e)), [e]),
                { unreadCount: t, mentionCount: i } = (0, A.cf)(
                    [e1.Ay],
                    () => ({ unreadCount: e1.Ay.getUnreadCount(e), mentionCount: e1.Ay.getMentionCount(e) }),
                    [e],
                );
            return { unreadCount: t, mentionCount: i, isTyping: n };
        })(n),
        h = s.useCallback(() => {
            r.current?.focus();
        }, []);
    (0, e2.Vo)({ event: eo.jej.FOCUS_CHAT_BUTTON, handler: h });
    let m = a ? z.intl.string(z.t["5MstTl"]) : z.intl.string(z.t.kkKapG),
        p = [m];
    (u > 0 && p.push(z.intl.formatToPlainString(z.t["3l1GOx"], { mentionCount: u })),
        d > 0 && p.push(z.intl.string(z.t.x5zAGZ)));
    let g = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout()),
        f = u > 0 ? u : d,
        x = f > 0;
    return (0, l.jsxs)("div", {
        className: e3.iE,
        children: [
            (0, l.jsx)(eP.l, {
                isTrayButton: !0,
                buttonRef: r,
                onClick: o,
                label: m,
                "aria-label": p.join(", "),
                tooltipPosition: "top",
                iconComponent: g === eQ.E8.NO_CHAT ? eZ.ChevronLargeUpIcon : eJ.ChevronLargeDownIcon,
                themeable: !0,
                className: t,
                ...i,
            }),
            x ? (0, l.jsx)(e0.A, { hasMentions: u > 0, truncatedCount: f > 99 ? "99+" : f, className: e3.qS }) : null,
        ],
    });
}
var e7 = t(538303);
let e8 = eW.DN.SIZE_32,
    e9 = { [eQ.E8.NO_CHAT]: e7.Oo, [eQ.E8.RESIZABLE]: e7.Ig };
function e4(e) {
    let { maxHeight: n, connectedLocation: t, renderExternalHeader: i } = e,
        r = (0, eB.A)(),
        o = (0, A.yK)([eC.Ay], () => eC.Ay.getEmbeddedActivitiesForLocationIncludingHidden(t), [t]),
        d = (0, e_.H)(t),
        c = (0, A.bG)([ek.A], () => ek.A.getChannel(d)),
        u = (0, eF.IQ)(o),
        h = (0, eF.Rz)(u),
        m = s.useCallback(() => {
            (0, eG.gk)(eQ.Gd.PIP);
        }, []),
        p = s.useRef(null),
        g = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout()),
        f = g !== eQ.E8.NO_CHAT,
        [I, E] = s.useState(eM.Ay.activityPanelHeight ?? n ?? null),
        C = s.useCallback((e) => {
            eN.Ay.updatedUnsyncedSettings({ activityPanelHeight: e });
        }, []),
        y = s.useRef(null),
        [b, j] = s.useState({ width: 0, height: 0 });
    s.useLayoutEffect(() => {
        if (null == y.current) return;
        let e = new ResizeObserver(() => {
            j({ width: y.current?.clientWidth ?? 0, height: y.current?.clientHeight ?? 0 });
        });
        return (e.observe(y.current), () => e.disconnect());
    }, []);
    let S = b.width / Math.max(b.height, 1) < eQ.B5,
        T = 0,
        v = 0,
        N = (0, eH.A)(r?.id);
    if (!N) {
        let e = b.width,
            n = b.height;
        S
            ? ((n = b.width / eQ.B5) > b.height && (e = (n = b.height) * eQ.B5), (v = (b.height - n) / 2))
            : ((e = Math.min(b.height * eQ.B5)) > b.width && (n = (e = b.width) / eQ.B5), (T = (b.width - e) / 2));
    }
    let R = h.get(r?.id ?? ""),
        L = (0, A.bG)([eU.Ay], () => eU.Ay.getChannelId()),
        M = (0, A.yK)(
            [K.Ay],
            () =>
                null == c
                    ? []
                    : Array.from(R?.embeddedActivity.userIds ?? []).map((e) => K.Ay.getMember(c.guild_id, e)),
            [R, c],
        ),
        P = s.useMemo(() => {
            let e = new Map();
            return (
                M.forEach((n) => {
                    null != n && void 0 !== n && e.set(n.userId, n);
                }),
                e
            );
        }, [M]),
        D = (function (e, n, t) {
            let i = (0, eE.Ay)(e),
                l = e !== i,
                [r, a] = s.useState(!1);
            s.useEffect(() => {
                a(!0);
                let e = setTimeout(() => a(!1), 50);
                return () => clearTimeout(e);
            }, [e]);
            let o = !O.Ay.useReducedMotion && (l || r);
            return s.useMemo(() => {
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
        w = (0, eX.G)();
    if (null == r) return null;
    let k = [];
    function U(e) {
        if (null == e || void 0 === e || e === eW.mt) return null;
        let n = P.get(e.id),
            t = n?.nick ?? es.Ay.getName(e);
        return (0, l.jsx)(
            eT.m,
            {
                asContainer: !0,
                text: t,
                position: "bottom",
                children: (0, l.jsx)("img", { src: e.getAvatarURL(c?.guild_id, e8), alt: t, className: e7.my }, e.id),
            },
            e.id,
        );
    }
    return (
        null != R &&
            (k = Array.from(R.embeddedActivity.userIds)
                .map((e) => ee.default.getUser(e))
                .filter((e) => null != e && void 0 !== e)),
        (0, l.jsx)(x.N, {
            theme: eo.NJ8.DARK,
            children: (e) =>
                (0, l.jsxs)("div", {
                    className: a()(e7.iE, e9[g], e),
                    ref: p,
                    style: D,
                    children: [
                        i?.(),
                        (0, l.jsx)(eO.A, { type: "embedded-activity", applicationId: r.id }),
                        (0, l.jsxs)("div", {
                            className: e7.lq,
                            children: [
                                f
                                    ? null
                                    : (0, l.jsx)("div", {
                                          className: e7.wx,
                                          children: (0, l.jsx)(_.E, {
                                              color: "text-strong",
                                              variant: "body-md/semibold",
                                              className: e7.qd,
                                              children: r?.name,
                                          }),
                                      }),
                                (0, l.jsx)("div", {
                                    className: a()(e7.ht, { [e7.kK]: N }),
                                    style: { paddingLeft: T, paddingRight: T, paddingTop: v, paddingBottom: v },
                                    ref: y,
                                    children: (0, l.jsx)(eV.A, { className: e7.pU, embedId: (0, ez.A)(t.id, r.id) }),
                                }),
                                null != L
                                    ? (0, l.jsxs)("div", {
                                          className: e7.qr,
                                          children: [
                                              (0, l.jsx)(eW.Ay, {
                                                  renderIcon: !1,
                                                  users: k,
                                                  size: e8,
                                                  max: 6,
                                                  renderUser: U,
                                              }),
                                              (0, l.jsxs)("div", {
                                                  className: e7.Hq,
                                                  children: [
                                                      (0, l.jsxs)("div", {
                                                          className: e7.qi,
                                                          children: [
                                                              (0, l.jsx)(e6, { channelId: L }),
                                                              (0, l.jsx)(eP.l, {
                                                                  isTrayButton: !0,
                                                                  label: z.intl.string(z.t.brPQ5U),
                                                                  onClick: m,
                                                                  iconComponent: ev.MinimizeIcon,
                                                                  themeable: !0,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, l.jsx)("div", {
                                                          className: e7.pt,
                                                          children: (0, l.jsx)(eD.A, {
                                                              applicationId: r.id,
                                                              location: t,
                                                              centerButton: !0,
                                                              color: "disconnect",
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                              w
                                                  ? (0, l.jsx)(ew.A, {
                                                        popoutOpen: !1,
                                                        onOpenPopout: () => {
                                                            ((0, eR.zV)(eo.HAw.ACTIVITY_POPOUT_POP_OUT_BUTTON_CLICKED),
                                                                (0, eY.A)({
                                                                    onConfirm: () => {
                                                                        var e, n;
                                                                        return (
                                                                            (e = r.id),
                                                                            (n = d ?? null),
                                                                            (0, eK.A)({
                                                                                windowKey: eo.MLl.ACTIVITY_POPOUT,
                                                                                openWindow: () =>
                                                                                    eq.h.dispatch({
                                                                                        type: "ACTIVITY_POPOUT_WINDOW_OPEN",
                                                                                    }),
                                                                                onWindowOpened: () =>
                                                                                    (0, eG.gk)(
                                                                                        eQ.Gd.ACTIVITY_POPOUT_WINDOW,
                                                                                    ),
                                                                                refreshProxyTicket: () =>
                                                                                    null != n
                                                                                        ? (0, eG.od)(e, n)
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
                            ? (0, l.jsx)(eL.A, {
                                  minHeight: 480,
                                  maxHeight: n,
                                  resizableNode: p,
                                  onResize: (e) => {
                                      (ei._.dispatch(eo.jej.MANUAL_IFRAME_RESIZING, { resizing: !0 }), E(e));
                                  },
                                  onResizeEnd: (e) => {
                                      (ei._.dispatch(eo.jej.MANUAL_IFRAME_RESIZING, { resizing: !1 }), C(e));
                                  },
                              })
                            : null,
                    ],
                }),
        })
    );
}
function e5(e) {
    let { maxHeight: n, renderExternalHeader: t } = e,
        {
            connectedChannelId: i,
            connectedActivity: s,
            activityPanelMode: r,
        } = (0, ey.cf)([eC.Ay], () => {
            let e = eC.Ay.getConnectedActivityLocation(),
                n = eC.Ay.getSelfEmbeddedActivityForLocation(e);
            return {
                connectedChannelId: (0, e_.H)(e),
                connectedActivity: n,
                activityPanelMode: eC.Ay.getActivityPanelMode(),
            };
        }),
        a = (0, ey.bG)([eb.A], () => eb.A.getWindowOpen(eo.MLl.ACTIVITY_POPOUT));
    if (!(0, ej.Gp)(i)) return null;
    let o = s?.applicationId;
    return r !== eQ.Gd.PANEL || null == o || a || null == i || null == s || (0, eS.A)(i)
        ? null
        : (0, l.jsx)(e4, { maxHeight: n, connectedLocation: s.location, renderExternalHeader: t });
}
var ne = t(90804),
    nn = t(748975),
    nt = t(323073),
    ni = t(964167),
    nl = t(333007),
    ns = t(991690),
    nr = t(627363),
    na = t(828936),
    no = t(631828),
    nd = t(966608),
    nc = t(91242),
    nu = t(672929),
    nh = t(20465),
    nA = t(249288),
    nm = t(251363);
function np(e, n) {
    let [t, i] = s.useState(null);
    return (
        s.useEffect(() => {
            if (!n) return;
            function t() {
                let n = (function (e) {
                    if (null == e) return null;
                    let n = e.getBoundingClientRect();
                    return n.width < 1 || n.height < 1
                        ? null
                        : { left: n.left, top: n.top, width: n.width, height: n.height };
                })((0, nm.ow)(null, e));
                i((e) =>
                    (
                        null == e || null == n
                            ? e === n
                            : e.left === n.left && e.top === n.top && e.width === n.width && e.height === n.height
                    )
                        ? e
                        : n,
                );
            }
            t();
            let l = window.setInterval(t, 250);
            return (
                window.addEventListener("resize", t),
                () => {
                    (window.clearInterval(l), window.removeEventListener("resize", t));
                }
            );
        }, [n, e]),
        n ? t : null
    );
}
var ng = t(717519);
function nf(e) {
    let { channelId: n, applicationId: t, surface: i, onOpenChat: r } = e,
        a = (0, nu.A)(t, i),
        o = a?.id ?? null,
        d = (0, A.bG)([nc.A], () => null != o && nc.A.isFrameVisible(o), [o]),
        c = (0, A.bG)([nA.A], () => nA.A.getToastsEnabled(n), [n]),
        u = d && c,
        h = (0, p.Rv)(),
        m = np(o, u),
        g = s.useCallback(
            (e) => {
                (r(), nd.A.jumpToMessage({ channelId: e.channel_id, messageId: e.id, flash: !0 }));
            },
            [r],
        );
    return !u || null == m || h
        ? null
        : (0, nl.createPortal)(
              (0, l.jsx)("div", {
                  className: ng.T,
                  style: { top: m.top, left: m.left, width: m.width, height: m.height / 2 },
                  children: (0, l.jsx)("div", {
                      className: ng.f,
                      children: (0, l.jsx)(nh.A, { channelId: n, onToastClick: g }),
                  }),
              }),
              document.body,
          );
}
var nx = t(144399),
    nI = t(483510),
    nE = t(799704),
    nC = t(240666),
    ny = t(513845),
    nb = t(522265),
    nj = t(104299),
    n_ = t(246338),
    nS = t(343030),
    nT = t(150861),
    nv = t(11411),
    nN = t(378859),
    nR = t(206600),
    nL = t(130745),
    nO = t(486020),
    nM = t(41234),
    nP = t(728846);
function nD(e) {
    let { applicationId: n, frameId: t } = e,
        i = np(t, !0),
        r = (0, p.Rv)(),
        a = s.useCallback(() => (0, ny.R2)(n, { refresh: !0 }), [n]);
    return null == i || r
        ? null
        : (0, nl.createPortal)(
              (0, l.jsx)("div", {
                  className: nP.DK,
                  style: { top: i.top, left: i.left, width: i.width },
                  children: (0, l.jsx)(nx.x, { onReload: a }),
              }),
              document.body,
          );
}
function nw(e) {
    let { applicationId: n, channel: t, showChatToasts: i, surface: s } = e,
        { frame: r, state: a } = (0, nR.A)({ applicationId: n, surface: s });
    ((0, nC.A)(n, s), (0, nL.A)(t.id));
    let o = (0, na.l)(r?.id);
    switch (a) {
        case nR.n.Launched:
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(nv.A, { frameId: r.id, level: nS.A.WithinAppContent, className: nP.Z7 }),
                    o ? (0, l.jsx)(nD, { applicationId: n, frameId: r.id }) : null,
                    i
                        ? (0, l.jsx)(nf, {
                              channelId: t.id,
                              applicationId: n,
                              surface: s,
                              onOpenChat: () => (0, nI.ci)(t.getGuildId(), t.id),
                          })
                        : null,
                ],
            });
        case nR.n.RenderingElsewhere:
            return (0, l.jsx)(nN.A, { className: nP.wk, description: z.intl.string(z.t["2KIDX+"]) });
        case nR.n.NoApplication:
            return (0, l.jsx)(nN.A, { className: nP.wk, description: z.intl.string(z.t.izggZO) });
        case nR.n.DoesNotSupportSurface:
            return (0, l.jsx)(nN.A, { className: nP.wk, description: z.intl.string(z.t["iUWcU/"]) });
        case nR.n.Error:
            return (0, l.jsx)(nN.A, {
                className: nP.wk,
                heading: z.intl.string(z.t.VquUff),
                error: z.intl.string(z.t["Sd9D/R"]),
            });
        case nR.n.AwaitingLaunch:
        case nR.n.Loading:
            return (0, l.jsx)(nN.j, { className: nP.wk });
    }
}
function nk(e) {
    let { applicationId: n, onLaunch: t } = e,
        { data: i } = (0, nr.YY)(n);
    return (0, l.jsx)(nN.A, {
        className: nP.wk,
        icon:
            i?.icon != null
                ? (0, l.jsx)("img", {
                      alt: "",
                      src: nO.Ay.getApplicationIconURL({ id: i.id, icon: i.icon, size: 64 }),
                      className: nP.Z2,
                  })
                : i?.conjureProjectId != null
                  ? (0, l.jsx)(nj.A, {
                        applicationId: i.id,
                        name: i.name,
                        glyphSize: (0, nb.w)(64).glyphSize,
                        className: nP.Z2,
                    })
                  : null,
        heading: i?.name,
        action: (0, l.jsx)(f.$, { text: z.intl.string(z.t.PPYvuv), onClick: t }),
    });
}
function nU(e) {
    let { applicationId: n, channel: t } = e,
        i = s.useMemo(() => ({ type: ns.U.APP_CHANNEL, channelId: t.id, guildId: t.guild_id }), [t.id, t.guild_id]),
        r = (0, h.zy)().state?.appChannelClosed ?? !1,
        { isClosed: a, launch: o } = (0, nM.A)({ applicationId: n, surface: i, shouldStartClosed: () => r });
    return a ? (0, l.jsx)(nk, { applicationId: n, onLaunch: o }) : (0, l.jsx)(nw, { ...e, surface: i });
}
function nG(e) {
    let n,
        t,
        i,
        r,
        { channel: a } = e,
        o = (0, no.a)(a),
        d = a.application_id ?? o;
    (0, nT.A)(a);
    let c = (0, n_.w$)(a, "AppChannel"),
        u =
            ((n = a.id),
            (t = (0, nI.HP)(n)),
            (i = (0, A.bG)([e1.Ay], () => e1.Ay.hasUnread(n) || e1.Ay.wasUnreadOnSelect(n), [n])),
            (r = s.useRef(!0)),
            s.useEffect(() => {
                r.current = !0;
            }, [n]),
            s.useEffect(() => {
                c &&
                    i &&
                    r.current &&
                    ((r.current = !1), null == nE.Ay.getSidebarState(n) && (0, nI.ci)(a.getGuildId(), n));
            }, [c, i, a, n]),
            s.useEffect(() => {
                function e(e) {
                    e.channelId === n && (r.current = !1);
                }
                return (eq.h.subscribe("MESSAGE_CREATE", e), () => eq.h.unsubscribe("MESSAGE_CREATE", e));
            }, [n]),
            t);
    return null == d
        ? (0, l.jsx)(nN.A, {
              className: nP.wk,
              heading: z.intl.string(z.t.tU5fiM),
              description: z.intl.string(z.t.E94mJf),
          })
        : (0, l.jsx)(nU, { applicationId: d, channel: a, showChatToasts: c && !u });
}
var nF = t(976860);
function nH(e) {
    let { channel: n } = e;
    return (0, l.jsx)(f.$, {
        onClick: function () {
            let e = n.getGuildId();
            (ei._.dispatch(eo.jej.SEARCH_RESULTS_CLOSE), (0, nF.pX)(eo.BVt.CHANNEL(e, n.id)), (0, nI.ci)(e, n.id));
        },
        variant: "secondary",
        size: "sm",
        text: z.intl.string(z.t.vLgj1J),
    });
}
var nB = t(789645),
    nV = t(995102),
    nW = t(288104),
    nY = t(857071),
    nz = t(95264),
    nX = t(914315),
    nq = t(215380);
function n$(e) {
    let { channel: n } = e,
        t = n.guild_id ?? null,
        i = (0, nX.A)(n, "ConjureAppChannelRemixButton"),
        s = (0, A.bG)([nY.A], () => null != t && nY.A.isLurking(t), [t]);
    return null == i || null == t || s
        ? null
        : (0, l.jsx)(f.$, {
              variant: "secondary",
              size: "sm",
              text: z.intl.string(nq.default.XWgAfc),
              onClick: () => (0, nz.A)(i, t),
          });
}
var nK = t(358618),
    nQ = t(983851),
    nZ = t(58736),
    nJ = t(152916);
function n0(e) {
    let { frame: n } = e,
        t = (0, nJ.A)(n);
    return null == t
        ? null
        : (0, l.jsx)(nZ.Ay.Icon, {
              icon: t.muted ? nK.VoiceXIcon : nQ.VoiceNormalIcon,
              tooltip: t.label,
              "aria-label": t.label,
              onClick: t.toggle,
          });
}
var n1 = t(534890);
function n2(e) {
    let { channelId: n } = e,
        t = (function (e) {
            let { hasUnread: n, mentionCount: t } = (0, A.cf)(
                [e1.Ay],
                () => ({
                    hasUnread: null != e && e1.Ay.hasUnread(e),
                    mentionCount: null != e ? e1.Ay.getMentionCount(e) : 0,
                }),
                [e],
            );
            return s.useMemo(() => {
                if (0 === t) {
                    if (!n) return;
                    return { type: "unread", position: "bottom" };
                }
                return { type: "important", position: "bottom", text: String(t) };
            }, [t, n]);
        })(n),
        i = s.useRef(null),
        r = s.useCallback(() => i.current?.focus(), []);
    (0, e2.Vo)({ event: eo.jej.FOCUS_CHAT_BUTTON, handler: r });
    let a = (0, nI.HP)(n),
        o = (0, A.bG)([ek.A], () => ek.A.getBasicChannel(n)?.guild_id, [n]);
    return (0, l.jsx)(nZ.In, {
        ref: i,
        tooltip: a ? z.intl.string(z.t["5MstTl"]) : z.intl.string(z.t.kkKapG),
        icon: n1.ChatIcon,
        iconSize: 20,
        onClick: () => {
            a
                ? (0, nI.m)(n)
                : ((0, nI.ci)(o, n),
                  setTimeout(() => ei._.dispatch(eo.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: n }), 0));
        },
        selected: a,
        badge: t,
    });
}
var n3 = t(621466),
    n6 = t(453903),
    n7 = t(477782),
    n8 = t(12470),
    n9 = t(811893),
    n4 = t(663417),
    n5 = t(29080),
    te = t(268791),
    tn = t(729475),
    tt = t(954040),
    ti = t(165862),
    tl = t(885574),
    ts = t(346411),
    tr = t(365199),
    ta = t(586486),
    to = t(130332),
    td = t(625180),
    tc = t(284468),
    tu = t(156548),
    th = t(646973),
    tA = t(100663),
    tm = t(253932),
    tp = t(967198),
    tg = t(475815),
    tf = t(615606),
    tx = t(165610);
function tI(e) {
    let n,
        { channel: i, isConjured: r, notificationItems: a } = e,
        [o, d] = s.useState(!1),
        c = s.useRef(null),
        u = tm.Q_.useSetting(),
        h = (0, ta.A)(i, "app_channel_header"),
        m = (0, tf.q)(i)?.bot,
        g = s.useMemo(
            () => ({ type: ns.U.APP_CHANNEL, channelId: i.id, guildId: i.guild_id ?? void 0 }),
            [i.id, i.guild_id],
        ),
        f = (0, nu.A)(i.application_id ?? null, g),
        x = (0, tx.x1)(f) && f.data.proxyTicketRefreshing,
        I = (0, to.A)(i, "AppChannelHeaderOverflowMenu", { includeSettings: !1 }),
        C = r ? I.edit : null,
        y = r ? I.devicePermissions : null,
        b = r ? I.showOverlay : null,
        j = null != C || null != y,
        { canPopout: _, isPoppedOut: S, popOut: T, popIn: v } = (0, th.A)(f),
        R = (0, A.bG)([nE.Ay], () => nE.Ay.getSection(i.id) === eo.YvQ.MEMBERS, [i.id]),
        L = (0, A.bG)([tp.A], () => tp.A.getGuildId()),
        O = s.useCallback(() => {
            (eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_TOGGLED, {
                channel_id: i.id,
                guild_id: L,
                member_list_open: !R,
            }),
                E.A.toggleMembersSection());
        }, [i.id, R, L]),
        M = s.useCallback(() => {
            null == f || x || td.A.refreshProxyTicket(f.id, { refresh: !0 });
        }, [f, x]),
        P = z.intl.string(z.t["UKOtz+"]),
        D = (0, tx.x1)(f),
        w = D
            ? S
                ? (0, l.jsx)(n7.Dr, {
                      id: "pop-in-app",
                      label: z.intl.string(z.t["NKV/MO"]),
                      icon: n8.WindowReturnIcon,
                      leadingAccessory: { type: "icon", icon: n8.WindowReturnIcon },
                      action: v,
                  })
                : _
                  ? (0, l.jsx)(n7.Dr, {
                        id: "pop-out-app",
                        label: z.intl.string(z.t["3Zypbv"]),
                        icon: n9.WindowLaunchIcon,
                        leadingAccessory: { type: "icon", icon: n9.WindowLaunchIcon },
                        action: T,
                    })
                  : null
            : null,
        k =
            null != (n = (0, tx.x1)(f) && !S ? (0, tu.fl)(f.id) : null) && (0, tg.Ub)(n)
                ? (0, l.jsx)(n7.Dr, {
                      id: "full-screen-app",
                      label: z.intl.string(z.t.OIDkcp),
                      icon: tn.FullscreenEnterIcon,
                      leadingAccessory: { type: "icon", icon: tn.FullscreenEnterIcon },
                      action: () => (0, tg.tl)(n),
                  })
                : null,
        U = D
            ? (0, l.jsx)(n7.Dr, {
                  id: "reload-app",
                  label: z.intl.string(z.t.kHie4V),
                  action: M,
                  icon: n4.RefreshIcon,
                  leadingAccessory: { type: "icon", icon: n4.RefreshIcon },
                  disabled: x,
              })
            : null,
        G = D
            ? (0, l.jsx)(n7.Dr, {
                  id: "stop-app",
                  label: z.intl.string(z.t.wP5B4S),
                  action: () => (0, tc.A)(f.id),
                  icon: n5.StopIcon,
                  leadingAccessory: { type: "icon", icon: n5.StopIcon },
              })
            : null,
        F =
            u && D && null != f.data.iframeId
                ? (0, l.jsx)(n7.Dr, {
                      id: "view-app-launch-trace",
                      label: z.intl.string(z.t["9DOyj6"]),
                      icon: te.SpeedometerIcon,
                      leadingAccessory: { type: "icon", icon: te.SpeedometerIcon },
                      action: () =>
                          (0, p.mM)(async () => {
                              let { default: e } = await Promise.all([
                                  t.e(733869),
                                  t.e(677444),
                                  t.e(510016),
                                  t.e(66186),
                              ]).then(t.bind(t, 677969));
                              return (n) => (0, l.jsx)(e, { ...n, frameId: f.id, returnRef: c });
                          }),
                  })
                : null,
        H = null != U || null != G,
        B = null != w || null != k || null != b,
        V = j || null != m;
    return (0, l.jsx)(tt.Y, {
        targetElementRef: c,
        shouldShow: o,
        animation: tt.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: (e, n) => {
            if ("user:escape" === n && (0, n3.vq)(document.activeElement, HTMLIFrameElement)) return n6.o;
            d(!1);
        },
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsxs)(ti.W, {
                "data-menu-migrated": !0,
                navId: "app-channel-header-overflow",
                onClose: n,
                onSelect: n,
                "aria-label": z.intl.string(z.t.Xm41aV),
                children: [
                    H ? (0, l.jsxs)(n7.rX, { children: [U, G] }) : null,
                    B ? (0, l.jsxs)(n7.rX, { children: [w, k, b] }) : null,
                    V
                        ? (0, l.jsxs)(n7.rX, {
                              children: [
                                  C,
                                  y,
                                  null != m
                                      ? (0, l.jsx)(n7.Dr, {
                                            id: "app-info",
                                            label: z.intl.string(z.t.Sh2z9g),
                                            action: () =>
                                                (0, tA.openUserProfileModal)({
                                                    userId: m.id,
                                                    guildId: i.guild_id,
                                                    channelId: i.id,
                                                }),
                                            leadingAccessory: { type: "icon", icon: tl.CircleInformationIcon },
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    (0, l.jsxs)(n7.rX, {
                        children: [
                            (0, l.jsx)(n7.Dr, {
                                id: "toggle-member-list",
                                label: R ? z.intl.string(z.t.Axvx8c) : z.intl.string(z.t.gxChDx),
                                icon: N.GroupIcon,
                                leadingAccessory: { type: "icon", icon: N.GroupIcon },
                                action: O,
                            }),
                            a,
                        ],
                    }),
                    null != F || null != h
                        ? (0, l.jsxs)(n7.rX, {
                              children: [
                                  null != F
                                      ? (0, l.jsx)(n7.Dr, {
                                            id: "debug",
                                            label: z.intl.string(z.t.KBoWg9),
                                            iconLeft: ts.WrenchIcon,
                                            leadingAccessory: { type: "icon", icon: ts.WrenchIcon },
                                            children: F,
                                        })
                                      : null,
                                  h,
                              ],
                          })
                        : null,
                ],
            });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nZ.Ay.Icon, {
                ...e,
                ref: c,
                onClick: () => d((e) => !e),
                tooltip: t ? null : P,
                icon: tr.MoreHorizontalIcon,
                "aria-label": P,
                selected: t,
            });
        },
    });
}
var tE = t(723766);
function tC(e) {
    let { channel: n, isLurking: t } = e,
        i = (0, n_.w$)(n, "AppChannelHeaderActions"),
        r = s.useMemo(
            () => ({ type: ns.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        a = (0, nu.A)(n.application_id ?? null, r),
        o = (0, nI.HP)(n.id),
        d = (0, A.bG)([nE.Ay], () => nE.Ay.getSection(n.id) === eo.YvQ.SEARCH, [n.id]),
        c = (0, nV.A)(n),
        u = (0, nW.A)(n),
        h = z.intl.string(z.t.VkMnR2);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            i ? (0, l.jsx)(n$, { channel: n }) : null,
            (0, l.jsx)(n0, { frame: a }),
            o || d ? null : (0, l.jsx)(n2, { channelId: n.id }),
            (0, l.jsx)(tI, {
                channel: n,
                isConjured: i,
                notificationItems: t ? null : (0, l.jsxs)(l.Fragment, { children: [c, u] }),
            }),
            (0, l.jsx)(nZ.Ay.Icon, {
                icon: nB.XSmallIcon,
                tooltip: h,
                "aria-label": h,
                onClick: () => (0, tE.A)(n, { exit: !0 }),
            }),
        ],
    });
}
var ty = t(128376);
let tb = /^\/channels\/[^/]+\/(\d+)\/\d+$/;
var tj = t(568598),
    t_ = t(628983),
    tS = t(164617),
    tT = t(582242);
let tv = (0, t(833643).A)({
    createPromise: () =>
        Promise.all([
            t.e(665509),
            t.e(70379),
            t.e(417333),
            t.e(424199),
            t.e(596104),
            t.e(386164),
            t.e(968201),
            t.e(615643),
            t.e(125729),
            t.e(50136),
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
            t.e(126437),
            t.e(481647),
            t.e(264236),
            t.e(749248),
            t.e(713708),
            t.e(704434),
            t.e(268582),
            t.e(776273),
            t.e(900361),
            t.e(913823),
            t.e(721690),
            t.e(282833),
            t.e(832817),
            t.e(391763),
            t.e(149522),
            t.e(849616),
            t.e(21921),
            t.e(572963),
            t.e(811310),
            t.e(893928),
            t.e(416143),
            t.e(100611),
            t.e(720646),
            t.e(161379),
            t.e(902055),
            t.e(844695),
            t.e(988077),
            t.e(763096),
            t.e(232551),
            t.e(385078),
            t.e(561216),
            t.e(50015),
            t.e(942724),
            t.e(161275),
            t.e(287383),
            t.e(761253),
            t.e(829177),
            t.e(844780),
            t.e(106943),
            t.e(631644),
            t.e(196723),
            t.e(123216),
            t.e(676418),
            t.e(940258),
            t.e(838090),
            t.e(592028),
            t.e(858164),
            t.e(362274),
            t.e(425906),
            t.e(422891),
            t.e(857467),
            t.e(331549),
            t.e(977547),
            t.e(570849),
            t.e(45072),
            t.e(139970),
            t.e(173764),
            t.e(554241),
            t.e(430689),
            t.e(41250),
            t.e(780262),
            t.e(132737),
            t.e(592731),
            t.e(571210),
            t.e(521930),
            t.e(203930),
            t.e(166495),
            t.e(170653),
            t.e(890440),
            t.e(308555),
            t.e(885434),
            t.e(182408),
            t.e(599201),
            t.e(586127),
            t.e(491001),
            t.e(894747),
            t.e(958428),
            t.e(121435),
            t.e(317225),
            t.e(398793),
            t.e(508371),
            t.e(854622),
            t.e(188379),
            t.e(810034),
            t.e(344502),
            t.e(836863),
            t.e(790244),
            t.e(482861),
            t.e(179049),
            t.e(88342),
            t.e(37977),
            t.e(606949),
            t.e(655708),
            t.e(470068),
            t.e(146070),
            t.e(867767),
            t.e(124060),
            t.e(375441),
            t.e(146566),
            t.e(32661),
            t.e(783276),
            t.e(53374),
            t.e(376883),
            t.e(696123),
            t.e(834386),
            t.e(56021),
            t.e(590365),
            t.e(647177),
            t.e(989088),
            t.e(132191),
            t.e(600607),
            t.e(136149),
            t.e(688047),
            t.e(870663),
            t.e(817989),
            t.e(88599),
            t.e(311802),
            t.e(668802),
            t.e(718573),
            t.e(177102),
            t.e(784103),
            t.e(444376),
            t.e(499941),
            t.e(509793),
            t.e(346102),
            t.e(698965),
            t.e(203589),
            t.e(545587),
            t.e(310612),
            t.e(791154),
            t.e(147626),
            t.e(647211),
            t.e(220507),
            t.e(887884),
            t.e(613867),
            t.e(936320),
            t.e(741678),
            t.e(689393),
            t.e(727779),
            t.e(412743),
            t.e(817852),
            t.e(996218),
            t.e(631358),
            t.e(717602),
            t.e(644193),
            t.e(459414),
            t.e(614784),
            t.e(360781),
            t.e(8563),
            t.e(437065),
            t.e(891585),
            t.e(488990),
            t.e(831145),
            t.e(187856),
            t.e(636373),
            t.e(384498),
            t.e(468076),
            t.e(382465),
            t.e(963829),
            t.e(294857),
            t.e(474488),
            t.e(89190),
            t.e(15481),
            t.e(271244),
            t.e(432209),
            t.e(952548),
            t.e(73500),
            t.e(632756),
            t.e(472627),
            t.e(727606),
            t.e(893917),
            t.e(491793),
            t.e(9991),
            t.e(256001),
            t.e(693832),
            t.e(237834),
            t.e(538887),
            t.e(335395),
            t.e(570673),
            t.e(525750),
            t.e(882777),
            t.e(214285),
            t.e(945413),
            t.e(402026),
            t.e(163235),
            t.e(924862),
            t.e(565617),
            t.e(130674),
            t.e(244450),
            t.e(564850),
            t.e(912773),
            t.e(941040),
            t.e(124791),
            t.e(648344),
            t.e(170104),
            t.e(889638),
            t.e(553984),
            t.e(499865),
            t.e(943780),
            t.e(902564),
            t.e(987478),
            t.e(782969),
            t.e(68904),
            t.e(265914),
            t.e(704727),
            t.e(374916),
            t.e(235313),
            t.e(248330),
            t.e(138048),
            t.e(86721),
            t.e(919307),
            t.e(803332),
            t.e(373004),
            t.e(13974),
            t.e(938149),
            t.e(408362),
            t.e(490188),
            t.e(662355),
            t.e(480436),
            t.e(875842),
            t.e(126780),
            t.e(852617),
            t.e(488934),
            t.e(280371),
            t.e(88160),
            t.e(577084),
            t.e(737021),
            t.e(872648),
            t.e(775951),
            t.e(305474),
            t.e(338282),
            t.e(565065),
            t.e(874342),
            t.e(533015),
            t.e(976516),
            t.e(400501),
            t.e(508469),
            t.e(985794),
            t.e(826240),
            t.e(888050),
            t.e(253220),
            t.e(695358),
            t.e(767837),
            t.e(493344),
            t.e(464242),
            t.e(851243),
            t.e(936614),
            t.e(938813),
            t.e(996868),
            t.e(225622),
            t.e(908834),
            t.e(368062),
            t.e(252552),
            t.e(667092),
            t.e(608032),
            t.e(859991),
            t.e(41991),
            t.e(729012),
            t.e(209518),
            t.e(709371),
            t.e(509856),
            t.e(599719),
            t.e(371482),
            t.e(366931),
            t.e(603998),
            t.e(446693),
            t.e(455924),
            t.e(382661),
            t.e(454625),
            t.e(952577),
            t.e(18832),
            t.e(823300),
            t.e(90373),
            t.e(59413),
            t.e(807771),
            t.e(312610),
            t.e(995950),
            t.e(257197),
            t.e(115754),
            t.e(258398),
            t.e(371133),
            t.e(357462),
            t.e(190790),
            t.e(744385),
            t.e(797618),
            t.e(29664),
            t.e(230834),
            t.e(759449),
            t.e(421658),
            t.e(159127),
            t.e(579245),
            t.e(450048),
            t.e(947502),
            t.e(587244),
            t.e(77473),
            t.e(539319),
            t.e(490010),
            t.e(531741),
            t.e(708692),
            t.e(858337),
            t.e(680986),
            t.e(652212),
            t.e(691671),
            t.e(250478),
            t.e(547801),
            t.e(465157),
            t.e(837687),
            t.e(660249),
            t.e(440142),
            t.e(896137),
            t.e(679211),
            t.e(366651),
            t.e(303730),
            t.e(28561),
            t.e(324622),
            t.e(981237),
            t.e(612287),
            t.e(559669),
            t.e(957506),
            t.e(720064),
            t.e(795093),
            t.e(194667),
            t.e(963584),
            t.e(446800),
            t.e(538513),
            t.e(677420),
            t.e(733416),
            t.e(920481),
            t.e(692484),
            t.e(97210),
            t.e(343266),
            t.e(186212),
            t.e(325047),
            t.e(993610),
            t.e(356821),
            t.e(332875),
            t.e(329004),
            t.e(121570),
            t.e(305557),
            t.e(906723),
            t.e(321640),
            t.e(678050),
            t.e(938579),
            t.e(752516),
            t.e(644816),
            t.e(658216),
            t.e(636652),
            t.e(919726),
            t.e(36227),
            t.e(617823),
            t.e(144141),
            t.e(571180),
            t.e(472786),
            t.e(226863),
            t.e(415545),
            t.e(689389),
            t.e(622324),
            t.e(500823),
            t.e(3131),
            t.e(27773),
            t.e(93907),
            t.e(830221),
            t.e(944801),
            t.e(825486),
            t.e(363618),
            t.e(295175),
            t.e(928662),
            t.e(143549),
            t.e(260218),
            t.e(319390),
            t.e(848625),
            t.e(362422),
            t.e(427625),
            t.e(26617),
            t.e(92295),
            t.e(154630),
            t.e(161104),
            t.e(860177),
            t.e(284898),
            t.e(2329),
            t.e(784813),
            t.e(831445),
            t.e(630582),
            t.e(209729),
            t.e(22921),
            t.e(820683),
            t.e(523276),
            t.e(458886),
            t.e(235996),
            t.e(434691),
            t.e(412255),
            t.e(677101),
            t.e(935483),
            t.e(60086),
            t.e(458273),
            t.e(789573),
            t.e(479710),
            t.e(628752),
            t.e(28852),
            t.e(163069),
            t.e(63340),
            t.e(86169),
            t.e(299660),
            t.e(834552),
            t.e(324761),
            t.e(493014),
            t.e(603808),
            t.e(935948),
            t.e(896804),
            t.e(33420),
            t.e(993103),
            t.e(414591),
            t.e(652111),
            t.e(948720),
            t.e(439480),
            t.e(856753),
            t.e(94575),
            t.e(807476),
            t.e(521574),
            t.e(175938),
            t.e(356296),
            t.e(732272),
            t.e(174016),
            t.e(778209),
            t.e(698547),
            t.e(427527),
            t.e(220287),
            t.e(945699),
            t.e(649520),
            t.e(374758),
            t.e(562168),
            t.e(257776),
            t.e(374990),
            t.e(474907),
            t.e(411353),
            t.e(468783),
            t.e(708757),
            t.e(24922),
            t.e(603303),
            t.e(401518),
            t.e(24889),
            t.e(355949),
            t.e(241232),
            t.e(932606),
            t.e(593020),
            t.e(954289),
            t.e(295998),
            t.e(480945),
            t.e(437961),
            t.e(780611),
            t.e(201243),
            t.e(349644),
            t.e(213924),
            t.e(334119),
            t.e(228850),
            t.e(854037),
            t.e(172883),
            t.e(720045),
            t.e(469853),
            t.e(923934),
            t.e(568881),
            t.e(522261),
            t.e(39038),
            t.e(421060),
            t.e(527687),
            t.e(169103),
            t.e(78601),
            t.e(780407),
            t.e(687142),
            t.e(901922),
            t.e(671367),
            t.e(902938),
            t.e(342234),
            t.e(81189),
            t.e(702813),
            t.e(892759),
            t.e(760989),
            t.e(144989),
            t.e(200203),
            t.e(675367),
            t.e(973819),
            t.e(904774),
            t.e(559754),
            t.e(168768),
            t.e(624643),
            t.e(678195),
            t.e(124647),
            t.e(15428),
            t.e(151081),
            t.e(43358),
            t.e(781949),
            t.e(275289),
            t.e(9205),
            t.e(720590),
            t.e(68532),
            t.e(517149),
            t.e(852983),
            t.e(428367),
            t.e(179745),
            t.e(529570),
            t.e(697367),
            t.e(672877),
            t.e(604336),
            t.e(188689),
            t.e(93286),
            t.e(441602),
            t.e(836150),
            t.e(472789),
            t.e(431714),
            t.e(888782),
            t.e(598264),
            t.e(273937),
            t.e(776793),
            t.e(885533),
            t.e(84250),
            t.e(484974),
            t.e(803191),
            t.e(867541),
            t.e(283799),
            t.e(742726),
            t.e(940248),
            t.e(365074),
            t.e(830873),
            t.e(294607),
            t.e(24914),
            t.e(137937),
            t.e(100126),
            t.e(91145),
            t.e(332335),
            t.e(31366),
            t.e(287358),
            t.e(699011),
            t.e(217876),
            t.e(749736),
            t.e(382840),
            t.e(369501),
            t.e(111346),
            t.e(963333),
            t.e(292270),
            t.e(16954),
            t.e(350949),
            t.e(86467),
            t.e(724303),
            t.e(271217),
            t.e(277016),
            t.e(396325),
            t.e(662829),
            t.e(288688),
            t.e(602016),
            t.e(339325),
            t.e(482511),
            t.e(795752),
            t.e(53102),
            t.e(655552),
            t.e(717479),
            t.e(533391),
            t.e(897073),
            t.e(774021),
            t.e(280098),
            t.e(170417),
            t.e(86293),
            t.e(407327),
            t.e(966016),
            t.e(489949),
            t.e(639163),
            t.e(155971),
            t.e(70008),
            t.e(74855),
            t.e(512162),
            t.e(884601),
            t.e(866008),
            t.e(163918),
            t.e(150200),
            t.e(760146),
            t.e(998882),
            t.e(898358),
            t.e(285350),
            t.e(775627),
            t.e(138042),
            t.e(829961),
            t.e(769369),
            t.e(961531),
            t.e(643104),
            t.e(710014),
            t.e(536478),
            t.e(561622),
            t.e(517583),
            t.e(332009),
            t.e(655602),
            t.e(404732),
            t.e(175644),
            t.e(288685),
            t.e(847158),
            t.e(378626),
            t.e(180149),
            t.e(10622),
            t.e(231140),
            t.e(717460),
            t.e(461437),
            t.e(143302),
            t.e(955861),
            t.e(44761),
            t.e(398254),
            t.e(428967),
            t.e(877999),
            t.e(439585),
            t.e(700811),
            t.e(451296),
            t.e(924530),
            t.e(283166),
            t.e(146149),
            t.e(725344),
            t.e(966598),
            t.e(561454),
            t.e(549333),
            t.e(632607),
            t.e(418545),
            t.e(236999),
            t.e(703869),
            t.e(220803),
            t.e(228011),
            t.e(426760),
            t.e(86336),
            t.e(528966),
            t.e(154791),
            t.e(969743),
            t.e(515398),
            t.e(996028),
            t.e(911802),
            t.e(964602),
            t.e(454588),
            t.e(340462),
            t.e(608249),
            t.e(694138),
            t.e(660833),
            t.e(159617),
            t.e(260206),
            t.e(735395),
            t.e(123363),
            t.e(940199),
            t.e(269442),
            t.e(697116),
            t.e(102698),
            t.e(956814),
            t.e(697585),
            t.e(774698),
            t.e(878741),
            t.e(132124),
            t.e(42972),
            t.e(9833),
            t.e(314479),
            t.e(128781),
            t.e(557267),
            t.e(263587),
            t.e(228966),
            t.e(434018),
            t.e(543267),
            t.e(528916),
            t.e(263724),
            t.e(637479),
            t.e(786128),
            t.e(945651),
            t.e(204591),
            t.e(752695),
            t.e(889447),
            t.e(292837),
            t.e(830224),
            t.e(564526),
            t.e(198699),
            t.e(671250),
            t.e(848671),
            t.e(100284),
            t.e(150656),
            t.e(484861),
            t.e(79171),
            t.e(80252),
            t.e(107970),
            t.e(139809),
            t.e(508921),
            t.e(765198),
            t.e(666109),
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
            t.e(850140),
            t.e(224457),
            t.e(387671),
            t.e(108168),
            t.e(208862),
            t.e(183752),
            t.e(145006),
            t.e(750179),
            t.e(997110),
            t.e(666088),
            t.e(822943),
            t.e(906079),
            t.e(802304),
            t.e(5877),
            t.e(809145),
            t.e(157317),
            t.e(885977),
            t.e(791679),
            t.e(245553),
            t.e(855151),
            t.e(483432),
            t.e(836166),
            t.e(444113),
            t.e(384165),
            t.e(25159),
            t.e(172413),
            t.e(410951),
            t.e(51967),
            t.e(347754),
        ]).then(t.bind(t, 610683)),
    webpackId: 610683,
    name: "CapGuildThreadButton",
});
function tN(e) {
    let { channel: n } = e;
    return n.isThread() ? (0, l.jsx)(tv, { channel: n }) : null;
}
var tR = t(906137),
    tL = t(355622),
    tO = t(689874),
    tM = t(70688),
    tP = t(499466);
function tD(e) {
    let { channel: n } = e,
        t = (0, A.bG)([nc.A], () => nc.A.getFramesForChannel(n.id).find((e) => (0, tx.x1)(e)), [n.id]),
        i = (0, nr.YY)(t?.applicationId).data,
        s = (0, tP.m0)({ guildId: n.guild_id, location: "ConjureHostedAppCloseButton" });
    if (null == t || i?.conjureProjectId == null || !s) return null;
    let r = z.intl.string(nq.default["/TlGcK"]);
    return (0, l.jsx)(nZ.Ay.Icon, {
        icon: tM.DoorExitIcon,
        tooltip: r,
        "aria-label": r,
        onClick: () => (0, tc.A)(t.id),
    });
}
var tw = t(828488),
    tk = t(268218),
    tU = t(726249),
    tG = t(334738),
    tF = t(208882),
    tH = t(938764),
    tB = t(519480),
    tV = t(352123),
    tW = t(302125),
    tY = t(130696);
let tz = function (e) {
    let { guild: n, onAddGuild: i } = e,
        r = s.useCallback(() => {
            (0, p.mM)(async () => {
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
                        source: eo.PE1.HUB_DIRECTORY,
                        analyticsLocation: { section: eo.JJy.HUB_WELCOME_CTA },
                    });
            });
        }, [n]);
    return (0, l.jsxs)("div", {
        className: tY.h2,
        children: [
            (0, l.jsx)("img", { className: tY.hd, alt: "", src: t(668778) }),
            (0, l.jsx)(R.D, {
                className: tY._U,
                variant: "heading-xl/semibold",
                children: z.intl.format(z.t.vyvrpC, { guildName: n.name }),
            }),
            (0, l.jsx)(_.E, { variant: "body-md/normal", className: tY.YI, children: z.intl.string(z.t.WypE0i) }),
            null != i
                ? (0, l.jsx)(tW.E, {
                      className: tY.c5,
                      iconUrl: t(928202),
                      header: z.intl.string(z.t.hyK15i),
                      completed: !1,
                      onClick: i,
                  })
                : null,
            (0, l.jsx)(tW.E, {
                className: tY.c5,
                iconUrl: t(799258),
                header: z.intl.string(z.t.L4bwJ9),
                completed: !1,
                onClick: r,
            }),
        ],
    });
};
var tX = t(683438),
    tq = t(516521),
    t$ = t(761508),
    tK = t(765671),
    tQ = t(23815),
    tZ = t(939249),
    tJ = t(22231),
    t0 = t(778858),
    t1 = t(573435),
    t2 = t(101555),
    t3 = t(682163),
    t6 = t(714991),
    t7 = t(776231),
    t8 = t(345942),
    t9 = t(71393),
    t4 = t(537975),
    t5 = t(682557),
    ie = t(524058);
let it = s.memo(function (e) {
    let { onClick: n } = e;
    return (0, l.jsxs)(tZ.D, {
        onClick: n,
        className: ie.Eo,
        children: [
            (0, l.jsx)("img", { alt: "", src: "/assets/0b31557cff3db10f.svg" }),
            (0, l.jsx)(_.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                className: ie.Kk,
                children: z.intl.string(z.t.H9jxS1),
            }),
        ],
    });
});
function ii(e) {
    let { entry: n } = e,
        [i, r] = s.useState(!1),
        o = s.useRef(null),
        { canEdit: d } = (0, tV.A)(n);
    return (0, l.jsx)("div", {
        className: a()(ie.fc, { [ie.QX]: i }),
        children: (0, l.jsxs)(t2.Ay, {
            children: [
                d
                    ? (0, l.jsx)(eT.m, {
                          text: z.intl.string(z.t.XnuOvN),
                          children: (0, l.jsx)(t2.$n, {
                              onClick: () => {
                                  (0, p.mM)(async () => {
                                      let { default: e } = await Promise.all([t.e(533651), t.e(988869)]).then(
                                          t.bind(t, 201700),
                                      );
                                      return (t) => (0, l.jsx)(e, { ...t, entry: n });
                                  });
                              },
                              "aria-label": z.intl.string(z.t.XnuOvN),
                              children: (0, l.jsx)(tJ.PencilIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: ie.IQ,
                              }),
                          }),
                      })
                    : null,
                (0, l.jsx)(t5.A, {
                    targetElementRef: o,
                    onRequestOpen: () => r(!0),
                    onRequestClose: () => r(!1),
                    entry: n,
                    hideEditButton: !0,
                    children: (e) => {
                        let { onClick: n, ...t } = e;
                        return (0, l.jsx)(eT.m, {
                            text: z.intl.string(z.t["UKOtz+"]),
                            children: (0, l.jsx)(t2.$n, {
                                ...t,
                                onClick: (e) => {
                                    n(e);
                                },
                                ref: o,
                                "aria-label": z.intl.string(z.t["UKOtz+"]),
                                children: (0, l.jsx)(tr.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: ie.IQ,
                                }),
                            }),
                        });
                    },
                }),
            ],
        }),
    });
}
let il = s.memo(function (e) {
    let { entry: n } = e,
        [i, r] = s.useState(!1),
        a = null != (0, A.bG)([t9.A], () => t9.A.getGuild(n.guildId)),
        o = nO.Ay.getGuildSplashURL({ id: n.guildId, splash: n.splash, size: 300 * (0, t7.mZ)() }),
        d = nO.Ay.getGuildIconURL({ id: n.guildId, icon: n.icon, size: 40 }) ?? void 0,
        c = z.intl.string(z.t.VJlc0S);
    return (
        a && (c = z.intl.string(z.t.cqWE2Z)),
        (0, l.jsxs)("div", {
            className: ie.Nr,
            onContextMenu: function (e) {
                (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.resolve().then(t.bind(t, 283354));
                    return (t) => (0, l.jsx)(e, { ...t, entry: n });
                });
            },
            children: [
                (0, l.jsxs)("div", {
                    className: ie.MY,
                    children: [
                        (0, l.jsx)("div", {
                            className: ie.Yi,
                            children: null != o && (0, l.jsx)("img", { src: o, alt: "", className: ie.j0 }),
                        }),
                        (0, l.jsx)("div", {
                            className: ie.$f,
                            children: (0, l.jsx)(t1.Ay, {
                                mask: t1.Ay.Masks.SQUIRCLE,
                                width: 48,
                                height: 48,
                                children: (0, l.jsx)("div", {
                                    className: ie.SA,
                                    children: (0, l.jsx)(t3.Ay, {
                                        className: ie.rZ,
                                        iconSrc: d,
                                        guild: (0, t4.xi)(n),
                                        size: t3.Ay.Sizes.MEDIUM,
                                        active: !0,
                                    }),
                                }),
                            }),
                        }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: ie.OA,
                    children: [
                        (0, l.jsxs)("div", {
                            className: ie.DD,
                            children: [
                                (0, l.jsx)(t6.A, { className: ie.n2, guild: n }),
                                (0, l.jsx)(_.E, {
                                    className: ie.J5,
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                        (0, l.jsx)(_.E, {
                            className: ie.h_,
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: n.description,
                        }),
                        (0, l.jsxs)("div", {
                            className: ie.Fj,
                            children: [
                                null != n.approximatePresenceCount &&
                                    (0, l.jsxs)("div", {
                                        className: ie.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: ie.JX }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-xs/normal",
                                                color: "text-default",
                                                children: z.intl.format(z.t["LC+S+m"], {
                                                    membersOnline: n.approximatePresenceCount,
                                                }),
                                            }),
                                        ],
                                    }),
                                null != n.approximateMemberCount &&
                                    (0, l.jsxs)("div", {
                                        className: ie.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: ie.Li }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-xs/normal",
                                                color: "text-default",
                                                children: z.intl.format(z.t.zRl6XR, {
                                                    count: n.approximateMemberCount,
                                                }),
                                            }),
                                        ],
                                    }),
                            ],
                        }),
                        (0, l.jsx)("div", {
                            className: ie.PD,
                            children: (0, l.jsx)(f.$, {
                                loading: i,
                                variant: a ? "secondary" : "active",
                                onClick: async function () {
                                    r(!0);
                                    try {
                                        a
                                            ? (0, t8.u)(n.guildId)
                                            : await t0.A.joinGuild(n.guildId, { source: eo.Q4z.DIRECTORY_ENTRY });
                                    } finally {
                                        r(!1);
                                    }
                                },
                                text: c,
                                fullWidth: !0,
                            }),
                        }),
                    ],
                }),
                (0, l.jsx)(ii, { entry: n }),
            ],
        })
    );
});
var is = t(946116),
    ir = t(844086),
    ia = t(770679);
function io(e) {
    let { searchQuery: n, setSearchQuery: t, handleClearSearch: i, handleSearchKeyPress: s } = e,
        { ref: r, width: o } = (0, tK.Ay)();
    return (0, l.jsxs)("div", {
        ref: r,
        className: ia.wx,
        children: [
            (0, l.jsx)("div", { className: ia.y2, children: (0, l.jsx)(tQ.A, {}) }),
            (0, l.jsx)("div", {
                className: ia.AZ,
                children: (0, l.jsxs)("div", {
                    className: a()(ia.VW, { [ia.eO]: null != o && o <= 800 }),
                    children: [
                        (0, l.jsx)(R.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: z.intl.string(z.t.IT7qoC),
                        }),
                        (0, l.jsx)(_.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            className: ia.R_,
                            children: z.intl.string(z.t["5PoYts"]),
                        }),
                        (0, l.jsx)("div", {
                            className: ia.MT,
                            children: (0, l.jsx)(tX.I, {
                                query: n,
                                "aria-label": z.intl.string(z.t.nL2wKD),
                                placeholder: z.intl.string(z.t.nL2wKD),
                                onChange: t,
                                onClear: i,
                                onKeyDown: s,
                            }),
                        }),
                    ],
                }),
            }),
        ],
    });
}
let id = function (e) {
    let {
        channel: n,
        directoryEntries: t,
        handleCreateOrAddGuild: i,
        searchQuery: r,
        setSearchQuery: a,
        handleClearSearch: o,
        handleSearchKeyPress: d,
        currentCategoryId: c,
        handleSelectCategory: u,
        categoryCounts: h,
        allEntriesCount: A,
        isLoading: m,
    } = e;
    return (0, l.jsx)("div", {
        className: ir.$$,
        children: (0, l.jsxs)(tq.Gt, {
            className: ir.XG,
            children: [
                (0, l.jsx)(io, { searchQuery: r, setSearchQuery: a, handleClearSearch: o, handleSearchKeyPress: d }),
                (0, l.jsx)(tq.Ch, {
                    orientation: "horizontal",
                    children: (0, l.jsxs)(t$.V, {
                        className: ia.$H,
                        type: "top",
                        look: "brand",
                        selectedItem: c,
                        onItemSelect: function (e) {
                            u(e);
                        },
                        children: [
                            (0, l.jsx)(
                                t$.V.Item,
                                { className: ia.YU, id: is.mU.ALL, children: `${z.intl.string(z.t.hEAa2a)} (${A})` },
                                is.mU.ALL,
                            ),
                            (0, is.g2)(n.id).map((e) => {
                                let { value: n, label: t } = e;
                                return (0, l.jsx)(
                                    t$.V.Item,
                                    { className: ia.YU, id: n, children: `${t} ${null != h[n] ? `(${h[n]})` : ""}` },
                                    n,
                                );
                            }),
                        ],
                    }),
                }),
                m && null == t
                    ? (0, l.jsx)(g.y, { className: ir.u1 })
                    : t?.map((e, n) =>
                          (0, l.jsxs)(
                              s.Fragment,
                              {
                                  children: [
                                      void 0 !== e.header
                                          ? (0, l.jsx)(_.E, {
                                                variant: "body-md/semibold",
                                                className: ia.bV,
                                                children: e.header,
                                            })
                                          : null,
                                      (0, l.jsxs)("div", {
                                          className: ir.vY,
                                          children: [
                                              e.entries.map((e) => (0, l.jsx)(il, { entry: e }, e.guildId)),
                                              e.appendEndCard && null != i ? (0, l.jsx)(it, { onClick: i }) : null,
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
var ic = t(370876),
    iu = t(28863),
    ih = t(95362),
    iA = t(792831),
    im = t(211862);
let ip = function (e) {
    let n,
        {
            searchQuery: t,
            setSearchQuery: i,
            mostRecentQuery: s,
            handleClearSearch: r,
            handleSearchKeyPress: a,
            handleCreateOrAddGuild: o,
            searchResults: d,
            searchFetching: c,
        } = e;
    if (c) n = (0, l.jsx)("div", { className: ir.$$, children: (0, l.jsx)(g.y, { className: ir.u1 }) });
    else if (0 === d.length) {
        let e =
            null != o
                ? z.intl.format(z.t.qWFupn, {
                      addServerHook: function (e, n) {
                          return (0, l.jsx)(iu.Anchor, { onClick: o, children: e }, n);
                      },
                  })
                : z.intl.string(z.t.vYyEnv);
        n = (0, l.jsxs)("div", {
            className: im.Je,
            children: [
                (0, l.jsx)(R.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: z.intl.string(z.t["6HXiuE"]),
                }),
                (0, l.jsx)(_.E, { variant: "body-md/normal", color: "text-default", className: im.av, children: e }),
            ],
        });
    } else n = (0, l.jsx)("div", { className: ir.vY, children: d.map((e) => (0, l.jsx)(il, { entry: e }, e.guildId)) });
    return (0, l.jsx)("div", {
        className: ir.$$,
        children: (0, l.jsxs)(ih.Ar, {
            className: ir.XG,
            children: [
                (0, l.jsxs)("div", {
                    className: im.wL,
                    children: [
                        (0, l.jsxs)("div", {
                            className: im.Dr,
                            children: [
                                (0, l.jsx)(tZ.D, {
                                    onClick: r,
                                    className: im.UE,
                                    children: (0, l.jsx)(iA.A, { direction: iA.A.Directions.LEFT }),
                                }),
                                (0, l.jsx)(R.D, {
                                    variant: "heading-xl/semibold",
                                    className: im.s7,
                                    children: z.intl.format(z.t.UkOHRd, { numResults: d.length, query: s }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(tX.I, {
                            query: t,
                            "aria-label": z.intl.string(z.t.nL2wKD),
                            placeholder: z.intl.string(z.t.nL2wKD),
                            onChange: i,
                            onClear: r,
                            onKeyDown: a,
                        }),
                    ],
                }),
                n,
            ],
        }),
    });
};
var ig = t(650583);
let ix = function (e) {
    let { channel: n, guild: i } = e,
        {
            currentCategoryId: r,
            directoryEntries: a,
            categoryCounts: o,
            allEntriesCount: d,
            isLoading: c,
        } = (0, A.cf)([tB.A], () => {
            let e = tB.A.getCurrentCategoryId(n.id),
                t = tB.A.getDirectoryEntries(n.id, e === is.mU.ALL ? null : e),
                i = tB.A.getDirectoryCategoryCounts(n.id);
            return {
                currentCategoryId: e,
                directoryEntries: t,
                categoryCounts: i,
                allEntriesCount: tB.A.getDirectoryAllEntriesCount(n.id),
                isLoading: tB.A.isFetching(),
            };
        });
    s.useEffect(
        () => () => {
            let e = e1.Ay.lastMessageId(n.id);
            null != e &&
                (0, tG.I_)(
                    n.id,
                    { object: eo.ZSU.ACK_GUILD_DIRECTORY_CHANNEL_VIEWED, objectType: eo.btD.ACK_AUTOMATIC },
                    !0,
                    !0,
                    e,
                );
        },
        [n.id],
    );
    let u = s.useMemo(
            () =>
                null != a
                    ? (function (e, n) {
                          if (n !== is.mU.ALL) return [{ entries: (0, ic._t)(e), appendEndCard: !0 }];
                          let t = [],
                              i = (0, ic.A3)(e),
                              l = new Set(i.map((e) => e.guildId));
                          i.length > 0 && t.push({ header: z.intl.string(z.t.CbaapP), entries: i, appendEndCard: !1 });
                          let s = e.filter((e) => !l.has(e.guildId));
                          return (
                              (s = (0, ic.DN)(s)).length > 0 &&
                                  t.push({ header: z.intl.string(z.t.wxbhEe), entries: s, appendEndCard: !0 }),
                              t
                          );
                      })(Object.values(a), r)
                    : null,
            [a, r],
        ),
        {
            mostRecentQuery: h,
            searchFetching: m,
            searchResults: f,
        } = (0, A.cf)([tH.A], () => {
            let { mostRecentQuery: e, fetching: t } = tH.A.getSearchState(n.id);
            return { mostRecentQuery: e, searchFetching: t, searchResults: tH.A.getSearchResults(n.id, e) };
        }),
        [x, I] = s.useState(h),
        E = "" !== h,
        C = { mostRecentQuery: h },
        y = s.useRef(C);
    (s.useEffect(() => {
        y.current = C;
    }),
        s.useEffect(() => {
            let { mostRecentQuery: e } = y.current;
            (tF.Yc(n.id), tF.YS(n.id), I(e));
        }, [n.id]),
        s.useEffect(() => {
            et.default.track(eo.HAw.GUILD_DIRECTORY_CHANNEL_VIEWED, {
                directory_channel_id: n.id,
                directory_guild_id: i.id,
                primary_category_id: r,
            });
        }, [n.id, i.id, r]));
    let b = (0, tV.b)(n),
        j = s.useMemo(
            () =>
                b
                    ? () => {
                          (0, p.mM)(async () => {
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
                                      currentCategoryId: r === is.mU.ALL ? null : r,
                                  });
                          });
                      }
                    : void 0,
            [b, i.name, i.id, n.id, r],
        );
    function _(e) {
        0 !== x.trim().length &&
            e.key === ig.dh.ENTER &&
            (tF.Se(n.id, x),
            et.default.track(eo.HAw.GUILD_DIRECTORY_SEARCH, { directory_channel_id: n.id, directory_guild_id: i.id }));
    }
    function S() {
        (I(""), tF.BA(n.id));
    }
    return E
        ? (0, l.jsx)(ip, {
              searchQuery: x,
              setSearchQuery: I,
              mostRecentQuery: h,
              handleSearchKeyPress: _,
              handleClearSearch: S,
              handleCreateOrAddGuild: j,
              searchResults: f,
              searchFetching: m,
          })
        : null == u && null == r
          ? (0, l.jsx)("div", { className: ir.$$, children: (0, l.jsx)(g.y, { className: ir.u1 }) })
          : u?.length === 0 && null == r
            ? (0, l.jsx)("div", { className: ir.$$, children: (0, l.jsx)(tz, { guild: i, onAddGuild: j }) })
            : (0, l.jsx)(id, {
                  channel: n,
                  searchQuery: x,
                  setSearchQuery: I,
                  handleSearchKeyPress: _,
                  handleClearSearch: S,
                  handleCreateOrAddGuild: j,
                  currentCategoryId: r,
                  handleSelectCategory: function (e) {
                      tF.uU(n.id, e);
                  },
                  directoryEntries: u,
                  categoryCounts: o,
                  allEntriesCount: d,
                  isLoading: c,
              });
};
var iI = t(826673),
    iE = t(93055),
    iC = t(47167),
    iy = t(5206),
    ib = t(353428),
    ij = t(288254),
    i_ = t(873614),
    iS = t(732787),
    iT = t.n(iS),
    iv = t(163126),
    iN = t(182061),
    iR = t(886393),
    iL = t(307623),
    iO = t(660273),
    iM = t(804006),
    iP = t(707792),
    iD = t(41402),
    iw = t(271456),
    ik = t(200273),
    iU = t(565846),
    iG = t(57907),
    iF = t(375500),
    iH = t(707653),
    iB = t(50268),
    iV = t(378570),
    iW = t(431725),
    iY = t(713608),
    iz = t(473503),
    iX = t(474196),
    iq = t(267102),
    i$ = t(474397),
    iK = t(486974),
    iQ = t(177451);
function iZ(e) {
    let { channel: n } = e,
        t = s.useContext(et.Ig),
        i = (0, iq.aL)(),
        r = z.intl.string(iQ.default["Beo/7v"]),
        { firstMessage: a } = (0, iz.OA)(n),
        o = a?.messageSnapshots?.[0],
        d = o?.moderatorReport?.reported_user_id;
    return n.isModeratorReportChannel() && null != d
        ? (0, l.jsx)(nZ.Ay.Icon, {
              onClick: function () {
                  null != d &&
                      ((0, iV.iN)(n.id),
                      (0, i$.A)(),
                      (0, iX.z)(n.guild_id, d, n.id, {
                          modViewPanel: iK.g.INFO,
                          sourceLocation: location ?? t.location,
                      }),
                      i.dispatch(eo.jej.POPOUT_CLOSE));
              },
              tooltip: r,
              icon: iY.ModerationIcon,
              "aria-label": r,
          })
        : null;
}
var iJ = t(780338),
    i0 = t(782603),
    i1 = t(607508),
    i2 = t(914703),
    i3 = t(37411);
function i6(e) {
    let { channel: n } = e,
        t = (0, i1.X)(n),
        [i, r] = s.useState(!1),
        a = s.useRef(null),
        o = (0, A.bG)([nY.A], () => null != n.guild_id && nY.A.isLurking(n.guild_id));
    if (
        (s.useEffect(() => {
            function e() {
                return r(!0);
            }
            return (
                ei._.subscribe(eo.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e),
                () => {
                    ei._.unsubscribe(eo.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e);
                }
            );
        }, []),
        o)
    )
        return null;
    let d = z.intl.string(z.t.h850Ss);
    return (0, l.jsx)(tt.Y, {
        targetElementRef: a,
        shouldShow: i,
        animation: tt.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => r(!1),
        renderPopout: (e) =>
            (0, l.jsx)(i2.A, { ...e, channel: n, navId: "thread-context", label: z.intl.string(z.t["1NBjqb"]) }),
        children: (e, n) => {
            let { isShown: i } = n;
            return (0, l.jsx)(nZ.Ay.Icon, {
                ...e,
                ref: a,
                onClick: () => r((e) => !e),
                tooltip: i ? null : d,
                icon: t === i3.CP.NO_MESSAGES ? iJ.BellSlashIcon : i0.BellIcon,
                "aria-label": d,
                selected: i,
            });
        },
    });
}
var i7 = t(747926);
function i8(e) {
    let { channel: n } = e,
        [t, i] = s.useState(!1),
        r = s.useRef(null);
    function a() {
        i((e) => !e);
    }
    let o = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(tt.Y, {
        targetElementRef: r,
        shouldShow: t,
        animation: tt.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => i(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(i9, { ...e, channel: n });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nZ.Ay.Icon, {
                ...e,
                ref: r,
                onClick: a,
                tooltip: t ? null : o,
                icon: tr.MoreHorizontalIcon,
                "aria-label": o,
                selected: t,
            });
        },
    });
}
function i9(e) {
    let { channel: n, closePopout: t, onSelect: i } = e,
        s = (0, iO.A)(n, "Sidebar Overflow"),
        r = (0, iM.A)(n, "Sidebar Overflow"),
        a = (0, iD.A)(n),
        o = (0, iG.A)(n),
        d = (0, iF.A)(n),
        c = (0, iN.A)(n),
        u = (0, iP.A)(n),
        h = (0, iU.A)(n.id),
        A = (0, ik.A)(n),
        m = (0, iL.A)(n),
        p = (0, iR.A)(n),
        g = (0, iB.A)({ id: n.id, label: z.intl.string(z.t.DQ797g) }),
        f = (0, iH.A)(n),
        x = (0, iw.A)(n),
        I = (0, iv.$)(1e3);
    function E() {
        (0, iV.iN)(n.id);
    }
    function C(e) {
        let t = iT()(() => {
            (ei._.unsubscribe(eo.jej.CHANNEL_TEXT_AREA_FOCUSED, i), e());
        }, 250);
        function i(e) {
            e.channelId === n.id && t();
        }
        (ei._.subscribe(eo.jej.CHANNEL_TEXT_AREA_FOCUSED, i),
            I.addEventListener("abort", () => {
                ei._.unsubscribe(eo.jej.CHANNEL_TEXT_AREA_FOCUSED, i);
            }));
    }
    return (0, l.jsxs)(ti.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: t,
        "aria-label": z.intl.string(z.t["1NBjqb"]),
        onSelect: i,
        children: [
            (0, l.jsxs)(n7.rX, {
                children: [s, (0, l.jsx)(n7.Dr, { id: "open", label: z.intl.string(z.t.IxVmZi), action: E })],
            }),
            (0, l.jsxs)(n7.rX, { children: [o, d] }),
            (0, l.jsxs)(n7.rX, { children: [A, a, h, x] }),
            (0, l.jsxs)(n7.rX, {
                children: [
                    (0, l.jsx)(n7.Dr, {
                        id: "search",
                        label: z.intl.string(z.t["5h0QOP"]),
                        icon: n9.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: n9.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.FOCUS_SEARCH, { prefillCurrentChannel: !1 });
                            }),
                                E());
                        },
                    }),
                    (0, l.jsx)(n7.Dr, {
                        id: "pins",
                        label: z.intl.string(z.t["2BSH7n"]),
                        icon: n9.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: n9.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.TOGGLE_CHANNEL_PINS);
                            }),
                                E());
                        },
                    }),
                ],
            }),
            (0, l.jsxs)(n7.rX, { children: [f, c, u, m] }),
            (0, l.jsx)(n7.rX, { children: r }),
            (0, l.jsxs)(n7.rX, { children: [p, g] }),
        ],
    });
}
function i4(e) {
    let { channel: n, baseChannelId: t } = e,
        i = (0, l.jsx)(nZ.Ay.Icon, {
            icon: nB.XSmallIcon,
            tooltip: z.intl.string(z.t.cpT0Cq),
            onClick: () => (0, i7.xu)((0, iW.j0)(n), t ?? n.parent_id),
        });
    return n.isMediaThread()
        ? i
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  n.isForumPost() ? null : (0, l.jsx)(i6, { channel: n }),
                  n.isModeratorReportChannel() ? (0, l.jsx)(iZ, { channel: n }) : null,
                  (0, l.jsx)(i8, { channel: n }),
                  i,
              ],
          });
}
var i5 = t(31717),
    le = t(853742),
    ln = t(85190);
function lt(e) {
    let { channelId: n } = e,
        i = (0, A.bG)([ek.A], () => ek.A.getChannel(n)),
        r = (0, A.bG)([ek.A], () => ek.A.getChannel(i?.parent_id)),
        a = (0, A.bG)([t9.A], () => t9.A.getGuild(i?.getGuildId())),
        o = (0, iC.Ay)(i),
        d = (0, ij.Uf)(i),
        c = s.useRef(!1);
    if (
        (s.useEffect(() => {
            null == i || c.current || ((c.current = !0), (0, le.rH)(i));
        }, [i]),
        null == i || null == a)
    )
        return null;
    if (null != d) return (0, l.jsx)(i_.A, { guild: a, channelId: d });
    let u = (0, l.jsx)(i4, { channel: i });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: i, draftType: i5.C.ChannelMessage }),
            (0, l.jsx)(nZ.Ay, {
                toolbar: u,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, ib.zF)({
                    channel: i,
                    parentChannel: r,
                    channelName: o,
                    guild: a,
                    inSidebar: !0,
                    handleContextMenu: function (e) {
                        (0, C.L3)(e, async () => {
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
                        null != i && (0, nF.uh)(i.guild_id, i.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: ln.T,
                children: (0, l.jsx)(iy.A, { channel: i, guild: a, chatInputType: tL.oU.SIDEBAR }, n),
            }),
        ],
    });
}
var li = t(925166),
    ll = t(76268),
    ls = t(605117),
    lr = t(857253),
    la = t(872363);
let lo = function (e, n) {
    eq.h.dispatch({ type: "GUILD_PROMPT_VIEWED", prompt: e, guildId: n });
};
var ld = t(561446),
    lc = t(300233),
    lu = t(499211),
    lh = t(727419),
    lA = t(529942),
    lm = t(739455),
    lp = t(709017);
function lg(e) {
    let { guildId: n } = e;
    return (0, l.jsx)("div", {
        className: lp.t7,
        children: (0, l.jsxs)("div", {
            className: lp.Zj,
            children: [
                (0, l.jsx)("img", { src: "/assets/ca761ca633a6781b.svg", alt: "" }),
                (0, l.jsxs)("div", {
                    className: lp.xw,
                    children: [
                        (0, l.jsx)(R.D, { variant: "heading-xl/semibold", children: z.intl.string(z.t["8gJGPs"]) }),
                        (0, l.jsx)(_.E, {
                            variant: "body-sm/normal",
                            className: lp.G3,
                            children: z.intl.string(z.t.GpOWIi),
                        }),
                        (0, l.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: lp.__invalid_button,
                            children: (0, l.jsx)(f.$, {
                                variant: "primary",
                                text: z.intl.string(z.t["I/XhUn"]),
                                onClick: function () {
                                    ((0, lA.rf)(n),
                                        lh.A.open(n, eo.BEX.ROLE_SUBSCRIPTIONS, void 0, eo.nd0.ROLE_SUBSCRIPTION_TIERS),
                                        (0, lm.Fx)(n));
                                },
                            }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
var lf = t(599941),
    lx = t(29385),
    lI = t(950344),
    lE = t(316369),
    lC = t(31637),
    ly = t(325348);
function lb(e) {
    let { guildId: n, channelId: t } = e,
        i = (0, lx.e)({ guildId: n, channelId: t }),
        r = (0, lf.uk)(n),
        a = (0, lf.Tq)(n),
        o = (0, A.bG)([t9.A], () => t9.A.getGuild(n), [n]),
        d = o?.name,
        c = (0, A.bG)([ek.A], () => ek.A.getChannel(t)),
        u = (0, iC.Ay)(c),
        h = s.useMemo(() => {
            let e = {};
            for (let n of r) for (let t of n.subscription_listings_ids) e[t] = n.id;
            return e;
        }, [r]);
    return ((0, lI.A)({
        guildId: n,
        location: eo.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
        relevantSubscriptionListingIds: i.map((e) => e.id),
    }),
    null == o)
        ? (0, l.jsx)("div", {
              className: ly.__invalid_spinnerContainer,
              children: (0, l.jsx)(g.y, { className: ly.__invalid_spinner }),
          })
        : (0, l.jsxs)(ih.Ar, {
              className: ly.$$,
              children: [
                  (0, l.jsx)(R.D, {
                      variant: "heading-xl/semibold",
                      className: ly.DX,
                      children: z.intl.format(z.t.xHMpym, { serverName: d, channelName: u }),
                  }),
                  (0, l.jsx)(_.E, {
                      className: ly.Lv,
                      variant: "body-md/normal",
                      color: "text-default",
                      children: a?.description,
                  }),
                  (0, l.jsx)(lE.A, {
                      children: i
                          .filter((e) => null != h[e.id])
                          .map((e) =>
                              (0, l.jsx)(
                                  lC.A,
                                  {
                                      guildId: n,
                                      listingId: e.id,
                                      groupListingId: h[e.id],
                                      analyticsLocation: eo.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
                                  },
                                  e.id,
                              ),
                          ),
                  }),
              ],
          });
}
var lj = t(256331),
    l_ = t(856896);
function lS() {
    let e = (0, A.bG)([lj.A], () => lj.A.isHighlightingEnabled()),
        n = e ? "Hide Highlights" : "Highlight Conversations";
    return (0, l.jsx)(nZ.In, {
        onClick: l_.Eg,
        tooltip: n,
        icon: n1.ChatIcon,
        iconSize: 20,
        "aria-label": n,
        role: "switch",
        "aria-checked": e,
        selected: e,
    });
}
function lT(e) {
    let { channelId: n } = e,
        t = (0, A.bG)([nE.Ay], () => nE.Ay.getSection(n)),
        i = (0, A.bG)([tp.A], () => tp.A.getGuildId()),
        s = t === eo.YvQ.MEMBERS;
    return (0, l.jsx)(nZ.In, {
        tooltip: s ? z.intl.string(z.t.Axvx8c) : z.intl.string(z.t.gxChDx),
        icon: N.GroupIcon,
        onClick: function () {
            (eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_TOGGLED, { channel_id: n, guild_id: i, member_list_open: !s }),
                E.A.toggleMembersSection());
        },
        selected: s,
    });
}
var lv = t(187360),
    lN = t(287074),
    lR = t(306788),
    lL = t(863922),
    lO = t(391820),
    lM = t(521732);
function lP(e) {
    let { channel: n } = e,
        t = (0, nt.ni)(n),
        i = (0, A.bG)([lO.A], () => lO.A.shouldShowTopicsBar());
    return (0, l.jsx)(nZ.Ay.Icon, {
        icon: lR.TopicsIcon,
        onClick: function () {
            (et.default.track(eo.HAw.SUMMARIES_SIDEBAR_TOGGLED, {
                summaries_sidebar_open: !i,
                source: lM.er.TOOLBAR_BUTTON,
                guild_id: n.guild_id,
                channel_id: n.id,
                channel_type: n.type,
            }),
                (0, lL.Oz)());
        },
        tooltip: i ? z.intl.string(z.t.nGs3kO) : z.intl.string(z.t.bIm2sF),
        selected: i,
        "aria-expanded": i,
        disabled: t,
    });
}
var lD = t(947094),
    lw = t(919577),
    lk = t(207777),
    lU = t(422844),
    lG = t(435470),
    lF = t(892110),
    lH = t(45494);
function lB(e) {
    let { channel: n } = e,
        t = (0, lG.S4)(n),
        i = (0, A.bG)([lD.A], () => lD.A.hasHidden(n.id)),
        s = (0, lF.l)(n.id),
        { sortOrder: r, tagFilter: a, tagSetting: o } = (0, lU.R)(n.id),
        d = (0, A.bG)(
            [lk.A, lH.A],
            () => !!(lk.A.getThreadIds(n.id, r, a, o).length > 0) || !!(lH.A.getThreads(n.id, r, a, o).length > 0),
            [n.id, r, a, o],
        ),
        c = n.isMediaChannel();
    if (!t || s || (c && d)) return null;
    let u = i
        ? c
            ? z.intl.string(z.t["WP/IE1"])
            : z.intl.string(z.t.zfq9V4)
        : c
          ? z.intl.string(z.t.p60yF1)
          : z.intl.string(z.t.SNOqYC);
    return (0, l.jsx)(nZ.In, {
        tooltip: u,
        icon: tl.CircleInformationIcon,
        onClick: function () {
            return lw.A.hideAdminOnboarding(n.id, !i);
        },
        selected: !i,
    });
}
var lV = t(290136),
    lW = t(975571),
    lY = t(307687);
function lz() {
    let e = z.intl.string(lY.default.pdipXI);
    return (0, l.jsx)(nZ.In, {
        tooltip: e,
        icon: lV.CircleQuestionIcon,
        onClick: function () {
            window.open(lW.A.getArticleURL(eo.MVz.LFG_CHANNELS), "_blank");
        },
    });
}
var lX = t(742589),
    lq = t(43105),
    l$ = t(428689),
    lK = t(978940),
    lQ = t(387755),
    lZ = t(597798),
    lJ = t(641703),
    l0 = t(384059),
    l1 = t(379848),
    l2 = t(753727),
    l3 = t(625075),
    l6 = t(222692),
    l7 = t(442353),
    l8 = t(470710),
    l9 = t(186111),
    l4 = t(24898),
    l5 = t(994500),
    se = t(977997),
    sn = t(487887),
    st = t(49999),
    si = t(731854);
class sl extends s.PureComponent {
    iconRef = s.createRef();
    componentDidMount() {
        ei._.subscribe(eo.jej.CALL_START, this.handleVoiceClick);
    }
    componentWillUnmount() {
        ei._.unsubscribe(eo.jej.CALL_START, this.handleVoiceClick);
    }
    renderVideoCallButton() {
        let e,
            {
                inCall: n,
                callActive: t,
                callUnavailable: i,
                isBlocked: s,
                channel: r,
                mode: a,
                isProvisional: o,
            } = this.props;
        if (n || (t && a === eo._Of.VOICE)) return null;
        let d = r.isManaged(),
            c = null,
            u = !1;
        return (
            o
                ? ((u = !0), (c = z.intl.string(z.t.izMR7o)))
                : l4.Ay.supports(si.O5.VIDEO)
                  ? s
                      ? ((c = z.intl.string(z.t.PHzjvX)), (u = !0))
                      : t && a === eo._Of.VIDEO
                        ? ((e = this.handleJoinVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.W68MhH)))
                        : ((e = this.handleStartVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.oCqlGG)))
                  : l3.k.getConfig({ location: "PrivateChannelCallButton" }).videoEnabled
                    ? ((u = !0), (e = this.handleBrowserNotSupported), (c = z.intl.string(z.t.UVpg3U)))
                    : ((u = !0), (c = z.intl.string(z.t.UoW002))),
            (0, l.jsx)(nZ.Ay.Icon, { icon: l$.VideoIcon, onClick: e, disabled: u || i, tooltip: c })
        );
    }
    renderVoiceCallButton() {
        let e,
            {
                inCall: n,
                callActive: t,
                callUnavailable: i,
                isBlocked: s,
                channel: r,
                dismissibleContentTypes: a,
                isProvisional: o,
            } = this.props;
        if (n) return null;
        let d = r.isManaged(),
            c = !1;
        o
            ? ((c = !0), (e = z.intl.string(z.t.izMR7o)))
            : i
              ? ((e = d ? z.intl.string(z.t.LW2Ghr) : z.intl.string(z.t.rF7lN5)), (c = !0))
              : s
                ? ((e = z.intl.string(z.t.PHzjvX)), (c = !0))
                : (e = t
                      ? d
                          ? z.intl.string(z.t.S0W8Z5)
                          : z.intl.string(z.t.fdEeb5)
                      : d
                        ? z.intl.string(z.t.S0W8Z5)
                        : z.intl.string(z.t.focH1t));
        let u = (0, l.jsx)(nZ.Ay.Icon, {
            ref: this.iconRef,
            icon: lK.PhoneCallIcon,
            onClick: this.handleVoiceClick,
            disabled: c,
            tooltip: e,
        });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                u,
                (0, l.jsx)(l1.Ay, {
                    contentTypes: a,
                    children: (e) => {
                        let { visibleContent: n, markAsDismissed: t } = e;
                        return n === m.M.ACTIVITY_GDM_CALL_TOOLTIP
                            ? (0, l.jsx)(lq.A, {
                                  targetElementRef: this.iconRef,
                                  title: z.intl.string(z.t.HOPqzR),
                                  body: z.intl.format(z.t.xAW71b, { helpdeskUrl: sn.DY }),
                                  position: "bottom",
                                  align: "center",
                                  caretConfig: { align: "center" },
                                  onRequestClose: () => t(st.i.USER_DISMISS),
                              })
                            : null;
                    },
                }),
            ],
        });
    }
    render() {
        return (0, l.jsxs)(s.Fragment, { children: [this.renderVoiceCallButton(), this.renderVideoCallButton()] });
    }
    handleStartCall = (e, n) => {
        let { channel: t, notFriend: i, appContext: l } = this.props,
            s = i ? t.getRecipientId() : null;
        function r() {
            return (
                (0, l0.lO)(M.A.CHANNEL_HEADER, n ? l0.OP.START_VIDEO_CALL : l0.OP.START_CALL, t.id),
                lQ.A.call(t.id, n, !i && !t.isManaged() && !e?.shiftKey, s)
            );
        }
        n ? (0, l7.A)(r, l) : r();
    };
    handleJoinCall = (e) => {
        ((0, l0.lO)(M.A.CHANNEL_HEADER, e ? l0.OP.JOIN_VIDEO_CALL : l0.OP.JOIN_CALL, this.props.channel.id),
            lZ.default.selectVoiceChannel(this.props.channel.id, e));
    };
    handleVoiceClick = (e) => {
        let { callUnavailable: n, callActive: t, dismissibleContentTypes: i } = this.props;
        if (
            (i.includes(m.M.ACTIVITY_GDM_CALL_TOOLTIP) &&
                (0, iI.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: st.i.AUTO }),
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
        (0, l7.A)(n, e);
    };
    handleBrowserNotSupported = () => {
        (0, l6.A)();
    };
}
function ss(e) {
    let { channel: n } = e,
        t = (0, l2.A)(),
        i = (0, A.bG)([t_.A], () => t_.A.getMode(n.id)),
        s = (0, A.bG)([se.A], () => se.A.isInChannel(n.id)),
        r = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        { callActive: a, callUnavailable: o } = (0, A.cf)([l8.A], () => ({
            callActive: l8.A.isCallActive(n.id),
            callUnavailable: l8.A.isCallUnavailable(n.id),
        })),
        d = n.getRecipientId(),
        { notFriend: c, isBlocked: u } = (0, A.cf)([l5.A], () => ({
            notFriend: n.type === eo.rbe.DM && null != d && !l5.A.isFriend(d),
            isBlocked: n.type === eo.rbe.DM && null != d && l5.A.isBlocked(d),
        })),
        h = (0, A.bG)([ee.default], () => ee.default.getUser(d)),
        p = (0, iq.Us)(),
        g = [],
        f = (0, lJ.A)(n.id),
        x = (0, A.bG)([l9.A], () => l9.A.hasLayers());
    return (f && !x && g.push(m.M.ACTIVITY_GDM_CALL_TOOLTIP), t || h?.bot)
        ? null
        : (0, l.jsx)(sl, {
              channel: n,
              mode: i,
              inCall: s,
              callActive: a,
              isProvisional: h?.isProvisional ?? !1,
              callUnavailable: o,
              notFriend: c,
              isBlocked: u,
              appContext: p,
              dismissibleContentTypes: g,
              useReducedMotion: r,
          });
}
var sr = t(142920),
    sa = t(765178),
    so = t(231483),
    sd = t(544231),
    sc = t(338510),
    su = t(151119),
    sh = t(278941),
    sA = t(665909),
    sm = t(327337);
let sp = s.memo(function (e) {
    let { channel: n } = e,
        i = (0, sc.u)(n.id),
        r = (0, su.S)(n.id),
        a = (0, sh.e)(n.id),
        o = (0, p.Rv)(),
        d = (0, A.bG)([l9.A], () => l9.A.hasLayers()),
        c = s.useCallback(
            () => (r ? z.intl.string(z.t["16QyDv"]) : null != a ? z.intl.string(z.t.kCN9i0) : null),
            [r, a],
        ),
        u = s.useMemo(() => (r || null != a) && !o && !d, [r, a, o, d]),
        [h, m] = s.useState(c());
    (s.useEffect(() => {
        (null != a &&
            null != i &&
            (sa.O.announce(z.intl.string(z.t.acsXuG)),
            setTimeout(() => {
                (0, sd.xi)(n.id, [a.id]);
            }, 5e3),
            (0, sA.QF)({
                channelId: n.id,
                senderId: n.getRecipientId(),
                warningId: a.id,
                warningType: a.type,
                isNudgeWarning: null != a,
                viewName: sA.gN.SAFETY_TOOLS_NUDGE_TOOLTIP,
            })),
            r &&
                (sa.O.announce(z.intl.string(z.t["1dxCqG"])),
                setTimeout(() => {
                    (0, sd.bg)(n.id);
                }, 5e3)));
    }, [n, a, i, r]),
        (0, H.Ay)(() => {
            null != i &&
                (0, sA.QF)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    isNudgeWarning: null != a,
                    viewName: sA.gN.SAFETY_TOOLS_BUTTON,
                });
        }),
        s.useEffect(() => {
            let e = c();
            null != e && m(e);
        }, [r, a, c]));
    let g = s.useCallback(() => {
        (null != a && (0, sd.xi)(n.id, [a.id]),
            null != i &&
                ((0, p.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            t.e(456510),
                            t.e(506627),
                            t.e(770940),
                            t.e(302033),
                            t.e(120884),
                        ]).then(t.bind(t, 556127));
                        return (t) => {
                            let { onClose: s, transitionState: r } = t;
                            return (0, l.jsx)(e, {
                                otherUserId: n.getRecipientId(),
                                channelId: n.id,
                                warningId: i.id,
                                warningType: i.type,
                                onClose: s,
                                transitionState: r,
                            });
                        };
                    },
                    { modalKey: sm.V },
                ),
                (0, sA._$)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    cta: sA.Wm.USER_SAFETY_TOOLS_BUTTON_CLICK,
                    isNudgeWarning: null != a,
                })));
    }, [a, i, n]);
    return null == i
        ? null
        : (0, l.jsx)(eT.m, {
              forceOpen: u,
              text: h,
              position: "bottom",
              children: (0, l.jsx)(nZ.Ay.Icon, {
                  icon: so.ShieldIcon,
                  onClick: g,
                  tooltip: z.intl.string(z.t.rpc2qv),
                  tooltipDisabled: null != a,
              }),
          });
});
var sg = t(262763),
    sf = t(406704),
    sx = t(576705);
let sI = s.memo(function (e) {
    let { channel: n } = e,
        t = (0, l2.A)(),
        i = (0, A.bG)([se.A], () => se.A.isInChannel(n.id)),
        r = (0, A.bG)([se.A], () => !u().isEmpty(se.A.getVoiceStatesForChannel(n.id))),
        a = (0, A.bG)([sx.A], () => sx.A.can(eo.xBc.CONNECT, n)),
        { needSubscriptionToAccess: o } = (0, lu.A)(n.id),
        d = (0, sf.Id)(n),
        { enabled: c } = sf.io.useExperiment({ guildId: n.guild_id, location: "63250c_1" }, { autoTrackExposure: !1 }),
        h = s.useCallback(() => {
            sg.A.handleVoiceConnect({ channel: n, connected: i, needSubscriptionToAccess: o, locked: !1 });
        }, [n, i, o]);
    return (s.useEffect(() => {
        if (c)
            return (
                ei._.subscribe(eo.jej.CALL_START, h),
                () => {
                    ei._.unsubscribe(eo.jej.CALL_START, h);
                }
            );
    }, [h, c]),
    c && !t && !i && a && d && n.isVocalThread())
        ? (0, l.jsx)(nZ.Ay.Icon, {
              icon: lK.PhoneCallIcon,
              onClick: h,
              tooltip: r ? z.intl.string(z.t.fdEeb5) : z.intl.string(z.t.focH1t),
          })
        : null;
});
var sE = t(812991),
    sC = t(741534),
    sy = t(527212);
function sb() {
    let [e, n] = (0, s.useState)(window.innerWidth >= 1132);
    return (
        (0, s.useEffect)(() => {
            function e() {
                n(window.innerWidth >= 1132);
            }
            return (e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e));
        }, []),
        e
    );
}
function sj(e) {
    let { channel: n, showCallOrActivityPanel: t } = e,
        i = (0, A.bG)([nE.Ay], () => nE.Ay.getSection(n.id, n?.isDM())),
        s = (0, sy.Ay)(n.getRecipientId()),
        r = sb(),
        a = i === eo.YvQ.PROFILE && r;
    return (0, l.jsx)(nZ.In, {
        disabled: !r || t,
        tooltip: !r || t ? z.intl.string(z.t.YneDgF) : a ? z.intl.string(z.t.niD64e) : z.intl.string(z.t["+FAsHq"]),
        icon: sE.UserCircleStatusIcon,
        onClick: function () {
            ((0, sC.am)({ displayProfile: s, isProfileOpen: !a }), E.A.toggleUserProfileSidebarSection());
        },
        selected: a && !t,
    });
}
let s_ = {};
class sS extends A.Ay.PersistedStore {
    static displayName = "GuildPromptsStore";
    static persistKey = "GuildPromptsStore";
    initialize(e) {
        for (let n in e) {
            let t = e[n];
            s_[n] = new Set(t);
        }
    }
    hasViewedPrompt(e, n) {
        let t = s_[n];
        return null != t && !!t.has(e);
    }
    getState() {
        return s_;
    }
}
let sT = new sS(eq.h, {
    GUILD_PROMPT_VIEWED: function (e) {
        let { prompt: n, guildId: t } = e,
            i = s_[t];
        return null == i ? ((s_[t] = new Set()), s_[t].add(n), !0) : !i.has(n) && (i.add(n), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: n } = e;
        return null != s_[n.id] && !n.unavailable && (delete s_[n.id], !0);
    },
});
var sv = (((i = {}).REAL_NAME_PROMPT = "REAL_NAME_PROMPT"), i),
    sN = t(376943),
    sR = t(394953),
    sL = t(941504),
    sO = t(683063),
    sM = t(403581),
    sP = t(241541),
    sD = t(709066),
    sw = t(87664),
    sk = t(247676),
    sU = t(695526),
    sG = t(927813),
    sF = t(812020),
    sH = t(686124),
    sB = t(46653),
    sV = t(851746),
    sW = t(103411);
function sY() {
    let e = (0, sW.m)(),
        n = (0, A.bG)([sV.A], () => sV.A.getReferralsRemaining());
    return {
        isBaseEligible: e && null != n && n > 0,
        currentUserId: (0, A.bG)([sB.default], () => sB.default.getId()),
    };
}
var sz = t(315629),
    sX = t(610709),
    sq = t(303682),
    s$ = t(224370),
    sK = t(544879);
function sQ(e) {
    let {
            analyticsLocation: n,
            markAsDismissed: t,
            className: i,
            title: s = z.intl.string(z.t["DMie/y"]),
            body: r = z.intl.string(z.t.u0HAhn),
            ctaText: o = z.intl.string(z.t.Lm2nFc),
            onPrimaryAction: d,
        } = e,
        { analyticsLocations: c } = (0, P.Ay)(n);
    return (0, l.jsxs)(sz.h, {
        color: "nitro-pink",
        className: a()(s$.kL, i),
        "data-testid": "contextual-referral-embed-card",
        children: [
            (0, l.jsxs)("div", {
                className: s$.lj,
                children: [
                    (0, l.jsx)("img", { className: s$.Dp, src: sK.A, alt: "", role: "presentation" }),
                    (0, l.jsxs)("div", {
                        className: s$.Qq,
                        children: [
                            (0, l.jsx)(R.D, {
                                variant: "heading-xs/semibold",
                                color: "text-default",
                                className: s$.DD,
                                children: s,
                            }),
                            (0, l.jsx)(_.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                className: s$.rf,
                                children: r,
                            }),
                        ],
                    }),
                    (0, l.jsx)(tZ.D, {
                        className: s$.VN,
                        "aria-label": z.intl.string(z.t.H2NPrR),
                        onClick: function () {
                            t(st.i.USER_DISMISS);
                        },
                        children: (0, l.jsx)(nB.XSmallIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: s$.v0,
                children: (0, l.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: o,
                    onClick: function () {
                        (t(st.i.TAKE_ACTION), null != d)
                            ? d(c)
                            : (0, sX.jM)({
                                  startingScreen: sq.SelectFriendsModalScreens.SELECT_FRIENDS,
                                  analyticsLocations: c,
                              });
                    },
                }),
            }),
        ],
    });
}
var sZ = t(349420);
let sJ = { cooldownDurationMs: 60 * sG.A.Millis.DAY };
function s0(e) {
    let { channel: n } = e,
        t = (function (e) {
            let { isBaseEligible: n, currentUserId: t } = sY(),
                i = (0, A.yK)(
                    [l5.A, ee.default, sF.A],
                    () =>
                        n
                            ? e.recipients.filter((e) => {
                                  if (e === t || null == ee.default.getUser(e) || l5.A.isBlockedOrIgnored(e)) return !1;
                                  let n = sF.A.getUserAffinity(e);
                                  return null != n && null != n.communicationRank && n.communicationRank <= 20;
                              })
                            : [],
                    [e.recipients, t, n],
                );
            return (0, sH.A)(i);
        })(n);
    return (0, l.jsx)(l1.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: sJ,
        groupName: st.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(sQ, {
                      className: sZ.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST,
                      markAsDismissed: t,
                  });
        },
    });
}
t(667532);
var s1 = t(403362);
t(696101);
let s2 = [],
    s3 = er.Ay.getEnableHardwareAcceleration();
function s6(e) {
    let { user: n, channel: i, status: r, activities: a } = e,
        o = (0, A.bG)([J.A], () => null != J.A.getTypingUsers(i.id)[n.id]),
        d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        c = (0, A.bG)([Q.A], () => Q.A.isMobileOnline(n.id)),
        u = (0, A.bG)([l5.A], () => l5.A.getNickname(n.id)),
        h = (0, sw.A)(n.id),
        m = s.useRef(null);
    function p(e) {
        (0, C.L3)(e, async () => {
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
        let e = `@${es.Ay.getUserTag(n, { decoration: "never" })}`,
            t = `<@${n.id}>`;
        (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: i.id }),
            ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: t }),
            L.A.startTyping(i.id));
    }
    let f = (0, D.r)({ user: n }),
        [x, I] = s.useState(!1);
    return (0, l.jsx)(q.A, {
        targetElementRef: m,
        user: n,
        channelId: i.id,
        position: j.Fr ? "window_center" : "left",
        spacing: 16,
        onShiftClick: g,
        shouldShow: x,
        onRequestClose: () => I(!1),
        children: (e) => {
            let { onClick: t, onMouseDown: s, ...A } = e;
            return (0, l.jsx)(
                ea.A,
                {
                    ref: m,
                    user: n,
                    currentUser: d,
                    isOwner: n.id === i.ownerId,
                    ownerTooltipText: z.intl.string(z.t["MRXZ+x"]),
                    shouldAnimateStatus: s3,
                    isTyping: o,
                    status: r,
                    activities: a,
                    applicationStream: h,
                    channel: i,
                    onContextMenu: p,
                    selected: x,
                    isMobile: c,
                    nick: u,
                    nameplate: f,
                    onClick: (e) => {
                        e.shiftKey ? g?.() : I((e) => !e);
                    },
                    onMouseDown: (e) => {
                        x ? e.stopPropagation() : s?.(e);
                    },
                    ...A,
                },
                n.id,
            );
        },
    });
}
function s7(e, n) {
    if (e.listItems.length !== n.listItems.length) return !1;
    for (let t = 0; t < e.listItems.length; t++) {
        let i = e.listItems[t],
            l = n.listItems[t];
        if (i.user !== l.user || i.status !== l.status || i.activities !== l.activities) return !1;
    }
    return !0;
}
function s8(e) {
    let { channel: n } = e,
        t = ee.default.getCurrentUser(),
        i = t?.isStaff(),
        { analyticsLocations: r } = (0, P.Ay)(M.A.MEMBER_LIST),
        { listItems: a } = (0, A.bG)(
            [l5.A, ee.default, Q.A],
            () => {
                var e, t;
                let i =
                        ((e = n.recipients),
                        (t = ee.default),
                        u()(e)
                            .map(t.getUser)
                            .unshift(t.getCurrentUser())
                            .filter(s1.Vq)
                            .sortBy((e) => e.username.toLowerCase())
                            .value()),
                    l = {};
                for (let e of i)
                    l5.A.isFriend(e.id) || e.id === ee.default.getCurrentUser()?.id
                        ? (l[e.id] = {
                              status: Q.A.getStatus(e.id) ?? eo.clD.OFFLINE,
                              activities: Q.A.getActivities(e.id) ?? s2,
                          })
                        : (l[e.id] = { status: eo.clD.OFFLINE, activities: s2 });
                let s = [];
                for (let e of i) {
                    let n = { user: e, status: l[e.id].status, activities: l[e.id].activities };
                    s.push(n);
                }
                return { listItems: s };
            },
            [n],
            s7,
        );
    s.useEffect(() => {
        et.default.track(eo.HAw.MEMBER_LIST_VIEWED, { channel_id: n.id, channel_type: n.type, guild_id: n.guild_id });
    }, [n.guild_id, n.id, n.type]);
    let o = i && a.every((e) => e.user.isStaff()),
        d = (0, p.Rv)(),
        c = (0, sk.A)(),
        h = (0, sU.qH)(),
        m = n.isMultiUserDM() && "entitled" === h && c > 10;
    return (0, l.jsx)(P.f5, {
        value: r,
        children: (0, l.jsx)("div", {
            className: ec.kL,
            children: (0, l.jsx)("aside", {
                className: ec.yg,
                children: (0, l.jsxs)(ih.Ip, {
                    className: ec.ol,
                    fade: !0,
                    children: [
                        (0, l.jsx)(s0, { channel: n }),
                        (0, l.jsxs)(w.A, {
                            className: ec.nN,
                            children: [
                                m
                                    ? (0, l.jsx)(sO.u, {
                                          title: z.intl.string(z.t.u1ilug),
                                          body: z.intl.format(z.t["mr27w/"], { number: 25 }),
                                          position: "left",
                                          align: "center",
                                          spacing: 16,
                                          children: (0, l.jsxs)("span", {
                                              className: ec.BY,
                                              children: [
                                                  (0, l.jsx)(sM.NitroWheelIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                      className: ec.K4,
                                                      "aria-hidden": !0,
                                                  }),
                                                  `${z.intl.string(z.t["9Oq93m"])}\u{2014}${a.length}`,
                                              ],
                                          }),
                                      })
                                    : `${z.intl.string(z.t["9Oq93m"])}\u{2014}${a.length}`,
                                o && (0, l.jsx)(sD.A, { type: sD.A.Types.STAFF_ONLY_DM }),
                            ],
                        }),
                        a.map((e) =>
                            (0, l.jsx)(
                                s6,
                                { user: e.user, status: e.status, activities: e.activities, channel: n },
                                e.user.id,
                            ),
                        ),
                        a.length < c
                            ? (0, l.jsx)("div", {
                                  className: ec.Uf,
                                  children: (0, l.jsx)(sr.NE, {
                                      channel: n,
                                      text: z.intl.string(z.t.NB5DFD),
                                      icon: sP.GroupPlusIcon,
                                      variant: "secondary",
                                      fullWidth: !0,
                                      allowFrictionlessGDMUpsell: !d,
                                      entryPointType: sr.YW.MEMBER_LIST,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        }),
    });
}
var s9 = t(351894),
    s4 = t(425887),
    s5 = t(456206),
    re = t(138298),
    rn = t(940382),
    rt = t(129095),
    ri = t(718734),
    rl = t(163328),
    rs = t(425557),
    rr = t(270003),
    ra = t(150934),
    ro = t(452027),
    rd = t(95477),
    rc = t(281595),
    ru = t(465532),
    rh = t(579872),
    rA = t(654006),
    rm = t(408018),
    rp = t(979456),
    rg = t(102077),
    rf = t(915089),
    rx = t(314307),
    rI = t(636922),
    rE = t(931664),
    rC = t(631576),
    ry = t(596344),
    rb = t(522602),
    rj = t(710272),
    r_ = t(518960),
    rS = t(753738);
function rT(e, n) {
    return { type: e, message: n ?? null };
}
function rv(e, n) {
    return null == e || (0 === e.type && null != n.content && n.content.trim().length > 0) ? null : (e.message ?? null);
}
var rN = t(971389),
    rR = t(474078),
    rL = t(620632),
    rO = t(152367),
    rM = t(408278),
    rP = t(147087),
    rD = t(998218);
function rw(e) {
    return null != e && "" !== e.trim();
}
function rk(e) {
    for (let n of e) {
        let e = (function (e) {
            if (rw(e.rawTitle)) return e.rawTitle;
            if (rw(e.rawDescription)) return e.rawDescription;
            let n = e.fields?.find((e) => {
                let { rawName: n, rawValue: t } = e;
                return rw(n) || rw(t);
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
var rU = t(55294),
    rG = t(143161),
    rF = t(909833);
let rH = tL.oU.THREAD_CREATION;
function rB(e) {
    let { parentChannelId: n, parentMessageId: t, location: i } = e,
        s = (0, A.bG)([ek.A], () => ek.A.getChannel(n)),
        { analyticsLocations: r } = (0, P.Ay)(M.A.CREATE_THREAD);
    return null == s
        ? null
        : (0, l.jsx)(P.f5, {
              value: r,
              children: (0, l.jsx)(e2.Ah, {
                  children: (0, l.jsxs)("section", {
                      "aria-label": z.intl.string(z.t.rBIGBL),
                      className: rG.kL,
                      children: [
                          (0, l.jsx)(ef.A, { channel: s, draftType: i5.C.FirstThreadMessage }),
                          (0, l.jsx)(rV, { parentChannelId: n }),
                          (0, l.jsx)(rW, { parentChannel: s, parentMessageId: t, location: i }),
                      ],
                  }),
              }),
          });
}
function rV(e) {
    let { parentChannelId: n } = e,
        t = s.useCallback(() => {
            let e = i5.A.getThreadSettings(n),
                t = i5.A.getDraft(n, i5.C.FirstThreadMessage).trim(),
                i = rb.A.getUploads(n, i5.C.FirstThreadMessage);
            (e?.name != null && e?.name !== "") || 0 !== t.length || 0 !== i.length
                ? rh.A.show({
                      title: z.intl.string(z.t["6kDZh1"]),
                      body: z.intl.string(z.t.NgS9jX),
                      confirmText: z.intl.string(z.t["7WGI4H"]),
                      confirmVariant: "critical-primary",
                      cancelText: z.intl.string(z.t["olcKd/"]),
                      onConfirm: () => {
                          (0, i7.bA)(n);
                      },
                  })
                : (0, i7.bA)(n);
        }, [n]);
    return (0, l.jsxs)(nZ.Ay, {
        toolbar: (0, l.jsx)(nZ.Ay.Icon, { icon: nB.XSmallIcon, tooltip: z.intl.string(z.t.cpT0Cq), onClick: t }),
        children: [
            (0, l.jsx)(nZ.Ay.Icon, { icon: rl.ThreadIcon, disabled: !0, "aria-label": z.intl.string(z.t["7Xm5QI"]) }),
            (0, l.jsx)(nZ.Ay.Title, { children: z.intl.string(z.t["4WNcpu"]) }),
        ],
    });
}
function rW(e) {
    let n,
        { parentChannel: t, parentMessageId: i, location: r } = e,
        o = (0, A.bG)([O.Ay], () => O.Ay.messageGroupSpacing),
        d =
            ((n = s.useContext(e2.EH)),
            s.useCallback(() => {
                n.bumpDispatchPriority();
            }, [n])),
        {
            threadSettings: c,
            setThreadSettings: u,
            updateThreadSettings: h,
        } = (function (e, n) {
            let t = (0, A.bG)([i5.A], () => i5.A.getThreadSettings(e.id) ?? {}, [e.id]),
                [i, l] = s.useState(t),
                r = s.useCallback(
                    (t) => {
                        (l((e) => ({ ...e, ...t })), ru.A.changeThreadSettings(e.id, { ...t, parentMessageId: n }));
                    },
                    [e.id, n],
                );
            return { threadSettings: i, setThreadSettings: l, updateThreadSettings: r };
        })(t, i),
        { textAreaState: m, setTextAreaState: p } = (function (e, n) {
            let [t, i] = s.useState((0, rm.N3)());
            return (
                s.useEffect(() => {
                    function t(t) {
                        let l = i5.A.getDraft(e.id, i5.C.FirstThreadMessage);
                        ((0 === l.length || !0 === t) && i((0, rm.ur)(l)), n(i5.A.getThreadSettings(e.id) ?? {}));
                    }
                    return (
                        t(!0),
                        i5.A.addChangeListener(t),
                        () => {
                            i5.A.removeChangeListener(t);
                        }
                    );
                }, [e.id, n]),
                { textAreaState: t, setTextAreaState: i }
            );
        })(t, u),
        g = (0, rN.EN)(t),
        {
            isGeneratingAI: f,
            enableAIFeatures: x,
            getThreadNameInputAccessory: I,
        } = (function (e) {
            let {
                    parentChannel: n,
                    parentMessageId: t,
                    updateThreadSettings: i,
                    threadSettings: r,
                    textAreaState: a,
                } = e,
                [o, d] = s.useState(!1),
                [c, u] = s.useState(!1),
                h = (0, rP.b)(),
                A = s.useCallback(async () => {
                    if (h) {
                        d(!0);
                        try {
                            let e = null;
                            if (null != t) {
                                let i = ry.A.getMessage(n.id, t);
                                e = (function (e) {
                                    if (null == e) return null;
                                    if (rw(e.content)) {
                                        if ("" === e.content.replace(rD.A.URL_REGEX, "").trim()) {
                                            let n = rk(e.embeds);
                                            if (null != n) return n.slice(0, 2e3);
                                        }
                                        return e.content.slice(0, 2e3);
                                    }
                                    let n = rk(e.embeds);
                                    if (null != n) return n.slice(0, 2e3);
                                    let t = e.poll?.question?.text;
                                    return rw(t) ? t.slice(0, 2e3) : null;
                                })(i?.getContentMessage());
                            } else a.textValue.trim().length >= 10 && (e = a.textValue);
                            if (null != e) {
                                let n = await (async function (e) {
                                    try {
                                        let n = await rL.Bo.post({
                                            url: eo.Rsh.AI_TITLE,
                                            body: { content: e },
                                            oldFormErrors: !0,
                                            rejectWithError: (0, rL.fT)(),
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
            (s.useEffect(() => {
                (u(!1), d(!1), n.id === r.parentChannelId && t !== r.parentMessageId && i({ name: "" }));
            }, [t, i, n.id, r.parentChannelId, r.parentMessageId]),
                s.useEffect(() => {
                    (null != r.name && "" !== r.name.trim()) || c || (h && null != t && (u(!0), A()));
                }, [n.id, t, i, r.name, c, h, A]));
            let m = s.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        if (h)
                            return {
                                icon: rO.MagicWandIcon,
                                onClick: A,
                                "aria-label": z.intl.string(z.t.ZF2oBs),
                                disabled: e || o || (null == t && a.textValue.trim().length < 10),
                                tooltip: z.intl.string(z.t.ZF2oBs),
                                loading: o,
                            };
                    },
                    [h, A, o, t, a.textValue],
                ),
                p = s.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        return h
                            ? (0, l.jsx)(eT.m, {
                                  text: z.intl.string(z.t.ZF2oBs),
                                  children: (0, l.jsx)(rM.K, {
                                      icon: rO.MagicWandIcon,
                                      variant: "secondary",
                                      size: "sm",
                                      "aria-label": z.intl.string(z.t.ZF2oBs),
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
                renderAiGenerateButton: p,
                getThreadNameInputAccessory: m,
            };
        })({ parentChannel: t, parentMessageId: i, updateThreadSettings: h, threadSettings: c, textAreaState: m }),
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
                    textAreaState: r,
                    location: a,
                    enableAIFeatures: o,
                } = e,
                [d, c] = s.useState(null),
                [u, h] = s.useState(null),
                [A, m] = s.useState(!1),
                p = (0, rU.Ay)({
                    parentChannel: n,
                    parentMessageId: t,
                    threadSettings: i,
                    privateThreadMode: l,
                    location: a,
                    onThreadCreated: i7.GS,
                    useDefaultThreadName: !0,
                });
            return {
                nameError: d,
                messageError: u,
                submit: s.useCallback(
                    async (e, l, s) => {
                        if (A) return { shouldClear: !1, shouldRefocus: !1 };
                        (m(!0),
                            null == e && (e = r.textValue),
                            (e = e.trim()),
                            (null == l || 0 === l.length) &&
                                (l = rE.A.getStickerPreview(n.id, rH.drafts.type)?.map((e) => e.id)),
                            (null == s || 0 === s.length) && (s = rb.A.getUploads(n.id, i5.C.FirstThreadMessage)));
                        let a = (i.name ?? "").trim(),
                            d = (o || null == t) && 0 === a.length,
                            u = "" === e && (null == l || 0 === l.length) && 0 === s.length;
                        if (
                            (c(d ? rT(0, z.intl.string(z.t.uXA573)) : null),
                            h(u ? rT(0, z.intl.string(z.t.kesTVT)) : null),
                            d || u)
                        )
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        let { valid: g } = await (0, rj.i)({
                            content: e,
                            hasStickers: null != l && l.length > 0,
                            hasAttachments: s.length > 0,
                            type: rH,
                            channel: null == t ? n : null,
                        });
                        if (!g) return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        try {
                            await p(e, l, s);
                        } catch (e) {
                            if (e.body?.code === eo.t02.AUTOMOD_TITLE_BLOCKED) {
                                var f;
                                c(((f = e.body), rT(1, (0, rS.cw)(f, n?.id))));
                            } else
                                e.body?.code === eo.t02.INVALID_FORM_BODY &&
                                    e.body?.errors?.name != null &&
                                    c(rT(2, z.intl.string(z.t.uXA573)));
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        }
                        return ((0, rC.x5)(n.id, rH.drafts.type), m(!1), { shouldClear: !0, shouldRefocus: !1 });
                    },
                    [p, r.textValue, i.name, t, n, A, o],
                ),
                submitting: A,
            };
        })({
            parentChannel: t,
            parentMessageId: i,
            threadSettings: c,
            privateThreadMode: g,
            textAreaState: m,
            location: r,
            enableAIFeatures: x,
        }),
        j = (0, rN.Iy)(c, g) ? rs.ThreadLockIcon : rl.ThreadIcon;
    return (0, l.jsx)("div", {
        className: rG.TE,
        onMouseDown: d,
        onFocus: d,
        children: (0, l.jsx)("div", {
            className: a()(rG.Og, `group-spacing-${o}`),
            children: (0, l.jsxs)("form", {
                onSubmit: (e) => {
                    (e.preventDefault(), y());
                },
                className: rG.Zd,
                children: [
                    (0, l.jsx)(ih.Ip, {
                        className: rG.XG,
                        fade: !0,
                        children: (0, l.jsxs)("div", {
                            className: rG.bv,
                            children: [
                                (0, l.jsxs)(rx.Ay, {
                                    channelId: "create-thread-null",
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: a()(rF.P0, rG.P0),
                                            children: (0, l.jsx)(j, { className: rF.Kk }),
                                        }),
                                        (0, l.jsxs)(rr.n, {
                                            children: [
                                                (0, l.jsx)(rz, {
                                                    parentChannel: t,
                                                    parentMessageId: i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    error: E,
                                                    disabled: b,
                                                    isGeneratingAI: f,
                                                    enableAIFeatures: x,
                                                    getThreadNameInputAccessory: I,
                                                }),
                                                (0, l.jsx)(rY, {
                                                    startedFromMessage: null != i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    privateThreadMode: g,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(rq, { parentChannel: t, parentMessageId: i }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: rG.Eh,
                        children: [
                            (0, l.jsx)(rX, {
                                parentChannel: t,
                                textAreaState: m,
                                setTextAreaState: p,
                                submit: y,
                                error: C,
                            }),
                            (0, l.jsx)(rA.Ay, {
                                channel: t,
                                isThreadCreation: !0,
                                className: rG.RL,
                                isInTextChannel: !0,
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function rY(e) {
    let { startedFromMessage: n, threadSettings: t, updateThreadSettings: i, privateThreadMode: s } = e,
        r = (0, rN.Iy)(t, s),
        a = (0, l.jsx)(ra.S, {
            disabled: s === rN.jk.PrivateOnly,
            checked: r,
            onChange: (e) => i({ isPrivate: e }),
            label: z.intl.string(z.t.TRPp3g),
        });
    return n || s === rN.jk.Disabled
        ? null
        : (0, l.jsx)(ro.D, {
              label: z.intl.string(z.t.F1zyvU),
              helperText: r ? z.intl.string(z.t.EWXycz) : void 0,
              children: a,
          });
}
function rz(e) {
    let {
            parentChannel: n,
            parentMessageId: t,
            threadSettings: i,
            updateThreadSettings: s,
            error: r,
            disabled: a,
            isGeneratingAI: o,
            enableAIFeatures: d,
            getThreadNameInputAccessory: c,
        } = e,
        u = i.name ?? "",
        h = rv(r, { content: u }),
        A = (0, rN.l1)(n, t),
        m = null != t && !d,
        p = (0, rf.GV)(),
        g = d ? z.intl.string(z.t["Nb2/RE"]) : "" !== A ? A : z.intl.string(z.t["Nb2/RE"]);
    return (0, l.jsx)(rd.k, {
        label: z.intl.string(m ? z.t.JPvIiL : z.t.j3XWjD),
        trailing: c(a),
        value: u,
        id: p,
        placeholder: g,
        maxLength: 100,
        onChange: function (e) {
            (s({ name: (0, rR.A)(e, !1) }), "" !== e ? L.A.startTyping(n.id) : L.A.stopTyping(n.id));
        },
        onBlur: function () {
            let e = (0, rR.A)(u, !0);
            e !== u && s({ name: e });
        },
        error: h,
        disabled: a || o,
    });
}
function rX(e) {
    let { parentChannel: n, textAreaState: t, setTextAreaState: i, submit: r, error: o } = e,
        [d, c] = s.useState(!0),
        u = s.useRef(null),
        h = s.useCallback((e) => {
            (c(!0), e?.wasEnterPressed && (e?.event?.preventDefault(), u.current?.submit()));
        }, []),
        m = s.useCallback(() => c(!1), []),
        p = s.useCallback(
            (e, t, l) => {
                (ru.A.saveDraft(n.id, t, i5.C.FirstThreadMessage),
                    i(
                        (e) => (
                            "" !== t && e.textValue !== t ? L.A.startTyping(n.id) : "" === t && L.A.stopTyping(n.id),
                            { textValue: t, richValue: l }
                        ),
                    ));
            },
            [n.id, i],
        ),
        g = s.useCallback(
            (e) => {
                let { value: n, uploads: t, stickers: i } = e;
                return r(n, i, t);
            },
            [r],
        );
    ((0, e2.Vo)({ event: eo.jej.TEXTAREA_FOCUS, handler: h }), (0, e2.Vo)({ event: eo.jej.TEXTAREA_BLUR, handler: m }));
    let f = (0, A.bG)([sx.A], () => sx.A.can(eo.xBc.ATTACH_FILES, n)),
        x = rv(o, { content: t.textValue });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(rg.A, { channelId: n.id, type: rH, canAttachFiles: f }),
            (0, l.jsx)("div", { className: rG.xN, children: (0, l.jsx)(rc.U, { error: x }) }),
            (0, l.jsx)(rp.Ay, {
                type: rH,
                channel: n,
                placeholder: z.intl.string(z.t.taZfIC),
                textValue: t.textValue,
                richValue: t.richValue,
                focused: d,
                className: a()(rG.gM, rG.Yy),
                innerClassName: a()(rG.SL, { [rG.cr]: null != x }),
                onFocus: h,
                onBlur: m,
                onChange: p,
                onSubmit: g,
                promptToUpload: r_.R,
                setEditorRef: (e) => {
                    u.current = e;
                },
            }),
        ],
    });
}
function rq(e) {
    let { parentChannel: n, parentMessageId: t } = e,
        i = (0, A.bG)([ry.A], () => (null == t ? null : ry.A.getMessage(n.id, t))),
        s = tm.hH.useSetting();
    return null != i
        ? (0, l.jsx)(rI.A, {
              className: rG.IL,
              message: i,
              channel: n,
              compact: s,
              renderThreadAccessory: !1,
              trackAnnouncementViews: !0,
          })
        : null;
}
var r$ = t(494208),
    rK = t(101304),
    rQ = t(332456),
    rZ = t(889812),
    rJ = t(973854),
    r0 = t(62502);
function r1(e) {
    var n;
    let i,
        { channelId: r, baseChannelId: a, channelViewSource: o = "Split View" } = e,
        d = (0, A.bG)([ek.A], () => ek.A.getChannel(r)),
        c = (0, A.bG)([t9.A], () => t9.A.getGuild(d?.getGuildId())),
        h = (0, iC.Ay)(d),
        m = (0, ij.Uf)(d);
    ((n = d),
        (i = (0, A.bG)([se.A], () => null != n && !u().isEmpty(se.A.getVoiceStatesForChannel(n.id)))),
        s.useEffect(() => {
            i &&
                null != n &&
                (eq.h.dispatch({ type: "SIDEBAR_CLOSE", baseChannelId: n.parent_id }),
                (0, iV.N9)(n, { source: i3.H9.VOICE_AUTO_OPEN }));
        }, [i, n]));
    let p = s.useRef(!1);
    if (
        (s.useEffect(() => {
            if (null == d || p.current) return;
            p.current = !0;
            let e = (0, rQ.C)(ek.A.getChannel(d.id), !0);
            ((0, eR.zV)(eo.HAw.CHANNEL_OPENED, { ...e, ...(0, rZ.q)(d.id), channel_view: o }),
                (0, rJ.A)({ channelId: d.id }));
        }, [d, o]),
        null == d || null == c)
    )
        return null;
    if (null != m) return (0, l.jsx)(i_.A, { guild: c, channelId: m });
    let g = (0, l.jsx)(i4, { channel: d, baseChannelId: a });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: d, draftType: i5.C.ChannelMessage }),
            (0, l.jsx)(nZ.Ay, {
                toolbar: g,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, ib.zF)({
                    channel: d,
                    channelName: h,
                    guild: c,
                    inSidebar: !0,
                    handleContextMenu: function (e) {
                        (0, C.L3)(e, async () => {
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
                        null != d && (0, iV.iN)(d.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: r0.T,
                children: (0, l.jsx)(iy.A, { channel: d, guild: c, chatInputType: tL.oU.SIDEBAR }, r),
            }),
        ],
    });
}
var r2 = t(210714),
    r3 = t(51906),
    r6 = t(707554),
    r7 = t(140735),
    r8 = t(590180),
    r9 = t(287727),
    r4 = t(562153),
    r5 = t(215530),
    ae = t(365958),
    an = t(736653),
    at = t(311016),
    ai = t(971217),
    al = t(713517),
    as = t(397562),
    ar = t(183555),
    aa = t(718019),
    ao = t(522411),
    ad = t(915614),
    ac = t(743987),
    au = t(900179),
    ah = t(946356),
    aA = t(465829),
    am = t(603131),
    ap = t(587168),
    ag = t(442228),
    af = t(827428);
function ax(e) {
    let { context: n, analyticsLocations: t, handleOpenProfile: i } = e;
    return (0, l.jsx)("div", {
        className: af.l,
        children: (0, l.jsx)(f.$, {
            variant: "secondary",
            size: "md",
            fullWidth: !0,
            text: z.intl.string(z.t["+Xp3hq"]),
            onClick: function () {
                (i(), (0, sC.Wn)({ action: "PRESS_VIEW_PROFILE", analyticsLocations: t, ...n }));
            },
        }),
    });
}
var aI = t(518477),
    aE = t(996988),
    aC = t(207634),
    ay = t(561419),
    ab = t(396095);
function aj(e) {
    let { user: n, channel: t } = e,
        i = __OVERLAY__ || !(0, at.A)(n.id),
        r = (0, sy.Ay)(n.id),
        o = (0, an.Ay)(),
        d = s.useRef(Date.now()),
        { analyticsLocations: c } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        u = (0, ar.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, as.A)(c, r, aI.R7.SIDEBAR);
    let h = s.useRef(null),
        { isHoveringOrFocusing: A, isHovering: m } = (0, al.A)(h);
    function p() {
        (0, tA.openUserProfileModal)({ sourceAnalyticsLocations: c, hideRestrictedProfile: !0, ...u });
    }
    return (0, l.jsx)(P.f5, {
        value: c,
        children: (0, l.jsx)(ar.of, {
            value: u,
            openedAt: d.current,
            fetchStartedAt: r?.fetchStartedAt,
            fetchEndedAt: r?.fetchEndedAt,
            isLoaded: r?.isLoaded,
            children: (0, l.jsxs)(ah.A, {
                ref: h,
                user: n,
                displayProfile: r,
                themeType: aE.d.SIDEBAR,
                themeOverride: o,
                className: a()(ay.BK, "user-profile-sidebar-redesign"),
                children: [
                    (0, l.jsxs)(ih.d_, {
                        className: ay.BE,
                        children: [
                            (0, l.jsx)(ap.A, { children: (0, l.jsx)(am.C, { user: n }) }),
                            (0, l.jsxs)("div", {
                                className: ay.wx,
                                children: [
                                    (0, l.jsx)(ad.A, {
                                        user: n,
                                        displayProfile: r,
                                        themeType: aE.d.SIDEBAR,
                                        specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                        animateOnHoverOrFocusOnly: !A,
                                    }),
                                    (0, l.jsx)(aa.A, {
                                        user: n,
                                        displayProfile: r,
                                        channelId: t.id,
                                        avatarSize: aC.T[aE.d.SIDEBAR].avatarSize,
                                        onOpenProfile: i ? void 0 : p,
                                    }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: ab.rf,
                                children: [
                                    (0, l.jsx)(aA.Ay, {
                                        user: n,
                                        guildId: t.guild_id,
                                        displayName: r4.Ay.getName(null, t.id, n),
                                        onClickName: i ? void 0 : p,
                                        pronouns: r?.pronouns,
                                        trailing: (0, l.jsx)(ao.A, { displayProfile: r, themeType: aE.d.SIDEBAR }),
                                    }),
                                    (0, l.jsx)(ag.A, {
                                        userId: n.id,
                                        userBio: r?.bio,
                                        isHoveringOrFocusing: A,
                                        animateOnHoverOrFocusOnly: !0,
                                        hideRestrictedProfile: !0,
                                    }),
                                    (0, l.jsx)(au.A, {
                                        heading: z.intl.string(z.t["A//N4k"]),
                                        headingColor: "text-strong",
                                        children: (0, l.jsx)(ac.A, { userId: n.id }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    !i && (0, l.jsx)(ax, { handleOpenProfile: p, analyticsLocations: c, context: u }),
                    r?.profileEffect != null && (0, l.jsx)(ai.A, { skuId: r?.profileEffect?.skuId, isHovering: m }),
                ],
            }),
        }),
    });
}
var a_ = t(331322),
    aS = t(249790),
    aT = t(254828),
    av = t(783123),
    aN = t(966430);
function aR(e) {
    let { user: n, channel: t, onHide: i } = e,
        r = (0, sy.Ay)(n.id),
        a = (0, an.Ay)(),
        o = (0, A.bG)([l5.A], () => l5.A.isBlocked(n.id)),
        { analyticsLocations: d } = (0, P.Ay)(o ? M.A.BLOCKED_PROFILE_PANEL : M.A.IGNORED_PROFILE_PANEL),
        c = (0, ar.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, as.A)(d, r, aI.R7.SIDEBAR);
    let u = s.useRef(null);
    return (0, l.jsx)(P.f5, {
        value: d,
        children: (0, l.jsx)(ar.of, {
            value: c,
            fetchStartedAt: r?.fetchStartedAt,
            fetchEndedAt: r?.fetchEndedAt,
            isLoaded: r?.isLoaded,
            children: (0, l.jsx)(ah.A, {
                ref: u,
                user: n,
                displayProfile: r,
                themeType: aE.d.SIDEBAR,
                themeOverride: a,
                className: "user-profile-sidebar-redesign",
                children: (0, l.jsx)(ih.d_, {
                    children: (0, l.jsxs)("div", {
                        className: aN.kL,
                        children: [
                            (0, l.jsx)("img", {
                                alt: "",
                                src: "/assets/5682f76b7c3741bd.svg",
                                className: aN.VH,
                                "aria-hidden": !0,
                            }),
                            (0, l.jsxs)("div", {
                                className: aN.rf,
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: aN.N1,
                                        children: [
                                            (0, l.jsx)(aS.A, { user: n }),
                                            (0, l.jsx)(R.D, {
                                                variant: "heading-lg/semibold",
                                                children: z.intl.string(z.t.b33pLD),
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                children: z.intl.format(o ? z.t["8F+WNz"] : z.t["/cZp5s"], {
                                                    username: r4.Ay.getName(t.guild_id, t.id, n),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(a_.B, {
                                        align: "center",
                                        children: [
                                            (0, l.jsx)(av.A, {
                                                isBlocked: o,
                                                onClick: () => {
                                                    (i(),
                                                        (0, sC.Wn)({
                                                            action: o ? "VIEW_BLOCKED_PROFILE" : "VIEW_IGNORED_PROFILE",
                                                            analyticsLocations: d,
                                                            ...c,
                                                        }));
                                                },
                                            }),
                                            (0, l.jsx)(aT.A, {
                                                userId: n.id,
                                                onClick: () => {
                                                    (i(),
                                                        (0, sC.Wn)({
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
var aL = t(575675),
    aO = t(717421),
    aM = t(31956),
    aP = t(744808),
    aD = t(679492),
    aw = t(439053),
    ak = t(312381),
    aU = t(200035),
    aG = t(193738),
    aF = t(706482),
    aH = t(804329),
    aB = t(695366),
    aV = t(922590),
    aW = t(821269),
    aY = t(263775),
    az = t(326084),
    aX = t(834708),
    aq = t(945810);
let a$ = (0, aq.mj)({
    name: "2026-10-contextual-referrals-user-dm-sidebar",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var aK = t(158390),
    aQ = t(906573);
let aZ = new aK.A(30 * sG.A.Millis.SECOND, 5 * sG.A.Millis.MINUTE, !0),
    aJ = 0;
var a0 = t(504492);
function a1(e) {
    let { targetUserId: n } = e,
        { isInTreatment: t } = {
            isInTreatment: a$.useConfig({ location: "ContextualReferralUserDMSidebarEmbed" }).showEmbed,
        },
        i = (0, A.bG)([ee.default], () => ee.default.getUser(n) ?? null, [n]),
        r = (0, aX.d)(i),
        a = t && r,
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
            } = (0, A.cf)([aQ.A], () => {
                let n = Number(aQ.A.getVersion());
                return {
                    isDismissed: null != e && aQ.A.isDismissedFor(e),
                    hasFetched: aQ.A.hasFetched(),
                    version: Number.isFinite(n) ? n : 0,
                };
            });
            return (
                s.useEffect(() => {
                    null != e &&
                        (async function () {
                            if (aQ.A.shouldFetch() && !(Date.now() < aJ)) {
                                eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_START" });
                                try {
                                    let e = await rL.Bo.get({
                                        url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                        oldFormErrors: !0,
                                        rejectWithError: !0,
                                    });
                                    (aZ.succeed(),
                                        (aJ = 0),
                                        eq.h.dispatch({
                                            type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_SUCCESS",
                                            version: String(e.body?.version ?? "0"),
                                            targetIds: Array.isArray(e.body?.target_ids)
                                                ? e.body.target_ids.map((e) => String(e))
                                                : [],
                                        }));
                                } catch {
                                    ((aJ = Date.now() + aZ.fail()),
                                        eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_FAILURE" }));
                                }
                            }
                        })();
                }, [e]),
                {
                    isDismissed: n,
                    hasFetched: t,
                    version: i,
                    dismiss: s.useCallback(() => {
                        null != e &&
                            (aQ.A.isDismissedFor(e) ||
                                (eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISS", targetId: e }),
                                rL.Bo.post({
                                    url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                    body: { target_id: e },
                                    oldFormErrors: !0,
                                    rejectWithError: !1,
                                }).catch(() => {})));
                    }, [e]),
                }
            );
        })(a ? n : null);
    return a && d && !o && null != i ? (0, l.jsx)(a2, { targetUser: i, version: c, onDismiss: u }) : null;
}
function a2(e) {
    let { targetUser: n, version: i, onDismiss: r } = e,
        a = (0, sH.A)([n.id]),
        [o, d] = (0, aY.RF)(a ? m.M.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED : null, i + 1, st.m.SIDEBAR, !0),
        c = s.useCallback(
            (e) => {
                (d(e), r());
            },
            [d, r],
        ),
        u = s.useCallback(
            (e) => {
                (et.default.track(eo.HAw.REFERRAL_PROGRAM_SHARE_CTA_CLICKED, { location_stack: e }),
                    (0, p.mM)(async () => {
                        let [{ TrialsSharedConfirmationModal: e }, i] = await Promise.all([
                                Promise.resolve().then(t.bind(t, 810852)),
                                (0, az.xm)([n.id]),
                            ]),
                            s = i.get(n.id) ?? az.o.FAIL;
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                results: [{ recipient: n, status: s }],
                                isReminderConfirmation: !1,
                                showRecipientList: !1,
                                recipientName: es.Ay.getName(n),
                            });
                    }));
            },
            [n],
        );
    if (null == o) return null;
    let h = es.Ay.getName(n);
    return (0, l.jsx)(sQ, {
        className: a0.K,
        analyticsLocation: M.A.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR,
        markAsDismissed: c,
        title: z.intl.string(z.t.KXbhzo),
        body: z.intl.formatToPlainString(z.t.tJvaQ8, { recipientName: h }),
        ctaText: z.intl.string(z.t.JSSBzo),
        onPrimaryAction: u,
    });
}
var a3 = t(433380),
    a6 = t(673843),
    a7 = t(634110),
    a8 = t(351906),
    a9 = t(851767),
    a4 = t(987112),
    a5 = t(559506),
    oe = t(361311),
    on = t(477534),
    ot = t(791556),
    oi = t(501193),
    ol = t(383448),
    os = t(646986),
    or = t(494213),
    oa = t(243166),
    oo = t(828150),
    od = t(805251),
    oc = t(123292),
    ou = t(698253),
    oh = t(174947),
    oA = t(840411);
let om = (0, aq.mj)({
    name: "2026-07-smag-dm-sidebar-nitro-recommendation",
    kind: "user",
    defaultConfig: { isEnabled: !1 },
    variations: { 0: { isEnabled: !1 }, 1: { isEnabled: !0 } },
});
var op = t(387325),
    og = t(416415),
    of = t(88940),
    ox = t(394300),
    oI = t(575593),
    oE = t(329921),
    oC = t(44120),
    oy = t(778705),
    ob = t(317560),
    oj = t(306984),
    o_ = t(661492),
    oS = t(146423),
    oT = t(662349),
    ov = t(802290),
    oN = t(479026),
    oR = t(636374),
    oL = t(699976),
    oO = t(682901),
    oM = t(733484),
    oP = t(880465);
function oD(e) {
    let n,
        {
            sku: t,
            wishlistOwner: i,
            wishlistId: r,
            style: o,
            skuPreviewStyle: d,
            skuAssetHoverClassName: c,
            disableRiveHover: u,
            onDetailsClick: h,
            onPurchaseClick: A,
            onItemClick: m,
            renderChildren: p,
            isNew: g,
            shopUnpublishedAt: f,
        } = e,
        { trackUserProfileWishlistAction: x } = (0, ar.NJ)(),
        I = s.useId(),
        E = (0, of.A)(f),
        C = oL.y.SIZE_78,
        y = oL.Z[C],
        b = s.useCallback(() => {
            (m?.(),
                x({
                    action: aI.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: r,
                    productLines: new Set([t.productLine]),
                }),
                h());
        }, [t, r, h, m, x]),
        j = s.useCallback(() => {
            (m?.(),
                x({
                    action: aI.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: r,
                    productLines: new Set([t.productLine]),
                }),
                A());
        }, [A, m, t.id, r, t.productLine, x]),
        {
            onBodyClick: _,
            onOverlayClick: S,
            showOverlayButton: T,
            routesToGift: v,
            label: N,
            icon: R,
        } = (0, oR.P)({ wishlistOwner: i, isOwned: !1, shortText: !0, onDetailsClick: b, onPurchaseClick: j }),
        [L, O] = s.useState(!1);
    return (0, l.jsx)("div", {
        className: oM.kL,
        children: (0, l.jsxs)(oS.A, {
            disableHoverOrFocus: !0,
            disableRiveHover: u,
            sku: t,
            user: i,
            spec: y,
            cardStyle: a()(oM.Nr, o),
            skuPreviewStyle: a()(oM.ho, d),
            skuAssetClassName: L ? c : void 0,
            onClick: _,
            "aria-label":
                ((n = v ? (0, o_.T)(t) : z.intl.formatToPlainString(z.t.ZBB4Ty, { productName: (0, o_.T)(t) })),
                !0 === g ? z.intl.formatToPlainString(z.t.s9RZ1r, { label: n }) : n),
            "aria-describedby": null != E ? I : void 0,
            topLeftContent: null != E ? (0, l.jsx)(ov.A, { id: I, countdown: E, variant: "sidebar" }) : void 0,
            onHoverOrFocusChange: O,
            children: [
                !0 === g && (0, l.jsx)(oE.N, { className: oM.Pf }),
                T &&
                    (0, l.jsx)(oT.A, {
                        spec: y,
                        onClick: S,
                        isHoveringOrFocusing: L,
                        label: N,
                        icon: N.length < 6 ? R : void 0,
                    }),
                p?.(T && L),
            ],
        }),
    });
}
function ow(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...r } = e,
        { analyticsLocations: a } = (0, P.Ay)(
            ...(i ?? []),
            M.A.SLAYER_STOREFRONT_BREADCRUMB_WISHLIST_ITEM_CARD_GIFT_BUTTON,
        ),
        o = s.useCallback(() => {
            (0, oj.a)(
                n,
                { isGift: !0, giftRecipient: t, giftingOrigin: oO.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: a },
            );
        }, [n, t, a]),
        d = s.useCallback(() => {
            (0, ob.R)({
                skuId: n.id,
                applicationId: n.applicationId,
                isStorefront: !1,
                giftRecipient: t,
                giftingOrigin: oO.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [n.id, n.applicationId, t, a]);
    return (0, l.jsx)(oD, {
        sku: n,
        analyticsLocations: a,
        wishlistOwner: t,
        onDetailsClick: d,
        onPurchaseClick: o,
        ...r,
    });
}
function ok(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...r } = e,
        o = s.useCallback(() => {
            (0, oC.A)({
                skuId: n.id,
                isGift: !0,
                giftingOrigin: oO.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: i ?? [],
                giftRecipient: t,
            });
        }, [n.id, t, i]),
        d = (0, oN.e)({ sku: n, giftRecipient: t, giftingOrigin: oO.vQ.USER_PROFILE_WISHLIST, analyticsLocations: i }),
        c = s.useMemo(
            () =>
                a()(oM.ML, {
                    [oM.M]: n?.tenantMetadata?.collectibles?.type === oI.R.AVATAR_DECORATION,
                    [oM.Hm]: n?.tenantMetadata?.collectibles?.type === oI.R.PROFILE_EFFECT,
                    [oM.hH]: n?.tenantMetadata?.collectibles?.type === oI.R.PROFILE_FRAME,
                    [oM.qF]: n?.tenantMetadata?.collectibles?.type === oI.R.NAMEPLATE,
                    [oM.l2]: n?.tenantMetadata?.collectibles?.type === oI.R.BUNDLE,
                }),
            [n?.tenantMetadata?.collectibles?.type],
        );
    return (0, l.jsx)(oD, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        onDetailsClick: d,
        onPurchaseClick: o,
        skuPreviewStyle: c,
        ...r,
    });
}
function oU(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, source: r, style: o, ...d } = e,
        c = s.useCallback(() => {
            let e = n.id;
            (0, oy.A)({
                isGift: !0,
                giftRecipient: t,
                giftingOrigin: oO.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: e,
                analyticsLocations: i ?? [],
            });
        }, [n.id, t, i]),
        u = r === a7.uS.POPULAR,
        h = z.intl.string(z.t.HbJ7eD);
    return (0, l.jsx)(oD, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        source: r,
        onDetailsClick: c,
        onPurchaseClick: c,
        skuPreviewStyle: a()(oP.MO, { [oM.F5]: u }),
        style: o,
        disableRiveHover: !0,
        renderChildren: (e) =>
            u
                ? (0, l.jsx)("div", {
                      className: a()(oM.fi, { [oM.sp]: e }),
                      children: (0, l.jsx)(_.E, {
                          className: a()(oM.p7, { [oM.SW]: h.length >= 10, [oM.ot]: h.length >= 12 }),
                          variant: "body-xs/semibold",
                          lineClamp: 1,
                          children: h,
                      }),
                  })
                : null,
        ...d,
    });
}
function oG(e) {
    let { sku: n, ...t } = e;
    switch (n.productLine) {
        case eo.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, l.jsx)(ow, { sku: n, ...t });
        case eo.EZt.COLLECTIBLES:
            return (0, l.jsx)(ok, { sku: n, ...t });
        case eo.EZt.PREMIUM:
            return (0, l.jsx)(oU, { sku: n, ...t });
        default:
            return null;
    }
}
var oF = t(927578),
    oH = t(573238),
    oB = t(342442),
    oV = t(658946),
    oW = t(419731),
    oY = t(535089),
    oz = t(815637);
function oX(e) {
    let { unownedWishlistItems: n, profileOwner: t, onClick: i, wishlistId: r, isNitroRecEnabled: a } = e,
        { analyticsLocations: o } = (0, P.Ay)(),
        { labelsEnabled: d, reorderEnabled: c } = (0, op.Zf)("UserProfileSidebarWishlistBreadcrumb"),
        u = ee.default.getCurrentUser(),
        { trackUserProfileAction: h, trackUserProfileWishlistAction: m } = (0, ar.NJ)(),
        p = (0, s.useId)(),
        { hasNewWishlistItems: g, newWishlistItemCount: f } = (0, oH.A)(t),
        x = (0, s.useCallback)(() => {
            h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: aI.RP.WISHLIST });
        }, [h]),
        { isItemNew: I, onItemPress: E } = (function (e, n) {
            let t = (0, A.bG)(
                    [a9.A],
                    () => {
                        let n = a9.A.getProfileReadState(e);
                        return null == n ? void 0 : (n[oB.o.WISHLIST] ?? null);
                    },
                    [e],
                ),
                [i, l] = s.useState(void 0);
            void 0 === i && void 0 !== t && l(t);
            let [r, a] = s.useState(() => new Set()),
                o = s.useCallback((e) => !r.has(e.skuId) && (0, oW.f3)(e.addedAt, i), [r, i]),
                d = s.useCallback(
                    (t) => {
                        (a((e) => new Set(e).add(t.skuId)), o(t) && n(), (0, oV.UR)(e));
                    },
                    [e, o, n],
                );
            return { isItemNew: o, onItemPress: d };
        })(t.id, x),
        C = (0, s.useCallback)(() => {
            (g && h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: aI.RP.WISHLIST }), i());
        }, [g, i, h]),
        y = (0, s.useMemo)(() => n ?? [], [n]),
        b = null != u && u.id !== t.id,
        j = (0, og.Ay)(y, b),
        _ = c && b ? j : y,
        S = b && (0, og.Oh)(y, j, 3),
        T = (0, s.useCallback)(
            (e) => {
                let { wishlistId: n, action: t, productLines: i } = e;
                null != n && m({ wishlistId: n, action: t, productLines: i });
            },
            [m],
        ),
        v = (0, s.useMemo)(() => {
            let e = _.slice(0, 3).map((e) => ({ item: e, source: a7.uS.WISHLIST }));
            if (a && e.length < 3) {
                let n = _.some((e) => oF.Ay.isPremiumSku(e.skuId));
                if (!oF.Ay.isPremiumAtLeast(t.premiumType, oO.PremiumTypes.TIER_2) && !n) {
                    let n = ox.A.fromSKU((0, oA.rI)());
                    null != n && e.push({ item: n, source: a7.uS.POPULAR });
                }
            }
            return e;
        }, [_, a, t.premiumType]),
        N = (0, s.useMemo)(
            () =>
                y
                    .slice(0, 3)
                    .filter(oh.xZ)
                    .map((e) => e.shopUnpublishedAt),
            [y],
        ),
        L = (0, of.N)(N),
        O = (0, s.useMemo)(
            () =>
                new Set(
                    v.map((e) => {
                        let { item: n } = e;
                        return n.skuProductLine;
                    }),
                ),
            [v],
        ),
        M = (0, oY.A)({ wishlistId: r ?? null, onAction: T, productLines: O }),
        D = (0, s.useMemo)(
            () =>
                v
                    .map((e, n) => {
                        let { item: i, source: s } = e;
                        return null == i.sku
                            ? null
                            : (0, l.jsx)(
                                  oG,
                                  {
                                      sku: i.sku,
                                      index: n,
                                      wishlistOwner: t,
                                      wishlistId: r,
                                      analyticsLocations: o,
                                      onViewWishlist: C,
                                      source: s,
                                      onItemClick: s === a7.uS.WISHLIST ? () => E(i) : void 0,
                                      isNew: s === a7.uS.WISHLIST && I(i),
                                      shopUnpublishedAt: d && s === a7.uS.WISHLIST ? i.shopUnpublishedAt : void 0,
                                  },
                                  i.skuId,
                              );
                    })
                    .filter(s1.Vq),
            [o, C, t, v, r, I, E, d],
        ),
        w = g && D.length > 0,
        k = (0, s.useRef)(!1);
    (0, s.useEffect)(() => {
        w && !k.current && ((k.current = !0), h({ action: "VIEW_NEW_CONTENT_SIDEBAR" }));
    }, [w, h]);
    let U = S ? (0, l.jsx)(op.m4, { location: "UserProfileSidebarWishlistReorderOpportunity" }) : null;
    return 0 === D.length
        ? U
        : (0, l.jsxs)("section", {
              "aria-labelledby": p,
              children: [
                  L && (0, l.jsx)(op.m4, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                  U,
                  (0, l.jsxs)(ah.A.Overlay, {
                      ref: M,
                      className: oz.kL,
                      children: [
                          (0, l.jsxs)("div", {
                              className: oz.wx,
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: oz.qd,
                                      children: [
                                          (0, l.jsx)(R.D, {
                                              variant: "body-sm/medium",
                                              id: p,
                                              children: z.intl.string(z.t["7lZ31J"]),
                                          }),
                                          g &&
                                              (0, l.jsx)(od.E, {
                                                  type: { text: z.intl.formatToPlainString(z.t.akCCqu, { count: f }) },
                                                  variant: "primary",
                                              }),
                                      ],
                                  }),
                                  (_.length > 3 || g) &&
                                      (0, l.jsx)(oc.Q, {
                                          variant: "secondary",
                                          textVariant: "body-xs/normal",
                                          onClick: C,
                                          text: z.intl.string(z.t.y6PSA3),
                                      }),
                              ],
                          }),
                          (0, l.jsx)(r6.F, { children: (0, l.jsx)("div", { className: oz.vY, children: D }) }),
                      ],
                  }),
              ],
          });
}
function oq(e) {
    let { isLoading: n, unownedWishlistItems: t, canSeeWishlist: i = !1, ...s } = e,
        r = om.useConfig({ location: "UserProfileSidebarWishlistBreadcrumb" }).isEnabled && i;
    if (n || s.profileOwner.bot || ((null == t || 0 === t.length) && !r)) return null;
    let a = ee.default.getCurrentUser()?.id,
        o = null != a && a !== s.profileOwner.id;
    return (0, l.jsx)(ou.P, {
        isGifting: o,
        children: (0, l.jsx)(oX, { ...s, unownedWishlistItems: t, isNitroRecEnabled: r }, s.profileOwner.id),
    });
}
function o$(e) {
    let { user: n, currentUser: t, displayProfile: i, channel: r, isHoveringOrFocusing: a, onOpenProfile: o } = e,
        { relationshipType: d, originApplicationId: c } = (0, A.cf)([l5.A], () => ({
            relationshipType: l5.A.getRelationshipType(n.id),
            originApplicationId: l5.A.getOriginApplicationId(n.id),
        })),
        u = (0, aV.fi)(n.id),
        h = (0, aW.q)({ userId: n.id }),
        m = (0, A.bG)([a8.A], () => a8.A.hidePersonalInformation),
        p = (0, A.bG)([a9.A], () => a9.A.getUserProfile(n.id)?.application),
        g = i?.widgets != null && i.widgets.length > 0,
        { defaultWishlistId: f } = (0, A.cf)([a9.A], () => ({ defaultWishlistId: a9.A.getFirstWishlistId(n.id) })),
        { wishlist: x, isFetching: I } = (0, a7.fw)({ wishlistId: f, userId: n.id });
    (0, a6.A)(x);
    let E = s.useMemo(() => x?.items.filter((e) => !e.isOwned) ?? null, [x]);
    return (0, l.jsxs)("div", {
        className: ab.rf,
        children: [
            (0, l.jsx)(a5.A, { userId: n.id }),
            (0, l.jsxs)("div", {
                className: ab.pq,
                children: [
                    (0, l.jsx)(aA.Ay, {
                        user: n,
                        guildId: r.guild_id,
                        displayName: r4.Ay.getName(null, r.id, n),
                        onClickName: o,
                        displayNameTrailing: m
                            ? null
                            : (0, l.jsx)(oa.A, { userId: n.id, isVisible: a, onOpenProfile: o }),
                        pronouns: i?.pronouns,
                        trailing: (0, l.jsx)(ao.A, { displayProfile: i, themeType: aE.d.SIDEBAR }),
                    }),
                    (0, l.jsx)(ot.A, { user: n, onOpenProfile: (e) => o?.({ tabSection: e }) }),
                ],
            }),
            d === eo.eA$.PENDING_INCOMING &&
                (0, l.jsx)(ah.A.Overlay, {
                    children: (0, l.jsx)(on.A, { user: n, channelId: r.id, applicationId: c }),
                }),
            u.map((e) =>
                (0, l.jsx)(
                    ah.A.Overlay,
                    {
                        children: (0, l.jsx)(on.A, {
                            user: n,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: r.id,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, l.jsx)(ol.A, { user: n }),
            i?.private &&
                (0, l.jsx)(ah.A.Overlay, { children: (0, l.jsx)(oi.A, { username: r4.Ay.getName(null, r.id, n) }) }),
            n.isProvisional &&
                (0, l.jsx)(ah.A.Overlay, {
                    className: ab.Lw,
                    children: (0, l.jsx)(au.A, {
                        heading: z.intl.string(z.t.Iyka0U),
                        headingIcon: aB.CircleErrorIcon,
                        headingColor: "text-strong",
                        children: (0, l.jsx)(a3.T, { userId: n.id }),
                    }),
                }),
            (0, l.jsx)(ag.A, {
                userId: n.id,
                userBio: i?.bio,
                hidePersonalInformation: m,
                isHoveringOrFocusing: a,
                animateOnHoverOrFocusOnly: !0,
                hideRestrictedProfile: !0,
            }),
            (0, l.jsx)(au.A, {
                heading: n.bot ? z.intl.string(z.t["A//N4k"]) : z.intl.string(z.t.a6XYD9),
                headingColor: "text-strong",
                children: (0, l.jsx)(ac.A, { userId: n.id }),
            }),
            (0, l.jsxs)("div", {
                className: ab.kR,
                children: [
                    (0, l.jsx)(oo.A, {
                        user: n,
                        onOpenProfile: o,
                        includeWishlist: !1,
                        exposureLocation: "UserProfileSidebar",
                    }),
                    g && (0, l.jsx)(or.A, { user: n, widgets: i?.widgets, onOpenUserProfileModal: o }),
                    (0, l.jsx)(os.A, { user: n, currentUser: t, onOpenUserProfileModal: o }),
                    p?.popularApplicationCommandIds != null &&
                        (0, l.jsx)(a4.A, {
                            applicationId: p.id,
                            commandIds: p.popularApplicationCommandIds,
                            channel: r,
                        }),
                    h.length > 0 &&
                        (0, l.jsx)(au.A, {
                            heading: z.intl.string(z.t["Uv/eTx"]),
                            headingColor: "text-strong",
                            children: (0, l.jsx)(oe.A, { applicationIds: h }),
                        }),
                    (0, l.jsx)(oq, {
                        profileOwner: n,
                        unownedWishlistItems: E,
                        wishlistId: f,
                        isLoading: I,
                        onClick: () => {
                            o?.({ tabSection: aI.RP.WISHLIST });
                        },
                        canSeeWishlist: null != x,
                    }),
                    r.isDM() && (0, l.jsx)(a1, { targetUserId: n.id }),
                ],
            }),
        ],
    });
}
function oK(e) {
    let { user: n, currentUser: t, channel: i } = e,
        r = __OVERLAY__,
        o = (0, sy.Ay)(n.id),
        d = (0, an.Ay)(),
        c = s.useRef(void 0),
        u = s.useRef(void 0);
    u.current !== n.id && ((u.current = n.id), (c.current = Date.now()));
    let { analyticsLocations: h } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        A = (0, ar.pb)({ layout: "SIDEBAR", userId: n.id, channelId: i.id });
    (0, as.A)(h, o, aI.R7.SIDEBAR);
    let m = s.useRef(null),
        { isHoveringOrFocusing: p, isHovering: g } = (0, al.A)(m),
        f = (0, aD.fC)(),
        x = (0, r9.A)(o?.profileFrame?.skuId);
    (0, aM.A)({ skuId: o?.profileFrame?.skuId, openedAt: c.current, context: A, analyticsLocations: h });
    let I = (0, aO.z)({ opacity: +(null != f.interactionType), config: { duration: 150 } });
    function E(e) {
        (0, tA.openUserProfileModal)({ sourceAnalyticsLocations: h, hideRestrictedProfile: !0, ...A, ...e });
    }
    return (0, l.jsx)(P.f5, {
        value: h,
        children: (0, l.jsx)(ar.of, {
            value: A,
            openedAt: c.current,
            fetchStartedAt: o?.fetchStartedAt,
            fetchEndedAt: o?.fetchEndedAt,
            isLoaded: o?.isLoaded,
            children: (0, l.jsx)(aD.Hl, {
                value: f,
                children: (0, l.jsxs)(ah.A, {
                    ref: m,
                    user: n,
                    displayProfile: o,
                    themeType: aE.d.SIDEBAR,
                    themeOverride: d,
                    profileFrameSkuIdOverride: o?.profileFrame?.skuId,
                    className: a()(ay.BK, "user-profile-sidebar-redesign"),
                    isPrivate: o?.private === !0,
                    children: [
                        o?.private === !0 && (0, l.jsx)(ak.A, {}),
                        null != f.interactionType && (0, l.jsx)(aL.animated.div, { style: I, className: ay.tB }),
                        (0, l.jsxs)(ih.d_, {
                            className: ay.BE,
                            children: [
                                (0, l.jsxs)(ap.A, {
                                    children: [
                                        (0, l.jsx)(aG.A, { user: n }),
                                        n.bot ? (0, l.jsx)(aU.$, { user: n }) : (0, l.jsx)(aF.yo, { user: n }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: ay.wx,
                                    children: [
                                        (0, l.jsx)(ad.A, {
                                            user: n,
                                            displayProfile: o,
                                            themeType: aE.d.SIDEBAR,
                                            specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                            animateOnHoverOrFocusOnly: !p,
                                            className: ay.vK,
                                        }),
                                        (0, l.jsx)(aw.A, { className: ay.oR }),
                                        (0, l.jsx)(aa.A, {
                                            user: n,
                                            displayProfile: o,
                                            channelId: i.id,
                                            avatarSize: aC.T[aE.d.SIDEBAR].avatarSize,
                                            onOpenProfile: r ? void 0 : E,
                                        }),
                                        (0, l.jsx)(aH.A, {
                                            user: n,
                                            channelId: i.id,
                                            themeType: aE.d.SIDEBAR,
                                            disableToolbar: n.bot,
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(o$, {
                                    user: n,
                                    currentUser: t,
                                    displayProfile: o,
                                    channel: i,
                                    isHoveringOrFocusing: null == f.interactionType && p,
                                    onOpenProfile: r ? void 0 : E,
                                }),
                            ],
                        }),
                        !r && (0, l.jsx)(ax, { context: A, analyticsLocations: h, handleOpenProfile: E }),
                        o?.profileEffect != null && (0, l.jsx)(ai.A, { skuId: o?.profileEffect?.skuId, isHovering: g }),
                        null != x && (0, l.jsx)(aP.A, { frame: x, fadeIn: !1 }),
                    ],
                }),
            }),
        }),
    });
}
var oQ = t(901600);
function oZ(e) {
    let { channel: n } = e,
        [t] = n.recipients,
        i = (0, A.bG)([ee.default], () => ee.default.getUser(t)),
        r = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        a = sb(),
        [o, d] = (0, r5.A)(t),
        [c, u] = s.useState(!1),
        h = (0, sy.Ay)(t),
        m = h?.profileFrame?.skuId,
        p = (0, r9.A)(m),
        g = (0, A.bG)([r8.A], () => r8.A.getProductFetch(m));
    if (
        (s.useEffect(() => {
            let e = {
                type: "sidebar",
                withMutualFriendsCount: i?.bot !== !0,
                withMutualFriends: i?.bot !== !0,
                withMutualGuilds: !0,
                channelId: n.id,
            };
            null != i ? (0, r3.yO)((0, ae.A)(i, e)) : (0, r3.yO)((0, ae.A)(t, void 0, e));
        }, [i, t, n.id]),
        null == i ||
            null == r ||
            !a ||
            (!c && h?.isLoaded !== !0) ||
            (!c && null != m && m !== p?.skuId && g?.state !== "success" && g?.state !== "error"))
    )
        return null;
    c || u(!0);
    let f = `user-profile-sidebar-heading-${i.id}`,
        x = r4.Ay.getName(null, n.id, i);
    return (0, l.jsx)("aside", {
        "aria-labelledby": f,
        className: oQ.H,
        children: (0, l.jsx)(r6.F, {
            component: (0, l.jsx)(r7.A, {
                children: (0, l.jsx)(r6.H, { id: f, children: z.intl.format(z.t.KRe1Fk, { name: x }) }),
            }),
            children:
                null == i || null == r
                    ? null
                    : o
                      ? (0, l.jsx)(aR, { user: i, currentUser: r, onHide: d, ...e })
                      : i.isNonUserBot()
                        ? (0, l.jsx)(aj, { user: i, currentUser: r, ...e })
                        : (0, l.jsx)(oK, { user: i, currentUser: r, ...e }),
        }),
    });
}
var oJ = t(235761),
    o0 = t(926995),
    o1 = t(506164),
    o2 = t(522556);
function o3(e) {
    let { guild: n, channel: t, className: i } = e,
        s = (0, oJ.af)(n, (0, o0.Mn)(t));
    return null == s
        ? (0, l.jsx)(o2.A, { guild: n, channelId: t.id, className: i })
        : (0, l.jsx)(o2.k, {
              className: i,
              children: (0, l.jsx)(o1.A, {
                  ...s,
                  guildId: n?.id,
                  channelId: t.id,
                  "data-testid": `age-gate-${s.modalType}`,
              }),
          });
}
var o6 = t(225315),
    o7 = t(684407),
    o8 = t(95701),
    o9 = t(919638),
    o4 = t(495867),
    o5 = t(812771),
    de = t(350835),
    dn = t(506309),
    dt = t(598748),
    di = t(681154),
    dl = t(975460),
    ds = t(587895),
    dr = t(429913),
    da = t(201718),
    dd = t(339580),
    dc = t(633075),
    du = t(917445),
    dh = t(382483),
    dA = t(385113);
let dm = s.createContext({ markAsVisible: () => {}, useInjectEntriesWithPreviewData: (e) => e });
function dp(e) {
    let [n, t] = s.useState(new Set()),
        i = s.useCallback((e) => {
            t((n) => (n.has(e) ? n : new Set(n).add(e)));
        }, []),
        r = s.useMemo(
            () => ({
                markAsVisible: i,
                useInjectEntriesWithPreviewData: (e) =>
                    (function (e, n) {
                        let t,
                            i,
                            l,
                            r,
                            a,
                            o,
                            d,
                            c,
                            u,
                            h,
                            m,
                            p,
                            g,
                            f,
                            x,
                            I,
                            { appsWithConfigs: E, isLoadingConfigs: C } =
                                ((t = tm.Q_.useSetting()),
                                s.useEffect(() => {
                                    (0, dh.Wq)().catch(() => {});
                                }, []),
                                s.useEffect(() => {
                                    t && (0, dh.i$)().catch(() => {});
                                }, [t]),
                                (i = (0, A.bG)([dA.A], () => dA.A.getFeaturedFetchState())),
                                (l = (0, A.bG)([dA.A], () => dA.A.getDeveloperFetchState())),
                                (r = (0, A.yK)([dA.A], () => dA.A.getFeaturedApplicationIds())),
                                (a = (0, A.yK)([dA.A], () => dA.A.getDeveloperApplicationIds())),
                                {
                                    appsWithConfigs: s.useMemo(() => new Set([...r, ...a]), [r, a]),
                                    isLoadingConfigs:
                                        i === dA.e.NOT_FETCHED ||
                                        i === dA.e.FETCHING ||
                                        (t && (l === dA.e.NOT_FETCHED || l === dA.e.FETCHING)),
                                }),
                            {
                                widgetApps: y,
                                userIdsWhoMightHaveWidgetData: b,
                                isFetchingApplications: j,
                            } = ((o = s.useMemo(
                                () =>
                                    e
                                        ?.filter((e) => e.content_type === di.ContentInventoryEntryType.PLAYED_GAME)
                                        .filter((e) => n.has(e.id)) ?? [],
                                [e, n],
                            )),
                            (d = s.useMemo(() => [...new Set(o.map((e) => e.extra.application_id))], [o])),
                            (c = (0, A.bG)(
                                [ds.A],
                                () =>
                                    d.length > 0 &&
                                    d.some(
                                        (e) =>
                                            ds.A.isFetchingApplication(e) ||
                                            (null == ds.A.getApplication(e) && !ds.A.didFetchingApplicationFail(e)),
                                    ),
                            )),
                            (u = (0, dr.A)(d)),
                            (h = s.useMemo(
                                () =>
                                    Object.fromEntries(
                                        u
                                            .filter(s1.Vq)
                                            .map((e) => [e.id, (0, dl.t)(e)])
                                            .filter(s1.QE)
                                            .filter((e) => {
                                                let [n, t] = e;
                                                return E.has(t.id);
                                            }),
                                    ),
                                [E, u],
                            )),
                            (m = s.useMemo(
                                () => [
                                    ...new Set(o.filter((e) => e.extra.application_id in h).map((e) => e.author_id)),
                                ],
                                [o, h],
                            )),
                            { widgetApps: h, userIdsWhoMightHaveWidgetData: m, isFetchingApplications: c }),
                            { identitiesByUserId: _, isLoadingIdentities: S } =
                                ((p = (0, A.cf)([dd.A], () =>
                                    Object.fromEntries(b.map((e) => [e, dd.A.getUserIdentities(e)]).filter(s1.QE)),
                                )),
                                (g = (0, A.bG)([dd.A], () =>
                                    b.some((e) => dd.A.getFetchState(e) === dd.e.NOT_FETCHED || dd.A.isFetchingUser(e)),
                                )),
                                s.useEffect(() => {
                                    b.length > 0 && da.P.fetchMany(...b.map((e) => [e]));
                                }, [b]),
                                { identitiesByUserId: p, isLoadingIdentities: g }),
                            { profilesByUserId: T, isLoadingProfiles: v } =
                                ((f = (0, A.cf)([a9.A], () =>
                                    Object.fromEntries(b.map((e) => [e, a9.A.getUserProfile(e) ?? null]).filter(s1.QE)),
                                )),
                                (x = (0, A.yK)([a9.A], () =>
                                    b.filter((e) => null == a9.A.getUserProfile(e) && !a9.A.isFetchingProfile(e)),
                                )),
                                (I = (0, A.bG)([a9.A], () => b.some((e) => a9.A.isFetchingProfile(e)))),
                                s.useEffect(() => {
                                    for (let e of x) (0, du.A)(e);
                                }, [x]),
                                { profilesByUserId: f, isLoadingProfiles: x.length > 0 || I }),
                            N = (0, A.cf)(
                                [dA.A],
                                () => Object.fromEntries([...E].map((e) => [e, dA.A.getConfig(e)]).filter(s1.QE)),
                                [E],
                            ),
                            R = C || j || S || v,
                            L = s.useMemo(() => {
                                if (!R && void 0 !== e)
                                    return e.map((e) => {
                                        if (e.content_type !== di.ContentInventoryEntryType.PLAYED_GAME) return e;
                                        let n = y[e.extra.application_id] ?? null;
                                        if (null == n) return e;
                                        let t = N[n.id] ?? null;
                                        if (null == t || null == t.surfaces[dt.m.ACTIVITY_ACCESSORY]) return e;
                                        let i = _[e.author_id]?.find((e) => e.application_id === n.id) ?? null;
                                        if (i?.profile == null) return e;
                                        let l = T[e.author_id]?.widgets?.some((e) => (0, dc.E)(e, n.id)) ?? !1;
                                        return {
                                            ...e,
                                            applicationWidgetPreview: { widgetApplicationId: n.id, hasWidget: l },
                                        };
                                    });
                            }, [R, e, y, N, _, T]),
                            [O, M] = s.useState(L);
                        return (
                            s.useEffect(() => {
                                R || M(L);
                            }, [R, L]),
                            O
                        );
                    })(e, n),
            }),
            [i, n],
        );
    return (0, l.jsx)(dm.Provider, { value: r, children: e.children });
}
var dg = t(900797),
    df = t(847374),
    dx = t(320448),
    dI = t(890856),
    dE = t(396696),
    dC = t(435738),
    dy = t(38055);
let db = "content-inventory-feed",
    dj = `${db}-settings`,
    d_ = `${db}-toggle`;
var dS = t(569709);
function dT(e) {
    return !e.currentTarget.contains(e.target);
}
let dv = s.memo(function (e) {
        let n,
            { title: i, onToggleExpand: r, expanded: o, expandedCount: d } = e,
            u = (0, A.bG)([dC.A], () => dC.A.hidden),
            h = (0, c.omit)((0, y.rm)(dj), ["role", "tabIndex"]),
            m = (0, c.omit)((0, y.rm)(d_), ["role", "tabIndex"]),
            p = u || d > 3,
            g = s.useCallback((e) => {
                dT(e) ||
                    (0, C.L3)(e, async () => {
                        let { MemberListContentSettingsMenu: e } = await Promise.resolve().then(t.bind(t, 38055));
                        return () => (0, l.jsx)(e, { closePopout: C.Z_ });
                    });
            }, []),
            f = s.useCallback(
                (e) => {
                    if (!dT(e)) return u ? (0, dE.Il)() : r();
                },
                [u, r],
            ),
            x = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("span", { children: [i, " \u2014 ", d] }),
                    (0, l.jsx)(dy.A, { ...h }),
                    (0, l.jsx)("span", { className: dS.AN }),
                    p
                        ? ((n = u
                              ? (0, l.jsx)(dg.ChevronSmallUpIcon, { className: dS.wT })
                              : o
                                ? (0, l.jsx)(df.ChevronSmallDownIcon, { className: dS.wT })
                                : (0, l.jsx)(dx.ChevronSmallRightIcon, { className: dS.wT })),
                          (0, l.jsx)("span", { className: dS.wT, children: n }))
                        : null,
                ],
            });
        return (0, l.jsx)(w.A, {
            className: ec.lL,
            children: p
                ? (0, l.jsx)(dI.s, {
                      ...m,
                      className: a()(dS.N1, { [dS.jJ]: p }),
                      "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: i, count: d }),
                      "aria-expanded": !u && o,
                      onClick: f,
                      onContextMenu: g,
                      children: x,
                  })
                : (0, l.jsx)("div", { className: dS.N1, onContextMenu: g, children: x }),
        });
    }),
    dN = function () {
        return null;
    };
var dR = t(963307),
    dL = t(424994);
let dO = et.default.track;
function dM(e, n) {
    dO(eo.HAw.RANKING_ITEM_INTERACTED_MUST_BE_SAMPLED, {
        request_id: n.requestId,
        item_id: n.entry.id,
        surface_type: dL.UG.GUILD_MEMBER_LIST,
        channel_id: n.channelId,
        guild_id: n.guildId,
        interaction_type: e,
        destination_channel_id: n.destinationChannelId,
        destination_guild_id: n.destinationGuildId,
        rich_presence_name: n.richPresenceName,
    });
}
var dP = t(468581),
    dD = t(808666),
    dw = t(414499),
    dk = t(323384),
    dU = t(55730),
    dG = t(765379),
    dF = t(359549),
    dH = t(284525),
    dB = t(212613),
    dV = t(583846),
    dW = t(506326),
    dY = t(646514),
    dz = t(342952),
    dX = t(315710),
    dq = t(276293),
    d$ = t(935063),
    dK = t(778712),
    dQ = t(696986),
    dZ = t(97808),
    dJ = t(738188),
    d0 = t(31300),
    d1 = t(308528),
    d2 = t(401843),
    d3 = t(375499),
    d6 = t(429433),
    d7 = t(324688);
let d8 = (0, o8.createChannelRecord)({ id: "1", type: eo.rbe.DM });
function d9(e) {
    let {
            placeholder: n,
            onEnter: t,
            setEditorRef: i,
            showEmojiButton: r = !1,
            renderAttachButton: o,
            autoFocus: d = !0,
            onFocus: c,
            channel: u,
            className: h,
        } = e,
        [A, m] = s.useState(""),
        [p, g] = s.useState((0, rm.x7)("")),
        f = tL.oU.ATOMIC_REACTOR_REPLY_INPUT,
        x = s.useRef(null);
    return (0, l.jsx)(rp.Ay, {
        ref: x,
        placeholder: n,
        editorClassName: h,
        className: a()(d7.N8, h),
        showRemainingCharsAfterCount: -1,
        allowNewLines: !1,
        maxCharacterCount: 200,
        channel: u ?? d8,
        onChange: (e, n, t) => {
            (m(n), g(t));
        },
        type: r ? { ...f, emojis: { button: !0 } } : f,
        textValue: A,
        richValue: p,
        onSubmit: (e) => {
            let { value: n } = e;
            return n.length > 200
                ? Promise.resolve({ shouldClear: !1, shouldRefocus: !0 })
                : (t(n), m(""), g((0, rm.x7)("")), Promise.resolve({ shouldClear: !0, shouldRefocus: !1 }));
        },
        setEditorRef: i,
        focused: d,
        onFocus: c,
        disableThemedBackground: !0,
        emojiPickerCloseOnModalOuterClick: !0,
        disabled: !1,
        autoCompletePosition: (function () {
            if (null == x.current) return "top";
            let e = x.current.getBoundingClientRect(),
                n = window.innerHeight;
            return e.top < n / 2 ? "bottom" : "top";
        })(),
        renderAttachButton: o,
    });
}
function d4(e) {
    var n;
    let { onSelectEmoji: t, onClick: i } = e,
        r = (0, an.Ay)(),
        [a, o] = s.useState(!1),
        d = s.useRef(null),
        c = s.useRef(null);
    return (
        (n = () => o(!1)),
        s.useEffect(() => {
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
        (0, l.jsx)(tt.Y, {
            targetElementRef: c,
            align: "right",
            position: "top",
            shouldShow: a,
            disablePointerEvents: !1,
            renderPopout: () =>
                (0, l.jsx)(x.N, {
                    theme: r,
                    children: (e) =>
                        (0, l.jsx)("div", {
                            className: e,
                            ref: d,
                            children: (0, l.jsx)(d6.C, {
                                messageId: "",
                                channel: d8,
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
                (0, l.jsx)(eT.m, {
                    text: z.intl.string(z.t.lfIHs4),
                    children: (0, l.jsx)("div", {
                        ref: c,
                        className: d7.mJ,
                        children: (0, l.jsx)(d3.A, {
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
var d5 = t(402216),
    ce = t(822123),
    cn = t(409626),
    ct = t(692969),
    ci = t(711589),
    cl = t(59127),
    cs = t(832163),
    cr = t(533562),
    ca = t(805901),
    co = t(565645);
t(577383);
var cd = t(7584);
(t(850992), t(690521));
var cc = t(806931),
    cu = t(307731),
    ch = t(866780);
function cA(e) {
    let { emoji: n, isDisabled: t = !1, onClick: i, className: r } = e,
        o = s.useRef(null),
        d = (0, al.M)(o);
    return (0, l.jsx)("span", {
        ref: o,
        children: (0, l.jsx)(tZ.D, {
            onClick: i,
            focusProps: { enabled: !t },
            children: (0, l.jsx)(ca.c, {
                config: d3.B,
                from: { value: 0 },
                to: { value: +!!d },
                children: (e) => {
                    let { value: i } = e;
                    return (0, l.jsx)(aL.animated.div, {
                        style: { transform: i.to([0, 1], [1, 1.14]).to((e) => `scale(${e})`) },
                        children: (0, l.jsx)(co.A, {
                            className: a()(ch.Zg, r, { [ch.c4]: t }),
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
(cu.EmojiIntention.CHAT,
    [
        cd.Ay.getByName("thumbsup"),
        cd.Ay.getByName("eyes"),
        cd.Ay.getByName("laughing"),
        cd.Ay.getByName("watermelon"),
        cd.Ay.getByName("fork_and_knife"),
        cd.Ay.getByName("yum"),
    ].filter(s1.Vq));
var cm = t(636585),
    cp = t(543465),
    cg = t(607567),
    cf = t(325158),
    cx = t(20805),
    cI = t(22869),
    cE = t(623671),
    cC = t(428249),
    cy = t(327098),
    cb = t(576757),
    cj = t(202195),
    c_ = t(823545),
    cS = t(345394);
let cT = function (e) {
    let { children: n } = e,
        [t, i] = (0, aY.kn)([m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP]),
        [r, a] = s.useState(!1),
        o = s.useRef(null);
    s.useEffect(() => {
        let e = setTimeout(() => {
            a(!0);
        }, 300);
        return () => clearTimeout(e);
    }, []);
    let d = s.useCallback(() => {
        i(st.i.USER_DISMISS);
    }, [i]);
    return t !== m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP
        ? n
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { ref: o, children: n }),
                  (0, l.jsx)(lq.A, {
                      targetElementRef: o,
                      shouldShow: r,
                      onRequestClose: d,
                      position: "left",
                      title: z.intl.string(z.t.V5y3qZ),
                      body: z.intl.string(z.t.eSDHDk),
                      graphic: { type: "image", src: cS.A },
                  }),
              ],
          });
};
var cv = t(315246),
    cN = t(866323),
    cR = t(994484);
let cL = (e) => {
    let { shown: n, sent: t, className: i } = e,
        s = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        r = (0, cN.p)(
            n,
            {
                from: { transform: s ? "translateY(0)" : "translateY(16px)", opacity: 0 },
                enter: { transform: "translateY(0)", opacity: 1 },
                leave: { transform: s ? "translateY(0)" : "translateY(16px)", opacity: 0 },
                config: { mass: 1, tension: 500, friction: 18, clamp: !0 },
                delay: 200,
            },
            "animate-always",
        );
    return (0, l.jsx)(l.Fragment, {
        children: r(
            (e, n) =>
                n &&
                (0, l.jsx)(aL.animated.div, {
                    className: i,
                    style: e,
                    children: t
                        ? (0, l.jsx)(cR.y, { text: z.intl.string(z.t.fjcCk5), variant: "success" })
                        : (0, l.jsx)(cR.y, { text: z.intl.string(z.t["5z/hlE"]) }),
                }),
        ),
    });
};
var cO = t(381941),
    cM = t(231188);
let cP = (0, tk.Fe)({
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
    cD = s.createContext(void 0);
function cw(e) {
    let { children: n } = e,
        t = s.useRef(null),
        i = s.useId();
    return (
        (0, dX.tj)(t),
        (0, l.jsx)(cD.Provider, {
            value: i,
            children: (0, l.jsx)("div", {
                ref: t,
                className: cM.SW,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": i,
                tabIndex: -1,
                children: n,
            }),
        })
    );
}
function ck(e) {
    let { children: n, backgroundImgSrc: t, className: i, style: s = {} } = e,
        { primaryColor: r, secondaryColor: o } = (0, c_.A)(t);
    return (
        null != t && (s.background = `linear-gradient(45deg, ${r}, ${o})`),
        (0, l.jsx)(x.N, {
            theme: eo.NJ8.DARK,
            disableAdaptiveTheme: !0,
            children: (e) => (0, l.jsx)("div", { className: a()(cM.ZK, e, i), style: s, children: n }),
        })
    );
}
function cU(e) {
    let { children: n } = e;
    return (0, l.jsx)("div", { className: cM.$m, children: n });
}
function cG(e) {
    var n;
    let t,
        i,
        r,
        a,
        { channel: o, user: c, onReaction: u, entry: h, buttons: p = [], header: g, onVoiceChannelPreview: x } = e,
        [E, C] = s.useState(!1),
        [y, b] = s.useState(null),
        j = (0, A.bG)(
            [sx.A],
            () => null != o && eo.kvI.CONTENT_ENTRY_EMBEDS.has(o.type) && sx.A.can(eo.xBc.SEND_MESSAGES, o),
        ),
        [S, T] = s.useState(!1),
        [v, N] = s.useState(!1),
        { voiceBar: R, joinVoiceButton: L } = (function (e) {
            let { channel: n, entry: t, onVoiceChannelPreview: i } = e,
                { streamPreviewUrl: r, channel: a } = (0, cj.A)(t),
                o = (0, iC.Ay)(a),
                { needSubscriptionToAccess: d } = (0, lu.A)(n?.id),
                c = (0, A.bG)([t9.A], () => (null != a ? t9.A.getGuild(a.guild_id) : void 0)),
                u = (0, A.yK)([cg.Ay], () => (null != a ? cg.Ay.getVoiceStatesForChannel(a) : []), [a]),
                h = (0, A.bG)([se.A], () => se.A.isInChannel(a?.id)),
                m = s.useMemo(() => {
                    for (let e of u) {
                        let n = ek.A.getDMFromUserId(e.user.id),
                            t = null != n && cp.Ay.isChannelMuted(null, n),
                            i = l5.A.isBlockedOrIgnored(e.user.id);
                        if (t || i) return !0;
                    }
                    return !1;
                }, [u]);
            if (null == a || null == c) return { voiceBar: void 0, joinVoiceButton: void 0 };
            let p = null != r;
            function g(e) {
                let { children: n, text: t, hasRestrictedOrMutedVCParticipant: i } = e,
                    s = i
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(dJ.WarningIcon, {
                                      size: "custom",
                                      width: 13,
                                      height: 13,
                                      className: cM.vb,
                                  }),
                                  z.intl.string(z.t.d6DpXI),
                              ],
                          })
                        : t;
                return (0, l.jsx)(
                    eT.m,
                    {
                        "aria-label": i ? z.intl.string(z.t.d6DpXI) : (t ?? !1),
                        __unsupportedReactNodeAsText: s,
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
                            className: cM.kP,
                            children: [
                                (0, l.jsx)(g, {
                                    text: z.intl.string(z.t.WIVYqJ),
                                    hasRestrictedOrMutedVCParticipant: m,
                                    children: (0, l.jsxs)(tZ.D, {
                                        "aria-label": z.intl.string(z.t.WIVYqJ),
                                        onClick: function () {
                                            null != a && (I.A.updateChatOpen(a.id, !0), (0, iV.iN)(a.id), i?.(a));
                                        },
                                        className: cM.I3,
                                        children: [
                                            (0, l.jsx)(t3.Ay, {
                                                guild: c,
                                                size: t3.Ay.Sizes.SMOL,
                                                className: cM.O9,
                                                active: !0,
                                            }),
                                            (0, l.jsx)(dx.ChevronSmallRightIcon, {
                                                size: "xxs",
                                                color: dY.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(nQ.VoiceNormalIcon, {
                                                size: "xs",
                                                color: dY.A.colors.TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                color: "text-default",
                                                className: cM.NR,
                                                children: o,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, l.jsx)(cm.A, {
                                    guildId: c.id,
                                    users: u,
                                    max: 3,
                                    renderUser: (e, n) =>
                                        (0, l.jsx)(dZ.eu, {
                                            src: e.user.getAvatarURL(c.id, 16),
                                            size: dK._3.SIZE_16,
                                            "aria-label": "avatar",
                                            className: n,
                                        }),
                                    renderMoreUsers: (e) =>
                                        (0, l.jsx)("div", {
                                            className: cM.V9,
                                            children: (0, l.jsx)(_.E, {
                                                variant: "footnote/semibold",
                                                color: "text-default",
                                                children: e,
                                            }),
                                        }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(dQ.h, { size: 16 }),
                    ],
                }),
                joinVoiceButton: h
                    ? null
                    : (0, l.jsx)(g, {
                          hasRestrictedOrMutedVCParticipant: m,
                          children: (0, l.jsx)(f.$, {
                              onClick: function () {
                                  null != a &&
                                      sg.A.handleVoiceConnect({
                                          channel: a,
                                          connected: h,
                                          needSubscriptionToAccess: d,
                                          routeDirectlyToChannel: !0,
                                      });
                              },
                              fullWidth: !0,
                              text: p ? z.intl.string(z.t.I6JG46) : z.intl.string(z.t.VJlc0S),
                              icon: p ? d0.ScreenIcon : nQ.VoiceNormalIcon,
                              variant: "active",
                              size: "md",
                          }),
                      }),
            };
        })({ channel: o, entry: h, onVoiceChannelPreview: x }),
        { embeddedActivity: O } = (0, cy.A)(h),
        M =
            ((n = O),
            (t = (0, A.bG)([t9.A], () => t9.A.getGuild((0, e_.D)(n?.location)))),
            (i = (0, A.bG)([ek.A], () => ek.A.getChannel((0, e_.H)(n?.location)))),
            (r = (0, A.yK)([ee.default], () => n?.participants?.map((e) => ee.default.getUser(e.userId)) ?? [])),
            (a = (0, iC.Ay)(i)),
            null != n && null != t && null != i && o8.k3.has(i.type)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: cM.kP,
                              children: [
                                  (0, l.jsxs)(tZ.D, {
                                      "aria-label": z.intl.string(z.t["W/A4Qp"]),
                                      onClick: () => (0, iV.iN)(i.id),
                                      className: cM.I3,
                                      children: [
                                          (0, l.jsx)(t3.Ay, {
                                              guild: t,
                                              size: t3.Ay.Sizes.SMOL,
                                              className: cM.O9,
                                              active: !0,
                                          }),
                                          (0, l.jsx)(dx.ChevronSmallRightIcon, {
                                              size: "xxs",
                                              color: dY.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                          }),
                                          (0, l.jsx)(dq.TextIcon, { size: "xs", color: dY.A.colors.TEXT_DEFAULT }),
                                          (0, l.jsx)(_.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              className: cM.NR,
                                              children: a,
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(cm.A, {
                                      guildId: t.id,
                                      users: r,
                                      max: 3,
                                      renderUser: (e, n) =>
                                          (0, l.jsx)(dZ.eu, {
                                              src: e.getAvatarURL(t.id, 16),
                                              size: dK._3.SIZE_16,
                                              "aria-label": "avatar",
                                              className: n,
                                          }),
                                      renderMoreUsers: (e) =>
                                          (0, l.jsx)("div", {
                                              className: cM.V9,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "footnote/semibold",
                                                  color: "text-default",
                                                  children: e,
                                              }),
                                          }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)(dQ.h, { size: 16 }),
                      ],
                  })
                : null),
        P = null != L && 0 === p.length ? [L] : p,
        D = P.length > 0,
        w = P.length >= 2,
        [k, U] = s.useState(!D),
        G = r4.Ay.getName(o?.guild_id, o?.id, c),
        F = (0, iC.Ay)(o, !0),
        H =
            null != o && E
                ? z.intl.formatToPlainString(z.t["8lzR/R"], { channel: F })
                : z.intl.formatToPlainString(z.t["4c+CAx"], { channel: `@${G}` }),
        B = E ? z.intl.string(z.t.Z2CUgn) : z.intl.string(z.t.XLGiTG);
    async function V(e) {
        let n,
            { emoji: t } = e;
        if (null != t) {
            if (
                (et.default.track(eo.HAw.CONTENT_POPOUT_EMOJI_CLICKED, {
                    surface_type: dL.UG.GUILD_MEMBER_LIST,
                    channel_id: o?.id,
                    guild_id: o?.guild_id,
                }),
                (0, iI.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP),
                T(!0),
                N(!1),
                E)
            )
                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"), (n = o));
            else {
                let e = await d1.default.getOrEnsurePrivateChannel(c.id);
                n = ek.A.getChannel(e) ?? null;
            }
            return (
                d()(null != n, "Send channel must be defined"),
                W({
                    reply: `:${t.name}:`,
                    sendToChannel: n,
                    onComplete: (e, n) => {
                        (N(!0),
                            setTimeout(() => {
                                (T(!1), u(e, n));
                            }, 600));
                    },
                    interactionType: dL.PA.REACTION_EMOJI_REACT_SENT,
                    requiresChannelReadiness: !1,
                })
            );
        }
    }
    async function W(e) {
        let { reply: n, sendToChannel: t, onComplete: i, interactionType: l, requiresChannelReadiness: s } = e;
        (y?.focus(),
            await (0, cC.d)({
                channel: t,
                content: n,
                entry: h,
                whenReady: s,
                doNotNotifyOnError: !1,
                location: cO.Hx.CONTENT_INVENTORY_MEMBERLIST,
            }),
            i?.(l, t));
    }
    let Y = g ?? R ?? M;
    function X() {
        (C((e) => !e), k && y?.focus());
    }
    function q(e) {
        (U(e), e && y?.focus());
    }
    return (0, l.jsxs)("div", {
        style: { pointerEvents: S ? "none" : "all" },
        children: [
            (0, l.jsx)(cL, { sent: v, shown: S, className: cM.Jt }),
            Y ??
                (0, l.jsx)(cT, {
                    children: (0, l.jsxs)("div", {
                        className: cM.T7,
                        children: [
                            (0, l.jsx)(cF, { channel: o, onClickSuggestion: V }),
                            (0, l.jsx)(d4, { onSelectEmoji: V }),
                        ],
                    }),
                }),
            (0, l.jsxs)("div", {
                className: k ? cM.P2 : cM.VE,
                children: [
                    (0, l.jsx)(d9, {
                        placeholder: H,
                        onEnter: async function (e) {
                            let n;
                            if (((0, iI.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP), E))
                                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"),
                                    (n = o));
                            else {
                                let e = await d1.default.openPrivateChannel({ recipientIds: c.id }),
                                    t = ek.A.getChannel(e);
                                (d()(null != t, "DM channel must be defined"), (n = t));
                            }
                            let t =
                                n.type === eo.rbe.DM
                                    ? dL.PA.DM_REACTION_MESSAGE_SENT
                                    : dL.PA.CHANNEL_REACTION_MESSAGE_SENT;
                            return W({
                                reply: e,
                                sendToChannel: n,
                                interactionType: t,
                                onComplete: u,
                                requiresChannelReadiness: !0,
                            });
                        },
                        setEditorRef: (e) => b(e),
                        channel: E ? o : void 0,
                        showEmojiButton: null != Y,
                        className: cM.N8,
                        autoFocus: !1,
                        renderAttachButton: j
                            ? () =>
                                  (0, l.jsx)(eT.m, {
                                      text: B,
                                      children: (0, l.jsx)(tZ.D, {
                                          className: cM.wD,
                                          onClick: X,
                                          children: E
                                              ? (0, l.jsx)(dq.TextIcon, { size: "custom", width: 20, height: 20 })
                                              : (0, l.jsx)(d$.AtIcon, { size: "custom", width: 20, height: 20 }),
                                      }),
                                  })
                            : void 0,
                    }),
                    D &&
                        (0, l.jsx)(tZ.D, {
                            onClick: () => q(!1),
                            className: cM.i3,
                            children: (0, l.jsx)(nB.XSmallIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: dY.A.colors.ICON_STRONG,
                            }),
                        }),
                ],
            }),
            !1 === k &&
                (0, l.jsxs)("div", {
                    className: cM.fh,
                    children: [
                        !w &&
                            (0, l.jsx)(
                                f.$,
                                {
                                    fullWidth: !0,
                                    variant: "secondary",
                                    onClick: () => q(!0),
                                    size: "md",
                                    text: z.intl.string(z.t.OAJQlP),
                                },
                                "toggleMessageMode",
                            ),
                        P,
                    ],
                }),
        ],
    });
}
let cF = (e) => {
    let { channel: n, onClickSuggestion: t } = e,
        [i, r] = s.useState(!1);
    s.useEffect(() => {
        r(!0);
    }, []);
    let a = !!O.Ay.keyboardModeEnabled && !i,
        o = (0, ce.Fj)(n?.guild_id)
            .slice(0, 5)
            .map((e) =>
                null == e.id
                    ? { emoji: e, url: e.url }
                    : { emoji: e, url: (0, nO._O)({ id: e.id, animated: e.animated, size: 58 }) },
            );
    return (0, l.jsx)(l.Fragment, {
        children: o.map((e) => {
            let { emoji: n, url: s } = e;
            return null != s
                ? (0, l.jsx)(
                      "div",
                      {
                          children: (0, l.jsx)(eT.m, {
                              asContainer: !0,
                              text: z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              position: "top",
                              "aria-label": z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              shouldShow: !a && void 0,
                              children: (0, l.jsx)(cA, {
                                  emoji: n,
                                  isDisabled: !i,
                                  onClick: () => t({ emoji: n }),
                                  className: cM.Zg,
                              }),
                          }),
                      },
                      n.name,
                  )
                : null;
        }),
    });
};
function cH(e) {
    let { channel: n, userDescription: t, entry: i, disableGameProfileLinks: s, onUserPopoutClosed: r } = e,
        o = n?.guild_id,
        { displayParticipants: d, participant1: c, participant2: u, numOtherParticipants: h } = (0, cb.A)(i, 3),
        m = (0, A.bG)([ee.default], () => ee.default.getUser(i.author_id)),
        { streamPreviewUrl: p } = (0, cj.A)(i),
        g = [c, u];
    return (0, l.jsxs)("div", {
        className: cM.MH,
        children: [
            (0, l.jsxs)("div", {
                className: cM.WP,
                children: [
                    (0, l.jsx)(dz.A, {
                        maxUsers: 3,
                        users: d,
                        guildId: o,
                        size: dK._3.SIZE_24,
                        hideOverflowCount: !0,
                        disableUsernameTooltip: !0,
                        onUserPopoutRequestClose: r,
                    }),
                    (0, l.jsx)(dQ.h, { size: 8, horizontal: !0 }),
                    (0, l.jsx)(R.D, {
                        variant: "heading-xs/medium",
                        className: a()(cM.Xn, cM.zA),
                        children: z.intl.format(t, {
                            user0: r4.Ay.getName(o, n?.id, g[0]),
                            user1: r4.Ay.getName(o, n?.id, g[1]),
                            countOthers: h,
                            countOthersHook: (e, n) =>
                                (0, l.jsx)(
                                    _.E,
                                    { variant: "body-sm/medium", className: a()(cM.Mj, cM.nk), children: e },
                                    n,
                                ),
                            name0Hook: (e, t) =>
                                (0, l.jsx)(
                                    cI.A,
                                    {
                                        textClassName: a()(cM.Mj, cM.nk),
                                        text: e,
                                        user: g[0],
                                        channel: n,
                                        onPopoutClosed: r,
                                        enableDisplayNameStyles: !0,
                                    },
                                    t,
                                ),
                            name1Hook: (e, t) =>
                                (0, l.jsx)(
                                    cI.A,
                                    {
                                        textClassName: a()(cM.Mj, cM.nk),
                                        text: e,
                                        user: g[1],
                                        channel: n,
                                        onPopoutClosed: r,
                                        enableDisplayNameStyles: !0,
                                    },
                                    t,
                                ),
                        }),
                    }),
                ],
            }),
            null != p && (0, l.jsx)(d5.Ay, { size: d5.Ay.Sizes.SMALL }),
            null != m && (0, l.jsx)(cv.A, { user: m, channel: n, guildId: o, entry: i, disableGameProfileLinks: s }),
        ],
    });
}
function cB(e) {
    let { children: n, onClick: t } = e;
    return null == t ? n : (0, l.jsx)(tZ.D, { className: cM.Zw, onClick: t, children: n });
}
function cV(e) {
    let {
            title: n,
            subtitle: t,
            badges: i,
            children: r,
            onClickThumbnail: o,
            onClickTitle: d,
            onClickSubtitle: c,
            headerIcons: u,
            disableGameProfileLinks: h = !1,
            showCoverImage: m = !0,
            onUserPopoutClosed: p,
            trackRankingItemInteraction: g,
            ...f
        } = e,
        { entry: x } = f,
        I = (0, cx.zD)(x),
        E = I ? x.extra?.application_id : void 0,
        C = (0, cr.W)();
    null != C && (E = C);
    let y = (0, ct.A)(
            {
                location: "ContentPopout",
                applicationId: h ? void 0 : E,
                source: cn.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: x.author_id,
            },
            { onOpened: () => g?.(dL.PA.OPENED_GAME_PROFILE) },
        ),
        { largeImage: b, smallImage: j } = (0, cf.nO)({
            entry: x,
            showCoverImage: m,
            trackingSource: "memberlist_content_popout",
        }),
        S = (0, A.bG)([cs.A], () => cs.A.getDetectableIdsToApplicationIds()),
        T = I ? y : void 0,
        v = s.useContext(cD);
    return (0, l.jsxs)("div", {
        className: cM.au,
        children: [
            (0, l.jsx)(cH, { disableGameProfileLinks: h, ...f, onUserPopoutClosed: p }),
            (0, l.jsxs)(ck, {
                backgroundImgSrc: b?.src,
                children: [
                    (0, l.jsxs)("div", {
                        className: cM.CG,
                        children: [
                            (0, l.jsx)("div", {
                                className: cM.Fb,
                                children: (0, l.jsx)(cE.d, {
                                    image: b,
                                    smallImage: j,
                                    aspectRatio: m ? "none" : void 0,
                                    onClick: o ?? T,
                                    size: cE.w.SIZE_72,
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: cM.iC,
                                children: [
                                    (0, l.jsx)(cB, {
                                        onClick: d ?? T,
                                        children: (0, l.jsx)(R.D, {
                                            id: v,
                                            variant: "heading-sm/medium",
                                            className: a()(cM.$2, { [cM.bC]: null != u }),
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cB, {
                                              onClick: c ?? T,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cM.LG,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(dQ.h, { size: 8 }),
                                    i,
                                ],
                            }),
                            (0, l.jsx)("div", { className: cM.hO, children: u }),
                        ],
                    }),
                    r,
                ],
            }),
            null != E && null != S[E]
                ? (0, l.jsx)(cP, {
                      className: cM.zu,
                      applicationId: E,
                      userIds: [x.author_id],
                      location: "content_popout",
                      guildId: f.channel?.guild_id,
                      channelId: f.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: oL.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
function cW(e) {
    let {
            title: n,
            subtitle: t,
            badges: i,
            children: r,
            stream: a,
            onClickThumbnail: o,
            onClickTitle: d,
            onClickSubtitle: c,
            onUserPopoutClosed: u,
            trackRankingItemInteraction: h,
            ...m
        } = e,
        { actionString: p, canWatch: g } = (0, ci.K)(a),
        { entry: f } = m,
        x = (0, cx.zD)(f),
        I = x ? f.extra?.application_id : void 0,
        E = (0, cr.W)();
    null != E && (I = E);
    let C = (0, ct.A)(
            {
                location: "ContentPopout",
                applicationId: I,
                source: cn.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: f.author_id,
            },
            { onOpened: () => h?.(dL.PA.OPENED_GAME_PROFILE) },
        ),
        y = x ? C : void 0,
        { activity: b, activityApplication: j, fallbackApplication: S } = (0, cy.A)(f),
        { largeImage: T, smallImage: v } = (0, cf.D8)(b, j ?? S),
        { largeImage: N } = (0, cf.nO)({ entry: f, trackingSource: "memberlist_streaming_content_popout" }),
        L = (0, A.bG)([cs.A], () => cs.A.getDetectableIdsToApplicationIds()),
        O = s.useContext(cD);
    return (0, l.jsxs)("div", {
        className: cM.au,
        children: [
            (0, l.jsx)(cH, { ...m, onUserPopoutClosed: u }),
            (0, l.jsxs)(ck, {
                backgroundImgSrc: N?.src,
                className: cM.uR,
                children: [
                    (0, l.jsx)(cB, {
                        onClick: g
                            ? () => {
                                  (lZ.default.selectVoiceChannel(a.channelId), (0, d2.Nl)(a));
                              }
                            : void 0,
                        children: (0, l.jsxs)("div", {
                            className: cM.nh,
                            children: [
                                (0, l.jsx)(cl.A, { className: cM.j7, stream: a }),
                                g &&
                                    (0, l.jsx)("div", {
                                        className: cM.NE,
                                        children: (0, l.jsx)(_.E, {
                                            variant: "body-md/normal",
                                            color: "text-overlay-light",
                                            children: p,
                                        }),
                                    }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: cM.$6,
                        children: [
                            null != T &&
                                (0, l.jsx)("div", {
                                    className: cM.Fb,
                                    children: (0, l.jsx)(cE.d, {
                                        image: T,
                                        smallImage: v,
                                        onClick: o ?? y,
                                        size: cE.w.SIZE_72,
                                    }),
                                }),
                            (0, l.jsxs)("div", {
                                className: cM.gv,
                                children: [
                                    (0, l.jsx)(cB, {
                                        onClick: d ?? y,
                                        children: (0, l.jsx)(R.D, {
                                            id: O,
                                            variant: "heading-sm/semibold",
                                            className: cM.nk,
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cB, {
                                              onClick: c ?? y,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cM.zA,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(dQ.h, { size: 8 }),
                                    i,
                                ],
                            }),
                        ],
                    }),
                    r,
                ],
            }),
            null != I && null != L[I]
                ? (0, l.jsx)(cP, {
                      className: cM.zu,
                      applicationId: I,
                      userIds: [f.author_id],
                      location: "content_popout",
                      guildId: m.channel?.guild_id,
                      channelId: m.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: oL.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
var cY = t(299846);
let cz = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: s, disableActivityProfileLinks: r } = e,
        { user: a, details: o, activity: d, embeddedActivity: c } = (0, cY.u)(t);
    function u() {
        (0, dB.hg)(t.extra.application_id);
    }
    let { data: h } = (0, nr.YY)(t.extra.application_id),
        A = (0, dF.Ay)({ application: h, analyticsLocations: [M.A.MEMBER_LIST_ACTIVITY_CONTENT_POPOUT] });
    if (null == a) return null;
    let m = (0, l.jsx)(dW.iT, { location: dW.N5.POPOUT, entry: t }),
        p = (0, l.jsx)(cV, {
            channel: n,
            userDescription: (0, dV.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
            title: t.extra.activity_name,
            subtitle: o,
            badges: m,
            entry: t,
            showCoverImage: !1,
            onClickTitle: r ? void 0 : u,
            onClickSubtitle: r ? void 0 : u,
            onClickThumbnail: r ? void 0 : u,
        }),
        g = (0, dU.A)(d, eo.jUm.JOIN) || (0, dG.A)(d),
        x = g
            ? (0, l.jsx)(dH.A, {
                  embeddedActivity: c,
                  activity: d,
                  user: a,
                  variant: "primary",
                  size: "md",
                  icon: dD.DoorEnterIcon,
              })
            : null,
        I =
            null == A
                ? null
                : (0, l.jsx)(f.$, {
                      variant: "primary",
                      size: "md",
                      fullWidth: !0,
                      onClick: A,
                      text: z.intl.string(z.t["jaYS/h"]),
                      icon: dw.CloudIcon,
                  }),
        E =
            null != I || r
                ? null
                : (0, l.jsx)(f.$, {
                      variant: "primary",
                      size: "md",
                      fullWidth: !0,
                      onClick: u,
                      text: z.intl.string(z.t.GDWYR8),
                      icon: dk.AppsIcon,
                  }),
        C = [I, g && !r ? x : E].filter(s1.Vq);
    return (0, l.jsxs)(cw, {
        children: [
            p,
            (0, l.jsx)(cU, {
                children: (0, l.jsx)(cG, {
                    onReaction: i,
                    onVoiceChannelPreview: s,
                    user: a,
                    channel: n,
                    entry: t,
                    buttons: C,
                }),
            }),
        ],
    });
};
var cX = t(322789),
    cq = t(808380),
    c$ = t(687966),
    cK = t(39623),
    cQ = t(960076),
    cZ = t(73963),
    cJ = t(404598),
    c0 = t(139286);
function c1(e) {
    let { application: n, analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(t),
        s = (0, dF.Ay)({ application: n, analyticsLocations: i });
    return (
        (0, c0.A)({
            name: cJ.ImpressionNames.CLOUD_PLAY_CTA,
            type: cJ.ImpressionTypes.VIEW,
            properties: { location_stack: i },
        }),
        (0, l.jsx)(
            f.$,
            {
                variant: "primary",
                size: "md",
                icon: dw.CloudIcon,
                text: z.intl.string(z.t["jaYS/h"]),
                onClick: function () {
                    s?.();
                },
                fullWidth: !0,
            },
            "cloud-play",
        )
    );
}
var c2 = t(607781),
    c3 = t(648246),
    c6 = t(308335),
    c7 = t(790381),
    c8 = t(266080),
    c9 = t(522978),
    c4 = t(417869);
function c5(e) {
    let n = (0, A.bG)([c4.A], () => c4.A.getAccounts().some((n) => n.type === e)),
        t = s.useCallback(() => {
            if (null == e) return null;
            (0, c9.A)({ platformType: e, location: "Member List Content Popout" });
        }, [e]);
    if (null != e) return n ? void 0 : t;
}
var ue = t(18282);
let un = [...cX.n, dW.Yq],
    ut = {
        [cq.Y.DESKTOP]: null,
        [cq.Y.LINUX]: null,
        [cq.Y.MACOS]: null,
        [cq.Y.ROBLOX]: null,
        [cq.Y.NINTENDO]: null,
        [cq.Y.IOS]: null,
        [cq.Y.ANDROID]: null,
        [cq.Y.XBOX]: c8.A,
        [cq.Y.PLAYSTATION]: c7.A,
    },
    ui = function (e) {
        let {
                channel: n,
                entry: t,
                disableGameProfileLinks: i,
                onReaction: s,
                onVoiceChannelPreview: r,
                onUserPopoutClosed: a,
                trackRankingItemInteraction: o,
            } = e,
            { user: d, details: c, appName: u, activity: h, embeddedActivity: A } = (0, cY.u)(t),
            { streamPreviewUrl: m, stream: p } = (0, cj.A)(t),
            g = t.extra.platform,
            f = t.extra.application_id,
            x = null != g ? ut[g] : null,
            I = c5(g === cq.Y.XBOX ? eo.fg2.XBOX : g === cq.Y.PLAYSTATION ? eo.fg2.PLAYSTATION : void 0),
            { data: E } = (0, nr.YY)(f),
            C = (0, cZ.A)(f),
            { analyticsLocations: y } = (0, P.Ay)(M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT),
            b = (0, dF.JC)(E),
            j = (0, c6.o)(h?.application_id ?? A?.applicationId ?? E?.id);
        if (null == d) return null;
        let _ = (0, l.jsx)(dW.mG, {
                location: null == m ? dW.N5.POPOUT : dW.N5.STREAMING_POPOUT,
                children: un.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
            }),
            S =
                null == p
                    ? (0, l.jsx)(cV, {
                          channel: n,
                          headerIcons:
                              null == x
                                  ? null
                                  : (0, l.jsx)(ue.A, { onClick: I, Icon: x, "aria-label": z.intl.string(z.t.YR4cHH) }),
                          userDescription: (0, dV.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
                          title: u,
                          subtitle: c,
                          badges: _,
                          entry: t,
                          disableGameProfileLinks: i,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(c2.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      })
                    : (0, l.jsx)(cW, {
                          channel: n,
                          title: t.extra.game_name,
                          subtitle: c,
                          badges: _,
                          userDescription: z.t["6oWFUN"],
                          entry: t,
                          stream: p,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(c2.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      }),
            T =
                !j && b
                    ? (0, l.jsx)(
                          c1,
                          { application: E, analyticsLocation: M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT },
                          "cloud-play",
                      )
                    : null,
            v = [
                null == T && ((0, dU.A)(h, eo.jUm.JOIN) || (0, dG.A)(h))
                    ? (0, l.jsx)(
                          dH.A,
                          { activity: h, user: d, variant: "primary", size: "md", icon: c$.GameControllerIcon },
                          "join",
                      )
                    : null,
                (0, cQ.A)(h)
                    ? (0, l.jsx)(c3.A, { activity: h, size: "md", variant: "primary", icon: cK.EyeIcon }, "watch")
                    : null,
                T,
            ].filter(s1.Vq);
        return (0, l.jsxs)(cw, {
            children: [
                S,
                (0, l.jsx)(cU, {
                    children: (0, l.jsx)(cG, {
                        onReaction: s,
                        onVoiceChannelPreview: r,
                        user: d,
                        channel: n,
                        entry: t,
                        buttons: v,
                    }),
                }),
            ],
        });
    },
    ul = (0, t(196765).v)((e) => ({ activeEntryId: null, setActiveEntryId: (n) => e({ activeEntryId: n }) }));
function us(e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e,
        { data: r } = (0, nr.YY)(n.extra.application_id),
        { analyticsLocations: a } = (0, P.Ay)(M.A.CLOUD_PLAY_POPOVER),
        o = (0, dF.Ay)({ application: r, analyticsLocations: a }),
        d = (0, iI.HX)(m.M.CLOUD_PLAY_NEW_BADGE),
        c = null != o && !d && t,
        { activeEntryId: u, setActiveEntryId: h } = ul(),
        A = u === n.id,
        p = c && A ? [m.M.CLOUD_PLAY_POPOVER] : [],
        [g, f] = (0, aY.kn)(p),
        x = g === m.M.CLOUD_PLAY_POPOVER;
    (s.useEffect(() => {
        c && null === u && h(n.id);
    }, [u, c, n.id, h]),
        s.useEffect(
            () => () => {
                x && (f(st.i.USER_DISMISS), h(null));
            },
            [x, f, h],
        ));
    let [I, E] = s.useState(!1);
    return (
        x && !I && E(!0),
        (0, c0.A)(
            {
                name: cJ.ImpressionNames.CLOUD_PLAY_CTA,
                type: cJ.ImpressionTypes.VIEW,
                properties: { location_stack: a },
            },
            { disableTrack: !I },
            [I],
        ),
        (0, l.jsx)(lq.A, {
            title: z.intl.string(z.t["+WNDtV"]),
            body: z.intl.string(z.t["5QKxGI"]),
            targetElementRef: i,
            shouldShow: x,
            position: "left",
            caretConfig: { align: "center" },
            gradientColor: "pink",
            graphic: {
                type: "image",
                src: "https://cdn.discordapp.com/assets/content/5915cd247ac6483ec4affbfd6004c9f0379475a4de474e3d2021fc013022a823.svg",
            },
            actions: [
                {
                    icon: dw.CloudIcon,
                    text: z.intl.string(z.t["jaYS/h"]),
                    onClick: function () {
                        o?.();
                    },
                },
            ],
            onRequestClose: function () {
                (f(st.i.USER_DISMISS), h(null));
            },
        })
    );
}
let ur = function (e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e;
    return (0, l.jsx)(us, { entry: n, targetElementRef: i, isFirstApplicationOccurrence: t });
};
var ua = t(363670),
    uo = t(205327),
    ud = t(52133),
    uc = t(835723),
    uu = t(172710),
    uh = t(655116),
    uA = t(763758),
    um = t(286617),
    up = t(533207),
    ug = t(121090),
    uf = t(261020),
    ux = t(693879),
    uI = t(809854),
    uE = t(272984),
    uC = t(170699);
function uy(e) {
    let { activity: n } = e,
        t = n.timestamps,
        { now: i } = (0, uI.e)(),
        { durationTimestamp: r, seekBarStyles: a } = s.useMemo(() => {
            let { start: e, end: t } = n.timestamps ?? {};
            if (null == e || null == t) return {};
            let l = Math.min(t, i),
                s = t - e,
                r = Math.floor((Math.max(l - e, 0) / s) * 100);
            return { seekBarStyles: { width: `${r}%` }, durationTimestamp: (0, dV.W6)({ start: 0 }, s) };
        }, [n, i]);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              className: uC.lu,
              children: [
                  (0, l.jsx)(ux.z, { entry: t }),
                  (0, l.jsx)("div", { className: uC.Lt, children: (0, l.jsx)("div", { className: uC.Vp, style: a }) }),
                  (0, l.jsx)(_.E, {
                      className: uC.vE,
                      variant: "body-xs/normal",
                      tabularNumbers: !0,
                      color: void 0,
                      children: r,
                  }),
              ],
          });
}
function ub(e) {
    let n,
        t,
        i,
        s,
        { channel: r, entry: a, closePopout: o, onReaction: d, onVoiceChannelPreview: c } = e,
        { activity: u, currentEntry: h, artist: m, title: p, user: g, isPodcast: x } = (0, ua.u7)(a),
        I = c5(eo.fg2.SPOTIFY),
        E = (0, A.bG)(
            [uh.A, sB.default],
            () => (u?.type === de.$.LISTENING && null != g ? (0, um.A)(uh.A, sB.default, g, u) : void 0),
            [u, g],
            ud.A,
        );
    if (null == u || null == h) return null;
    let C = m,
        y = [];
    if (h.media.provider === uo.X.SPOTIFY) {
        let { external_id: e, external_parent_id: r } = h.media;
        ((t = x ? () => (0, uf.n)(uE.M0.EPISODE, e) : () => (0, uu.Mp)(u)),
            x ? "" !== r && (i = s = () => (0, uf.n)(uE.M0.SHOW, r)) : (s = () => (0, uu.QX)(u, g.id)),
            (n = () => {
                null != I ? I() : t?.();
            }),
            x ||
                (C = (0, l.jsx)(uA.A, {
                    artists: m,
                    canOpen: null != u.sync_id,
                    linkClassName: cM.zA,
                    onOpenSpotifyArtist: function (e) {
                        null != u && null != g && (0, uu.mN)(u, g.id, e);
                    },
                })),
            E?.syncDisabled === !1 &&
                y.push(
                    (0, l.jsx)(
                        f.$,
                        {
                            variant: "primary",
                            size: "md",
                            fullWidth: !0,
                            text: z.intl.string(z.t.eU3inB),
                            icon: uc.UserPlayIcon,
                            onClick: function () {
                                null != E && ((0, up.A)(E, uE.Qp.USER_ACTIVITY_SYNC), o());
                            },
                        },
                        "listen-along",
                    ),
                ));
    }
    let b = (0, l.jsx)(cV, {
        onClickThumbnail: s,
        channel: r,
        entry: a,
        headerIcons:
            h.media.provider === uo.X.SPOTIFY
                ? (0, l.jsx)(ue.A, { onClick: n, "aria-label": z.intl.string(z.t.rRffNz), Icon: ug.A })
                : null,
        userDescription: (0, dV.JM)(a) ? z.t.Tzx5D2 : z.t.CcVI1T,
        title: p,
        onClickTitle: t,
        subtitle: C,
        onClickSubtitle: i,
        badges: null,
        children: u.timestamps?.start != null && (0, l.jsx)(uy, { activity: u }),
    });
    return (0, l.jsxs)(cw, {
        children: [
            b,
            (0, l.jsx)(cU, {
                children: (0, l.jsx)(cG, {
                    onReaction: d,
                    onVoiceChannelPreview: c,
                    user: g,
                    channel: r,
                    entry: a,
                    buttons: y,
                }),
            }),
        ],
    });
}
var uj = t(903134),
    u_ = t(56121),
    uS = t(263577),
    uT = t(868065),
    uv = t(804779);
let uN = [dW.Y8],
    uR = [u_.j.WEEK],
    uL = s.memo(function (e) {
        let { entry: n, channel: t, selected: i } = e,
            { largeImage: s } = (0, cf.nO)({ entry: n, trackingSource: "memberlist_top_artist_content_row" }),
            r = (0, dV.TQ)(n);
        return null != r && (0, s1.S1)(r, uR)
            ? (0, l.jsxs)(uT.Zp, {
                  selected: i,
                  children: [
                      (0, l.jsxs)(uT.UA, {
                          children: [
                              (0, l.jsx)(uT.Hp, { entry: n, channelId: t.id, guildId: t.guild_id }),
                              (0, l.jsx)(uT.ZB, { children: n.extra.artist.name }),
                              (0, l.jsx)(dW.mG, {
                                  location: dW.N5.CARD,
                                  children: uN.map((e, t) => (0, l.jsx)(e, { entry: n }, t)),
                              }),
                          ],
                      }),
                      (0, l.jsx)(uS.V, { src: s?.src, size: 48, className: uv.xn }),
                  ],
              })
            : null;
    });
var uO = t(210528);
let uM = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: s } = e,
        { parent_title: r, provider: a } = t.extra.media,
        o = t.extra.artist.name,
        d = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        c = (0, dV.TQ)(t),
        u = c5(eo.fg2.SPOTIFY);
    if (null == d || !(0, s1.S1)(c, uR)) return null;
    function h() {
        let e = uE.M0.ALBUM,
            n = uO.A.isProtocolRegistered()
                ? uE.RQ.PLAYER_OPEN(e, t.extra.media.external_parent_id)
                : uE.RQ.WEB_OPEN(e, t.extra.media.external_parent_id);
        window.open(n);
    }
    return (0, l.jsxs)(cw, {
        children: [
            (0, l.jsx)(cV, {
                onClickTitle: h,
                onClickSubtitle: function () {
                    let e = uE.M0.ARTIST,
                        n = uO.A.isProtocolRegistered()
                            ? uE.RQ.PLAYER_OPEN(e, t.extra.artist.external_id)
                            : uE.RQ.WEB_OPEN(e, t.extra.artist.external_id);
                    window.open(n);
                },
                onClickThumbnail: h,
                channel: n,
                entry: t,
                headerIcons:
                    a === uo.X.SPOTIFY
                        ? (0, l.jsx)(ue.A, { onClick: u, Icon: ug.A, "aria-label": z.intl.string(z.t["0ZB/XE"]) })
                        : null,
                userDescription: z.t.CcVI1T,
                title: r,
                subtitle: o,
                badges: (0, l.jsx)(dW.mG, {
                    location: dW.N5.POPOUT,
                    children: uN.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
            }),
            (0, l.jsx)(cU, {
                children: (0, l.jsx)(cG, { onReaction: i, onVoiceChannelPreview: s, user: d, channel: n, entry: t }),
            }),
        ],
    });
};
var uP = t(977001);
let uD = function (e) {
    let { channel: n, entry: t, disableGameProfileLinks: i, onReaction: s, onVoiceChannelPreview: r } = e,
        { user: a, details: o, appName: d } = (0, cY.u)(t),
        c = (0, dV.ty)(t),
        u = (0, dV.TQ)(t);
    if (null == a || null == c || null == u || !(0, uP._E)(u)) return null;
    let h = null != t.extra.platform ? ut[t.extra.platform] : null;
    return (0, l.jsxs)(cw, {
        children: [
            (0, l.jsx)(cV, {
                channel: n,
                headerIcons: null == h ? null : (0, l.jsx)(ue.A, { Icon: h, "aria-label": z.intl.string(z.t.YR4cHH) }),
                entry: t,
                userDescription: z.t.rPqqts,
                title: d,
                subtitle: o,
                badges: (0, l.jsx)(dW.mG, {
                    location: dW.N5.POPOUT,
                    children: uP.ac.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
                disableGameProfileLinks: i,
            }),
            (0, l.jsx)(cU, {
                children: (0, l.jsx)(cG, { onReaction: s, onVoiceChannelPreview: r, user: a, channel: n, entry: t }),
            }),
        ],
    });
};
var uw = t(514243),
    uk = t(347306),
    uU = t(421682);
let uG = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: s } = e,
        r = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        a = c5(eo.fg2.CRUNCHYROLL);
    function o() {
        if (null == t.extra.url) return;
        let e = rD.A.safeParseWithQuery(t.extra.url);
        null != e && null != e.protocol && null != e.hostname && (0, uU.h)({ href: rD.A.format(e), trusted: !1 });
    }
    return null == r
        ? null
        : (0, l.jsxs)(cw, {
              children: [
                  (0, l.jsx)(cV, {
                      channel: n,
                      entry: t,
                      userDescription: (0, dV.JM)(t) ? z.t["LH+Z3y"] : z.t.YuKgml,
                      title: t.extra.media_title,
                      subtitle: t.extra.media_subtitle,
                      headerIcons: (0, l.jsx)(ue.A, {
                          onClick: a,
                          Icon: uk.CrunchyrollNeutralIcon,
                          "aria-label": z.intl.string(z.t.jdJYXw),
                      }),
                      badges: (0, l.jsx)(dW.mG, {
                          location: dW.N5.POPOUT,
                          children: uw.R.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                      }),
                      onClickTitle: o,
                      onClickThumbnail: o,
                  }),
                  (0, l.jsx)(cU, {
                      children: (0, l.jsx)(cG, {
                          onReaction: i,
                          onVoiceChannelPreview: s,
                          user: r,
                          channel: n,
                          entry: t,
                      }),
                  }),
              ],
          });
};
function uF(e) {
    return e?.type === dR.S9.CONTENT_INVENTORY
        ? e.entry.content_type === di.ContentInventoryEntryType.PLAYED_GAME && null != e.entry.applicationWidgetPreview
            ? 104
            : 72
        : 0;
}
function uH(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case di.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(cX.A, { ...t, entry: n });
        case di.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uw.A, { ...t, entry: n });
        case di.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uP.Ay, { ...t, entry: n });
        case di.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uL, { ...t, entry: n });
        case di.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(ua.Ay, { ...t, entry: n });
        case di.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(dP.A, { ...t, entry: n });
        default:
            return null;
    }
}
function uB(e) {
    let { entry: n, targetElementRef: t, ...i } = e;
    return n.content_type === di.ContentInventoryEntryType.PLAYED_GAME
        ? (0, l.jsx)(ur, {
              entry: n,
              targetElementRef: t,
              isFirstApplicationOccurrence: i.isFirstApplicationOccurrence ?? !1,
          })
        : null;
}
function uV(e) {
    let { closePopout: n, ...t } = e;
    return (0, l.jsx)(uW, {
        onReaction: (e, i) => {
            (t.trackRankingItemInteraction(e, { destinationChannelId: i.id, destinationGuildId: i.guild_id }), n());
        },
        closePopout: n,
        onVoiceChannelPreview: (e) => {
            t.trackRankingItemInteraction(dL.PA.VOICE_CHANNEL_PREVIEWED, {
                destinationChannelId: e.id,
                destinationGuildId: e.guild_id,
            });
        },
        ...t,
    });
}
function uW(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case di.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(ui, { ...t, entry: n });
        case di.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uG, { ...t, entry: n });
        case di.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uD, { ...t, entry: n });
        case di.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uM, { ...t, entry: n });
        case di.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(ub, { ...t, entry: n });
        case di.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(cz, { ...t, entry: n });
        default:
            return null;
    }
}
let uY = s.memo(function (e) {
    let { index: n, ref: i, ...r } = e,
        a = s.useRef(null),
        [o, d] = s.useState("default"),
        [c, h] = s.useState(!1),
        m = (0, y.rm)(`${n}`),
        p = ee.default.getCurrentUser()?.isStaff(),
        { isRich: g, appName: f } = (0, cY.u)(r.entry);
    !(function (e) {
        let { markAsVisible: n } = s.useContext(dm);
        s.useEffect(() => n(e), [n, e]);
    })(r.entry.id);
    let x = s.useMemo(
            () => ({
                entry: r.entry,
                channelId: r.channel.id,
                guildId: r.channel.guild_id,
                requestId: r.requestId,
                richPresenceName: g ? f : void 0,
            }),
            [f, r.channel.guild_id, r.channel.id, r.entry, r.requestId, g],
        ),
        I = s.useRef(!1),
        [E, b] = s.useState(!1),
        [j, _] = s.useState(!1),
        S = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled);
    (s.useEffect(() => {
        E && S && _(!0);
    }, [E, S]),
        s.useLayoutEffect(() => {
            null != a.current && h(!0);
        }, []));
    let T = s.useCallback(
            (e) => {
                p &&
                    (0, C.L3)(e, async () => {
                        let { default: e } = await t.e(789346).then(t.bind(t, 949881));
                        return () => (0, l.jsx)(e, { entry: r.entry, requestId: r.requestId });
                    });
            },
            [r, p],
        ),
        v = s.useCallback(() => {
            d(String(Date.now()));
        }, []),
        N = s.useCallback(
            function (e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                dM(e, { ...x, ...n });
            },
            [x],
        ),
        R = s.useMemo(
            () =>
                u().throttle(
                    (e) => {
                        dM(dL.PA.CARD_POPOUT_OPEN, e);
                    },
                    2e3,
                    { leading: !0, trailing: !1 },
                ),
            [],
        ),
        L = s.useCallback(() => {
            ((I.current = !1),
                setTimeout(() => {
                    I.current || (b(!1), _(S));
                }, 100));
        }, [S]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            c && (0, l.jsx)(uB, { ...r, targetElementRef: a }),
            (0, l.jsx)("div", {
                ref: i,
                onMouseEnter: () => {
                    ((I.current = !0),
                        setTimeout(() => {
                            (I.current && b(!0), R(x));
                        }, 100));
                },
                onMouseLeave: L,
                children: (0, l.jsx)(tt.Y, {
                    targetElementRef: a,
                    renderPopout: (e) => {
                        let { closePopout: n } = e;
                        return (0, l.jsx)(uj.J.Provider, {
                            value: L,
                            children: (0, l.jsx)(uV, {
                                closePopout: n,
                                updatePopoutPosition: v,
                                trackRankingItemInteraction: N,
                                ...r,
                            }),
                        });
                    },
                    position: "left",
                    shouldShow: E,
                    positionKey: o,
                    onRequestOpen: () => R(x),
                    onRequestClose: () => {
                        j && L();
                    },
                    spacing: 8,
                    children: (e, n) => {
                        let { isShown: t } = n;
                        return (0, l.jsx)(tZ.D, {
                            ...e,
                            ...m,
                            role: "button",
                            innerRef: a,
                            focusProps: { offset: { top: 4, bottom: 4, left: 4, right: 4 } },
                            onClick: () => {
                                E || b(!0);
                            },
                            onContextMenu: T,
                            children: (0, l.jsx)(uH, {
                                ...r,
                                selected: t,
                                hovered: I.current,
                                trackRankingItemInteraction: N,
                            }),
                        });
                    },
                }),
            }),
        ],
    });
});
var uz = t(531685),
    uX = t(99066),
    uq = t(376261),
    u$ = t(574520),
    uK = t(99753),
    uQ = t(136722),
    uZ = t(949744);
let uJ = [],
    u0 = new Set(),
    u1 = new Set();
var u2 = t(214693);
let u3 = new Set([
    di.ContentInventoryEntryType.PLAYED_GAME,
    di.ContentInventoryEntryType.WATCHED_MEDIA,
    di.ContentInventoryEntryType.TOP_GAME,
    di.ContentInventoryEntryType.TOP_ARTIST,
    di.ContentInventoryEntryType.LISTENED_SESSION,
    di.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var u6 = t(498642);
let u7 = (0, aq.mj)({
    name: "2026-10-contextual-referrals-server-channel-member-list",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var u8 = t(293860);
let u9 = { cooldownDurationMs: 60 * sG.A.Millis.DAY };
function u4(e) {
    let { guildId: n } = e,
        t = (function (e) {
            let { isInTreatment: n } = {
                    isInTreatment: u7.useConfig({ location: "ContextualReferralServerChannelMemberListEmbed" })
                        .showEmbed,
                },
                { isBaseEligible: t } = sY(),
                i = (0, A.bG)([u6.A], () => u6.A.getMemberCount(e), [e]);
            return null != e && !!t && !!n && null != i && !(i >= 200);
        })(n);
    return (0, l.jsx)(l1.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: u9,
        groupName: st.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(sQ, {
                      className: u8.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST,
                      markAsDismissed: t,
                      title: z.intl.string(z.t.GCMMir),
                      body: z.intl.string(z.t["0gqEHu"]),
                  });
        },
    });
}
var u5 = t(728321),
    he = t(282006);
let hn = er.Ay.getEnableHardwareAcceleration(),
    ht = { origin: { x: 38, y: 11 }, targetWidth: 232, targetHeight: 40, offset: { x: 0, y: 0 } },
    hi = s.memo(function (e) {
        let {
                colorString: n,
                colorStrings: i,
                colorRoleName: r,
                colorRoleId: a,
                isOwner: o,
                nick: d,
                user: c,
                currentUser: u,
                activities: h,
                applicationStream: A,
                status: m,
                channel: p,
                guildId: g,
                isTyping: f,
                isMobileOnline: x,
                isVROnline: I,
                premiumSince: E,
                nameplate: y,
                ...b
            } = e,
            _ = s.useRef(null),
            [S, T] = s.useState(!1),
            v = null != E ? new Date(E) : null,
            { analyticsLocations: N } = (0, P.Ay)(),
            R = s.useCallback(
                (e) => {
                    (0, C.L3)(e, async () => {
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
                            n = se.A.isInChannel(eU.Ay.getVoiceChannelId(), c.id);
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                user: c,
                                guildId: g,
                                channel: p,
                                showMediaItems: n,
                                analyticsLocations: N,
                            });
                    });
                },
                [c, g, p, N],
            ),
            O = s.useCallback(() => {
                let e = `@${es.Ay.getUserTag(c, { decoration: "never" })}`,
                    n = `<@${c.id}>`;
                (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: p.id }),
                    ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: n }),
                    L.A.startTyping(p.id));
            }, [c, p.id]),
            M = s.useCallback(
                (e) => {
                    null != g &&
                        (e.stopPropagation(),
                        (0, k.K4)({
                            guildId: g,
                            location: { section: eo.JJy.MEMBER_LIST, object: eo.ZSU.BOOST_GEM_ICON },
                        }));
                },
                [g],
            );
        return (0, l.jsx)(q.A, {
            targetElementRef: _,
            user: c,
            guildId: g,
            channelId: p.id,
            roleId: a,
            position: j.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: O,
            shouldShow: S,
            onRequestClose: () => {
                T(!1);
            },
            children: (e) => {
                let { onClick: t, onMouseDown: s, ...a } = e;
                return (0, l.jsx)(ea.A, {
                    ref: _,
                    className: ec.Dc,
                    onContextMenu: R,
                    shouldAnimateStatus: hn,
                    user: c,
                    currentUser: u,
                    nick: d,
                    status: m,
                    activities: h,
                    applicationStream: A,
                    isOwner: o,
                    premiumSince: v,
                    colorString: n,
                    colorStrings: i,
                    colorRoleName: r,
                    isTyping: f,
                    channel: p,
                    guildId: g,
                    isMobile: x,
                    isVR: I,
                    onClickPremiumGuildIcon: M,
                    selected: S,
                    itemProps: b,
                    nameplate: y,
                    onClick: (e) => {
                        e.shiftKey ? O?.() : T((e) => !e);
                    },
                    onMouseDown: (e) => {
                        S ? e.stopPropagation() : s?.(e);
                    },
                    ...a,
                });
            },
        });
    }),
    hl = s.memo(function (e) {
        let { colorRoleId: n, ...t } = e,
            { channel: i, user: s, index: r } = e,
            a = (0, y.rm)(`${r}`),
            o = (0, A.bG)([J.A], () => J.A.isTyping(i.id, s.id)),
            d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            c = (0, A.bG)([V.A], () => (null != n ? V.A.getRole(i.guild_id, n)?.name : void 0), [i, n]),
            u = (0, D.r)({ user: s, guildId: i.guild_id });
        return (0, l.jsx)(hi, { ...t, ...a, isTyping: o, currentUser: d, colorRoleName: c, nameplate: u });
    });
function hs(e) {
    let { index: n } = e,
        t = (0, y.rm)(`${n}`);
    return (0, l.jsx)(ea.A, { itemProps: t });
}
class hr extends s.Component {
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
            r = t[n];
        if (r?.id === db) return (0, s.createElement)(dv, { ...r, key: `section-${n}` });
        if (0 === n) {
            let { key: e } = r;
            return (0, l.jsx)(
                u5.A,
                {
                    tutorialId: "whos-online",
                    position: "left",
                    inlineSpecs: ht,
                    children: (0, s.createElement)(he.Y, {
                        ...r,
                        key: `section-${e}`,
                        guildId: i.guild_id,
                        className: ec.lL,
                    }),
                },
                `section-${n}`,
            );
        }
        return (0, s.createElement)(he.Y, { ...r, key: `section-${n}`, guildId: i.guild_id, className: ec.lL });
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
            if (null != n && n.type === dR.S9.CONTENT_INVENTORY) {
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
            { channel: s } = this.props,
            r = this.getRowProps(e);
        if (null != r) {
            if (r.type === dR.S9.MEMBER && "user" in r) {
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
                    applicationStream: m,
                    premiumSince: p,
                } = r;
                return (0, l.jsx)(
                    hl,
                    {
                        colorString: e,
                        colorStrings: n,
                        colorRoleId: t,
                        user: a,
                        status: o,
                        isOwner: d,
                        nick: h,
                        activities: A,
                        applicationStream: m,
                        channel: s,
                        guildId: s.guild_id,
                        premiumSince: p,
                        isMobileOnline: c,
                        isVROnline: u,
                        index: i,
                    },
                    `member-${r.user.id}`,
                );
            }
            if (r.type === dR.S9.CONTENT_INVENTORY) {
                let e = `content-inventory-${r.entry.id}`;
                null != r.entry.original_id && (e += `-${r.entry.original_id}`);
                let n = this.getFirstApplicationIdOccurrences().has(r.entry.id);
                return (0, l.jsx)(
                    uY,
                    { ...r, channel: this.props.channel, index: i, isFirstApplicationOccurrence: n },
                    e,
                );
            }
            if (r.type === dR.S9.HIDDEN_CONTENT_INVENTORY) return (0, l.jsx)(dN, {}, "content-inventory-hidden-entry");
        }
        return (0, l.jsx)(hs, { index: i }, `placeholder-${n}:${t}`);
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
        if (e?.id === db) return e;
    };
    hasContentFeed = () => null != this.getContentFeedGroup();
    getRowHeightComputer = () => {
        let e = this.getContentFeedGroup(),
            { rowHeight: n } = this.props;
        if (null != e) {
            let { rows: t } = this.props,
                i = e.index;
            return function (e, l) {
                return 0 === e ? uF(t[i + 1 + l]) : n;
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
            s = Math.max(0, n - Math.max(0, l - i)),
            r = Math.floor(s / t);
        return { height: s, rowHeight: t, rowsVisible: r, y: Math.max(0, i - l) };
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
        (0, F.NJ)({ guildId: e.guild_id, channelId: e.id, y: t, height: i, rowHeight: n });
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
            .filter(s1.Vq);
        if (0 === t.length) return;
        let i = t.reduce(
            (e, n) => (
                n.type !== dR.S9.MEMBER ||
                    (e.num_users_visible++,
                    n.isMobileOnline && e.num_users_visible_with_mobile_indicator++,
                    null != n.activities &&
                        n.activities.length > 0 &&
                        (e.num_users_visible_with_activity++,
                        n.activities.some((e) => e.type === de.$.PLAYING) && e.num_users_visible_with_game_activity++),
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
            eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_VIEWED, { ...i }));
    };
    render() {
        let { groups: e, listId: n, channel: t, sectionHeight: i } = this.props;
        return (0, l.jsx)(T.sk, {
            children: (s) =>
                (0, l.jsx)(rf.V0, {
                    children: (r) =>
                        (0, l.jsx)("aside", {
                            className: a()(ec.yg, ec.ML),
                            "aria-labelledby": r,
                            children: (0, l.jsx)(r6.F, {
                                component: (0, l.jsx)(r7.A, {
                                    children: (0, l.jsx)(r6.H, {
                                        id: r,
                                        children: z.intl.format(z.t.JBQxV6, {
                                            channel: (0, iC.m1)(t, ee.default, l5.A),
                                        }),
                                    }),
                                }),
                                children: (0, l.jsx)(y.PR, {
                                    children: (t) => {
                                        let { ref: r, role: o, ...d } = t;
                                        return (0, l.jsx)(
                                            v.OZ,
                                            {
                                                role: o,
                                                "aria-label": z.intl.string(z.t["9Oq93m"]),
                                                ref: (e) => {
                                                    ((this._list = e),
                                                        (this.props.listRef.current = e),
                                                        (r.current = e?.getScrollerNode() ?? null));
                                                },
                                                className: a()(ec.ol, { [ec.Ij]: j.Fr }),
                                                paddingTop: 0,
                                                sectionHeight: i,
                                                rowHeight: this.getRowHeightComputer(),
                                                renderSection: this.renderSection,
                                                renderRow: this.renderRow,
                                                sections: e.map((e) => e.count),
                                                onScroll: this.handleScroll,
                                                fade: !0,
                                                ...d,
                                                ...s,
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
function ha(e) {
    let { channel: n, className: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(M.A.MEMBER_LIST),
        r = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        o = (0, A.cf)([dR.Ay], () => dR.Ay.getProps(n.guild_id, n.id)),
        {
            rows: d,
            groups: c,
            version: u,
            updateMaxRowSeen: h,
        } = (function (e) {
            let {
                    memberStoreProps: { groups: n, rows: t, version: i },
                    channelId: l,
                    guildId: r,
                } = e,
                [a, o] = s.useState(!1),
                {
                    requestId: d,
                    entries: c,
                    impressionCappedEntryIds: u,
                } = (function (e) {
                    var n, t;
                    let i,
                        l,
                        r = (function (e) {
                            let { entries: n, channelId: t } = e,
                                i = (0, A.bG)([ek.A], () => ek.A.getChannel(t)),
                                l = i?.guild_id,
                                r = s.useRef(new Set()),
                                a = s.useMemo(() => {
                                    let e = new Set(n?.map((e) => e.author_id));
                                    return ((0, ud.v)([...r.current], [...e]) || (r.current = e), r.current);
                                }, [n]);
                            s.useEffect(() => {
                                null != l &&
                                    Array.from(a).forEach((e) => {
                                        uZ.A.requestMember(l, e);
                                    });
                            }, [a, l]);
                            let o = (0, A.yK)(
                                    [K.Ay],
                                    () => {
                                        if (null == l) return uJ;
                                        let e = [];
                                        for (let n of a) K.Ay.isMember(l, n) && e.push(n);
                                        return e;
                                    },
                                    [a, l],
                                ),
                                d = s.useMemo(() => {
                                    if (null == i || 0 === o.length) return u0;
                                    let e = new Set();
                                    for (let n of o) {
                                        let t = el.cc({ user: n, context: i });
                                        uQ.zy(t, Y.xB.VIEW_CHANNEL) && e.add(n);
                                    }
                                    return e;
                                }, [o, i]);
                            return s.useMemo(() => n?.filter((e) => d.has(e.author_id)), [n, d]);
                        })({
                            entries:
                                ((n = (0, u2.A)({ id: dL.X1.GLOBAL_FEED })),
                                (i = (0, A.yK)([u$.A], () => n?.filter((e) => !u$.A.isAuthorLeftVoice(e)) ?? [], [n])),
                                null == n ? void 0 : i),
                            channelId: e,
                        }),
                        { entries: a, filteredIds: o } =
                            ((t = s.useMemo(() => r?.filter((e) => u3.has(e.content_type)), [r])),
                            (l = (0, A.bG)(
                                [dC.A, uK.A],
                                () => {
                                    let e = uK.A.getDebugImpressionCappingDisabled();
                                    return !(0, uX.sE)("useFilterImpressionCappedContent") || e
                                        ? u1
                                        : dC.A.getImpressionCappedItemIds();
                                },
                                [t],
                            )),
                            s.useMemo(() => {
                                if (null == t) return { entries: t, filteredIds: u1 };
                                let e = new Set();
                                return {
                                    entries: t.filter((n) => !!(0, dV.JM)(n) || !l.has(n.id) || (e.add(n.id), !1)),
                                    filteredIds: e,
                                };
                            }, [t, l])),
                        d = (0, A.bG)([uK.A], () => uK.A.getFeedRequestId(dL.X1.GLOBAL_FEED)),
                        c = s.useContext(dm).useInjectEntriesWithPreviewData(a),
                        u = s.useMemo(() => new Set(a?.map(u$.$)), [a]);
                    return {
                        requestId: d,
                        entries: s.useMemo(
                            () =>
                                c?.filter(
                                    (e) =>
                                        e.content_type !== di.ContentInventoryEntryType.LAUNCHED_ACTIVITY ||
                                        u.has((0, u$.$)(e)),
                                ),
                            [c, u],
                        ),
                        impressionCappedEntryIds: o,
                    };
                })(l),
                h = (0, A.bG)([dC.A], () => dC.A.hidden),
                m = (0, A.bG)([uz.A], () => uz.A.isFocused()),
                p = (0, A.bG)([ek.A], () => ek.A.getChannel(l)),
                g = (0, A.bG)([t9.A], () => t9.A.getGuild(r), [r]),
                f = ((0, uq.T)(g) ?? !1) && p?.isForumChannel() === !1,
                [x, I, E, C] = s.useMemo(() => {
                    let e;
                    if (null == c || 0 === c.length || null == d || !f) return [n, t, i];
                    let s = a ? c.length : 3,
                        u = c.slice(0, s);
                    e = h
                        ? [{ type: dR.S9.HIDDEN_CONTENT_INVENTORY }]
                        : u.map((e) => ({ type: dR.S9.CONTENT_INVENTORY, entry: e, requestId: d }));
                    let A = {
                        id: db,
                        type: dR.S9.CONTENT_INVENTORY_GROUP,
                        key: db,
                        count: e.length,
                        index: t.length,
                        title: z.intl.string(z.t["6gwSFY"]),
                        onToggleExpand: function () {
                            o((e) => {
                                let n = !e;
                                return (
                                    et.default.track(eo.HAw.MEMBERLIST_CONTENT_FEED_TOGGLED, {
                                        channel_id: l,
                                        guild_id: r,
                                        expanded: n,
                                    }),
                                    n
                                );
                            });
                        },
                        expanded: a,
                        expandedCount: c.length,
                        feedHeight: e.map(uF).reduce((e, n) => e + n, 0),
                    };
                    return [[A, ...n], [...t, A, ...e], Math.random(), e];
                }, [l, c, a, n, r, d, t, i, h, f]),
                y = s.useRef(0),
                b = s.useRef(c),
                j = s.useRef(void 0),
                _ = s.useRef({ impressionCappedEntryIds: u }),
                S = s.useCallback(
                    (e) => {
                        let n = Math.floor(e / 72),
                            t = Math.min(C?.length ?? 0, n);
                        y.current = Math.max(y.current, t);
                    },
                    [C],
                );
            return (
                s.useEffect(() => {
                    b.current = c;
                }, [c]),
                s.useEffect(() => {
                    _.current = { impressionCappedEntryIds: u };
                }, [u]),
                s.useEffect(
                    () => (
                        (y.current = 0),
                        (j.current = Date.now()),
                        () => {
                            if (null == d || null == j.current || Date.now() - j.current < 3e3) return;
                            let e = b.current?.map((e) => e.id) ?? [],
                                n = e.slice(0, y.current);
                            !h &&
                                m &&
                                f &&
                                (dO(eo.HAw.RANKING_ITEMS_SEEN_MUST_BE_SAMPLED, {
                                    request_id: d,
                                    first_shown_at: j.current,
                                    item_ids: n,
                                    surface_type: dL.UG.GUILD_MEMBER_LIST,
                                    channel_id: l,
                                    guild_id: r,
                                    all_item_ids: e,
                                    impression_capped_item_ids: [..._.current.impressionCappedEntryIds],
                                }),
                                (0, uX.sE)("useInjectContentInventoryFeed") &&
                                    eq.h.dispatch({ type: "CONTENT_INVENTORY_TRACK_ITEM_IMPRESSIONS", itemIds: n }));
                        }
                    ),
                    [d, l, r, h, m, f],
                ),
                { groups: x, rows: I, version: E, updateMaxRowSeen: S }
            );
        })({ memberStoreProps: o, channelId: n.id, guildId: n.guild_id }),
        m = s.useRef(null),
        p = s.useRef(null);
    s.useEffect(() => {
        "u" < typeof document ||
            (null != document.activeElement &&
                document.activeElement !== document.body &&
                p.current?.focus({ preventScroll: !0 }));
    }, []);
    let g = (0, dn.W)("lg") + (0, dn.W)("xxs"),
        f = s.useCallback(
            (e, n) => {
                let t = m.current;
                if (null == t) return;
                let i = n === dj || n === d_ ? 0 : parseInt(n, 10),
                    [l, s] = t.getSectionRowFromIndex(i);
                t.scrollToIndex({
                    section: l,
                    row: s,
                    padding: 42 * (0 === l && 0 === s),
                    callback: () => {
                        requestAnimationFrame(() => document.querySelector(e)?.focus({ preventScroll: !0 }));
                    },
                });
            },
            [42],
        ),
        x = s.useCallback(
            () =>
                new Promise((e) => {
                    let n = m.current;
                    if (null == n) return e();
                    n.scrollToTop({ callback: () => requestAnimationFrame(() => e()) });
                }),
            [],
        ),
        I = s.useCallback(
            () =>
                new Promise((e) => {
                    let n = m.current;
                    if (null == n) return e();
                    n.scrollToBottom({
                        callback() {
                            requestAnimationFrame(() => setTimeout(e, 100));
                        },
                    });
                }),
            [],
        ),
        E = (0, b.Ay)({ id: `members-${n.id}`, setFocus: f, isEnabled: r, scrollToStart: x, scrollToEnd: I });
    return (0, l.jsx)(P.f5, {
        value: i,
        children: (0, l.jsxs)("div", {
            ref: p,
            tabIndex: -1,
            className: a()(ec.kL, t),
            children: [
                (0, l.jsx)(u4, { guildId: n.guild_id }),
                (0, l.jsx)(y.hD, {
                    navigator: E,
                    children: (0, l.jsx)(hr, {
                        ...e,
                        ...o,
                        version: u,
                        groups: c,
                        rows: d,
                        listRef: m,
                        updateMaxContentFeedRowSeen: h,
                        sectionHeight: 18 + g,
                        rowHeight: 42,
                    }),
                }),
            ],
        }),
    });
}
function ho(e) {
    let { channel: n, className: t } = e,
        i = s.useDeferredValue(n);
    return s.useMemo(() => (0, l.jsx)(dp, { children: (0, l.jsx)(ha, { channel: i, className: t }) }), [i, t]);
}
var hd = t(888904);
let hc = () => (
    s.useEffect(() => {
        eR.Ay.trackWithMetadata(eo.HAw.GUILD_OUTAGE_VIEWED, {});
    }, []),
    (0, l.jsxs)("div", {
        className: hd.kL,
        children: [
            (0, l.jsxs)(lX.A, {
                keepToastsBelow: !0,
                toolbar: (0, l.jsx)(s.Fragment, {}),
                children: [
                    (0, l.jsx)(lX.A.Icon, { icon: dq.TextIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(lX.A.Title, { children: z.intl.string(z.t["8LKchl"]) }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: hd.Qs,
                children: [
                    (0, l.jsx)(R.D, {
                        className: hd.Zd,
                        variant: "heading-lg/medium",
                        children: z.intl.string(z.t.m9gRVN),
                    }),
                    (0, l.jsx)(_.E, {
                        className: hd.fh,
                        variant: "body-md/normal",
                        children: z.intl.string(z.t.wC3j56),
                    }),
                ],
            }),
        ],
    })
);
var hu = t(909735),
    hh = t(377045),
    hA = t(108926),
    hm = t(746080);
t(886707);
var hp = t(516607),
    hg = t(999900);
function hf() {
    return (0, l.jsx)("div", { className: hg.wG, children: (0, l.jsx)(g.y, {}) });
}
let hx = (0, tk.Fe)({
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
            t.e(583518),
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
    renderLoader: hf,
    name: "ForumChannel",
});
function hI() {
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
        t.e(528384),
        t.e(886913),
        t.e(829260),
        t.e(555732),
        t.e(469709),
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
let hE = (0, tk.Fe)({ createPromise: hI, webpackId: 540462, name: "ChannelCall", renderLoader: hf });
function hC() {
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
        t.e(528384),
        t.e(886913),
        t.e(829260),
        t.e(555732),
        t.e(469709),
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
let hy = (0, tk.Fe)({ createPromise: hC, webpackId: 293785, name: "StageChannelCall", renderLoader: hf }),
    hb = (0, tk.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(969016),
                t.e(903683),
                t.e(213704),
                t.e(791679),
                t.e(855151),
                t.e(18420),
                t.e(527552),
                t.e(671367),
                t.e(583518),
                t.e(428235),
                t.e(966016),
                t.e(462984),
                t.e(322274),
                t.e(820076),
                t.e(79171),
                t.e(272326),
                t.e(955741),
                t.e(886191),
                t.e(662368),
            ]).then(t.bind(t, 869084)),
        webpackId: 869084,
        name: "SearchResults",
        renderLoader: function () {
            return (0, l.jsx)(s5.A, {});
        },
    }),
    hj = (0, tk.Fe)({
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
    h_ = (0, tk.Fe)({
        createPromise: () =>
            Promise.all([t.e(276604), t.e(269178), t.e(51919), t.e(53923), t.e(90445)]).then(t.bind(t, 839964)),
        webpackId: 839964,
        name: "FriendsSidebar",
    });
function hS(e) {
    let { channel: n, guild: t, showTopic: i } = e,
        s = (0, sL.ZF)(n, "channel_header_label");
    return (0, l.jsxs)(l.Fragment, {
        children: [s ? (0, l.jsx)(sL.yw, { channel: n }) : null, i ? (0, ib.EP)(n, t, s ? "bar" : "dot") : null],
    });
}
class hT extends s.PureComponent {
    state = { topicExpanded: !1, threadSidebarWidth: void 0, isThreadSidebarFloating: !1 };
    componentDidMount() {
        ((0, r2.d0)("guild_channel"), this.maybePreloadChannelCall());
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
        let { channel: e, dmAppChannelApplicationId: n } = this.props;
        return null != e && ((0, o8.ZV)(e.type) || null != n);
    }
    isAppChannelSearchInSidebar() {
        return this.props.channel?.type === eo.rbe.GUILD_APP && !this.props.isAppChannelChatExpanded;
    }
    maybePreloadChannelCall() {
        let e = this.props.channel?.type;
        e === eo.rbe.GUILD_VOICE || (e === eo.rbe.GUILD_STAGE_VOICE && this.props.isStageUnifiedCall)
            ? hI()
            : e === eo.rbe.GUILD_STAGE_VOICE && hC();
    }
    handleTitleParentClick = () => {
        let { parentChannel: e } = this.props;
        null != e && (0, iV.iN)(e.id);
    };
    _handleContextMenu = (e, n) => {
        switch (n.type) {
            case eo.rbe.GUILD_VOICE:
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
            case eo.rbe.GUILD_APP:
                this.openChannelContextMenu(e, n);
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PUBLIC_THREAD:
            case eo.rbe.PRIVATE_THREAD:
                this.openThreadContextMenu(e, n);
                break;
            case eo.rbe.DM:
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
            (0, tA.openUserProfileModal)({
                userId: e.getRecipientId(),
                guildId: e.guild_id,
                channelId: e.id,
                sourceAnalyticsLocations: [M.A.CHANNEL_HEADER],
            }));
    };
    openChannelContextMenu(e, n) {
        let { guild: i } = this.props;
        (d()(null != n, "Missing channel in Channel.openChannelContextMenu"),
            d()(null != i, "Missing guild in Channel.openChannelContextMenu"),
            (0, C.L3)(e, async () => {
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
            (0, C.L3)(e, async () => {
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
        let i = ee.default.getUser(n.getRecipientId());
        (d()(null != i, "Missing user in Channel.openDMContextMenu"),
            (0, C.L3)(e, async () => {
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
        return e?.hasFlag(hm.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)
            ? (0, l.jsx)(ld.A, { channelId: e.id, showTrailingDivider: !0 })
            : null;
    };
    renderClipsEnabledIndicatorToolbarItem = () => {
        let { inCall: e, voiceChannel: n } = this.props;
        return e ? (0, l.jsx)(tO.A, { channelId: null != n ? n.id : null }) : null;
    };
    renderStreamQualityLiveIndicatorToolbarItem = () => {
        let { selectedParticipant: e, premiumIndicatorEnabled: n } = this.props;
        return e?.type !== cc.lp.STREAM
            ? null
            : (0, l.jsx)(
                  la.A,
                  { size: d5.Ay.Sizes.LARGE, participant: e, showQuality: !0, premiumIndicator: n },
                  "live-indicator",
              );
    };
    renderHeaderToolbar = () => {
        let {
            channel: e,
            parentChannel: n,
            isLurking: t,
            showCall: i,
            showActivityPanel: s,
            showFramePanel: r,
            dmAppChannelApplicationId: a,
        } = this.props;
        d()(null != e, "Missing channel in Channel.renderHeaderToolbar");
        let o = [];
        if (e.isSystemDM()) return o;
        switch (e.type) {
            case eo.rbe.GUILD_STAGE_VOICE:
            case eo.rbe.GUILD_VOICE:
                break;
            case eo.rbe.DM:
                (o.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    o.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    o.push((0, l.jsx)(ss, { channel: e }, "calls")),
                    o.push((0, l.jsx)(lN.A, { channel: e }, "pins")),
                    o.push((0, l.jsx)(sr.Ay, { channel: e, tooltip: z.intl.string(z.t["PWkO7+"]) }, "invite")),
                    null != a && o.push((0, l.jsx)(n2, { channelId: e.id }, "chat")),
                    o.push((0, l.jsx)(sj, { channel: e, showCallOrActivityPanel: i || s || r }, "profile")),
                    o.push((0, l.jsx)(sp, { channel: e }, "safety_tools")));
                break;
            case eo.rbe.GROUP_DM:
                (o.push(this.renderJoinRequestInterviewButtons()),
                    o.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    o.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    o.push((0, l.jsx)(ss, { channel: e }, "calls")),
                    o.push((0, l.jsx)(lN.A, { channel: e }, "pins")),
                    e.isManaged() ||
                        o.push((0, l.jsx)(sr.Ay, { channel: e, tooltip: z.intl.string(z.t.NB5DFD) }, "invite")),
                    o.push((0, l.jsx)(lT, { channelId: e.id }, "members")));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                (o.push((0, l.jsx)(tN, { channel: e }, "cap")),
                    e.isModeratorReportChannel() && o.push((0, l.jsx)(iZ, { channel: e })),
                    null == n || n.isForumLikeChannel() || o.push((0, l.jsx)(r$.A, { channel: n }, "browser")),
                    e.isVocalThread() && o.push((0, l.jsx)(sI, { channel: e }, "thread-call")),
                    o.push((0, l.jsx)(i6, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(lN.A, { channel: e }, "pins")),
                    e.isArchivedThread() || o.push((0, l.jsx)(lT, { channelId: e.id }, "members")),
                    null != n && (0, eI.pk)(e) && o.push((0, l.jsx)(lP, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(rK.A, { channel: e }, "threads-overflow")));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
                (o.push((0, l.jsx)(r$.A, { channel: e }, "browser")),
                    t || o.push((0, l.jsx)(lv.A, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(lN.A, { channel: e }, "pins")),
                    (0, tw.PD)(e.guild_id, "channel_header") && o.push((0, l.jsx)(lS, {}, "conversations")),
                    o.push((0, l.jsx)(lT, { channelId: e.id }, "members")),
                    (0, eI.pk)(e) && o.push((0, l.jsx)(lP, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(tD, { channel: e }, "conjure-close")));
                break;
            case eo.rbe.GUILD_APP:
                if (this.props.isAppChannelChatExpanded) {
                    (o.push((0, l.jsx)(r$.A, { channel: e }, "browser")),
                        t || o.push((0, l.jsx)(lv.A, { channel: e }, "notifications")),
                        o.push((0, l.jsx)(lN.A, { channel: e }, "pins")),
                        o.push((0, l.jsx)(lT, { channelId: e.id }, "members")));
                    break;
                }
                o.push((0, l.jsx)(tC, { channel: e, isLurking: t }, "app-channel-actions"));
                break;
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
                (e.isGameInvitesChannel() && o.push((0, l.jsx)(lz, {}, "game-invite-channel-learn-more")),
                    t ||
                        (o.push((0, l.jsx)(lB, { channel: e }, "forum-onboarding")),
                        o.push((0, l.jsx)(lv.A, { channel: e }, "notifications"))),
                    __OVERLAY__ || o.push((0, l.jsx)(lT, { channelId: e.id }, "members")));
                break;
            case eo.rbe.GUILD_DIRECTORY:
                o.push((0, l.jsx)(lT, { channelId: e.id }, "members"));
        }
        return o;
    };
    renderMobileToolbar = () => {
        let { channel: e } = this.props;
        d()(null != e, "Missing channel in Channel.renderHeaderToolbar");
        let n = [];
        if (e.isSystemDM()) return n;
        switch (e.type) {
            case eo.rbe.GUILD_STAGE_VOICE:
            case eo.rbe.GUILD_VOICE:
            case eo.rbe.DM:
                break;
            case eo.rbe.GROUP_DM:
                n.push((0, l.jsx)(lT, { channelId: e.id }, "members"));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                e.isArchivedThread() || n.push((0, l.jsx)(lT, { channelId: e.id }, "members"));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
            case eo.rbe.GUILD_DIRECTORY:
                n.push((0, l.jsx)(lT, { channelId: e.id }, "members"));
        }
        return n;
    };
    renderFollowButton = () => {
        let { showFollowButton: e, channel: n } = this.props;
        return e && null != n
            ? (0, l.jsx)("div", {
                  className: hg.u8,
                  children: (0, l.jsx)(f.$, {
                      variant: "secondary",
                      size: "sm",
                      text: z.intl.string(z.t["3aOv+h"]),
                      onClick: () =>
                          (0, p.mM)(async () => {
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
            className: hg.SC,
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
            guildId: s,
            showActivityPanel: r,
            showFramePanel: o,
            hasVideo: c,
            showHeaderGuildBreadcrumb: u,
            isAppChannelChatExpanded: h,
        } = this.props;
        (d()(null != e, "Missing channel in Channel.renderDefaultHeaderBar"),
            d()(null != n, "Should not be null if channel is not null."));
        let A = e.isDM() && !e.isSystemDM() ? this.openUserProfile : u ? () => (0, iV.iN)(e.id) : void 0,
            m = t?.guild_id != null && t?.id != null ? this.handleTitleParentClick : void 0,
            p = this.shouldRenderCall(),
            g = r || o,
            I = p || g;
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(x.N, {
                    theme: c && p ? eo.NJ8.DARK : void 0,
                    children: (r) =>
                        (0, l.jsxs)(
                            lX.A,
                            {
                                guildId: s,
                                channelId: e.id,
                                channelType: e.type,
                                hideSearch: e.isDirectory() || this.isAppChannelSearchInSidebar(),
                                toolbar: this.renderHeaderToolbar(),
                                mobileToolbar: this.renderMobileToolbar(),
                                className: a()(hg.DD, r, { [hg.zh]: e.type === eo.rbe.GROUP_DM }),
                                transparent: I,
                                hidden: o,
                                keepToastsBelow: !0,
                                "aria-label": z.intl.string(z.t.BIYAqa),
                                children: [
                                    u && (0, l.jsx)(ib.i$, { channel: e, guild: i, caretPosition: "right" }),
                                    (0, ib.zF)({
                                        channel: e,
                                        channelName: n,
                                        parentChannel: t,
                                        guild: i,
                                        hasVideo: c,
                                        isAppChannelChatExpanded: h,
                                        handleContextMenu: this.handleContextMenu,
                                        handleParentContextMenu: this.handleParentContextMenu,
                                        handleClick: A,
                                        handleParentClick: m,
                                        renderFollowButton: this.renderFollowButton,
                                    }),
                                    (0, l.jsx)(hS, { channel: e, guild: i, showTopic: !h && !u }),
                                    h
                                        ? (0, l.jsx)("div", {
                                              className: hg.u8,
                                              children: (0, l.jsx)(nH, { channel: e }),
                                          })
                                        : u
                                          ? (0, l.jsx)("div", {
                                                className: hg.u8,
                                                children: (0, l.jsx)(f.$, {
                                                    onClick: () => (0, nF.uh)(e.guild_id, e.id),
                                                    variant: "secondary",
                                                    size: "sm",
                                                    text: z.intl.string(z.t.k5WiPf),
                                                }),
                                            })
                                          : null,
                                ],
                            },
                            `header-${e.id}`,
                        ),
                }),
                (0, l.jsx)(s4.A, { channelId: e.id }),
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
            case eo.rbe.GUILD_STAGE_VOICE:
                if (!n) return (0, l.jsx)(hy, { channel: e, popoutType: tS.N.NO_POPOUT }, e.id);
            case eo.rbe.GUILD_VOICE:
            case eo.rbe.DM:
            case eo.rbe.GROUP_DM:
            case eo.rbe.PUBLIC_THREAD:
            case eo.rbe.PRIVATE_THREAD:
                let t = this.props.height - 200;
                return (0, l.jsx)(
                    hE,
                    {
                        channel: e,
                        renderExternalHeader: this.renderHeaderBar,
                        maxHeight: t,
                        popoutType: tS.N.NO_POPOUT,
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
        return (0, l.jsx)(e5, { maxHeight: t, renderExternalHeader: this.renderHeaderBar });
    }
    renderChat() {
        let {
            channel: e,
            guild: n,
            needSubscriptionToAccess: t,
            channelIsContentGated: i,
            spoilerGatingChannelId: s,
            showCall: r,
        } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderChat"), t))
            return (d()(null != n, "premium channels must exist within a guild"),
            e?.isRoleSubscriptionTemplatePreviewChannel())
                ? (0, l.jsx)(lg, { guildId: n.id })
                : (0, l.jsx)(lc.H, { guildId: n.id, children: (0, l.jsx)(lb, { channelId: e.id, guildId: n.id }) });
        if (i) return (0, l.jsx)(o3, { guild: n, channel: e });
        if (null != s) return (0, l.jsx)(i_.A, { guild: n, channelId: s });
        if (e.isGuildVocal() || (e.isVocalThread() && r)) return null;
        if (e.isDirectory())
            return (
                d()(null != n, "directory channels must exist within a guild"), (0, l.jsx)(ix, { channel: e, guild: n })
            );
        if (e.isForumLikeChannel()) {
            d()(null != n, "forum channels must exist within a guild");
            let t = {
                isThreadSidebarFloating: this.state.isThreadSidebarFloating,
                threadSidebarWidth: this.state.threadSidebarWidth,
            };
            return (0, l.jsx)(hx, { channel: e, guild: n, sidebarState: t }, e.id);
        }
        return (e.type !== eo.rbe.GUILD_APP || this.props.isAppChannelChatExpanded) &&
            null == this.props.dmAppChannelApplicationId
            ? (0, l.jsx)(iy.A, { channel: e, guild: n, chatInputType: tL.oU.NORMAL }, null != n ? n.id : "home")
            : (0, l.jsx)(nG, { channel: e }, e.id);
    }
    renderSidebar() {
        let { channel: e, needSubscriptionToAccess: n, section: t, pseudoGuildContent: i } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderSidebar"), __OVERLAY__ || n)) return null;
        let s = i?.SidePanel;
        return null == s
            ? this.renderDefaultSidebar()
            : (0, l.jsx)(s, { channel: e, section: t, renderDefault: this.renderDefaultSidebar });
    }
    renderDefaultSidebar = () => {
        let {
            channel: e,
            parentChannel: n,
            guild: t,
            section: i,
            showCall: s,
            showActivityPanel: r,
            showFramePanel: a,
        } = this.props;
        if (
            (d()(null != e, "Missing channel in Channel.renderDefaultSidebar"),
            i === eo.YvQ.PROFILE && e.isPrivate() && !s && !r && !a)
        )
            return (0, l.jsx)(oZ, { channel: e }, `private-channel-profile-${e.id}`);
        if (i === eo.YvQ.MEMBERS)
            switch (e.type) {
                case eo.rbe.GROUP_DM:
                    return (0, l.jsx)(s8, { channel: e }, `private-channel-recipients-${e.id}`);
                case eo.rbe.GUILD_DIRECTORY:
                case eo.rbe.GUILD_FORUM:
                case eo.rbe.GUILD_MEDIA:
                case eo.rbe.GUILD_ANNOUNCEMENT:
                case eo.rbe.GUILD_TEXT:
                case eo.rbe.GUILD_APP:
                    let o = !0 === eo.kvI.GUILD_THREADS_ONLY.has(e.type) ? e.id : (e.guild_id ?? e.id);
                    return (0, l.jsx)(ho, { channel: e }, `channel-members-${o}`);
                case eo.rbe.ANNOUNCEMENT_THREAD:
                    if (null != n) return (0, l.jsx)(ho, { channel: n }, `channel-members-${n.id}`);
                    break;
                case eo.rbe.PUBLIC_THREAD:
                case eo.rbe.PRIVATE_THREAD:
                    if (!e.isArchivedThread() && null != t)
                        return (0, l.jsx)(ep, { channel: e, guild: t }, `channel-members-${e.id}`);
            }
        else if (i === eo.YvQ.SEARCH && !this.isAppChannelSearchInSidebar())
            return (0, l.jsx)(hb, { guildId: t?.id, channelId: e.id });
        return null;
    };
    openChannelModal() {
        let {
            channel: e,
            guildId: n,
            hasModalOpen: i,
            showWelcomeModal: s,
            isLurking: r,
            isUnavailable: a,
            showRealNameModal: o,
        } = this.props;
        return (
            null == e ||
                null == n ||
                a ||
                i ||
                (o &&
                    (0, p.mM)(
                        async () => {
                            let { default: e } = await t.e(638763).then(t.bind(t, 201510));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => lo(sv.REAL_NAME_PROMPT, n), modalKey: "Guild Hub Real Name Modal" },
                    ),
                s &&
                    (0, p.mM)(
                        async () => {
                            let { default: e } = await Promise.all([t.e(99643), t.e(217388)]).then(t.bind(t, 538471));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => (0, o6.ry)(n, r), modalKey: "Guild Welcome Screen Modal" },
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
                guildSidebarState: s,
                width: r,
                channelIsContentGated: a,
                spoilerGatingChannelId: o,
            } = this.props,
            d = this.isAppChannelSearchInSidebar() && t === eo.YvQ.SEARCH;
        if (null == s && null == i && !d) return null;
        if (d && null != n) {
            if (a || null != o) return null;
            e = (0, l.jsx)(hA.A, { channelId: n.id, baseChannelId: n.id });
        } else if (t === eo.YvQ.SIDEBAR_CHAT && null != i) {
            if (a || null != o) return null;
            switch (i.type) {
                case rn.PE.CREATE_THREAD:
                    if (n?.isForumLikeChannel()) return null;
                    e = (0, l.jsx)(rB, {
                        parentChannelId: i.parentChannelId,
                        parentMessageId: i.parentMessageId,
                        location: i.location,
                    });
                    break;
                case rn.PE.VIEW_MOD_REPORT:
                    e = (0, l.jsx)(r1, { channelId: i.channelId, baseChannelId: i.baseChannelId });
                    break;
                case rn.PE.VIEW_CHANNEL: {
                    let t = ek.A.getChannel(i.channelId);
                    if (t?.isThread()) {
                        let t = n?.isForumLikeChannel() ? lt : r1;
                        e = (0, l.jsx)(t, { channelId: i.channelId });
                        break;
                    }
                    if (this.isChatInSidebar()) {
                        e = (0, l.jsx)(hA.A, { channelId: i.channelId, baseChannelId: i.channelId });
                        break;
                    }
                    return null;
                }
                case rn.PE.VIEW_MESSAGE_REQUEST:
                default:
                    return null;
            }
        }
        if (null != s && null == e)
            if (s.type !== rn.QV.GUILD_MEMBER_MOD_VIEW) return null;
            else {
                let { guildId: e, userId: n, moderatorReportId: t } = s.details;
                return (0, l.jsx)("div", {
                    style: { width: 480 },
                    className: hg.uC,
                    children: (0, l.jsx)(hj, {
                        guildId: e,
                        userId: n,
                        moderatorReportId: t,
                        onClose: () => re.A.closeGuildSidebar(e),
                    }),
                });
            }
        if (null == e) return null;
        let c = r - 240 - (n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? 528 : 450);
        return (
            (c += 375),
            (0, l.jsx)(o5.A, {
                sidebarType:
                    n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? o5.X.PostSidebar : o5.X.ThreadSidebar,
                maxWidth: c,
                capturePointer: this.isChatInSidebar(),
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
                layout: s,
                section: r,
                hasModalOpen: o,
                guildSidebarState: d,
                hasTextActivityInPanelMode: c,
                friendsSidebarExperimentEnabled: u,
                canShowFriendsSidebar: h,
                friendsSidebarAppBarToggleEnabled: A,
                friendsSidebarCollapsed: m,
            } = this.props,
            { threadSidebarWidth: p, isThreadSidebarFloating: g } = this.state,
            f = h && s !== eo.DUB.FULL_SCREEN && (!A || !m),
            x = this.shouldRenderCall();
        if (i) return (0, l.jsx)(hc, {});
        if (null == e) return (0, l.jsx)(hh.A, { channelId: this.props.channelId });
        let I = r === eo.YvQ.SIDEBAR_CHAT || (this.isAppChannelSearchInSidebar() && r === eo.YvQ.SEARCH),
            E = (0, hu.UN)("Channel"),
            C = null != d && !I,
            y =
                ((0, o8.nO)(e.type) || this.props.isAppChannelChatExpanded) &&
                !o &&
                null == this.props.dmAppChannelApplicationId,
            b = n?.name,
            j = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("div", {
                        "data-has-border": e.type !== eo.rbe.GUILD_VOICE || !x,
                        className: a()(hg.TE, {
                            [hg.js]: (I && !E) || C,
                            [hg.Rs]: I ? !E || g : C || f,
                            [hg.jl]: I && g,
                        }),
                        children: [
                            y
                                ? (0, l.jsx)(ef.A, {
                                      style: { right: I ? p : void 0 },
                                      className: hg.x4,
                                      channel: e,
                                      draftType: i5.C.ChannelMessage,
                                  })
                                : null,
                            x || c ? null : this.renderHeaderBar(),
                            this.renderCall(),
                            this.renderEmbeddedActivityPanel(),
                            (0, l.jsxs)("div", {
                                className: a()(hg.Qs, { [hg.Oo]: s === eo.DUB.NO_CHAT }),
                                children: [this.renderChat(), this.renderSidebar()],
                            }),
                        ],
                    }),
                    this.renderThreadSidebar(),
                ],
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tU.HI, { location: b, subsection: t ?? void 0 }),
                u ? (0, l.jsx)("div", { className: hg.zP, children: j }) : j,
                f && (0, l.jsx)(h_, {}),
            ],
        });
    }
}
let hv = (0, ex.A)(hT),
    hN = s.memo(function (e) {
        var n, t, i;
        let r,
            { providedChannel: a } = e,
            [o, d] = s.useState(null),
            c = (0, A.bG)([eU.Ay], () => eU.Ay.getChannelId()),
            g = (0, A.bG)([eU.Ay], () => eU.Ay.getVoiceChannelId()),
            f = (0, A.bG)([ek.A], () => a ?? ek.A.getChannel(c), [c, a]),
            x = (0, iE.DZ)(),
            C = (0, iE.e4)(f),
            y = (0, A.bG)([tp.A], () => tp.A.getGuildId()),
            b = (0, s9.X)(y)?.content,
            j = (0, tT.A)(),
            _ = (0, A.bG)([ek.A], () => ek.A.getChannel(g), [g]),
            S = C?.parent_id,
            T = (0, A.bG)([ek.A], () => ek.A.getChannel(S), [S]),
            v = (0, A.bG)([t9.A], () => t9.A.getGuild(C?.guild_id), [C]),
            { needSubscriptionToAccess: N } = (0, lu.A)(C?.id ?? void 0),
            R = (0, A.bG)(
                [t_.A],
                () => {
                    let e = null != c ? t_.A.getParticipants(c) : [],
                        n = null != c ? t_.A.getActivityParticipants(c) : [];
                    return e.length - n.length > 0;
                },
                [c],
            ),
            L = (0, lr.A)(),
            O = (0, A.bG)([eU.Ay], () => (L?.channelId ?? eU.Ay.getVoiceChannelId()) === C?.id),
            M = (0, A.bG)([eC.Ay], () => (null != C ? eC.Ay.getSelfEmbeddedActivityForChannel(C.id) : null), [C]),
            P = (0, A.bG)([o4.A], () => o4.A.isConnected()),
            D = (0, eE.Ay)(P),
            w = P && !1 === D;
        s.useEffect(() => {
            O &&
                w &&
                null != M &&
                null != C &&
                I.A.selectParticipant(
                    C.id,
                    (0, tj.Qt)({ applicationId: M.applicationId, instanceId: M.compositeInstanceId }),
                );
        }, [w, C, O, M]);
        let k = (0, A.bG)([eC.Ay], () => eC.Ay.getCurrentEmbeddedActivity()),
            U = (0, A.bG)([eC.Ay], () => eC.Ay.getActivityPanelMode()),
            G = null != k && !(0, eS.A)(C?.id) && U === eQ.Gd.PANEL,
            F = (0, h.zy)().state?.hideThreadCallUI === !0,
            { threadVoiceActive: H, isUserInThisVoice: B } = (0, A.cf)([se.A], () =>
                null != C && C.isVocalThread()
                    ? {
                          threadVoiceActive: !u().isEmpty(se.A.getVoiceStatesForChannel(C.id)),
                          isUserInThisVoice: se.A.isInChannel(C.id),
                      }
                    : { threadVoiceActive: !1, isUserInThisVoice: !1 },
            ),
            V = null != C && C.isPrivate() && !G && R,
            W = C?.isGuildVocal() || V || (H && (B || !F)),
            Y = (0, ri.e)(C, "channel"),
            z = (0, A.bG)([nc.A], () => {
                let e = (0, tx.ny)(nc.A.getMainFrame());
                return e?.data.layoutMode === tx.y0.FOCUSED && e.intent === tx.sV.MAIN;
            }),
            { welcomeModalChannelId: X } = (0, h.zy)(),
            q = (0, A.bG)([nY.A], () => null != C && nY.A.isLurking(C.guild_id), [C]),
            $ = (0, A.bG)([o7.A], () => o7.A.hasSeen(C?.guild_id, q), [C, q]),
            Z = (0, A.bG)(
                [t_.A, eC.Ay],
                () =>
                    null != eC.Ay.getConnectedActivityLocation() && eC.Ay.getActivityPanelMode() === eQ.Gd.PANEL
                        ? eC.Ay.getFocusedLayout() === eQ.E8.NO_CHAT
                            ? eo.DUB.NO_CHAT
                            : eo.DUB.NORMAL
                        : null != c
                          ? t_.A.getLayout(c)
                          : eo.DUB.NORMAL,
                [c],
            ),
            J =
                ((n = v?.id),
                (r = (0, A.bG)([t9.A, sT, ee.default, K.Ay], () => {
                    let e = t9.A.getGuild(n);
                    if (
                        e?.features.has(eo.GuildFeatures.HUB) !== !0 ||
                        !0 === sT.hasViewedPrompt(sv.REAL_NAME_PROMPT, e.id)
                    )
                        return null;
                    let t = ee.default.getCurrentUser();
                    if (null == t) return null;
                    let i = K.Ay.getMember(e.id, t?.id);
                    return i?.nick == null;
                })),
                s.useEffect(() => {
                    null != n && null != r && (r || lo(sv.REAL_NAME_PROMPT, n));
                }, [r, n]),
                !0 === r),
            en =
                ((t = v?.id),
                (0, A.bG)([ek.A, t9.A, eU.Ay], () => {
                    let e = t9.A.getGuild(t);
                    if (
                        !(
                            e?.features.has(eo.GuildFeatures.WELCOME_SCREEN_ENABLED) === !0 &&
                            e.features.has(eo.GuildFeatures.COMMUNITY)
                        ) ||
                        e.features.has(eo.GuildFeatures.GUILD_SERVER_GUIDE)
                    )
                        return !1;
                    let n = ek.A.getChannel(X);
                    return X === eU.Ay.getChannelId(t) && null != n && n.getGuildId() === e.id && (0, o8.ke)(n.type);
                })),
            { section: et, channelSidebarState: el } = (0, A.cf)(
                [nE.Ay],
                () => ({ section: nE.Ay.getSection(c, C?.isDM()), channelSidebarState: nE.Ay.getSidebarState(c) }),
                [c, C],
            ),
            es = v?.id,
            er = (0, A.bG)([nE.Ay], () => nE.Ay.getGuildSidebarState(es), [es]),
            ea = (0, sR.lI)(),
            ed = (0, ni.qz)() && C?.type === eo.rbe.GUILD_APP;
        ((i = C?.id),
            s.useEffect(() => {
                if (ed && null != i)
                    return ty.A.addRouteRewriter((e, n) => {
                        let { pathname: t, search: l, state: s } = e;
                        return "POP" === n || (0, ni.Dw)(l) || tb.exec(t)?.[1] !== i
                            ? null
                            : { path: (0, ni.gu)(t), state: s };
                    });
            }, [i, ed]));
        let ec = ed && el?.type === rn.PE.VIEW_CHANNEL && el.channelId === C.id,
            eu = (0, iC.Ay)(C),
            eh = (0, iC.Ay)(C, !0),
            eA = (0, A.bG)([t_.A], () => (null != C ? t_.A.getSelectedParticipant(C.id) : null)),
            em = (0, nt.vL)(C),
            ep = (0, ij.Uf)(C),
            eg = null != C && g === C.id,
            ef = null != C && C.isGuildStageVoice(),
            { sidebarEnabled: ex, appBarToggleEnabled: ey } = li.A.useConfig({ location: "Channel" }),
            eb = (0, ls.c)(),
            ej = (0, A.bG)(
                [o9.A, tp.A],
                () => {
                    let e = C?.guild_id ?? tp.A.getGuildId();
                    return null != e && o9.A.isUnavailable(e);
                },
                [C],
            ),
            eT = ex && (0, ll.A)() && null != C && !ej && !C.isGuildVocal();
        (s.useEffect(() => (E.A.setFriendsSidebarAvailable(eT), () => E.A.setFriendsSidebarAvailable(!1)), [eT]),
            (function (e) {
                let { onTransition: n } = e;
                s.useEffect(() => {
                    async function e(e) {
                        let { location: t } = e,
                            i = (0, e_.H)(t);
                        if (null == i || !(0, eS.A)(i)) return;
                        eU.Ay.getVoiceChannelId() !== i && (await (0, ne.A)({ channelId: i }));
                        let l = ek.A.getChannel(i),
                            s = l?.guild_id;
                        setTimeout(() => {
                            ((0, nn.A)(s, t), n?.());
                        }, 0);
                    }
                    return (
                        ei._.subscribe(eo.jej.OPEN_EMBEDDED_ACTIVITY, e),
                        () => {
                            ei._.unsubscribe(eo.jej.OPEN_EMBEDDED_ACTIVITY, e);
                        }
                    );
                }, [n]);
            })({ onTransition: void 0 }),
            s.useEffect(() => {
                let e = (0, nF.JK)();
                if (e?.location?.state?.stageInviteKey === hp.J2) {
                    let { channelId: n } = (0, sN.vu)(e?.location?.pathname) ?? {};
                    null != n && d(n);
                }
            }, []));
        let ev = { channel: C, inCurrentVoiceChannel: eg },
            eN = s.useRef(ev);
        (s.useEffect(() => {
            eN.current = ev;
        }),
            s.useEffect(() => {
                let { channel: e, inCurrentVoiceChannel: n } = eN.current;
                null != o && null != e && ef && e.id === o && !n && ((0, rt.av)(e), d(null));
            }, [o, ef]));
        let eR = (0, eI.cI)(C),
            eL = null != C && C.isPrivate(),
            eO = (0, eE.Ay)(eL),
            eM = (0, eE.Ay)(C?.id);
        s.useEffect(() => {
            let e = eO && !eL,
                n = eO && eL && C?.id !== eM;
            (e || n) && (0, iI.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: st.i.AUTO });
        }, [C?.id, eM, eL, eO]);
        let eP = (0, p.Rv)(),
            eD = (0, no.a)(C),
            ew = (0, l.jsx)(hv, {
                guildId: C?.guild_id,
                channelId: c,
                channel: C,
                channelName: eu,
                formattedChannelName: eh,
                parentChannel: T,
                voiceChannel: _,
                layout: Z,
                needSubscriptionToAccess: N,
                isLurking: q,
                hasModalOpen: eP,
                section: et,
                channelSidebarState: ec ? void 0 : el,
                guildSidebarState: er,
                guild: v,
                showCall: !N && W,
                isStageUnifiedCall: Y,
                showActivityPanel: G,
                showFramePanel: z,
                channelIsContentGated: em,
                spoilerGatingChannelId: ep,
                isMobile: (0, A.bG)([Q.A], () => C?.type === eo.rbe.DM && Q.A.isMobileOnline(C.getRecipientId()), [C]),
                isUnavailable: ej,
                showRealNameModal: J,
                showWelcomeModal: !$ && en,
                showFollowButton:
                    (C?.type === eo.rbe.GUILD_ANNOUNCEMENT && v?.features.has(eo.GuildFeatures.NEWS)) || !1,
                ...(0, A.cf)([se.A], () => ({ hasVideo: null != C && se.A.hasVideo(C.id) }), [C]),
                inCall: eg,
                selectedParticipant: eA,
                showChannelSummaries: eR,
                showHeaderGuildBreadcrumb: x || ea,
                isAppChannelChatExpanded: ed,
                premiumIndicatorEnabled: !1,
                hasTextActivityInPanelMode: G,
                embeddedActivity: k,
                friendsSidebarExperimentEnabled: ex,
                canShowFriendsSidebar: eT,
                friendsSidebarAppBarToggleEnabled: ey,
                friendsSidebarCollapsed: eb,
                dmAppChannelApplicationId: eD,
                pseudoGuildContent: b,
            });
        return "@cap" === y && j ? (0, l.jsx)(tR.C9, { children: ew }) : ew;
    });
