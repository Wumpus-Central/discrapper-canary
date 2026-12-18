(t.r(n), t.d(n, { Channel: () => hT, default: () => hv }), t(321073));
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
    m = t(554146),
    p = t(192308),
    g = t(289873),
    f = t(43990),
    x = t(821609),
    I = t(367513),
    E = t(604681),
    C = t(442433);
t(183994);
var j = t(837381),
    y = t(116903),
    b = t(607399),
    _ = t(834730),
    T = t(194261),
    N = t(312138),
    v = t(475825),
    S = t(177953),
    R = t(534514),
    L = t(414798),
    O = t(775602),
    M = t(793574),
    P = t(688810),
    D = t(449582),
    w = t(485947),
    k = t(611293),
    U = t(69282),
    G = t(657048),
    F = t(361610),
    H = t(964486),
    V = t(36124),
    B = t(317525),
    W = t(219065),
    Y = t(818348),
    z = t(146587);
let X = [];
var q = t(342296),
    $ = t(616356),
    K = t(696451),
    Z = t(290863),
    Q = t(894768),
    J = t(741961),
    ee = t(287809),
    en = t(303727),
    et = t(129230),
    ei = t(203982),
    el = t(488926),
    er = t(427262),
    es = t(253400),
    ea = t(148480),
    eo = t(652215),
    ed = t(162866),
    ec = t(4577);
let eu = es.Ay.getEnableHardwareAcceleration(),
    eh = r.memo(function (e) {
        let { channel: n, sectionId: i, userId: s, guildOwnerId: a } = e,
            o = r.useRef(null),
            d = (0, A.bG)([J.A], () => J.A.isTyping(n.id, s)),
            c = (0, A.bG)([K.Ay], () => K.Ay.getMember(n.guild_id, s)),
            u = (0, A.bG)(
                [B.A],
                () => (c?.colorRoleId != null ? B.A.getRole(n.guild_id, c.colorRoleId)?.name : void 0),
                [n.guild_id, c],
            ),
            h = (0, A.bG)([ee.default], () => ee.default.getUser(s)),
            m = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            p = h?.id === m?.id,
            g = (0, A.bG)([Z.A, Q.A], () => (p ? Q.A.getStatus() : Z.A.getStatus(s, n.guild_id))),
            f = (0, A.bG)([Z.A], () => Z.A.isMobileOnline(s)),
            x = (0, A.yK)([Z.A, Q.A], () => (p ? Q.A.getActivities() : Z.A.getActivities(s, n.guild_id))),
            I = (0, A.bG)([$.A], () => $.A.getAnyStreamForUser(s)),
            E = (0, j.rm)(s),
            y = (0, A.bG)([W.A], () => W.A.canUserViewChannel(n.id, i, s)),
            _ = h?.id != null && h.id === a,
            T = r.useCallback(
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
            N = r.useCallback(() => {
                if (null == h) return;
                let e = `@${er.Ay.getUserTag(h, { decoration: "never" })}`,
                    t = `<@${h.id}>`;
                (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: n.id }),
                    ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: t }),
                    L.A.startTyping(n.id));
            }, [h, n]),
            v = r.useCallback(
                (e) => {
                    (e.stopPropagation(),
                        (0, k.K4)({
                            guildId: n.guild_id,
                            location: { section: eo.JJy.THREAD_MEMBER_LIST, object: eo.ZSU.BOOST_GEM_ICON },
                        }));
                },
                [n.guild_id],
            ),
            S = (0, D.r)({ user: h, guildId: n.guild_id }),
            [R, O] = r.useState(!1);
        if (null == h) return null;
        let M = c?.premiumSince;
        return (0, l.jsx)(q.A, {
            targetElementRef: o,
            user: h,
            guildId: n.guild_id,
            channelId: n.id,
            position: b.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: N,
            shouldShow: R,
            onRequestClose: () => O(!1),
            children: (e) => {
                let { onClick: t, onMouseDown: i, ...r } = e;
                return (0, l.jsx)(ea.A, {
                    ref: o,
                    onContextMenu: T,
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
                    lostPermissionTooltipText: y ? void 0 : z.intl.string(z.t["/QcoTz"]),
                    isOwner: _,
                    nameplate: S,
                    onClick: (e) => {
                        e.shiftKey ? N?.() : O((e) => !e);
                    },
                    onMouseDown: (e) => {
                        R ? e.stopPropagation() : i?.(e);
                    },
                    ...r,
                });
            },
        });
    }),
    eA = r.memo(function (e) {
        let { id: n, label: t, count: i, guildId: r } = e,
            s = (0, U.Xx)({ roleId: n, guildId: r, size: 16 });
        return n === eo.clD.UNKNOWN
            ? (0, l.jsx)("div", { className: ec.lL, children: (0, l.jsx)("div", { className: ec.k1 }) })
            : (0, l.jsxs)(w.A, {
                  className: ec.lL,
                  "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: t, count: i }),
                  children: [
                      null != s ? (0, l.jsx)(G.A, { className: ec.UT, ...s }) : null,
                      (0, l.jsxs)("span", { "aria-hidden": !0, children: [t, " \u2014 ", i] }),
                  ],
              });
    }),
    em = r.memo(function (e) {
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
                              (0, l.jsx)(T.LockIcon, { size: "xxs", color: "currentColor" }),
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
        s,
        o,
        d,
        { channel: c, guild: h } = e,
        m = `members-${c.id}`,
        { analyticsLocations: p } = (0, P.Ay)(M.A.MEMBER_LIST),
        g = (function (e, n) {
            (0, H.Ay)(() => {
                n?.id != null && (0, F.Ey)(n.id, e, V.L);
            });
            let t = (0, A.bG)([B.A], () => (null != n ? B.A.getSortedRoles(n.id) : [])),
                { version: i, members: l } = (0, A.cf)([W.A], () => ({
                    version: W.A.getMemberListVersion(e),
                    members: W.A.getMemberListSections(e),
                })),
                s = null == n,
                a = r.useMemo(() => {
                    if (s) return X;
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
                }, [t, l, i, s]);
            return null != l ? a : X;
        })(c.id, h),
        f = g.filter((e) => e.userIds.length > 0).reverse()[0],
        { navigator: x, listRef: I } =
            ((n = m),
            (t = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled)),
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
                navigator: (0, y.Ay)({ id: n, setFocus: s, isEnabled: t, scrollToStart: o, scrollToEnd: d }),
                listRef: i,
            }),
        E = 0 === g.length || g.every((e) => 0 === e.userIds.length);
    if (
        (r.useEffect(() => {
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
        b = el.wT(h);
    return (0, l.jsx)(P.f5, {
        value: p,
        children: (0, l.jsx)(j.hD, {
            navigator: x,
            children: (0, l.jsx)(N.sk, {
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
                                        { userIds: i, id: r } = g[n];
                                    return (0, l.jsx)(
                                        eh,
                                        { channel: c, sectionId: r, userId: i[t], guildOwnerId: b },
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
                        children: (0, l.jsx)(S.GroupIcon, { size: "lg", color: "currentColor" }),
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
    ej = t(164636),
    ey = t(293432),
    eb = t(811024),
    e_ = t(969151),
    eT = t(108959),
    eN = t(866665),
    ev = t(446576),
    eS = t(817281),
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
    eV = t(620148),
    eB = t(732637),
    eW = t(104171),
    eY = t(47294),
    ez = t(594007),
    eX = t(16961),
    eq = t(73153),
    e$ = t(652934),
    eK = t(735168),
    eZ = t(5867),
    eQ = t(138017),
    eJ = t(715482),
    e0 = t(315502),
    e1 = t(217366),
    e2 = t(234320),
    e6 = t(248310);
function e3(e) {
    let { channelId: n, className: t, ...i } = e,
        s = r.useRef(null),
        a = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout() === eZ.E8.RESIZABLE),
        o = r.useCallback(() => {
            let e = a ? eZ.E8.NO_CHAT : eZ.E8.RESIZABLE;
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
        h = r.useCallback(() => {
            s.current?.focus();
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
        className: e6.iE,
        children: [
            (0, l.jsx)(eP.l, {
                isTrayButton: !0,
                buttonRef: s,
                onClick: o,
                label: m,
                "aria-label": p.join(", "),
                tooltipPosition: "top",
                iconComponent: g === eZ.E8.NO_CHAT ? eQ.ChevronLargeUpIcon : eJ.ChevronLargeDownIcon,
                themeable: !0,
                className: t,
                ...i,
            }),
            x ? (0, l.jsx)(e0.A, { hasMentions: u > 0, truncatedCount: f > 99 ? "99+" : f, className: e6.qS }) : null,
        ],
    });
}
var e5 = t(538303);
let e9 = eW.DN.SIZE_32,
    e7 = { [eZ.E8.NO_CHAT]: e5.Oo, [eZ.E8.RESIZABLE]: e5.Ig };
function e8(e) {
    let { maxHeight: n, connectedLocation: t, renderExternalHeader: i } = e,
        s = (0, eV.A)(),
        o = (0, A.yK)([eC.Ay], () => eC.Ay.getEmbeddedActivitiesForLocationIncludingHidden(t), [t]),
        d = (0, e_.H)(t),
        c = (0, A.bG)([ek.A], () => ek.A.getChannel(d)),
        u = (0, eF.IQ)(o),
        h = (0, eF.Rz)(u),
        m = r.useCallback(() => {
            (0, eG.gk)(eZ.Gd.PIP);
        }, []),
        p = r.useRef(null),
        g = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout()),
        f = g !== eZ.E8.NO_CHAT,
        [I, E] = r.useState(eM.Ay.activityPanelHeight ?? n ?? null),
        C = r.useCallback((e) => {
            eS.Ay.updatedUnsyncedSettings({ activityPanelHeight: e });
        }, []),
        j = r.useRef(null),
        [y, b] = r.useState({ width: 0, height: 0 });
    r.useLayoutEffect(() => {
        if (null == j.current) return;
        let e = new ResizeObserver(() => {
            b({ width: j.current?.clientWidth ?? 0, height: j.current?.clientHeight ?? 0 });
        });
        return (e.observe(j.current), () => e.disconnect());
    }, []);
    let T = y.width / Math.max(y.height, 1) < eZ.B5,
        N = 0,
        v = 0,
        S = (0, eH.A)(s?.id);
    if (!S) {
        let e = y.width,
            n = y.height;
        T
            ? ((n = y.width / eZ.B5) > y.height && (e = (n = y.height) * eZ.B5), (v = (y.height - n) / 2))
            : ((e = Math.min(y.height * eZ.B5)) > y.width && (n = (e = y.width) / eZ.B5), (N = (y.width - e) / 2));
    }
    let R = h.get(s?.id ?? ""),
        L = (0, A.bG)([eU.Ay], () => eU.Ay.getChannelId()),
        M = (0, A.yK)(
            [K.Ay],
            () =>
                null == c
                    ? []
                    : Array.from(R?.embeddedActivity.userIds ?? []).map((e) => K.Ay.getMember(c.guild_id, e)),
            [R, c],
        ),
        P = r.useMemo(() => {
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
                [s, a] = r.useState(!1);
            r.useEffect(() => {
                a(!0);
                let e = setTimeout(() => a(!1), 50);
                return () => clearTimeout(e);
            }, [e]);
            let o = !O.Ay.useReducedMotion && (l || s);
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
        w = (0, eX.G)();
    if (null == s) return null;
    let k = [];
    function U(e) {
        if (null == e || void 0 === e || e === eW.mt) return null;
        let n = P.get(e.id),
            t = n?.nick ?? er.Ay.getName(e);
        return (0, l.jsx)(
            eN.m,
            {
                asContainer: !0,
                text: t,
                position: "bottom",
                children: (0, l.jsx)("img", { src: e.getAvatarURL(c?.guild_id, e9), alt: t, className: e5.my }, e.id),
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
                    className: a()(e5.iE, e7[g], e),
                    ref: p,
                    style: D,
                    children: [
                        i?.(),
                        (0, l.jsx)(eO.A, { type: "embedded-activity", applicationId: s.id }),
                        (0, l.jsxs)("div", {
                            className: e5.lq,
                            children: [
                                f
                                    ? null
                                    : (0, l.jsx)("div", {
                                          className: e5.wx,
                                          children: (0, l.jsx)(_.E, {
                                              color: "text-strong",
                                              variant: "body-md/semibold",
                                              className: e5.qd,
                                              children: s?.name,
                                          }),
                                      }),
                                (0, l.jsx)("div", {
                                    className: a()(e5.ht, { [e5.kK]: S }),
                                    style: { paddingLeft: N, paddingRight: N, paddingTop: v, paddingBottom: v },
                                    ref: j,
                                    children: (0, l.jsx)(eB.A, { className: e5.pU, embedId: (0, ez.A)(t.id, s.id) }),
                                }),
                                null != L
                                    ? (0, l.jsxs)("div", {
                                          className: e5.qr,
                                          children: [
                                              (0, l.jsx)(eW.Ay, {
                                                  renderIcon: !1,
                                                  users: k,
                                                  size: e9,
                                                  max: 6,
                                                  renderUser: U,
                                              }),
                                              (0, l.jsxs)("div", {
                                                  className: e5.Hq,
                                                  children: [
                                                      (0, l.jsxs)("div", {
                                                          className: e5.qi,
                                                          children: [
                                                              (0, l.jsx)(e3, { channelId: L }),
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
                                                          className: e5.pt,
                                                          children: (0, l.jsx)(eD.A, {
                                                              applicationId: s.id,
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
                                                                            (e = s.id),
                                                                            (n = d ?? null),
                                                                            (0, eK.A)({
                                                                                windowKey: eo.MLl.ACTIVITY_POPOUT,
                                                                                openWindow: () =>
                                                                                    eq.h.dispatch({
                                                                                        type: "ACTIVITY_POPOUT_WINDOW_OPEN",
                                                                                    }),
                                                                                onWindowOpened: () =>
                                                                                    (0, eG.gk)(
                                                                                        eZ.Gd.ACTIVITY_POPOUT_WINDOW,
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
function e4(e) {
    let { maxHeight: n, renderExternalHeader: t } = e,
        {
            connectedChannelId: i,
            connectedActivity: r,
            activityPanelMode: s,
        } = (0, ej.cf)([eC.Ay], () => {
            let e = eC.Ay.getConnectedActivityLocation(),
                n = eC.Ay.getSelfEmbeddedActivityForLocation(e);
            return {
                connectedChannelId: (0, e_.H)(e),
                connectedActivity: n,
                activityPanelMode: eC.Ay.getActivityPanelMode(),
            };
        }),
        a = (0, ej.bG)([ey.A], () => ey.A.getWindowOpen(eo.MLl.ACTIVITY_POPOUT));
    if (!(0, eb.Gp)(i)) return null;
    let o = r?.applicationId;
    return s !== eZ.Gd.PANEL || null == o || a || null == i || null == r || (0, eT.A)(i)
        ? null
        : (0, l.jsx)(e8, { maxHeight: n, connectedLocation: r.location, renderExternalHeader: t });
}
var ne = t(90804),
    nn = t(748975),
    nt = t(323073),
    ni = t(964167),
    nl = t(333007),
    nr = t(991690),
    ns = t(627363),
    na = t(828936),
    no = t(631828),
    nd = t(138399),
    nc = t(91242),
    nu = t(672929),
    nh = t(20465),
    nA = t(249288),
    nm = t(251363);
function np(e, n) {
    let [t, i] = r.useState(null);
    return (
        r.useEffect(() => {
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
    let { channelId: n, applicationId: t, surface: i, onOpenChat: s } = e,
        a = (0, nu.A)(t, i),
        o = a?.id ?? null,
        d = (0, A.bG)([nc.A], () => null != o && nc.A.isFrameVisible(o), [o]),
        c = (0, A.bG)([nA.A], () => nA.A.getToastsEnabled(n), [n]),
        u = d && c,
        h = (0, p.Rv)(),
        m = np(o, u),
        g = r.useCallback(
            (e) => {
                (s(), nd.A.jumpToMessage({ channelId: e.channel_id, messageId: e.id, flash: !0 }));
            },
            [s],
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
    nj = t(513845),
    ny = t(522265),
    nb = t(104299),
    n_ = t(246338),
    nT = t(343030),
    nN = t(150861),
    nv = t(11411),
    nS = t(378859),
    nR = t(206600),
    nL = t(130745),
    nO = t(486020),
    nM = t(41234),
    nP = t(728846);
function nD(e) {
    let { applicationId: n, frameId: t } = e,
        i = np(t, !0),
        s = (0, p.Rv)(),
        a = r.useCallback(() => (0, nj.R2)(n, { refresh: !0 }), [n]);
    return null == i || s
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
    let { applicationId: n, channel: t, showChatToasts: i, surface: r } = e,
        { frame: s, state: a } = (0, nR.A)({ applicationId: n, surface: r });
    ((0, nC.A)(n, r), (0, nL.A)(t.id));
    let o = (0, na.l)(s?.id);
    switch (a) {
        case nR.n.Launched:
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(nv.A, { frameId: s.id, level: nT.A.WithinAppContent, className: nP.Z7 }),
                    o ? (0, l.jsx)(nD, { applicationId: n, frameId: s.id }) : null,
                    i
                        ? (0, l.jsx)(nf, {
                              channelId: t.id,
                              applicationId: n,
                              surface: r,
                              onOpenChat: () => (0, nI.ci)(t.getGuildId(), t.id),
                          })
                        : null,
                ],
            });
        case nR.n.RenderingElsewhere:
            return (0, l.jsx)(nS.A, { className: nP.wk, description: z.intl.string(z.t["2KIDX+"]) });
        case nR.n.NoApplication:
            return (0, l.jsx)(nS.A, { className: nP.wk, description: z.intl.string(z.t.izggZO) });
        case nR.n.DoesNotSupportSurface:
            return (0, l.jsx)(nS.A, { className: nP.wk, description: z.intl.string(z.t["iUWcU/"]) });
        case nR.n.Error:
            return (0, l.jsx)(nS.A, {
                className: nP.wk,
                heading: z.intl.string(z.t.VquUff),
                error: z.intl.string(z.t["Sd9D/R"]),
            });
        case nR.n.AwaitingLaunch:
        case nR.n.Loading:
            return (0, l.jsx)(nS.j, { className: nP.wk });
    }
}
function nk(e) {
    let { applicationId: n, onLaunch: t } = e,
        { data: i } = (0, ns.YY)(n);
    return (0, l.jsx)(nS.A, {
        className: nP.wk,
        icon:
            i?.icon != null
                ? (0, l.jsx)("img", {
                      alt: "",
                      src: nO.Ay.getApplicationIconURL({ id: i.id, icon: i.icon, size: 64 }),
                      className: nP.Z2,
                  })
                : i?.conjureProjectId != null
                  ? (0, l.jsx)(nb.A, {
                        applicationId: i.id,
                        name: i.name,
                        glyphSize: (0, ny.w)(64).glyphSize,
                        className: nP.Z2,
                    })
                  : null,
        heading: i?.name,
        action: (0, l.jsx)(f.$, { text: z.intl.string(z.t.PPYvuv), onClick: t }),
    });
}
function nU(e) {
    let { applicationId: n, channel: t } = e,
        i = r.useMemo(() => ({ type: nr.U.APP_CHANNEL, channelId: t.id, guildId: t.guild_id }), [t.id, t.guild_id]),
        s = (0, h.zy)().state?.appChannelClosed ?? !1,
        { isClosed: a, launch: o } = (0, nM.A)({ applicationId: n, surface: i, shouldStartClosed: () => s });
    return a ? (0, l.jsx)(nk, { applicationId: n, onLaunch: o }) : (0, l.jsx)(nw, { ...e, surface: i });
}
function nG(e) {
    let n,
        t,
        i,
        s,
        { channel: a } = e,
        o = (0, no.a)(a),
        d = a.application_id ?? o;
    (0, nN.A)(a);
    let c = (0, n_.w$)(a, "AppChannel"),
        u =
            ((n = a.id),
            (t = (0, nI.HP)(n)),
            (i = (0, A.bG)([e1.Ay], () => e1.Ay.hasUnread(n) || e1.Ay.wasUnreadOnSelect(n), [n])),
            (s = r.useRef(!0)),
            r.useEffect(() => {
                s.current = !0;
            }, [n]),
            r.useEffect(() => {
                c &&
                    i &&
                    s.current &&
                    ((s.current = !1), null == nE.Ay.getSidebarState(n) && (0, nI.ci)(a.getGuildId(), n));
            }, [c, i, a, n]),
            r.useEffect(() => {
                function e(e) {
                    e.channelId === n && (s.current = !1);
                }
                return (eq.h.subscribe("MESSAGE_CREATE", e), () => eq.h.unsubscribe("MESSAGE_CREATE", e));
            }, [n]),
            t);
    return null == d
        ? (0, l.jsx)(nS.A, {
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
var nV = t(995102),
    nB = t(288104),
    nW = t(358618),
    nY = t(983851),
    nz = t(58736),
    nX = t(152916);
function nq(e) {
    let { frame: n } = e,
        t = (0, nX.A)(n);
    return null == t
        ? null
        : (0, l.jsx)(nz.Ay.Icon, {
              icon: t.muted ? nW.VoiceXIcon : nY.VoiceNormalIcon,
              tooltip: t.label,
              "aria-label": t.label,
              onClick: t.toggle,
          });
}
var n$ = t(534890);
function nK(e) {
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
    (0, e2.Vo)({ event: eo.jej.FOCUS_CHAT_BUTTON, handler: s });
    let a = (0, nI.HP)(n),
        o = (0, A.bG)([ek.A], () => ek.A.getBasicChannel(n)?.guild_id, [n]);
    return (0, l.jsx)(nz.In, {
        ref: i,
        tooltip: a ? z.intl.string(z.t["5MstTl"]) : z.intl.string(z.t.kkKapG),
        icon: n$.ChatIcon,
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
var nZ = t(967198);
function nQ(e) {
    let { channelId: n } = e,
        t = (0, A.bG)([nE.Ay], () => nE.Ay.getSection(n)),
        i = (0, A.bG)([nZ.A], () => nZ.A.getGuildId()),
        r = t === eo.YvQ.MEMBERS;
    return (0, l.jsx)(nz.In, {
        tooltip: r ? z.intl.string(z.t.Axvx8c) : z.intl.string(z.t.gxChDx),
        icon: S.GroupIcon,
        onClick: function () {
            (eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_TOGGLED, { channel_id: n, guild_id: i, member_list_open: !r }),
                E.A.toggleMembersSection());
        },
        selected: r,
    });
}
var nJ = t(187360),
    n0 = t(621466),
    n1 = t(453903),
    n2 = t(477782),
    n6 = t(12470),
    n3 = t(811893),
    n5 = t(70688),
    n9 = t(663417),
    n7 = t(268791),
    n8 = t(729475),
    n4 = t(265872),
    te = t(165862),
    tn = t(885574),
    tt = t(346411),
    ti = t(365199),
    tl = t(586486),
    tr = t(439061),
    ts = t(625180),
    ta = t(284468),
    to = t(156548),
    td = t(646973),
    tc = t(100663),
    tu = t(253932),
    th = t(475815),
    tA = t(615606),
    tm = t(165610);
function tp(e) {
    let { channel: n, isConjured: i, isLurking: s = !1, notificationItems: a } = e,
        [o, d] = r.useState(!1),
        c = r.useRef(null),
        u = tu.Q_.useSetting(),
        h = (0, tl.A)(n, "app_channel_header"),
        A = (0, tA.q)(n)?.bot,
        m = r.useMemo(
            () => ({ type: nr.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        g = (0, nu.A)(n.application_id ?? null, m),
        f = (0, tm.x1)(g) && g.data.proxyTicketRefreshing,
        x = (0, tr.A)(n, "AppChannelHeaderOverflowMenu", { includeSettings: !1 }),
        I = s ? null : x.remix,
        E = null != I || null != x.edit,
        { canPopout: C, isPoppedOut: j, popOut: y, popIn: b } = (0, td.A)(g),
        _ = r.useCallback(() => {
            null == g || f || ts.A.refreshProxyTicket(g.id, { refresh: !0 });
        }, [g, f]),
        T = z.intl.string(z.t["UKOtz+"]),
        N = (0, tm.x1)(g);
    if (!N && null == A && null == h && !E && null == a) return null;
    function v() {
        return (0, tm.x1)(g)
            ? (0, l.jsx)(n2.Dr, {
                  id: "close-app",
                  label: z.intl.string(z.t.VkMnR2),
                  action: () => (0, ta.A)(g.id),
                  icon: n5.DoorExitIcon,
                  leadingAccessory: { type: "icon", icon: n5.DoorExitIcon },
              })
            : null;
    }
    function S() {
        return N
            ? (0, l.jsx)(n2.Dr, {
                  id: "reload-app",
                  label: z.intl.string(z.t.kHie4V),
                  action: _,
                  icon: n9.RefreshIcon,
                  leadingAccessory: { type: "icon", icon: n9.RefreshIcon },
                  disabled: f,
              })
            : null;
    }
    function R() {
        let e = (0, tm.x1)(g) && !j ? (0, to.fl)(g.id) : null;
        return null != e && (0, th.Ub)(e)
            ? (0, l.jsx)(n2.Dr, {
                  id: "full-screen-app",
                  label: z.intl.string(z.t.OIDkcp),
                  icon: n8.FullscreenEnterIcon,
                  leadingAccessory: { type: "icon", icon: n8.FullscreenEnterIcon },
                  action: () => (0, th.tl)(e),
              })
            : null;
    }
    let L =
        u && N && null != g.data.iframeId
            ? (0, l.jsx)(n2.Dr, {
                  id: "view-app-launch-trace",
                  label: z.intl.string(z.t["9DOyj6"]),
                  icon: n7.SpeedometerIcon,
                  leadingAccessory: { type: "icon", icon: n7.SpeedometerIcon },
                  action: () =>
                      (0, p.mM)(async () => {
                          let { default: e } = await Promise.all([
                              t.e(733869),
                              t.e(74744),
                              t.e(510016),
                              t.e(66186),
                          ]).then(t.bind(t, 677969));
                          return (n) => (0, l.jsx)(e, { ...n, frameId: g.id, returnRef: c });
                      }),
              })
            : null;
    return (0, l.jsx)(n4.Y, {
        targetElementRef: c,
        shouldShow: o,
        animation: n4.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: (e, n) => {
            if ("user:escape" === n && (0, n0.vq)(document.activeElement, HTMLIFrameElement)) return n1.o;
            d(!1);
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsxs)(te.W, {
                "data-menu-migrated": !0,
                navId: "app-channel-header-overflow",
                onClose: t,
                onSelect: t,
                "aria-label": z.intl.string(z.t.Xm41aV),
                children: [
                    i
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  N
                                      ? (0, l.jsxs)(n2.rX, {
                                            children: [
                                                N
                                                    ? j
                                                        ? (0, l.jsx)(n2.Dr, {
                                                              id: "pop-in-app",
                                                              label: z.intl.string(z.t["NKV/MO"]),
                                                              icon: n6.WindowReturnIcon,
                                                              leadingAccessory: {
                                                                  type: "icon",
                                                                  icon: n6.WindowReturnIcon,
                                                              },
                                                              action: b,
                                                          })
                                                        : C
                                                          ? (0, l.jsx)(n2.Dr, {
                                                                id: "pop-out-app",
                                                                label: z.intl.string(z.t["3Zypbv"]),
                                                                icon: n3.WindowLaunchIcon,
                                                                leadingAccessory: {
                                                                    type: "icon",
                                                                    icon: n3.WindowLaunchIcon,
                                                                },
                                                                action: y,
                                                            })
                                                          : null
                                                    : null,
                                                R(),
                                                x.showOverlay,
                                            ],
                                        })
                                      : null,
                                  N || E
                                      ? (0, l.jsxs)(n2.rX, { children: [I, x.edit, x.devicePermissions, S(), v()] })
                                      : null,
                              ],
                          })
                        : N
                          ? (0, l.jsxs)(n2.rX, { children: [R(), S(), v()] })
                          : null,
                    null != a ? (0, l.jsx)(n2.rX, { children: a }) : null,
                    null != A || null != L || null != h
                        ? (0, l.jsxs)(n2.rX, {
                              children: [
                                  null != A
                                      ? (0, l.jsx)(n2.Dr, {
                                            id: "app-info",
                                            label: z.intl.string(z.t.Sh2z9g),
                                            action: () =>
                                                (0, tc.openUserProfileModal)({
                                                    userId: A.id,
                                                    guildId: n.guild_id,
                                                    channelId: n.id,
                                                }),
                                            leadingAccessory: { type: "icon", icon: tn.CircleInformationIcon },
                                        })
                                      : null,
                                  null != L
                                      ? (0, l.jsx)(n2.Dr, {
                                            id: "debug",
                                            label: z.intl.string(z.t.KBoWg9),
                                            iconLeft: tt.WrenchIcon,
                                            leadingAccessory: { type: "icon", icon: tt.WrenchIcon },
                                            children: L,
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
            return (0, l.jsx)(nz.Ay.Icon, {
                ...e,
                ref: c,
                onClick: () => d((e) => !e),
                tooltip: t ? null : T,
                icon: ti.MoreHorizontalIcon,
                "aria-label": T,
                selected: t,
            });
        },
    });
}
function tg(e) {
    let { frame: n } = e,
        { canPopout: t, isPoppedOut: i, popOut: r, popIn: s } = (0, td.A)(n);
    return (0, tm.x1)(n)
        ? i
            ? (0, l.jsx)(nz.In, {
                  icon: n6.WindowReturnIcon,
                  tooltip: z.intl.string(z.t["NKV/MO"]),
                  "aria-label": z.intl.string(z.t["NKV/MO"]),
                  onClick: s,
              })
            : t
              ? (0, l.jsx)(nz.In, {
                    icon: n3.WindowLaunchIcon,
                    tooltip: z.intl.string(z.t["3Zypbv"]),
                    "aria-label": z.intl.string(z.t["3Zypbv"]),
                    onClick: r,
                })
              : null
        : null;
}
function tf(e) {
    let { channel: n } = e,
        t = r.useMemo(
            () => ({ type: nr.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        i = (0, nu.A)(n.application_id ?? null, t);
    return (0, l.jsx)(tg, { frame: i });
}
function tx(e) {
    let { channel: n, isLurking: t } = e,
        i = r.useMemo(
            () => ({ type: nr.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        s = (0, nu.A)(n.application_id ?? null, i),
        a = (0, nV.A)(n),
        o = (0, nB.A)(n);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(nq, { frame: s }),
            (0, l.jsx)(nQ, { channelId: n.id }),
            (0, l.jsx)(nK, { channelId: n.id }),
            (0, l.jsx)(tp, {
                channel: n,
                isConjured: !0,
                isLurking: t,
                notificationItems: t ? null : (0, l.jsxs)(l.Fragment, { children: [a, o] }),
            }),
        ],
    });
}
function tI(e) {
    let { channel: n, isLurking: t } = e;
    return (0, n_.w$)(n, "AppChannelHeaderActions")
        ? (0, l.jsx)(tx, { channel: n, isLurking: t })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(tf, { channel: n }),
                  t ? null : (0, l.jsx)(nJ.A, { channel: n }),
                  (0, l.jsx)(nQ, { channelId: n.id }),
                  (0, l.jsx)(nK, { channelId: n.id }),
                  (0, l.jsx)(tp, { channel: n, isConjured: !1 }),
              ],
          });
}
var tE = t(128376);
let tC = /^\/channels\/[^/]+\/(\d+)\/\d+$/;
var tj = t(568598),
    ty = t(628983),
    tb = t(164617),
    t_ = t(355622),
    tT = t(689874),
    tN = t(499466),
    tv = t(258576);
function tS(e) {
    let { channel: n } = e,
        t = (0, A.bG)([nc.A], () => nc.A.getFramesForChannel(n.id).find((e) => (0, tm.x1)(e)), [n.id]),
        i = (0, ns.YY)(t?.applicationId).data,
        r = (0, tN.m0)({ guildId: n.guild_id, location: "ConjureHostedAppCloseButton" });
    if (null == t || i?.conjureProjectId == null || !r) return null;
    let s = z.intl.string(tv.default["/TlGcK"]);
    return (0, l.jsx)(nz.Ay.Icon, {
        icon: n5.DoorExitIcon,
        tooltip: s,
        "aria-label": s,
        onClick: () => (0, ta.A)(t.id),
    });
}
var tR = t(828488),
    tL = t(268218),
    tO = t(726249),
    tM = t(334738),
    tP = t(208882),
    tD = t(938764),
    tw = t(519480),
    tk = t(352123),
    tU = t(302125),
    tG = t(130696);
let tF = function (e) {
    let { guild: n, onAddGuild: i } = e,
        s = r.useCallback(() => {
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
        className: tG.h2,
        children: [
            (0, l.jsx)("img", { className: tG.hd, alt: "", src: t(668778) }),
            (0, l.jsx)(R.D, {
                className: tG._U,
                variant: "heading-xl/semibold",
                children: z.intl.format(z.t.vyvrpC, { guildName: n.name }),
            }),
            (0, l.jsx)(_.E, { variant: "body-md/normal", className: tG.YI, children: z.intl.string(z.t.WypE0i) }),
            null != i
                ? (0, l.jsx)(tU.E, {
                      className: tG.c5,
                      iconUrl: t(928202),
                      header: z.intl.string(z.t.hyK15i),
                      completed: !1,
                      onClick: i,
                  })
                : null,
            (0, l.jsx)(tU.E, {
                className: tG.c5,
                iconUrl: t(799258),
                header: z.intl.string(z.t.L4bwJ9),
                completed: !1,
                onClick: s,
            }),
        ],
    });
};
var tH = t(683438),
    tV = t(516521),
    tB = t(761508),
    tW = t(765671),
    tY = t(23815),
    tz = t(939249),
    tX = t(22231),
    tq = t(778858),
    t$ = t(573435),
    tK = t(101555),
    tZ = t(682163),
    tQ = t(714991),
    tJ = t(776231),
    t0 = t(345942),
    t1 = t(71393),
    t2 = t(537975),
    t6 = t(682557),
    t3 = t(524058);
let t5 = r.memo(function (e) {
    let { onClick: n } = e;
    return (0, l.jsxs)(tz.D, {
        onClick: n,
        className: t3.Eo,
        children: [
            (0, l.jsx)("img", { alt: "", src: "/assets/0b31557cff3db10f.svg" }),
            (0, l.jsx)(_.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                className: t3.Kk,
                children: z.intl.string(z.t.H9jxS1),
            }),
        ],
    });
});
function t9(e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        o = r.useRef(null),
        { canEdit: d } = (0, tk.A)(n);
    return (0, l.jsx)("div", {
        className: a()(t3.fc, { [t3.QX]: i }),
        children: (0, l.jsxs)(tK.Ay, {
            children: [
                d
                    ? (0, l.jsx)(eN.m, {
                          text: z.intl.string(z.t.XnuOvN),
                          children: (0, l.jsx)(tK.$n, {
                              onClick: () => {
                                  (0, p.mM)(async () => {
                                      let { default: e } = await Promise.all([t.e(533651), t.e(988869)]).then(
                                          t.bind(t, 201700),
                                      );
                                      return (t) => (0, l.jsx)(e, { ...t, entry: n });
                                  });
                              },
                              "aria-label": z.intl.string(z.t.XnuOvN),
                              children: (0, l.jsx)(tX.PencilIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: t3.IQ,
                              }),
                          }),
                      })
                    : null,
                (0, l.jsx)(t6.A, {
                    targetElementRef: o,
                    onRequestOpen: () => s(!0),
                    onRequestClose: () => s(!1),
                    entry: n,
                    hideEditButton: !0,
                    children: (e) => {
                        let { onClick: n, ...t } = e;
                        return (0, l.jsx)(eN.m, {
                            text: z.intl.string(z.t["UKOtz+"]),
                            children: (0, l.jsx)(tK.$n, {
                                ...t,
                                onClick: (e) => {
                                    n(e);
                                },
                                ref: o,
                                "aria-label": z.intl.string(z.t["UKOtz+"]),
                                children: (0, l.jsx)(ti.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: t3.IQ,
                                }),
                            }),
                        });
                    },
                }),
            ],
        }),
    });
}
let t7 = r.memo(function (e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        a = null != (0, A.bG)([t1.A], () => t1.A.getGuild(n.guildId)),
        o = nO.Ay.getGuildSplashURL({ id: n.guildId, splash: n.splash, size: 300 * (0, tJ.mZ)() }),
        d = nO.Ay.getGuildIconURL({ id: n.guildId, icon: n.icon, size: 40 }) ?? void 0,
        c = z.intl.string(z.t.VJlc0S);
    return (
        a && (c = z.intl.string(z.t.cqWE2Z)),
        (0, l.jsxs)("div", {
            className: t3.Nr,
            onContextMenu: function (e) {
                (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.resolve().then(t.bind(t, 283354));
                    return (t) => (0, l.jsx)(e, { ...t, entry: n });
                });
            },
            children: [
                (0, l.jsxs)("div", {
                    className: t3.MY,
                    children: [
                        (0, l.jsx)("div", {
                            className: t3.Yi,
                            children: null != o && (0, l.jsx)("img", { src: o, alt: "", className: t3.j0 }),
                        }),
                        (0, l.jsx)("div", {
                            className: t3.$f,
                            children: (0, l.jsx)(t$.Ay, {
                                mask: t$.Ay.Masks.SQUIRCLE,
                                width: 48,
                                height: 48,
                                children: (0, l.jsx)("div", {
                                    className: t3.SA,
                                    children: (0, l.jsx)(tZ.Ay, {
                                        className: t3.rZ,
                                        iconSrc: d,
                                        guild: (0, t2.xi)(n),
                                        size: tZ.Ay.Sizes.MEDIUM,
                                        active: !0,
                                    }),
                                }),
                            }),
                        }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: t3.OA,
                    children: [
                        (0, l.jsxs)("div", {
                            className: t3.DD,
                            children: [
                                (0, l.jsx)(tQ.A, { className: t3.n2, guild: n }),
                                (0, l.jsx)(_.E, {
                                    className: t3.J5,
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                        (0, l.jsx)(_.E, {
                            className: t3.h_,
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: n.description,
                        }),
                        (0, l.jsxs)("div", {
                            className: t3.Fj,
                            children: [
                                null != n.approximatePresenceCount &&
                                    (0, l.jsxs)("div", {
                                        className: t3.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: t3.JX }),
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
                                        className: t3.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: t3.Li }),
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
                            className: t3.PD,
                            children: (0, l.jsx)(f.$, {
                                loading: i,
                                variant: a ? "secondary" : "active",
                                onClick: async function () {
                                    s(!0);
                                    try {
                                        a
                                            ? (0, t0.u)(n.guildId)
                                            : await tq.A.joinGuild(n.guildId, { source: eo.Q4z.DIRECTORY_ENTRY });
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
                (0, l.jsx)(t9, { entry: n }),
            ],
        })
    );
});
var t8 = t(946116),
    t4 = t(844086),
    ie = t(770679);
function it(e) {
    let { searchQuery: n, setSearchQuery: t, handleClearSearch: i, handleSearchKeyPress: r } = e,
        { ref: s, width: o } = (0, tW.Ay)();
    return (0, l.jsxs)("div", {
        ref: s,
        className: ie.wx,
        children: [
            (0, l.jsx)("div", { className: ie.y2, children: (0, l.jsx)(tY.A, {}) }),
            (0, l.jsx)("div", {
                className: ie.AZ,
                children: (0, l.jsxs)("div", {
                    className: a()(ie.VW, { [ie.eO]: null != o && o <= 800 }),
                    children: [
                        (0, l.jsx)(R.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: z.intl.string(z.t.IT7qoC),
                        }),
                        (0, l.jsx)(_.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            className: ie.R_,
                            children: z.intl.string(z.t["5PoYts"]),
                        }),
                        (0, l.jsx)("div", {
                            className: ie.MT,
                            children: (0, l.jsx)(tH.I, {
                                query: n,
                                "aria-label": z.intl.string(z.t.nL2wKD),
                                placeholder: z.intl.string(z.t.nL2wKD),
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
let ii = function (e) {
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
        isLoading: m,
    } = e;
    return (0, l.jsx)("div", {
        className: t4.$$,
        children: (0, l.jsxs)(tV.Gt, {
            className: t4.XG,
            children: [
                (0, l.jsx)(it, { searchQuery: s, setSearchQuery: a, handleClearSearch: o, handleSearchKeyPress: d }),
                (0, l.jsx)(tV.Ch, {
                    orientation: "horizontal",
                    children: (0, l.jsxs)(tB.V, {
                        className: ie.$H,
                        type: "top",
                        look: "brand",
                        selectedItem: c,
                        onItemSelect: function (e) {
                            u(e);
                        },
                        children: [
                            (0, l.jsx)(
                                tB.V.Item,
                                { className: ie.YU, id: t8.mU.ALL, children: `${z.intl.string(z.t.hEAa2a)} (${A})` },
                                t8.mU.ALL,
                            ),
                            (0, t8.g2)(n.id).map((e) => {
                                let { value: n, label: t } = e;
                                return (0, l.jsx)(
                                    tB.V.Item,
                                    { className: ie.YU, id: n, children: `${t} ${null != h[n] ? `(${h[n]})` : ""}` },
                                    n,
                                );
                            }),
                        ],
                    }),
                }),
                m && null == t
                    ? (0, l.jsx)(g.y, { className: t4.u1 })
                    : t?.map((e, n) =>
                          (0, l.jsxs)(
                              r.Fragment,
                              {
                                  children: [
                                      void 0 !== e.header
                                          ? (0, l.jsx)(_.E, {
                                                variant: "body-md/semibold",
                                                className: ie.bV,
                                                children: e.header,
                                            })
                                          : null,
                                      (0, l.jsxs)("div", {
                                          className: t4.vY,
                                          children: [
                                              e.entries.map((e) => (0, l.jsx)(t7, { entry: e }, e.guildId)),
                                              e.appendEndCard && null != i ? (0, l.jsx)(t5, { onClick: i }) : null,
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
var il = t(370876),
    ir = t(28863),
    is = t(95362),
    ia = t(792831),
    io = t(211862);
let id = function (e) {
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
    if (c) n = (0, l.jsx)("div", { className: t4.$$, children: (0, l.jsx)(g.y, { className: t4.u1 }) });
    else if (0 === d.length) {
        let e =
            null != o
                ? z.intl.format(z.t.qWFupn, {
                      addServerHook: function (e, n) {
                          return (0, l.jsx)(ir.Anchor, { onClick: o, children: e }, n);
                      },
                  })
                : z.intl.string(z.t.vYyEnv);
        n = (0, l.jsxs)("div", {
            className: io.Je,
            children: [
                (0, l.jsx)(R.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: z.intl.string(z.t["6HXiuE"]),
                }),
                (0, l.jsx)(_.E, { variant: "body-md/normal", color: "text-default", className: io.av, children: e }),
            ],
        });
    } else n = (0, l.jsx)("div", { className: t4.vY, children: d.map((e) => (0, l.jsx)(t7, { entry: e }, e.guildId)) });
    return (0, l.jsx)("div", {
        className: t4.$$,
        children: (0, l.jsxs)(is.Ar, {
            className: t4.XG,
            children: [
                (0, l.jsxs)("div", {
                    className: io.wL,
                    children: [
                        (0, l.jsxs)("div", {
                            className: io.Dr,
                            children: [
                                (0, l.jsx)(tz.D, {
                                    onClick: s,
                                    className: io.UE,
                                    children: (0, l.jsx)(ia.A, { direction: ia.A.Directions.LEFT }),
                                }),
                                (0, l.jsx)(R.D, {
                                    variant: "heading-xl/semibold",
                                    className: io.s7,
                                    children: z.intl.format(z.t.UkOHRd, { numResults: d.length, query: r }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(tH.I, {
                            query: t,
                            "aria-label": z.intl.string(z.t.nL2wKD),
                            placeholder: z.intl.string(z.t.nL2wKD),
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
var ic = t(650583);
let iu = function (e) {
    let { channel: n, guild: i } = e,
        {
            currentCategoryId: s,
            directoryEntries: a,
            categoryCounts: o,
            allEntriesCount: d,
            isLoading: c,
        } = (0, A.cf)([tw.A], () => {
            let e = tw.A.getCurrentCategoryId(n.id),
                t = tw.A.getDirectoryEntries(n.id, e === t8.mU.ALL ? null : e),
                i = tw.A.getDirectoryCategoryCounts(n.id);
            return {
                currentCategoryId: e,
                directoryEntries: t,
                categoryCounts: i,
                allEntriesCount: tw.A.getDirectoryAllEntriesCount(n.id),
                isLoading: tw.A.isFetching(),
            };
        });
    r.useEffect(
        () => () => {
            let e = e1.Ay.lastMessageId(n.id);
            null != e &&
                (0, tM.I_)(
                    n.id,
                    { object: eo.ZSU.ACK_GUILD_DIRECTORY_CHANNEL_VIEWED, objectType: eo.btD.ACK_AUTOMATIC },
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
                          if (n !== t8.mU.ALL) return [{ entries: (0, il._t)(e), appendEndCard: !0 }];
                          let t = [],
                              i = (0, il.A3)(e),
                              l = new Set(i.map((e) => e.guildId));
                          i.length > 0 && t.push({ header: z.intl.string(z.t.CbaapP), entries: i, appendEndCard: !1 });
                          let r = e.filter((e) => !l.has(e.guildId));
                          return (
                              (r = (0, il.DN)(r)).length > 0 &&
                                  t.push({ header: z.intl.string(z.t.wxbhEe), entries: r, appendEndCard: !0 }),
                              t
                          );
                      })(Object.values(a), s)
                    : null,
            [a, s],
        ),
        {
            mostRecentQuery: h,
            searchFetching: m,
            searchResults: f,
        } = (0, A.cf)([tD.A], () => {
            let { mostRecentQuery: e, fetching: t } = tD.A.getSearchState(n.id);
            return { mostRecentQuery: e, searchFetching: t, searchResults: tD.A.getSearchResults(n.id, e) };
        }),
        [x, I] = r.useState(h),
        E = "" !== h,
        C = { mostRecentQuery: h },
        j = r.useRef(C);
    (r.useEffect(() => {
        j.current = C;
    }),
        r.useEffect(() => {
            let { mostRecentQuery: e } = j.current;
            (tP.Yc(n.id), tP.YS(n.id), I(e));
        }, [n.id]),
        r.useEffect(() => {
            et.default.track(eo.HAw.GUILD_DIRECTORY_CHANNEL_VIEWED, {
                directory_channel_id: n.id,
                directory_guild_id: i.id,
                primary_category_id: s,
            });
        }, [n.id, i.id, s]));
    let y = (0, tk.b)(n),
        b = r.useMemo(
            () =>
                y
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
                                      currentCategoryId: s === t8.mU.ALL ? null : s,
                                  });
                          });
                      }
                    : void 0,
            [y, i.name, i.id, n.id, s],
        );
    function _(e) {
        0 !== x.trim().length &&
            e.key === ic.dh.ENTER &&
            (tP.Se(n.id, x),
            et.default.track(eo.HAw.GUILD_DIRECTORY_SEARCH, { directory_channel_id: n.id, directory_guild_id: i.id }));
    }
    function T() {
        (I(""), tP.BA(n.id));
    }
    return E
        ? (0, l.jsx)(id, {
              searchQuery: x,
              setSearchQuery: I,
              mostRecentQuery: h,
              handleSearchKeyPress: _,
              handleClearSearch: T,
              handleCreateOrAddGuild: b,
              searchResults: f,
              searchFetching: m,
          })
        : null == u && null == s
          ? (0, l.jsx)("div", { className: t4.$$, children: (0, l.jsx)(g.y, { className: t4.u1 }) })
          : u?.length === 0 && null == s
            ? (0, l.jsx)("div", { className: t4.$$, children: (0, l.jsx)(tF, { guild: i, onAddGuild: b }) })
            : (0, l.jsx)(ii, {
                  channel: n,
                  searchQuery: x,
                  setSearchQuery: I,
                  handleSearchKeyPress: _,
                  handleClearSearch: T,
                  handleCreateOrAddGuild: b,
                  currentCategoryId: s,
                  handleSelectCategory: function (e) {
                      tP.uU(n.id, e);
                  },
                  directoryEntries: u,
                  categoryCounts: o,
                  allEntriesCount: d,
                  isLoading: c,
              });
};
var ih = t(826673),
    iA = t(93055),
    im = t(47167),
    ip = t(5206),
    ig = t(353428),
    ix = t(288254),
    iI = t(873614),
    iE = t(649852),
    iC = t.n(iE),
    ij = t(789645),
    iy = t(163126),
    ib = t(182061),
    i_ = t(886393),
    iT = t(307623),
    iN = t(660273),
    iv = t(804006),
    iS = t(707792),
    iR = t(41402),
    iL = t(271456),
    iO = t(200273),
    iM = t(565846),
    iP = t(57907),
    iD = t(375500),
    iw = t(707653),
    ik = t(50268),
    iU = t(378570),
    iG = t(431725),
    iF = t(713608),
    iH = t(473503),
    iV = t(474196),
    iB = t(267102),
    iW = t(474397),
    iY = t(486974),
    iz = t(964079);
function iX(e) {
    let { channel: n } = e,
        t = r.useContext(et.Ig),
        i = (0, iB.aL)(),
        s = z.intl.string(iz.default["Beo/7v"]),
        { firstMessage: a } = (0, iH.OA)(n),
        o = a?.messageSnapshots?.[0],
        d = o?.moderatorReport?.reported_user_id;
    return n.isModeratorReportChannel() && null != d
        ? (0, l.jsx)(nz.Ay.Icon, {
              onClick: function () {
                  null != d &&
                      ((0, iU.iN)(n.id),
                      (0, iW.A)(),
                      (0, iV.z)(n.guild_id, d, n.id, {
                          modViewPanel: iY.g.INFO,
                          sourceLocation: location ?? t.location,
                      }),
                      i.dispatch(eo.jej.POPOUT_CLOSE));
              },
              tooltip: s,
              icon: iF.ModerationIcon,
              "aria-label": s,
          })
        : null;
}
var iq = t(780338),
    i$ = t(782603),
    iK = t(857071),
    iZ = t(607508),
    iQ = t(914703),
    iJ = t(37411);
function i0(e) {
    let { channel: n } = e,
        t = (0, iZ.X)(n),
        [i, s] = r.useState(!1),
        a = r.useRef(null),
        o = (0, A.bG)([iK.A], () => null != n.guild_id && iK.A.isLurking(n.guild_id));
    if (
        (r.useEffect(() => {
            function e() {
                return s(!0);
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
    return (0, l.jsx)(n4.Y, {
        targetElementRef: a,
        shouldShow: i,
        animation: n4.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => s(!1),
        renderPopout: (e) =>
            (0, l.jsx)(iQ.A, { ...e, channel: n, navId: "thread-context", label: z.intl.string(z.t["1NBjqb"]) }),
        children: (e, n) => {
            let { isShown: i } = n;
            return (0, l.jsx)(nz.Ay.Icon, {
                ...e,
                ref: a,
                onClick: () => s((e) => !e),
                tooltip: i ? null : d,
                icon: t === iJ.CP.NO_MESSAGES ? iq.BellSlashIcon : i$.BellIcon,
                "aria-label": d,
                selected: i,
            });
        },
    });
}
var i1 = t(747926);
function i2(e) {
    let { channel: n } = e,
        [t, i] = r.useState(!1),
        s = r.useRef(null);
    function a() {
        i((e) => !e);
    }
    let o = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(n4.Y, {
        targetElementRef: s,
        shouldShow: t,
        animation: n4.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => i(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(i6, { ...e, channel: n });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nz.Ay.Icon, {
                ...e,
                ref: s,
                onClick: a,
                tooltip: t ? null : o,
                icon: ti.MoreHorizontalIcon,
                "aria-label": o,
                selected: t,
            });
        },
    });
}
function i6(e) {
    let { channel: n, closePopout: t, onSelect: i } = e,
        r = (0, iN.A)(n, "Sidebar Overflow"),
        s = (0, iv.A)(n, "Sidebar Overflow"),
        a = (0, iR.A)(n),
        o = (0, iP.A)(n),
        d = (0, iD.A)(n),
        c = (0, ib.A)(n),
        u = (0, iS.A)(n),
        h = (0, iM.A)(n.id),
        A = (0, iO.A)(n),
        m = (0, iT.A)(n),
        p = (0, i_.A)(n),
        g = (0, ik.A)({ id: n.id, label: z.intl.string(z.t.DQ797g) }),
        f = (0, iw.A)(n),
        x = (0, iL.A)(n),
        I = (0, iy.$)(1e3);
    function E() {
        (0, iU.iN)(n.id);
    }
    function C(e) {
        let t = iC()(() => {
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
    return (0, l.jsxs)(te.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: t,
        "aria-label": z.intl.string(z.t["1NBjqb"]),
        onSelect: i,
        children: [
            (0, l.jsxs)(n2.rX, {
                children: [r, (0, l.jsx)(n2.Dr, { id: "open", label: z.intl.string(z.t.IxVmZi), action: E })],
            }),
            (0, l.jsxs)(n2.rX, { children: [o, d] }),
            (0, l.jsxs)(n2.rX, { children: [A, a, h, x] }),
            (0, l.jsxs)(n2.rX, {
                children: [
                    (0, l.jsx)(n2.Dr, {
                        id: "search",
                        label: z.intl.string(z.t["5h0QOP"]),
                        icon: n3.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: n3.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.FOCUS_SEARCH, { prefillCurrentChannel: !1 });
                            }),
                                E());
                        },
                    }),
                    (0, l.jsx)(n2.Dr, {
                        id: "pins",
                        label: z.intl.string(z.t["2BSH7n"]),
                        icon: n3.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: n3.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.TOGGLE_CHANNEL_PINS);
                            }),
                                E());
                        },
                    }),
                ],
            }),
            (0, l.jsxs)(n2.rX, { children: [f, c, u, m] }),
            (0, l.jsx)(n2.rX, { children: s }),
            (0, l.jsxs)(n2.rX, { children: [p, g] }),
        ],
    });
}
function i3(e) {
    let { channel: n, baseChannelId: t } = e,
        i = (0, l.jsx)(nz.Ay.Icon, {
            icon: ij.XSmallIcon,
            tooltip: z.intl.string(z.t.cpT0Cq),
            onClick: () => (0, i1.xu)((0, iG.j0)(n), t ?? n.parent_id),
        });
    return n.isMediaThread()
        ? i
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  n.isForumPost() ? null : (0, l.jsx)(i0, { channel: n }),
                  n.isModeratorReportChannel() ? (0, l.jsx)(iX, { channel: n }) : null,
                  (0, l.jsx)(i2, { channel: n }),
                  i,
              ],
          });
}
var i5 = t(31717),
    i9 = t(853742),
    i7 = t(85190);
function i8(e) {
    let { channelId: n } = e,
        i = (0, A.bG)([ek.A], () => ek.A.getChannel(n)),
        s = (0, A.bG)([ek.A], () => ek.A.getChannel(i?.parent_id)),
        a = (0, A.bG)([t1.A], () => t1.A.getGuild(i?.getGuildId())),
        o = (0, im.Ay)(i),
        d = (0, ix.Uf)(i),
        c = r.useRef(!1);
    if (
        (r.useEffect(() => {
            null == i || c.current || ((c.current = !0), (0, i9.rH)(i));
        }, [i]),
        null == i || null == a)
    )
        return null;
    if (null != d) return (0, l.jsx)(iI.A, { guild: a, channelId: d });
    let u = (0, l.jsx)(i3, { channel: i });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: i, draftType: i5.C.ChannelMessage }),
            (0, l.jsx)(nz.Ay, {
                toolbar: u,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, ig.zF)({
                    channel: i,
                    parentChannel: s,
                    channelName: o,
                    guild: a,
                    inSidebar: !0,
                    handleContextMenu: function (e) {
                        (0, C.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                t.e(926132),
                                t.e(491001),
                                t.e(965789),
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
                className: i7.T,
                children: (0, l.jsx)(ip.A, { channel: i, guild: a, chatInputType: t_.oU.SIDEBAR }, n),
            }),
        ],
    });
}
var i4 = t(925166),
    le = t(76268),
    ln = t(605117),
    lt = t(857253),
    li = t(872363);
let ll = function (e, n) {
    eq.h.dispatch({ type: "GUILD_PROMPT_VIEWED", prompt: e, guildId: n });
};
var lr = t(561446),
    ls = t(300233),
    la = t(499211),
    lo = t(727419),
    ld = t(529942),
    lc = t(739455),
    lu = t(709017);
function lh(e) {
    let { guildId: n } = e;
    return (0, l.jsx)("div", {
        className: lu.t7,
        children: (0, l.jsxs)("div", {
            className: lu.Zj,
            children: [
                (0, l.jsx)("img", { src: "/assets/ca761ca633a6781b.svg", alt: "" }),
                (0, l.jsxs)("div", {
                    className: lu.xw,
                    children: [
                        (0, l.jsx)(R.D, { variant: "heading-xl/semibold", children: z.intl.string(z.t["8gJGPs"]) }),
                        (0, l.jsx)(_.E, {
                            variant: "body-sm/normal",
                            className: lu.G3,
                            children: z.intl.string(z.t.GpOWIi),
                        }),
                        (0, l.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: lu.__invalid_button,
                            children: (0, l.jsx)(f.$, {
                                variant: "primary",
                                text: z.intl.string(z.t["I/XhUn"]),
                                onClick: function () {
                                    ((0, ld.rf)(n),
                                        lo.A.open(n, eo.BEX.ROLE_SUBSCRIPTIONS, void 0, eo.nd0.ROLE_SUBSCRIPTION_TIERS),
                                        (0, lc.Fx)(n));
                                },
                            }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
var lA = t(599941),
    lm = t(29385),
    lp = t(950344),
    lg = t(316369),
    lf = t(31637),
    lx = t(325348);
function lI(e) {
    let { guildId: n, channelId: t } = e,
        i = (0, lm.e)({ guildId: n, channelId: t }),
        s = (0, lA.uk)(n),
        a = (0, lA.Tq)(n),
        o = (0, A.bG)([t1.A], () => t1.A.getGuild(n), [n]),
        d = o?.name,
        c = (0, A.bG)([ek.A], () => ek.A.getChannel(t)),
        u = (0, im.Ay)(c),
        h = r.useMemo(() => {
            let e = {};
            for (let n of s) for (let t of n.subscription_listings_ids) e[t] = n.id;
            return e;
        }, [s]);
    return ((0, lp.A)({
        guildId: n,
        location: eo.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
        relevantSubscriptionListingIds: i.map((e) => e.id),
    }),
    null == o)
        ? (0, l.jsx)("div", {
              className: lx.__invalid_spinnerContainer,
              children: (0, l.jsx)(g.y, { className: lx.__invalid_spinner }),
          })
        : (0, l.jsxs)(is.Ar, {
              className: lx.$$,
              children: [
                  (0, l.jsx)(R.D, {
                      variant: "heading-xl/semibold",
                      className: lx.DX,
                      children: z.intl.format(z.t.xHMpym, { serverName: d, channelName: u }),
                  }),
                  (0, l.jsx)(_.E, {
                      className: lx.Lv,
                      variant: "body-md/normal",
                      color: "text-default",
                      children: a?.description,
                  }),
                  (0, l.jsx)(lg.A, {
                      children: i
                          .filter((e) => null != h[e.id])
                          .map((e) =>
                              (0, l.jsx)(
                                  lf.A,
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
var lE = t(256331),
    lC = t(856896);
function lj() {
    let e = (0, A.bG)([lE.A], () => lE.A.isHighlightingEnabled()),
        n = e ? "Hide Highlights" : "Highlight Conversations";
    return (0, l.jsx)(nz.In, {
        onClick: lC.Eg,
        tooltip: n,
        icon: n$.ChatIcon,
        iconSize: 20,
        "aria-label": n,
        role: "switch",
        "aria-checked": e,
        selected: e,
    });
}
var ly = t(287074),
    lb = t(306788),
    l_ = t(863922),
    lT = t(391820),
    lN = t(521732);
function lv(e) {
    let { channel: n } = e,
        t = (0, nt.ni)(n),
        i = (0, A.bG)([lT.A], () => lT.A.shouldShowTopicsBar());
    return (0, l.jsx)(nz.Ay.Icon, {
        icon: lb.TopicsIcon,
        onClick: function () {
            (et.default.track(eo.HAw.SUMMARIES_SIDEBAR_TOGGLED, {
                summaries_sidebar_open: !i,
                source: lN.er.TOOLBAR_BUTTON,
                guild_id: n.guild_id,
                channel_id: n.id,
                channel_type: n.type,
            }),
                (0, l_.Oz)());
        },
        tooltip: i ? z.intl.string(z.t.nGs3kO) : z.intl.string(z.t.bIm2sF),
        selected: i,
        "aria-expanded": i,
        disabled: t,
    });
}
var lS = t(947094),
    lR = t(919577),
    lL = t(207777),
    lO = t(422844),
    lM = t(435470),
    lP = t(892110),
    lD = t(45494);
function lw(e) {
    let { channel: n } = e,
        t = (0, lM.S4)(n),
        i = (0, A.bG)([lS.A], () => lS.A.hasHidden(n.id)),
        r = (0, lP.l)(n.id),
        { sortOrder: s, tagFilter: a, tagSetting: o } = (0, lO.R)(n.id),
        d = (0, A.bG)(
            [lL.A, lD.A],
            () => !!(lL.A.getThreadIds(n.id, s, a, o).length > 0) || !!(lD.A.getThreads(n.id, s, a, o).length > 0),
            [n.id, s, a, o],
        ),
        c = n.isMediaChannel();
    if (!t || r || (c && d)) return null;
    let u = i
        ? c
            ? z.intl.string(z.t["WP/IE1"])
            : z.intl.string(z.t.zfq9V4)
        : c
          ? z.intl.string(z.t.p60yF1)
          : z.intl.string(z.t.SNOqYC);
    return (0, l.jsx)(nz.In, {
        tooltip: u,
        icon: tn.CircleInformationIcon,
        onClick: function () {
            return lR.A.hideAdminOnboarding(n.id, !i);
        },
        selected: !i,
    });
}
var lk = t(290136),
    lU = t(975571),
    lG = t(657371);
function lF() {
    let e = z.intl.string(lG.default.pdipXI);
    return (0, l.jsx)(nz.In, {
        tooltip: e,
        icon: lk.CircleQuestionIcon,
        onClick: function () {
            window.open(lU.A.getArticleURL(eo.MVz.LFG_CHANNELS), "_blank");
        },
    });
}
var lH = t(742589),
    lV = t(43105),
    lB = t(428689),
    lW = t(978940),
    lY = t(387755),
    lz = t(597798),
    lX = t(641703),
    lq = t(384059),
    l$ = t(379848),
    lK = t(753727),
    lZ = t(625075),
    lQ = t(222692),
    lJ = t(442353),
    l0 = t(470710),
    l1 = t(186111),
    l2 = t(24898),
    l6 = t(994500),
    l3 = t(977997),
    l5 = t(487887),
    l9 = t(49999),
    l7 = t(731854);
class l8 extends r.PureComponent {
    iconRef = r.createRef();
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
                isBlocked: r,
                channel: s,
                mode: a,
                isProvisional: o,
            } = this.props;
        if (n || (t && a === eo._Of.VOICE)) return null;
        let d = s.isManaged(),
            c = null,
            u = !1;
        return (
            o
                ? ((u = !0), (c = z.intl.string(z.t.izMR7o)))
                : l2.Ay.supports(l7.O5.VIDEO)
                  ? r
                      ? ((c = z.intl.string(z.t.PHzjvX)), (u = !0))
                      : t && a === eo._Of.VIDEO
                        ? ((e = this.handleJoinVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.W68MhH)))
                        : ((e = this.handleStartVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.oCqlGG)))
                  : lZ.k.getConfig({ location: "PrivateChannelCallButton" }).videoEnabled
                    ? ((u = !0), (e = this.handleBrowserNotSupported), (c = z.intl.string(z.t.UVpg3U)))
                    : ((u = !0), (c = z.intl.string(z.t.UoW002))),
            (0, l.jsx)(nz.Ay.Icon, { icon: lB.VideoIcon, onClick: e, disabled: u || i, tooltip: c })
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
            ? ((c = !0), (e = z.intl.string(z.t.izMR7o)))
            : i
              ? ((e = d ? z.intl.string(z.t.LW2Ghr) : z.intl.string(z.t.rF7lN5)), (c = !0))
              : r
                ? ((e = z.intl.string(z.t.PHzjvX)), (c = !0))
                : (e = t
                      ? d
                          ? z.intl.string(z.t.S0W8Z5)
                          : z.intl.string(z.t.fdEeb5)
                      : d
                        ? z.intl.string(z.t.S0W8Z5)
                        : z.intl.string(z.t.focH1t));
        let u = (0, l.jsx)(nz.Ay.Icon, {
            ref: this.iconRef,
            icon: lW.PhoneCallIcon,
            onClick: this.handleVoiceClick,
            disabled: c,
            tooltip: e,
        });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                u,
                (0, l.jsx)(l$.Ay, {
                    contentTypes: a,
                    children: (e) => {
                        let { visibleContent: n, markAsDismissed: t } = e;
                        return n === m.M.ACTIVITY_GDM_CALL_TOOLTIP
                            ? (0, l.jsx)(lV.A, {
                                  targetElementRef: this.iconRef,
                                  title: z.intl.string(z.t.HOPqzR),
                                  body: z.intl.format(z.t.xAW71b, { helpdeskUrl: l5.DY }),
                                  position: "bottom",
                                  align: "center",
                                  caretConfig: { align: "center" },
                                  onRequestClose: () => t(l9.i.USER_DISMISS),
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
                (0, lq.lO)(M.A.CHANNEL_HEADER, n ? lq.OP.START_VIDEO_CALL : lq.OP.START_CALL, t.id),
                lY.A.call(t.id, n, !i && !t.isManaged() && !e?.shiftKey, r)
            );
        }
        n ? (0, lJ.A)(s, l) : s();
    };
    handleJoinCall = (e) => {
        ((0, lq.lO)(M.A.CHANNEL_HEADER, e ? lq.OP.JOIN_VIDEO_CALL : lq.OP.JOIN_CALL, this.props.channel.id),
            lz.default.selectVoiceChannel(this.props.channel.id, e));
    };
    handleVoiceClick = (e) => {
        let { callUnavailable: n, callActive: t, dismissibleContentTypes: i } = this.props;
        if (
            (i.includes(m.M.ACTIVITY_GDM_CALL_TOOLTIP) &&
                (0, ih.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: l9.i.AUTO }),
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
        (0, lJ.A)(n, e);
    };
    handleBrowserNotSupported = () => {
        (0, lQ.A)();
    };
}
function l4(e) {
    let { channel: n } = e,
        t = (0, lK.A)(),
        i = (0, A.bG)([ty.A], () => ty.A.getMode(n.id)),
        r = (0, A.bG)([l3.A], () => l3.A.isInChannel(n.id)),
        s = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        { callActive: a, callUnavailable: o } = (0, A.cf)([l0.A], () => ({
            callActive: l0.A.isCallActive(n.id),
            callUnavailable: l0.A.isCallUnavailable(n.id),
        })),
        d = n.getRecipientId(),
        { notFriend: c, isBlocked: u } = (0, A.cf)([l6.A], () => ({
            notFriend: n.type === eo.rbe.DM && null != d && !l6.A.isFriend(d),
            isBlocked: n.type === eo.rbe.DM && null != d && l6.A.isBlocked(d),
        })),
        h = (0, A.bG)([ee.default], () => ee.default.getUser(d)),
        p = (0, iB.Us)(),
        g = [],
        f = (0, lX.A)(n.id),
        x = (0, A.bG)([l1.A], () => l1.A.hasLayers());
    return (f && !x && g.push(m.M.ACTIVITY_GDM_CALL_TOOLTIP), t || h?.bot)
        ? null
        : (0, l.jsx)(l8, {
              channel: n,
              mode: i,
              inCall: r,
              callActive: a,
              isProvisional: h?.isProvisional ?? !1,
              callUnavailable: o,
              notFriend: c,
              isBlocked: u,
              appContext: p,
              dismissibleContentTypes: g,
              useReducedMotion: s,
          });
}
var re = t(142920),
    rn = t(765178),
    rt = t(231483),
    ri = t(544231),
    rl = t(338510),
    rr = t(151119),
    rs = t(278941),
    ra = t(665909),
    ro = t(327337);
let rd = r.memo(function (e) {
    let { channel: n } = e,
        i = (0, rl.u)(n.id),
        s = (0, rr.S)(n.id),
        a = (0, rs.e)(n.id),
        o = (0, p.Rv)(),
        d = (0, A.bG)([l1.A], () => l1.A.hasLayers()),
        c = r.useCallback(
            () => (s ? z.intl.string(z.t["16QyDv"]) : null != a ? z.intl.string(z.t.kCN9i0) : null),
            [s, a],
        ),
        u = r.useMemo(() => (s || null != a) && !o && !d, [s, a, o, d]),
        [h, m] = r.useState(c());
    (r.useEffect(() => {
        (null != a &&
            null != i &&
            (rn.O.announce(z.intl.string(z.t.acsXuG)),
            setTimeout(() => {
                (0, ri.xi)(n.id, [a.id]);
            }, 5e3),
            (0, ra.QF)({
                channelId: n.id,
                senderId: n.getRecipientId(),
                warningId: a.id,
                warningType: a.type,
                isNudgeWarning: null != a,
                viewName: ra.gN.SAFETY_TOOLS_NUDGE_TOOLTIP,
            })),
            s &&
                (rn.O.announce(z.intl.string(z.t["1dxCqG"])),
                setTimeout(() => {
                    (0, ri.bg)(n.id);
                }, 5e3)));
    }, [n, a, i, s]),
        (0, H.Ay)(() => {
            null != i &&
                (0, ra.QF)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    isNudgeWarning: null != a,
                    viewName: ra.gN.SAFETY_TOOLS_BUTTON,
                });
        }),
        r.useEffect(() => {
            let e = c();
            null != e && m(e);
        }, [s, a, c]));
    let g = r.useCallback(() => {
        (null != a && (0, ri.xi)(n.id, [a.id]),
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
                    { modalKey: ro.V },
                ),
                (0, ra._$)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    cta: ra.Wm.USER_SAFETY_TOOLS_BUTTON_CLICK,
                    isNudgeWarning: null != a,
                })));
    }, [a, i, n]);
    return null == i
        ? null
        : (0, l.jsx)(eN.m, {
              forceOpen: u,
              text: h,
              position: "bottom",
              children: (0, l.jsx)(nz.Ay.Icon, {
                  icon: rt.ShieldIcon,
                  onClick: g,
                  tooltip: z.intl.string(z.t.rpc2qv),
                  tooltipDisabled: null != a,
              }),
          });
});
var rc = t(262763),
    ru = t(406704),
    rh = t(576705);
let rA = r.memo(function (e) {
    let { channel: n } = e,
        t = (0, lK.A)(),
        i = (0, A.bG)([l3.A], () => l3.A.isInChannel(n.id)),
        s = (0, A.bG)([l3.A], () => !u().isEmpty(l3.A.getVoiceStatesForChannel(n.id))),
        a = (0, A.bG)([rh.A], () => rh.A.can(eo.xBc.CONNECT, n)),
        { needSubscriptionToAccess: o } = (0, la.A)(n.id),
        d = (0, ru.Id)(n),
        { enabled: c } = ru.io.useExperiment({ guildId: n.guild_id, location: "63250c_1" }, { autoTrackExposure: !1 }),
        h = r.useCallback(() => {
            rc.A.handleVoiceConnect({ channel: n, connected: i, needSubscriptionToAccess: o, locked: !1 });
        }, [n, i, o]);
    return (r.useEffect(() => {
        if (c)
            return (
                ei._.subscribe(eo.jej.CALL_START, h),
                () => {
                    ei._.unsubscribe(eo.jej.CALL_START, h);
                }
            );
    }, [h, c]),
    c && !t && !i && a && d && n.isVocalThread())
        ? (0, l.jsx)(nz.Ay.Icon, {
              icon: lW.PhoneCallIcon,
              onClick: h,
              tooltip: s ? z.intl.string(z.t.fdEeb5) : z.intl.string(z.t.focH1t),
          })
        : null;
});
var rm = t(812991),
    rp = t(741534),
    rg = t(527212);
function rf() {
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
function rx(e) {
    let { channel: n, showCallOrActivityPanel: t } = e,
        i = (0, A.bG)([nE.Ay], () => nE.Ay.getSection(n.id, n?.isDM())),
        r = (0, rg.Ay)(n.getRecipientId()),
        s = rf(),
        a = i === eo.YvQ.PROFILE && s;
    return (0, l.jsx)(nz.In, {
        disabled: !s || t,
        tooltip: !s || t ? z.intl.string(z.t.YneDgF) : a ? z.intl.string(z.t.niD64e) : z.intl.string(z.t["+FAsHq"]),
        icon: rm.UserCircleStatusIcon,
        onClick: function () {
            ((0, rp.am)({ displayProfile: r, isProfileOpen: !a }), E.A.toggleUserProfileSidebarSection());
        },
        selected: a && !t,
    });
}
let rI = {};
class rE extends A.Ay.PersistedStore {
    static displayName = "GuildPromptsStore";
    static persistKey = "GuildPromptsStore";
    initialize(e) {
        for (let n in e) {
            let t = e[n];
            rI[n] = new Set(t);
        }
    }
    hasViewedPrompt(e, n) {
        let t = rI[n];
        return null != t && !!t.has(e);
    }
    getState() {
        return rI;
    }
}
let rC = new rE(eq.h, {
    GUILD_PROMPT_VIEWED: function (e) {
        let { prompt: n, guildId: t } = e,
            i = rI[t];
        return null == i ? ((rI[t] = new Set()), rI[t].add(n), !0) : !i.has(n) && (i.add(n), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: n } = e;
        return null != rI[n.id] && !n.unavailable && (delete rI[n.id], !0);
    },
});
var rj = (((i = {}).REAL_NAME_PROMPT = "REAL_NAME_PROMPT"), i),
    ry = t(376943),
    rb = t(394953),
    r_ = t(941504),
    rT = t(683063),
    rN = t(403581),
    rv = t(241541),
    rS = t(709066),
    rR = t(87664),
    rL = t(247676),
    rO = t(695526),
    rM = t(927813),
    rP = t(812020),
    rD = t(686124),
    rw = t(46653),
    rk = t(851746),
    rU = t(103411);
function rG() {
    let e = (0, rU.m)(),
        n = (0, A.bG)([rk.A], () => rk.A.getReferralsRemaining());
    return {
        isBaseEligible: e && null != n && n > 0,
        currentUserId: (0, A.bG)([rw.default], () => rw.default.getId()),
    };
}
var rF = t(315629),
    rH = t(610709),
    rV = t(303682),
    rB = t(224370),
    rW = t(544879);
function rY(e) {
    let {
            analyticsLocation: n,
            markAsDismissed: t,
            className: i,
            title: r = z.intl.string(z.t["DMie/y"]),
            body: s = z.intl.string(z.t.u0HAhn),
            ctaText: o = z.intl.string(z.t.Lm2nFc),
            onPrimaryAction: d,
        } = e,
        { analyticsLocations: c } = (0, P.Ay)(n);
    return (0, l.jsxs)(rF.h, {
        color: "nitro-pink",
        className: a()(rB.kL, i),
        "data-testid": "contextual-referral-embed-card",
        children: [
            (0, l.jsxs)("div", {
                className: rB.lj,
                children: [
                    (0, l.jsx)("img", { className: rB.Dp, src: rW.A, alt: "", role: "presentation" }),
                    (0, l.jsxs)("div", {
                        className: rB.Qq,
                        children: [
                            (0, l.jsx)(R.D, {
                                variant: "heading-xs/semibold",
                                color: "text-default",
                                className: rB.DD,
                                children: r,
                            }),
                            (0, l.jsx)(_.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                className: rB.rf,
                                children: s,
                            }),
                        ],
                    }),
                    (0, l.jsx)(tz.D, {
                        className: rB.VN,
                        "aria-label": z.intl.string(z.t.H2NPrR),
                        onClick: function () {
                            t(l9.i.USER_DISMISS);
                        },
                        children: (0, l.jsx)(ij.XSmallIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: rB.v0,
                children: (0, l.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: o,
                    onClick: function () {
                        (t(l9.i.TAKE_ACTION), null != d)
                            ? d(c)
                            : (0, rH.jM)({
                                  startingScreen: rV.SelectFriendsModalScreens.SELECT_FRIENDS,
                                  analyticsLocations: c,
                              });
                    },
                }),
            }),
        ],
    });
}
var rz = t(349420);
let rX = { cooldownDurationMs: 60 * rM.A.Millis.DAY };
function rq(e) {
    let { channel: n } = e,
        t = (function (e) {
            let { isBaseEligible: n, currentUserId: t } = rG(),
                i = (0, A.yK)(
                    [l6.A, ee.default, rP.A],
                    () =>
                        n
                            ? e.recipients.filter((e) => {
                                  if (e === t || null == ee.default.getUser(e) || l6.A.isBlockedOrIgnored(e)) return !1;
                                  let n = rP.A.getUserAffinity(e);
                                  return null != n && null != n.communicationRank && n.communicationRank <= 20;
                              })
                            : [],
                    [e.recipients, t, n],
                );
            return (0, rD.A)(i);
        })(n);
    return (0, l.jsx)(l$.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: rX,
        groupName: l9.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(rY, {
                      className: rz.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST,
                      markAsDismissed: t,
                  });
        },
    });
}
t(667532);
var r$ = t(403362);
t(696101);
let rK = [],
    rZ = es.Ay.getEnableHardwareAcceleration();
function rQ(e) {
    let { user: n, channel: i, status: s, activities: a } = e,
        o = (0, A.bG)([J.A], () => null != J.A.getTypingUsers(i.id)[n.id]),
        d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        c = (0, A.bG)([Z.A], () => Z.A.isMobileOnline(n.id)),
        u = (0, A.bG)([l6.A], () => l6.A.getNickname(n.id)),
        h = (0, rR.A)(n.id),
        m = r.useRef(null);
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
        let e = `@${er.Ay.getUserTag(n, { decoration: "never" })}`,
            t = `<@${n.id}>`;
        (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: i.id }),
            ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: t }),
            L.A.startTyping(i.id));
    }
    let f = (0, D.r)({ user: n }),
        [x, I] = r.useState(!1);
    return (0, l.jsx)(q.A, {
        targetElementRef: m,
        user: n,
        channelId: i.id,
        position: b.Fr ? "window_center" : "left",
        spacing: 16,
        onShiftClick: g,
        shouldShow: x,
        onRequestClose: () => I(!1),
        children: (e) => {
            let { onClick: t, onMouseDown: r, ...A } = e;
            return (0, l.jsx)(
                ea.A,
                {
                    ref: m,
                    user: n,
                    currentUser: d,
                    isOwner: n.id === i.ownerId,
                    ownerTooltipText: z.intl.string(z.t["MRXZ+x"]),
                    shouldAnimateStatus: rZ,
                    isTyping: o,
                    status: s,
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
                        x ? e.stopPropagation() : r?.(e);
                    },
                    ...A,
                },
                n.id,
            );
        },
    });
}
function rJ(e, n) {
    if (e.listItems.length !== n.listItems.length) return !1;
    for (let t = 0; t < e.listItems.length; t++) {
        let i = e.listItems[t],
            l = n.listItems[t];
        if (i.user !== l.user || i.status !== l.status || i.activities !== l.activities) return !1;
    }
    return !0;
}
function r0(e) {
    let { channel: n } = e,
        t = ee.default.getCurrentUser(),
        i = t?.isStaff(),
        { analyticsLocations: s } = (0, P.Ay)(M.A.MEMBER_LIST),
        { listItems: a } = (0, A.bG)(
            [l6.A, ee.default, Z.A],
            () => {
                var e, t;
                let i =
                        ((e = n.recipients),
                        (t = ee.default),
                        u()(e)
                            .map(t.getUser)
                            .unshift(t.getCurrentUser())
                            .filter(r$.Vq)
                            .sortBy((e) => e.username.toLowerCase())
                            .value()),
                    l = {};
                for (let e of i)
                    l6.A.isFriend(e.id) || e.id === ee.default.getCurrentUser()?.id
                        ? (l[e.id] = {
                              status: Z.A.getStatus(e.id) ?? eo.clD.OFFLINE,
                              activities: Z.A.getActivities(e.id) ?? rK,
                          })
                        : (l[e.id] = { status: eo.clD.OFFLINE, activities: rK });
                let r = [];
                for (let e of i) {
                    let n = { user: e, status: l[e.id].status, activities: l[e.id].activities };
                    r.push(n);
                }
                return { listItems: r };
            },
            [n],
            rJ,
        );
    r.useEffect(() => {
        et.default.track(eo.HAw.MEMBER_LIST_VIEWED, { channel_id: n.id, channel_type: n.type, guild_id: n.guild_id });
    }, [n.guild_id, n.id, n.type]);
    let o = i && a.every((e) => e.user.isStaff()),
        d = (0, p.Rv)(),
        c = (0, rL.A)(),
        h = (0, rO.qH)(),
        m = n.isMultiUserDM() && "entitled" === h && c > 10;
    return (0, l.jsx)(P.f5, {
        value: s,
        children: (0, l.jsx)("div", {
            className: ec.kL,
            children: (0, l.jsx)("aside", {
                className: ec.yg,
                children: (0, l.jsxs)(is.Ip, {
                    className: ec.ol,
                    fade: !0,
                    children: [
                        (0, l.jsx)(rq, { channel: n }),
                        (0, l.jsxs)(w.A, {
                            className: ec.nN,
                            children: [
                                m
                                    ? (0, l.jsx)(rT.u, {
                                          title: z.intl.string(z.t.u1ilug),
                                          body: z.intl.format(z.t["mr27w/"], { number: 25 }),
                                          position: "left",
                                          align: "center",
                                          spacing: 16,
                                          children: (0, l.jsxs)("span", {
                                              className: ec.BY,
                                              children: [
                                                  (0, l.jsx)(rN.NitroWheelIcon, {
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
                                o && (0, l.jsx)(rS.A, { type: rS.A.Types.STAFF_ONLY_DM }),
                            ],
                        }),
                        a.map((e) =>
                            (0, l.jsx)(
                                rQ,
                                { user: e.user, status: e.status, activities: e.activities, channel: n },
                                e.user.id,
                            ),
                        ),
                        a.length < c
                            ? (0, l.jsx)("div", {
                                  className: ec.Uf,
                                  children: (0, l.jsx)(re.NE, {
                                      channel: n,
                                      text: z.intl.string(z.t.NB5DFD),
                                      icon: rv.GroupPlusIcon,
                                      variant: "secondary",
                                      fullWidth: !0,
                                      allowFrictionlessGDMUpsell: !d,
                                      entryPointType: re.YW.MEMBER_LIST,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        }),
    });
}
var r1 = t(351894),
    r2 = t(425887),
    r6 = t(120410),
    r3 = t(36537);
function r5() {
    return (0, l.jsx)("div", {
        className: r3.zt,
        children: (0, l.jsx)("header", {
            className: r6.wL,
            children: (0, l.jsxs)("div", {
                className: r6.TN,
                role: "status",
                children: [
                    (0, l.jsx)(_.E, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: z.intl.string(z.t.uixzLf),
                    }),
                    (0, l.jsx)("div", {
                        className: r6.zp,
                        children: (0, l.jsx)(g.y, {
                            type: g.y.Type.SPINNING_CIRCLE,
                            className: r6.u1,
                            itemClassName: r6.pu,
                        }),
                    }),
                ],
            }),
        }),
    });
}
var r9 = t(138298),
    r7 = t(940382),
    r8 = t(129095),
    r4 = t(718734),
    se = t(163328),
    sn = t(425557),
    st = t(270003),
    si = t(150934),
    sl = t(452027),
    sr = t(95477),
    ss = t(281595),
    sa = t(465532),
    so = t(579872),
    sd = t(654006),
    sc = t(408018),
    su = t(152678),
    sh = t(102077),
    sA = t(915089),
    sm = t(314307),
    sp = t(636922),
    sg = t(931664),
    sf = t(631576),
    sx = t(596344),
    sI = t(522602),
    sE = t(710272),
    sC = t(518960),
    sj = t(753738);
function sy(e, n) {
    return { type: e, message: n ?? null };
}
function sb(e, n) {
    return null == e || (0 === e.type && null != n.content && n.content.trim().length > 0) ? null : (e.message ?? null);
}
var s_ = t(971389),
    sT = t(474078),
    sN = t(620632),
    sv = t(152367),
    sS = t(408278),
    sR = t(147087),
    sL = t(55294),
    sO = t(143161),
    sM = t(909833);
let sP = t_.oU.THREAD_CREATION;
function sD(e) {
    let { parentChannelId: n, parentMessageId: t, location: i } = e,
        r = (0, A.bG)([ek.A], () => ek.A.getChannel(n)),
        { analyticsLocations: s } = (0, P.Ay)(M.A.CREATE_THREAD);
    return null == r
        ? null
        : (0, l.jsx)(P.f5, {
              value: s,
              children: (0, l.jsx)(e2.Ah, {
                  children: (0, l.jsxs)("section", {
                      "aria-label": z.intl.string(z.t.rBIGBL),
                      className: sO.kL,
                      children: [
                          (0, l.jsx)(ef.A, { channel: r, draftType: i5.C.FirstThreadMessage }),
                          (0, l.jsx)(sw, { parentChannelId: n }),
                          (0, l.jsx)(sk, { parentChannel: r, parentMessageId: t, location: i }),
                      ],
                  }),
              }),
          });
}
function sw(e) {
    let { parentChannelId: n } = e,
        t = r.useCallback(() => {
            let e = i5.A.getThreadSettings(n),
                t = i5.A.getDraft(n, i5.C.FirstThreadMessage).trim(),
                i = sI.A.getUploads(n, i5.C.FirstThreadMessage);
            (e?.name != null && e?.name !== "") || 0 !== t.length || 0 !== i.length
                ? so.A.show({
                      title: z.intl.string(z.t["6kDZh1"]),
                      body: z.intl.string(z.t.NgS9jX),
                      confirmText: z.intl.string(z.t["7WGI4H"]),
                      confirmVariant: "critical-primary",
                      cancelText: z.intl.string(z.t["olcKd/"]),
                      onConfirm: () => {
                          (0, i1.bA)(n);
                      },
                  })
                : (0, i1.bA)(n);
        }, [n]);
    return (0, l.jsxs)(nz.Ay, {
        toolbar: (0, l.jsx)(nz.Ay.Icon, { icon: ij.XSmallIcon, tooltip: z.intl.string(z.t.cpT0Cq), onClick: t }),
        children: [
            (0, l.jsx)(nz.Ay.Icon, { icon: se.ThreadIcon, disabled: !0, "aria-label": z.intl.string(z.t["7Xm5QI"]) }),
            (0, l.jsx)(nz.Ay.Title, { children: z.intl.string(z.t["4WNcpu"]) }),
        ],
    });
}
function sk(e) {
    let n,
        { parentChannel: t, parentMessageId: i, location: s } = e,
        o = (0, A.bG)([O.Ay], () => O.Ay.messageGroupSpacing),
        d =
            ((n = r.useContext(e2.EH)),
            r.useCallback(() => {
                n.bumpDispatchPriority();
            }, [n])),
        {
            threadSettings: c,
            setThreadSettings: u,
            updateThreadSettings: h,
        } = (function (e, n) {
            let t = (0, A.bG)([i5.A], () => i5.A.getThreadSettings(e.id) ?? {}, [e.id]),
                [i, l] = r.useState(t),
                s = r.useCallback(
                    (t) => {
                        (l((e) => ({ ...e, ...t })), sa.A.changeThreadSettings(e.id, { ...t, parentMessageId: n }));
                    },
                    [e.id, n],
                );
            return { threadSettings: i, setThreadSettings: l, updateThreadSettings: s };
        })(t, i),
        { textAreaState: m, setTextAreaState: p } = (function (e, n) {
            let [t, i] = r.useState((0, sc.N3)());
            return (
                r.useEffect(() => {
                    function t(t) {
                        let l = i5.A.getDraft(e.id, i5.C.FirstThreadMessage);
                        ((0 === l.length || !0 === t) && i((0, sc.ur)(l)), n(i5.A.getThreadSettings(e.id) ?? {}));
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
        g = (0, s_.EN)(t),
        {
            isGeneratingAI: f,
            enableAIFeatures: x,
            getThreadNameInputAccessory: I,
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
                h = (0, sR.b)(),
                A = r.useCallback(async () => {
                    if (h) {
                        d(!0);
                        try {
                            let e = null;
                            if (null != t) {
                                let i = sx.A.getMessage(n.id, t);
                                e = (function (e) {
                                    if (null == e) return null;
                                    if ("" !== e.content.trim()) return Array.from(e.content).slice(0, 2e3).join("");
                                    for (let n of e.embeds) {
                                        let e = (function (e) {
                                            if (null != e.rawTitle && "" !== e.rawTitle.trim()) return e.rawTitle;
                                            if (null != e.rawDescription && "" !== e.rawDescription.trim())
                                                return e.rawDescription;
                                            let n = e.fields?.find((e) => {
                                                let { rawName: n, rawValue: t } = e;
                                                return "" !== n.trim() || "" !== t.trim();
                                            });
                                            return null != n
                                                ? `${n.rawName}
${n.rawValue}`
                                                : null;
                                        })(n);
                                        if (null != e) return Array.from(e).slice(0, 2e3).join("");
                                    }
                                    let n = e.poll?.question?.text;
                                    return null != n && "" !== n.trim() ? Array.from(n).slice(0, 2e3).join("") : null;
                                })(i?.getContentMessage());
                            } else a.textValue.trim().length >= 10 && (e = a.textValue);
                            if (null != e) {
                                let n = await (async function (e) {
                                    try {
                                        let n = await sN.Bo.post({
                                            url: eo.Rsh.AI_TITLE,
                                            body: { content: e },
                                            oldFormErrors: !0,
                                            rejectWithError: (0, sN.fT)(),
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
            let m = r.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        if (h)
                            return {
                                icon: sv.MagicWandIcon,
                                onClick: A,
                                "aria-label": z.intl.string(z.t.ZF2oBs),
                                disabled: e || o || (null == t && a.textValue.trim().length < 10),
                                tooltip: z.intl.string(z.t.ZF2oBs),
                                loading: o,
                            };
                    },
                    [h, A, o, t, a.textValue],
                ),
                p = r.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        return h
                            ? (0, l.jsx)(eN.m, {
                                  text: z.intl.string(z.t.ZF2oBs),
                                  children: (0, l.jsx)(sS.K, {
                                      icon: sv.MagicWandIcon,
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
            submit: j,
            submitting: y,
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
                [A, m] = r.useState(!1),
                p = (0, sL.Ay)({
                    parentChannel: n,
                    parentMessageId: t,
                    threadSettings: i,
                    privateThreadMode: l,
                    location: a,
                    onThreadCreated: i1.GS,
                    useDefaultThreadName: !0,
                });
            return {
                nameError: d,
                messageError: u,
                submit: r.useCallback(
                    async (e, l, r) => {
                        if (A) return { shouldClear: !1, shouldRefocus: !1 };
                        (m(!0),
                            null == e && (e = s.textValue),
                            (e = e.trim()),
                            (null == l || 0 === l.length) &&
                                (l = sg.A.getStickerPreview(n.id, sP.drafts.type)?.map((e) => e.id)),
                            (null == r || 0 === r.length) && (r = sI.A.getUploads(n.id, i5.C.FirstThreadMessage)));
                        let a = (i.name ?? "").trim(),
                            d = (o || null == t) && 0 === a.length,
                            u = "" === e && (null == l || 0 === l.length) && 0 === r.length;
                        if (
                            (c(d ? sy(0, z.intl.string(z.t.uXA573)) : null),
                            h(u ? sy(0, z.intl.string(z.t.kesTVT)) : null),
                            d || u)
                        )
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        let { valid: g } = await (0, sE.i)({
                            content: e,
                            hasStickers: null != l && l.length > 0,
                            hasAttachments: r.length > 0,
                            type: sP,
                            channel: null == t ? n : null,
                        });
                        if (!g) return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        try {
                            await p(e, l, r);
                        } catch (e) {
                            if (e.body?.code === eo.t02.AUTOMOD_TITLE_BLOCKED) {
                                var f;
                                c(((f = e.body), sy(1, (0, sj.cw)(f, n?.id))));
                            } else
                                e.body?.code === eo.t02.INVALID_FORM_BODY &&
                                    e.body?.errors?.name != null &&
                                    c(sy(2, z.intl.string(z.t.uXA573)));
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        }
                        return ((0, sf.x5)(n.id, sP.drafts.type), m(!1), { shouldClear: !0, shouldRefocus: !1 });
                    },
                    [p, s.textValue, i.name, t, n, A, o],
                ),
                submitting: A,
            };
        })({
            parentChannel: t,
            parentMessageId: i,
            threadSettings: c,
            privateThreadMode: g,
            textAreaState: m,
            location: s,
            enableAIFeatures: x,
        }),
        b = (0, s_.Iy)(c, g) ? sn.ThreadLockIcon : se.ThreadIcon;
    return (0, l.jsx)("div", {
        className: sO.TE,
        onMouseDown: d,
        onFocus: d,
        children: (0, l.jsx)("div", {
            className: a()(sO.Og, `group-spacing-${o}`),
            children: (0, l.jsxs)("form", {
                onSubmit: (e) => {
                    (e.preventDefault(), j());
                },
                className: sO.Zd,
                children: [
                    (0, l.jsx)(is.Ip, {
                        className: sO.XG,
                        fade: !0,
                        children: (0, l.jsxs)("div", {
                            className: sO.bv,
                            children: [
                                (0, l.jsxs)(sm.Ay, {
                                    channelId: "create-thread-null",
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: a()(sM.P0, sO.P0),
                                            children: (0, l.jsx)(b, { className: sM.Kk }),
                                        }),
                                        (0, l.jsxs)(st.n, {
                                            children: [
                                                (0, l.jsx)(sG, {
                                                    parentChannel: t,
                                                    parentMessageId: i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    error: E,
                                                    disabled: y,
                                                    isGeneratingAI: f,
                                                    enableAIFeatures: x,
                                                    getThreadNameInputAccessory: I,
                                                }),
                                                (0, l.jsx)(sU, {
                                                    startedFromMessage: null != i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    privateThreadMode: g,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(sH, { parentChannel: t, parentMessageId: i }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: sO.Eh,
                        children: [
                            (0, l.jsx)(sF, {
                                parentChannel: t,
                                textAreaState: m,
                                setTextAreaState: p,
                                submit: j,
                                error: C,
                            }),
                            (0, l.jsx)(sd.Ay, {
                                channel: t,
                                isThreadCreation: !0,
                                className: sO.RL,
                                isInTextChannel: !0,
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function sU(e) {
    let { startedFromMessage: n, threadSettings: t, updateThreadSettings: i, privateThreadMode: r } = e,
        s = (0, s_.Iy)(t, r),
        a = (0, l.jsx)(si.S, {
            disabled: r === s_.jk.PrivateOnly,
            checked: s,
            onChange: (e) => i({ isPrivate: e }),
            label: z.intl.string(z.t.TRPp3g),
        });
    return n || r === s_.jk.Disabled
        ? null
        : (0, l.jsx)(sl.D, {
              label: z.intl.string(z.t.F1zyvU),
              helperText: s ? z.intl.string(z.t.EWXycz) : void 0,
              children: a,
          });
}
function sG(e) {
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
        h = sb(s, { content: u }),
        A = (0, s_.l1)(n, t),
        m = null != t && !d,
        p = (0, sA.GV)(),
        g = d ? z.intl.string(z.t["Nb2/RE"]) : "" !== A ? A : z.intl.string(z.t["Nb2/RE"]);
    return (0, l.jsx)(sr.k, {
        label: z.intl.string(m ? z.t.JPvIiL : z.t.j3XWjD),
        trailing: c(a),
        value: u,
        id: p,
        placeholder: g,
        maxLength: 100,
        onChange: function (e) {
            (r({ name: (0, sT.A)(e, !1) }), "" !== e ? L.A.startTyping(n.id) : L.A.stopTyping(n.id));
        },
        onBlur: function () {
            let e = (0, sT.A)(u, !0);
            e !== u && r({ name: e });
        },
        error: h,
        disabled: a || o,
    });
}
function sF(e) {
    let { parentChannel: n, textAreaState: t, setTextAreaState: i, submit: s, error: o } = e,
        [d, c] = r.useState(!0),
        u = r.useRef(null),
        h = r.useCallback((e) => {
            (c(!0), e?.wasEnterPressed && (e?.event?.preventDefault(), u.current?.submit()));
        }, []),
        m = r.useCallback(() => c(!1), []),
        p = r.useCallback(
            (e, t, l) => {
                (sa.A.saveDraft(n.id, t, i5.C.FirstThreadMessage),
                    i(
                        (e) => (
                            "" !== t && e.textValue !== t ? L.A.startTyping(n.id) : "" === t && L.A.stopTyping(n.id),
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
    ((0, e2.Vo)({ event: eo.jej.TEXTAREA_FOCUS, handler: h }), (0, e2.Vo)({ event: eo.jej.TEXTAREA_BLUR, handler: m }));
    let f = (0, A.bG)([rh.A], () => rh.A.can(eo.xBc.ATTACH_FILES, n)),
        x = sb(o, { content: t.textValue });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(sh.A, { channelId: n.id, type: sP, canAttachFiles: f }),
            (0, l.jsx)("div", { className: sO.xN, children: (0, l.jsx)(ss.U, { error: x }) }),
            (0, l.jsx)(su.Ay, {
                type: sP,
                channel: n,
                placeholder: z.intl.string(z.t.taZfIC),
                textValue: t.textValue,
                richValue: t.richValue,
                focused: d,
                className: a()(sO.gM, sO.Yy),
                innerClassName: a()(sO.SL, { [sO.cr]: null != x }),
                onFocus: h,
                onBlur: m,
                onChange: p,
                onSubmit: g,
                promptToUpload: sC.R,
                setEditorRef: (e) => {
                    u.current = e;
                },
            }),
        ],
    });
}
function sH(e) {
    let { parentChannel: n, parentMessageId: t } = e,
        i = (0, A.bG)([sx.A], () => (null == t ? null : sx.A.getMessage(n.id, t))),
        r = tu.hH.useSetting();
    return null != i
        ? (0, l.jsx)(sp.A, {
              className: sO.IL,
              message: i,
              channel: n,
              compact: r,
              renderThreadAccessory: !1,
              trackAnnouncementViews: !0,
          })
        : null;
}
var sV = t(494208),
    sB = t(40389),
    sW = t(56562),
    sY = t(438653);
function sz(e) {
    let { channel: n, additionalItems: t, copyLinkItem: i } = e,
        [s, a] = r.useState(!1),
        o = r.useRef(null);
    function d() {
        a((e) => !e);
    }
    let c = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(n4.Y, {
        targetElementRef: o,
        shouldShow: s,
        animation: n4.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => a(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(sX, { ...e, channel: n, additionalItems: t, copyLinkItem: i });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nz.Ay.Icon, {
                ...e,
                ref: o,
                onClick: d,
                tooltip: t ? null : c,
                icon: ti.MoreHorizontalIcon,
                "aria-label": c,
                selected: t,
            });
        },
    });
}
function sX(e) {
    let { channel: n, closePopout: t, onSelect: i, additionalItems: r, copyLinkItem: s } = e,
        a = (function (e) {
            let {
                    copyLinkItem: n,
                    includeCopyLink: t = !0,
                    includeLeave: i = !0,
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                r = (0, ib.A)(e),
                s = (0, iS.A)(e),
                a = (0, iM.A)(e.id),
                o = (0, iO.A)(e),
                d = (0, ik.A)({ id: e.id, label: z.intl.string(z.t.DQ797g) }),
                c = (0, i_.A)(e),
                h = (0, iT.A)(e),
                m = (0, iN.A)(e, "Toolbar Overflow"),
                p = (0, iv.A)(e, "Toolbar Overflow"),
                g = (0, iR.A)(e),
                f = (0, sB.A)(e),
                x = (0, iw.A)(e),
                I = (0, iL.A)(e),
                E = e.isThread()
                    ? (0, l.jsx)(n2.Dr, {
                          id: "jump-to-top",
                          label: z.intl.string(z.t.nFP4oa),
                          action: function () {
                              nd.A.jumpToMessage({ channelId: e.id, messageId: "0", jumpType: sW.vx.INSTANT });
                          },
                      })
                    : null,
                C = (0, sY.z)(e),
                j = (0, sY.C)(e),
                y = tu.SY.useSetting(),
                b = (0, A.bG)([l3.A], () => !u().isEmpty(l3.A.getVoiceStatesForChannel(e.id))),
                _ = (0, A.bG)(
                    [ek.A],
                    () => null != e.parent_id && ek.A.getChannel(e.parent_id)?.type === eo.rbe.GUILD_APP,
                    [e.parent_id],
                );
            return [
                (0, l.jsxs)(n2.rX, { children: [m, f] }, "thread-join"),
                (0, l.jsxs)(
                    n2.rX,
                    {
                        children: [
                            E,
                            o,
                            g,
                            a,
                            !y || b || _
                                ? null
                                : (0, l.jsx)(n2.Dr, {
                                      id: "open",
                                      label: z.intl.string(z.t.bX7EaG),
                                      action: function () {
                                          (0, i1.JA)(e);
                                      },
                                  }),
                            I,
                        ],
                    },
                    "thread-navigation",
                ),
                (0, l.jsx)(n2.rX, { children: C }, "thread-favorites"),
                (0, l.jsxs)(n2.rX, { children: [x, r, s, h] }, "thread-management"),
                (0, l.jsxs)(n2.rX, { children: [i && p, j] }, "thread-leave"),
                (0, l.jsxs)(n2.rX, { children: [t && (n ?? c), d] }, "thread-links"),
            ];
        })(n, { copyLinkItem: s });
    return (0, l.jsxs)(te.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: t,
        "aria-label": z.intl.string(z.t["1NBjqb"]),
        onSelect: i,
        children: [r ?? null, a],
    });
}
var sq = t(332456),
    s$ = t(889812),
    sK = t(973854),
    sZ = t(62502);
function sQ(e) {
    var n;
    let i,
        { channelId: s, baseChannelId: a, channelViewSource: o = "Split View" } = e,
        d = (0, A.bG)([ek.A], () => ek.A.getChannel(s)),
        c = (0, A.bG)([t1.A], () => t1.A.getGuild(d?.getGuildId())),
        h = (0, im.Ay)(d),
        m = (0, ix.Uf)(d);
    ((n = d),
        (i = (0, A.bG)([l3.A], () => null != n && !u().isEmpty(l3.A.getVoiceStatesForChannel(n.id)))),
        r.useEffect(() => {
            i &&
                null != n &&
                (eq.h.dispatch({ type: "SIDEBAR_CLOSE", baseChannelId: n.parent_id }),
                (0, iU.N9)(n, { source: iJ.H9.VOICE_AUTO_OPEN }));
        }, [i, n]));
    let p = r.useRef(!1);
    if (
        (r.useEffect(() => {
            if (null == d || p.current) return;
            p.current = !0;
            let e = (0, sq.C)(ek.A.getChannel(d.id), !0);
            ((0, eR.zV)(eo.HAw.CHANNEL_OPENED, { ...e, ...(0, s$.q)(d.id), channel_view: o }),
                (0, sK.A)({ channelId: d.id }));
        }, [d, o]),
        null == d || null == c)
    )
        return null;
    if (null != m) return (0, l.jsx)(iI.A, { guild: c, channelId: m });
    let g = (0, l.jsx)(i3, { channel: d, baseChannelId: a });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: d, draftType: i5.C.ChannelMessage }),
            (0, l.jsx)(nz.Ay, {
                toolbar: g,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, ig.zF)({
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
                                t.e(420105),
                            ]).then(t.bind(t, 949488));
                            return (n) => (0, l.jsx)(e, { ...n, channel: d });
                        });
                    },
                    handleClick: function () {
                        null != d && (0, iU.iN)(d.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: sZ.T,
                children: (0, l.jsx)(ip.A, { channel: d, guild: c, chatInputType: t_.oU.SIDEBAR }, s),
            }),
        ],
    });
}
var sJ = t(210714),
    s0 = t(51906),
    s1 = t(707554),
    s2 = t(140735),
    s6 = t(590180),
    s3 = t(287727),
    s5 = t(562153),
    s9 = t(215530),
    s7 = t(365958),
    s8 = t(736653),
    s4 = t(311016),
    ae = t(971217),
    an = t(713517),
    at = t(397562),
    ai = t(183555),
    al = t(718019),
    ar = t(522411),
    as = t(915614),
    aa = t(743987),
    ao = t(900179),
    ad = t(946356),
    ac = t(465829),
    au = t(603131),
    ah = t(587168),
    aA = t(442228),
    am = t(827428);
function ap(e) {
    let { context: n, analyticsLocations: t, handleOpenProfile: i } = e;
    return (0, l.jsx)("div", {
        className: am.l,
        children: (0, l.jsx)(f.$, {
            variant: "secondary",
            size: "md",
            fullWidth: !0,
            text: z.intl.string(z.t["+Xp3hq"]),
            onClick: function () {
                (i(), (0, rp.Wn)({ action: "PRESS_VIEW_PROFILE", analyticsLocations: t, ...n }));
            },
        }),
    });
}
var ag = t(518477),
    af = t(996988),
    ax = t(207634),
    aI = t(561419),
    aE = t(396095);
function aC(e) {
    let { user: n, channel: t } = e,
        i = __OVERLAY__ || !(0, s4.A)(n.id),
        s = (0, rg.Ay)(n.id),
        o = (0, s8.Ay)(),
        d = r.useRef(Date.now()),
        { analyticsLocations: c } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        u = (0, ai.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, at.A)(c, s, ag.R7.SIDEBAR);
    let h = r.useRef(null),
        { isHoveringOrFocusing: A, isHovering: m } = (0, an.A)(h);
    function p() {
        (0, tc.openUserProfileModal)({ sourceAnalyticsLocations: c, hideRestrictedProfile: !0, ...u });
    }
    return (0, l.jsx)(P.f5, {
        value: c,
        children: (0, l.jsx)(ai.of, {
            value: u,
            openedAt: d.current,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsxs)(ad.A, {
                ref: h,
                user: n,
                displayProfile: s,
                themeType: af.d.SIDEBAR,
                themeOverride: o,
                className: a()(aI.BK, "user-profile-sidebar-redesign"),
                children: [
                    (0, l.jsxs)(is.d_, {
                        className: aI.BE,
                        children: [
                            (0, l.jsx)(ah.A, { children: (0, l.jsx)(au.C, { user: n }) }),
                            (0, l.jsxs)("div", {
                                className: aI.wx,
                                children: [
                                    (0, l.jsx)(as.A, {
                                        user: n,
                                        displayProfile: s,
                                        themeType: af.d.SIDEBAR,
                                        specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                        animateOnHoverOrFocusOnly: !A,
                                    }),
                                    (0, l.jsx)(al.A, {
                                        user: n,
                                        displayProfile: s,
                                        channelId: t.id,
                                        avatarSize: ax.T[af.d.SIDEBAR].avatarSize,
                                        onOpenProfile: i ? void 0 : p,
                                    }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: aE.rf,
                                children: [
                                    (0, l.jsx)(ac.Ay, {
                                        user: n,
                                        guildId: t.guild_id,
                                        displayName: s5.Ay.getName(null, t.id, n),
                                        onClickName: i ? void 0 : p,
                                        pronouns: s?.pronouns,
                                        trailing: (0, l.jsx)(ar.A, { displayProfile: s, themeType: af.d.SIDEBAR }),
                                    }),
                                    (0, l.jsx)(aA.A, {
                                        userId: n.id,
                                        userBio: s?.bio,
                                        isHoveringOrFocusing: A,
                                        animateOnHoverOrFocusOnly: !0,
                                        hideRestrictedProfile: !0,
                                    }),
                                    (0, l.jsx)(ao.A, {
                                        heading: z.intl.string(z.t["A//N4k"]),
                                        headingColor: "text-strong",
                                        children: (0, l.jsx)(aa.A, { userId: n.id }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    !i && (0, l.jsx)(ap, { handleOpenProfile: p, analyticsLocations: c, context: u }),
                    s?.profileEffect != null && (0, l.jsx)(ae.A, { skuId: s?.profileEffect?.skuId, isHovering: m }),
                ],
            }),
        }),
    });
}
var aj = t(331322),
    ay = t(249790),
    ab = t(254828),
    a_ = t(783123),
    aT = t(966430);
function aN(e) {
    let { user: n, channel: t, onHide: i } = e,
        s = (0, rg.Ay)(n.id),
        a = (0, s8.Ay)(),
        o = (0, A.bG)([l6.A], () => l6.A.isBlocked(n.id)),
        { analyticsLocations: d } = (0, P.Ay)(o ? M.A.BLOCKED_PROFILE_PANEL : M.A.IGNORED_PROFILE_PANEL),
        c = (0, ai.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, at.A)(d, s, ag.R7.SIDEBAR);
    let u = r.useRef(null);
    return (0, l.jsx)(P.f5, {
        value: d,
        children: (0, l.jsx)(ai.of, {
            value: c,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsx)(ad.A, {
                ref: u,
                user: n,
                displayProfile: s,
                themeType: af.d.SIDEBAR,
                themeOverride: a,
                className: "user-profile-sidebar-redesign",
                children: (0, l.jsx)(is.d_, {
                    children: (0, l.jsxs)("div", {
                        className: aT.kL,
                        children: [
                            (0, l.jsx)("img", {
                                alt: "",
                                src: "/assets/5682f76b7c3741bd.svg",
                                className: aT.VH,
                                "aria-hidden": !0,
                            }),
                            (0, l.jsxs)("div", {
                                className: aT.rf,
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: aT.N1,
                                        children: [
                                            (0, l.jsx)(ay.A, { user: n }),
                                            (0, l.jsx)(R.D, {
                                                variant: "heading-lg/semibold",
                                                children: z.intl.string(z.t.b33pLD),
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                children: z.intl.format(o ? z.t["8F+WNz"] : z.t["/cZp5s"], {
                                                    username: s5.Ay.getName(t.guild_id, t.id, n),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(aj.B, {
                                        align: "center",
                                        children: [
                                            (0, l.jsx)(a_.A, {
                                                isBlocked: o,
                                                onClick: () => {
                                                    (i(),
                                                        (0, rp.Wn)({
                                                            action: o ? "VIEW_BLOCKED_PROFILE" : "VIEW_IGNORED_PROFILE",
                                                            analyticsLocations: d,
                                                            ...c,
                                                        }));
                                                },
                                            }),
                                            (0, l.jsx)(ab.A, {
                                                userId: n.id,
                                                onClick: () => {
                                                    (i(),
                                                        (0, rp.Wn)({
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
var av = t(156150),
    aS = t(717421),
    aR = t(31956),
    aL = t(744808),
    aO = t(679492),
    aM = t(439053),
    aP = t(312381),
    aD = t(200035),
    aw = t(193738),
    ak = t(706482),
    aU = t(804329),
    aG = t(695366),
    aF = t(922590),
    aH = t(821269),
    aV = t(263775),
    aB = t(326084),
    aW = t(834708),
    aY = t(945810);
let az = (0, aY.mj)({
    name: "2026-10-contextual-referrals-user-dm-sidebar",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var aX = t(158390),
    aq = t(906573);
let a$ = new aX.A(30 * rM.A.Millis.SECOND, 5 * rM.A.Millis.MINUTE, !0),
    aK = 0;
var aZ = t(504492);
function aQ(e) {
    let { targetUserId: n } = e,
        { isInTreatment: t } = {
            isInTreatment: az.useConfig({ location: "ContextualReferralUserDMSidebarEmbed" }).showEmbed,
        },
        i = (0, A.bG)([ee.default], () => ee.default.getUser(n) ?? null, [n]),
        s = (0, aW.d)(i),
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
            } = (0, A.cf)([aq.A], () => {
                let n = Number(aq.A.getVersion());
                return {
                    isDismissed: null != e && aq.A.isDismissedFor(e),
                    hasFetched: aq.A.hasFetched(),
                    version: Number.isFinite(n) ? n : 0,
                };
            });
            return (
                r.useEffect(() => {
                    null != e &&
                        (async function () {
                            if (aq.A.shouldFetch() && !(Date.now() < aK)) {
                                eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_START" });
                                try {
                                    let e = await sN.Bo.get({
                                        url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                        oldFormErrors: !0,
                                        rejectWithError: !0,
                                    });
                                    (a$.succeed(),
                                        (aK = 0),
                                        eq.h.dispatch({
                                            type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_SUCCESS",
                                            version: String(e.body?.version ?? "0"),
                                            targetIds: Array.isArray(e.body?.target_ids)
                                                ? e.body.target_ids.map((e) => String(e))
                                                : [],
                                        }));
                                } catch {
                                    ((aK = Date.now() + a$.fail()),
                                        eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_FAILURE" }));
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
                            (aq.A.isDismissedFor(e) ||
                                (eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISS", targetId: e }),
                                sN.Bo.post({
                                    url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                    body: { target_id: e },
                                    oldFormErrors: !0,
                                    rejectWithError: !1,
                                }).catch(() => {})));
                    }, [e]),
                }
            );
        })(a ? n : null);
    return a && d && !o && null != i ? (0, l.jsx)(aJ, { targetUser: i, version: c, onDismiss: u }) : null;
}
function aJ(e) {
    let { targetUser: n, version: i, onDismiss: s } = e,
        a = (0, rD.A)([n.id]),
        [o, d] = (0, aV.RF)(a ? m.M.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED : null, i + 1, l9.m.SIDEBAR, !0),
        c = r.useCallback(
            (e) => {
                (d(e), s());
            },
            [d, s],
        ),
        u = r.useCallback(
            (e) => {
                (et.default.track(eo.HAw.REFERRAL_PROGRAM_SHARE_CTA_CLICKED, { location_stack: e }),
                    (0, p.mM)(async () => {
                        let [{ TrialsSharedConfirmationModal: e }, i] = await Promise.all([
                                Promise.resolve().then(t.bind(t, 810852)),
                                (0, aB.xm)([n.id]),
                            ]),
                            r = i.get(n.id) ?? aB.o.FAIL;
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                results: [{ recipient: n, status: r }],
                                isReminderConfirmation: !1,
                                showRecipientList: !1,
                                recipientName: er.Ay.getName(n),
                            });
                    }));
            },
            [n],
        );
    if (null == o) return null;
    let h = er.Ay.getName(n);
    return (0, l.jsx)(rY, {
        className: aZ.K,
        analyticsLocation: M.A.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR,
        markAsDismissed: c,
        title: z.intl.string(z.t.KXbhzo),
        body: z.intl.formatToPlainString(z.t.tJvaQ8, { recipientName: h }),
        ctaText: z.intl.string(z.t.JSSBzo),
        onPrimaryAction: u,
    });
}
var a0 = t(433380),
    a1 = t(673843),
    a2 = t(634110),
    a6 = t(351906),
    a3 = t(851767),
    a5 = t(987112),
    a9 = t(559506),
    a7 = t(361311),
    a8 = t(477534),
    a4 = t(791556),
    oe = t(501193),
    on = t(383448),
    ot = t(646986),
    oi = t(494213),
    ol = t(243166),
    or = t(828150),
    os = t(805251),
    oa = t(123292),
    oo = t(698253),
    od = t(174947),
    oc = t(840411);
let ou = (0, aY.mj)({
    name: "2026-07-smag-dm-sidebar-nitro-recommendation",
    kind: "user",
    defaultConfig: { isEnabled: !1 },
    variations: { 0: { isEnabled: !1 }, 1: { isEnabled: !0 } },
});
var oh = t(387325),
    oA = t(416415),
    om = t(88940),
    op = t(394300),
    og = t(575593),
    of = t(329921),
    ox = t(44120),
    oI = t(778705),
    oE = t(317560),
    oC = t(306984),
    oj = t(661492),
    oy = t(146423),
    ob = t(662349),
    o_ = t(802290),
    oT = t(479026),
    oN = t(636374),
    ov = t(699976),
    oS = t(682901),
    oR = t(733484),
    oL = t(880465);
function oO(e) {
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
            onItemClick: m,
            renderChildren: p,
            isNew: g,
            shopUnpublishedAt: f,
        } = e,
        { trackUserProfileWishlistAction: x } = (0, ai.NJ)(),
        I = r.useId(),
        E = (0, om.A)(f),
        C = ov.y.SIZE_78,
        j = ov.Z[C],
        y = r.useCallback(() => {
            (m?.(),
                x({
                    action: ag.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: s,
                    productLines: new Set([t.productLine]),
                }),
                h());
        }, [t, s, h, m, x]),
        b = r.useCallback(() => {
            (m?.(),
                x({
                    action: ag.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: s,
                    productLines: new Set([t.productLine]),
                }),
                A());
        }, [A, m, t.id, s, t.productLine, x]),
        {
            onBodyClick: _,
            onOverlayClick: T,
            showOverlayButton: N,
            routesToGift: v,
            label: S,
            icon: R,
        } = (0, oN.P)({ wishlistOwner: i, isOwned: !1, shortText: !0, onDetailsClick: y, onPurchaseClick: b }),
        [L, O] = r.useState(!1);
    return (0, l.jsx)("div", {
        className: oR.kL,
        children: (0, l.jsxs)(oy.A, {
            disableHoverOrFocus: !0,
            disableRiveHover: u,
            sku: t,
            user: i,
            spec: j,
            cardStyle: a()(oR.Nr, o),
            skuPreviewStyle: a()(oR.ho, d),
            skuAssetClassName: L ? c : void 0,
            onClick: _,
            "aria-label":
                ((n = v ? (0, oj.T)(t) : z.intl.formatToPlainString(z.t.ZBB4Ty, { productName: (0, oj.T)(t) })),
                !0 === g ? z.intl.formatToPlainString(z.t.s9RZ1r, { label: n }) : n),
            "aria-describedby": null != E ? I : void 0,
            topLeftContent: null != E ? (0, l.jsx)(o_.A, { id: I, countdown: E, variant: "sidebar" }) : void 0,
            onHoverOrFocusChange: O,
            children: [
                !0 === g && (0, l.jsx)(of.N, { className: oR.Pf }),
                N &&
                    (0, l.jsx)(ob.A, {
                        spec: j,
                        onClick: T,
                        isHoveringOrFocusing: L,
                        label: S,
                        icon: S.length < 6 ? R : void 0,
                    }),
                p?.(N && L),
            ],
        }),
    });
}
function oM(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        { analyticsLocations: a } = (0, P.Ay)(
            ...(i ?? []),
            M.A.SLAYER_STOREFRONT_BREADCRUMB_WISHLIST_ITEM_CARD_GIFT_BUTTON,
        ),
        o = r.useCallback(() => {
            (0, oC.a)(
                n,
                { isGift: !0, giftRecipient: t, giftingOrigin: oS.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: a },
            );
        }, [n, t, a]),
        d = r.useCallback(() => {
            (0, oE.R)({
                skuId: n.id,
                applicationId: n.applicationId,
                isStorefront: !1,
                giftRecipient: t,
                giftingOrigin: oS.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [n.id, n.applicationId, t, a]);
    return (0, l.jsx)(oO, {
        sku: n,
        analyticsLocations: a,
        wishlistOwner: t,
        onDetailsClick: d,
        onPurchaseClick: o,
        ...s,
    });
}
function oP(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        o = r.useCallback(() => {
            (0, ox.A)({
                skuId: n.id,
                isGift: !0,
                giftingOrigin: oS.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: i ?? [],
                giftRecipient: t,
            });
        }, [n.id, t, i]),
        d = (0, oT.e)({ sku: n, giftRecipient: t, giftingOrigin: oS.vQ.USER_PROFILE_WISHLIST, analyticsLocations: i }),
        c = r.useMemo(
            () =>
                a()(oR.ML, {
                    [oR.M]: n?.tenantMetadata?.collectibles?.type === og.R.AVATAR_DECORATION,
                    [oR.Hm]: n?.tenantMetadata?.collectibles?.type === og.R.PROFILE_EFFECT,
                    [oR.hH]: n?.tenantMetadata?.collectibles?.type === og.R.PROFILE_FRAME,
                    [oR.qF]: n?.tenantMetadata?.collectibles?.type === og.R.NAMEPLATE,
                    [oR.l2]: n?.tenantMetadata?.collectibles?.type === og.R.BUNDLE,
                }),
            [n?.tenantMetadata?.collectibles?.type],
        );
    return (0, l.jsx)(oO, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        onDetailsClick: d,
        onPurchaseClick: o,
        skuPreviewStyle: c,
        ...s,
    });
}
function oD(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, source: s, style: o, ...d } = e,
        c = r.useCallback(() => {
            let e = n.id;
            (0, oI.A)({
                isGift: !0,
                giftRecipient: t,
                giftingOrigin: oS.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: e,
                analyticsLocations: i ?? [],
            });
        }, [n.id, t, i]),
        u = s === a2.uS.POPULAR,
        h = z.intl.string(z.t.HbJ7eD);
    return (0, l.jsx)(oO, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        source: s,
        onDetailsClick: c,
        onPurchaseClick: c,
        skuPreviewStyle: a()(oL.MO, { [oR.F5]: u }),
        style: o,
        disableRiveHover: !0,
        renderChildren: (e) =>
            u
                ? (0, l.jsx)("div", {
                      className: a()(oR.fi, { [oR.sp]: e }),
                      children: (0, l.jsx)(_.E, {
                          className: a()(oR.p7, { [oR.SW]: h.length >= 10, [oR.ot]: h.length >= 12 }),
                          variant: "body-xs/semibold",
                          lineClamp: 1,
                          children: h,
                      }),
                  })
                : null,
        ...d,
    });
}
function ow(e) {
    let { sku: n, ...t } = e;
    switch (n.productLine) {
        case eo.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, l.jsx)(oM, { sku: n, ...t });
        case eo.EZt.COLLECTIBLES:
            return (0, l.jsx)(oP, { sku: n, ...t });
        case eo.EZt.PREMIUM:
            return (0, l.jsx)(oD, { sku: n, ...t });
        default:
            return null;
    }
}
var ok = t(927578),
    oU = t(695904),
    oG = t(573238),
    oF = t(342442),
    oH = t(658946),
    oV = t(419731),
    oB = t(535089),
    oW = t(815637);
function oY(e) {
    let { unownedWishlistItems: n, profileOwner: t, onClick: i, wishlistId: s, isNitroRecEnabled: a } = e,
        { analyticsLocations: o } = (0, P.Ay)(),
        { labelsEnabled: d, reorderEnabled: c } = (0, oh.Zf)("UserProfileSidebarWishlistBreadcrumb"),
        u = ee.default.getCurrentUser(),
        { trackUserProfileAction: h, trackUserProfileWishlistAction: m } = (0, ai.NJ)(),
        p = (0, r.useId)(),
        { hasNewWishlistItems: g, newWishlistItemCount: f, shouldLogExposure: x } = (0, oG.A)(t),
        I = (0, r.useCallback)(() => {
            h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: ag.RP.WISHLIST });
        }, [h]),
        { isItemNew: E, onItemPress: C } = (function (e, n) {
            let t = (0, oU.bq)(),
                i = (0, A.bG)(
                    [a3.A],
                    () => {
                        let n = a3.A.getProfileReadState(e);
                        return null == n ? void 0 : (n[oF.o.WISHLIST] ?? null);
                    },
                    [e],
                ),
                [l, s] = r.useState(void 0);
            null == t || void 0 !== l || (t.enabled && void 0 === i) || s(t.enabled ? i : null);
            let [a, o] = r.useState(() => new Set()),
                d = r.useCallback(
                    (e) => t?.enabled === !0 && !a.has(e.skuId) && (0, oV.f3)(e.addedAt, l),
                    [t?.enabled, a, l],
                ),
                c = r.useCallback(
                    (i) => {
                        null != t && (o((e) => new Set(e).add(i.skuId)), d(i) && n(), (0, oH.UR)(e));
                    },
                    [t, e, d, n],
                );
            return { isItemNew: d, onItemPress: c };
        })(t.id, I),
        j = (0, r.useCallback)(() => {
            (g && h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: ag.RP.WISHLIST }), i());
        }, [g, i, h]),
        y = (0, r.useMemo)(() => n ?? [], [n]),
        b = null != u && u.id !== t.id,
        _ = (0, oA.Ay)(y, b),
        T = c && b ? _ : y,
        N = b && (0, oA.Oh)(y, _, 3),
        v = (0, r.useCallback)(
            (e) => {
                let { wishlistId: n, action: t, productLines: i } = e;
                null != n && m({ wishlistId: n, action: t, productLines: i });
            },
            [m],
        ),
        S = (0, r.useMemo)(() => {
            let e = T.slice(0, 3).map((e) => ({ item: e, source: a2.uS.WISHLIST }));
            if (a && e.length < 3) {
                let n = T.some((e) => ok.Ay.isPremiumSku(e.skuId));
                if (!ok.Ay.isPremiumAtLeast(t.premiumType, oS.PremiumTypes.TIER_2) && !n) {
                    let n = op.A.fromSKU((0, oc.rI)());
                    null != n && e.push({ item: n, source: a2.uS.POPULAR });
                }
            }
            return e;
        }, [T, a, t.premiumType]),
        L = (0, r.useMemo)(
            () =>
                y
                    .slice(0, 3)
                    .filter(od.xZ)
                    .map((e) => e.shopUnpublishedAt),
            [y],
        ),
        O = (0, om.N)(L),
        M = (0, r.useMemo)(
            () =>
                new Set(
                    S.map((e) => {
                        let { item: n } = e;
                        return n.skuProductLine;
                    }),
                ),
            [S],
        ),
        D = (0, oB.A)({ wishlistId: s ?? null, onAction: v, productLines: M }),
        w = (0, r.useMemo)(
            () =>
                S.map((e, n) => {
                    let { item: i, source: r } = e;
                    return null == i.sku
                        ? null
                        : (0, l.jsx)(
                              ow,
                              {
                                  sku: i.sku,
                                  index: n,
                                  wishlistOwner: t,
                                  wishlistId: s,
                                  analyticsLocations: o,
                                  onViewWishlist: j,
                                  source: r,
                                  onItemClick: r === a2.uS.WISHLIST ? () => C(i) : void 0,
                                  isNew: r === a2.uS.WISHLIST && E(i),
                                  shopUnpublishedAt: d && r === a2.uS.WISHLIST ? i.shopUnpublishedAt : void 0,
                              },
                              i.skuId,
                          );
                }).filter(r$.Vq),
            [o, j, t, S, s, E, C, d],
        ),
        k = g && w.length > 0,
        U = (0, r.useRef)(!1);
    (0, r.useEffect)(() => {
        k && !U.current && ((U.current = !0), h({ action: "VIEW_NEW_CONTENT_SIDEBAR" }));
    }, [k, h]);
    let G = N ? (0, l.jsx)(oh.m4, { location: "UserProfileSidebarWishlistReorderOpportunity" }) : null;
    return 0 === w.length
        ? G
        : (0, l.jsxs)("section", {
              "aria-labelledby": p,
              children: [
                  O && (0, l.jsx)(oh.m4, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                  G,
                  (0, l.jsxs)(ad.A.Overlay, {
                      ref: D,
                      className: oW.kL,
                      children: [
                          x && (0, l.jsx)(oU.kM, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                          (0, l.jsxs)("div", {
                              className: oW.wx,
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: oW.qd,
                                      children: [
                                          (0, l.jsx)(R.D, {
                                              variant: "body-sm/medium",
                                              id: p,
                                              children: z.intl.string(z.t["7lZ31J"]),
                                          }),
                                          g &&
                                              (0, l.jsx)(os.E, {
                                                  type: { text: z.intl.formatToPlainString(z.t.akCCqu, { count: f }) },
                                                  variant: "primary",
                                              }),
                                      ],
                                  }),
                                  (T.length > 3 || g) &&
                                      (0, l.jsx)(oa.Q, {
                                          variant: "secondary",
                                          textVariant: "body-xs/normal",
                                          onClick: j,
                                          text: z.intl.string(z.t.y6PSA3),
                                      }),
                              ],
                          }),
                          (0, l.jsx)(s1.F, { children: (0, l.jsx)("div", { className: oW.vY, children: w }) }),
                      ],
                  }),
              ],
          });
}
function oz(e) {
    let { isLoading: n, unownedWishlistItems: t, canSeeWishlist: i = !1, ...r } = e,
        s = ou.useConfig({ location: "UserProfileSidebarWishlistBreadcrumb" }).isEnabled && i;
    if (n || r.profileOwner.bot || ((null == t || 0 === t.length) && !s)) return null;
    let a = ee.default.getCurrentUser()?.id,
        o = null != a && a !== r.profileOwner.id;
    return (0, l.jsx)(oo.P, {
        isGifting: o,
        children: (0, l.jsx)(oY, { ...r, unownedWishlistItems: t, isNitroRecEnabled: s }, r.profileOwner.id),
    });
}
function oX(e) {
    let { user: n, currentUser: t, displayProfile: i, channel: s, isHoveringOrFocusing: a, onOpenProfile: o } = e,
        { relationshipType: d, originApplicationId: c } = (0, A.cf)([l6.A], () => ({
            relationshipType: l6.A.getRelationshipType(n.id),
            originApplicationId: l6.A.getOriginApplicationId(n.id),
        })),
        u = (0, aF.fi)(n.id),
        h = (0, aH.q)({ userId: n.id }),
        m = (0, A.bG)([a6.A], () => a6.A.hidePersonalInformation),
        p = (0, A.bG)([a3.A], () => a3.A.getUserProfile(n.id)?.application),
        g = i?.widgets != null && i.widgets.length > 0,
        { defaultWishlistId: f } = (0, A.cf)([a3.A], () => ({ defaultWishlistId: a3.A.getFirstWishlistId(n.id) })),
        { wishlist: x, isFetching: I } = (0, a2.fw)({ wishlistId: f, userId: n.id });
    (0, a1.A)(x);
    let E = r.useMemo(() => x?.items.filter((e) => !e.isOwned) ?? null, [x]);
    return (0, l.jsxs)("div", {
        className: aE.rf,
        children: [
            (0, l.jsx)(a9.A, { userId: n.id }),
            (0, l.jsxs)("div", {
                className: aE.pq,
                children: [
                    (0, l.jsx)(ac.Ay, {
                        user: n,
                        guildId: s.guild_id,
                        displayName: s5.Ay.getName(null, s.id, n),
                        onClickName: o,
                        displayNameTrailing: m
                            ? null
                            : (0, l.jsx)(ol.A, { userId: n.id, isVisible: a, onOpenProfile: o }),
                        pronouns: i?.pronouns,
                        trailing: (0, l.jsx)(ar.A, { displayProfile: i, themeType: af.d.SIDEBAR }),
                    }),
                    (0, l.jsx)(a4.A, { user: n, onOpenProfile: (e) => o?.({ tabSection: e }) }),
                ],
            }),
            d === eo.eA$.PENDING_INCOMING &&
                (0, l.jsx)(ad.A.Overlay, {
                    children: (0, l.jsx)(a8.A, { user: n, channelId: s.id, applicationId: c }),
                }),
            u.map((e) =>
                (0, l.jsx)(
                    ad.A.Overlay,
                    {
                        children: (0, l.jsx)(a8.A, {
                            user: n,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: s.id,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, l.jsx)(on.A, { user: n }),
            i?.private &&
                (0, l.jsx)(ad.A.Overlay, { children: (0, l.jsx)(oe.A, { username: s5.Ay.getName(null, s.id, n) }) }),
            n.isProvisional &&
                (0, l.jsx)(ad.A.Overlay, {
                    className: aE.Lw,
                    children: (0, l.jsx)(ao.A, {
                        heading: z.intl.string(z.t.Iyka0U),
                        headingIcon: aG.CircleErrorIcon,
                        headingColor: "text-strong",
                        children: (0, l.jsx)(a0.T, { userId: n.id }),
                    }),
                }),
            (0, l.jsx)(aA.A, {
                userId: n.id,
                userBio: i?.bio,
                hidePersonalInformation: m,
                isHoveringOrFocusing: a,
                animateOnHoverOrFocusOnly: !0,
                hideRestrictedProfile: !0,
            }),
            (0, l.jsx)(ao.A, {
                heading: n.bot ? z.intl.string(z.t["A//N4k"]) : z.intl.string(z.t.a6XYD9),
                headingColor: "text-strong",
                children: (0, l.jsx)(aa.A, { userId: n.id }),
            }),
            (0, l.jsxs)("div", {
                className: aE.kR,
                children: [
                    (0, l.jsx)(or.A, {
                        user: n,
                        onOpenProfile: o,
                        includeWishlist: !1,
                        exposureLocation: "UserProfileSidebar",
                    }),
                    g && (0, l.jsx)(oi.A, { user: n, widgets: i?.widgets, onOpenUserProfileModal: o }),
                    (0, l.jsx)(ot.A, { user: n, currentUser: t, onOpenUserProfileModal: o }),
                    p?.popularApplicationCommandIds != null &&
                        (0, l.jsx)(a5.A, {
                            applicationId: p.id,
                            commandIds: p.popularApplicationCommandIds,
                            channel: s,
                        }),
                    h.length > 0 &&
                        (0, l.jsx)(ao.A, {
                            heading: z.intl.string(z.t["Uv/eTx"]),
                            headingColor: "text-strong",
                            children: (0, l.jsx)(a7.A, { applicationIds: h }),
                        }),
                    (0, l.jsx)(oz, {
                        profileOwner: n,
                        unownedWishlistItems: E,
                        wishlistId: f,
                        isLoading: I,
                        onClick: () => {
                            o?.({ tabSection: ag.RP.WISHLIST });
                        },
                        canSeeWishlist: null != x,
                    }),
                    s.isDM() && (0, l.jsx)(aQ, { targetUserId: n.id }),
                ],
            }),
        ],
    });
}
function oq(e) {
    let { user: n, currentUser: t, channel: i } = e,
        s = __OVERLAY__,
        o = (0, rg.Ay)(n.id),
        d = (0, s8.Ay)(),
        c = r.useRef(void 0),
        u = r.useRef(void 0);
    u.current !== n.id && ((u.current = n.id), (c.current = Date.now()));
    let { analyticsLocations: h } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        A = (0, ai.pb)({ layout: "SIDEBAR", userId: n.id, channelId: i.id });
    (0, at.A)(h, o, ag.R7.SIDEBAR);
    let m = r.useRef(null),
        { isHoveringOrFocusing: p, isHovering: g } = (0, an.A)(m),
        f = (0, aO.fC)(),
        x = (0, s3.A)(o?.profileFrame?.skuId);
    (0, aR.A)({ skuId: o?.profileFrame?.skuId, openedAt: c.current, context: A, analyticsLocations: h });
    let I = (0, aS.z)({ opacity: +(null != f.interactionType), config: { duration: 150 } });
    function E(e) {
        (0, tc.openUserProfileModal)({ sourceAnalyticsLocations: h, hideRestrictedProfile: !0, ...A, ...e });
    }
    return (0, l.jsx)(P.f5, {
        value: h,
        children: (0, l.jsx)(ai.of, {
            value: A,
            openedAt: c.current,
            fetchStartedAt: o?.fetchStartedAt,
            fetchEndedAt: o?.fetchEndedAt,
            isLoaded: o?.isLoaded,
            children: (0, l.jsx)(aO.Hl, {
                value: f,
                children: (0, l.jsxs)(ad.A, {
                    ref: m,
                    user: n,
                    displayProfile: o,
                    themeType: af.d.SIDEBAR,
                    themeOverride: d,
                    profileFrameSkuIdOverride: o?.profileFrame?.skuId,
                    className: a()(aI.BK, "user-profile-sidebar-redesign"),
                    isPrivate: o?.private === !0,
                    children: [
                        o?.private === !0 && (0, l.jsx)(aP.A, {}),
                        null != f.interactionType && (0, l.jsx)(av.animated.div, { style: I, className: aI.tB }),
                        (0, l.jsxs)(is.d_, {
                            className: aI.BE,
                            children: [
                                (0, l.jsxs)(ah.A, {
                                    children: [
                                        (0, l.jsx)(aw.A, { user: n }),
                                        n.bot ? (0, l.jsx)(aD.$, { user: n }) : (0, l.jsx)(ak.yo, { user: n }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: aI.wx,
                                    children: [
                                        (0, l.jsx)(as.A, {
                                            user: n,
                                            displayProfile: o,
                                            themeType: af.d.SIDEBAR,
                                            specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                            animateOnHoverOrFocusOnly: !p,
                                            className: aI.vK,
                                        }),
                                        (0, l.jsx)(aM.A, { className: aI.oR }),
                                        (0, l.jsx)(al.A, {
                                            user: n,
                                            displayProfile: o,
                                            channelId: i.id,
                                            avatarSize: ax.T[af.d.SIDEBAR].avatarSize,
                                            onOpenProfile: s ? void 0 : E,
                                        }),
                                        (0, l.jsx)(aU.A, {
                                            user: n,
                                            channelId: i.id,
                                            themeType: af.d.SIDEBAR,
                                            disableToolbar: n.bot,
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(oX, {
                                    user: n,
                                    currentUser: t,
                                    displayProfile: o,
                                    channel: i,
                                    isHoveringOrFocusing: null == f.interactionType && p,
                                    onOpenProfile: s ? void 0 : E,
                                }),
                            ],
                        }),
                        !s && (0, l.jsx)(ap, { context: A, analyticsLocations: h, handleOpenProfile: E }),
                        o?.profileEffect != null && (0, l.jsx)(ae.A, { skuId: o?.profileEffect?.skuId, isHovering: g }),
                        null != x && (0, l.jsx)(aL.A, { frame: x, fadeIn: !1 }),
                    ],
                }),
            }),
        }),
    });
}
var o$ = t(901600);
function oK(e) {
    let { channel: n } = e,
        [t] = n.recipients,
        i = (0, A.bG)([ee.default], () => ee.default.getUser(t)),
        s = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        a = rf(),
        [o, d] = (0, s9.A)(t),
        [c, u] = r.useState(!1),
        h = (0, rg.Ay)(t),
        m = h?.profileFrame?.skuId,
        p = (0, s3.A)(m),
        g = (0, A.bG)([s6.A], () => s6.A.getProductFetch(m));
    if (
        (r.useEffect(() => {
            let e = {
                type: "sidebar",
                withMutualFriendsCount: i?.bot !== !0,
                withMutualFriends: i?.bot !== !0,
                withMutualGuilds: !0,
                channelId: n.id,
            };
            null != i ? (0, s0.yO)((0, s7.A)(i, e)) : (0, s0.yO)((0, s7.A)(t, void 0, e));
        }, [i, t, n.id]),
        null == i ||
            null == s ||
            !a ||
            (!c && h?.isLoaded !== !0) ||
            (!c && null != m && m !== p?.skuId && g?.state !== "success" && g?.state !== "error"))
    )
        return null;
    c || u(!0);
    let f = `user-profile-sidebar-heading-${i.id}`,
        x = s5.Ay.getName(null, n.id, i);
    return (0, l.jsx)("aside", {
        "aria-labelledby": f,
        className: o$.H,
        children: (0, l.jsx)(s1.F, {
            component: (0, l.jsx)(s2.A, {
                children: (0, l.jsx)(s1.H, { id: f, children: z.intl.format(z.t.KRe1Fk, { name: x }) }),
            }),
            children:
                null == i || null == s
                    ? null
                    : o
                      ? (0, l.jsx)(aN, { user: i, currentUser: s, onHide: d, ...e })
                      : i.isNonUserBot()
                        ? (0, l.jsx)(aC, { user: i, currentUser: s, ...e })
                        : (0, l.jsx)(oq, { user: i, currentUser: s, ...e }),
        }),
    });
}
var oZ = t(235761),
    oQ = t(926995),
    oJ = t(506164),
    o0 = t(522556);
function o1(e) {
    let { guild: n, channel: t, className: i } = e,
        r = (0, oZ.af)(n, (0, oQ.Mn)(t));
    return null == r
        ? (0, l.jsx)(o0.A, { guild: n, channelId: t.id, className: i })
        : (0, l.jsx)(o0.k, {
              className: i,
              children: (0, l.jsx)(oJ.A, {
                  ...r,
                  guildId: n?.id,
                  channelId: t.id,
                  "data-testid": `age-gate-${r.modalType}`,
              }),
          });
}
var o2 = t(225315),
    o6 = t(684407),
    o3 = t(95701),
    o5 = t(919638),
    o9 = t(495867),
    o7 = t(812771),
    o8 = t(350835),
    o4 = t(506309),
    de = t(598748),
    dn = t(681154),
    dt = t(975460),
    di = t(587895),
    dl = t(429913),
    dr = t(201718),
    ds = t(339580),
    da = t(633075),
    dd = t(917445),
    dc = t(382483),
    du = t(385113);
let dh = r.createContext({ markAsVisible: () => {}, useInjectEntriesWithPreviewData: (e) => e });
function dA(e) {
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
                            m,
                            p,
                            g,
                            f,
                            x,
                            I,
                            { appsWithConfigs: E, isLoadingConfigs: C } =
                                ((t = tu.Q_.useSetting()),
                                r.useEffect(() => {
                                    (0, dc.Wq)().catch(() => {});
                                }, []),
                                r.useEffect(() => {
                                    t && (0, dc.i$)().catch(() => {});
                                }, [t]),
                                (i = (0, A.bG)([du.A], () => du.A.getFeaturedFetchState())),
                                (l = (0, A.bG)([du.A], () => du.A.getDeveloperFetchState())),
                                (s = (0, A.yK)([du.A], () => du.A.getFeaturedApplicationIds())),
                                (a = (0, A.yK)([du.A], () => du.A.getDeveloperApplicationIds())),
                                {
                                    appsWithConfigs: r.useMemo(() => new Set([...s, ...a]), [s, a]),
                                    isLoadingConfigs:
                                        i === du.e.NOT_FETCHED ||
                                        i === du.e.FETCHING ||
                                        (t && (l === du.e.NOT_FETCHED || l === du.e.FETCHING)),
                                }),
                            {
                                widgetApps: j,
                                userIdsWhoMightHaveWidgetData: y,
                                isFetchingApplications: b,
                            } = ((o = r.useMemo(
                                () =>
                                    e
                                        ?.filter((e) => e.content_type === dn.ContentInventoryEntryType.PLAYED_GAME)
                                        .filter((e) => n.has(e.id)) ?? [],
                                [e, n],
                            )),
                            (d = r.useMemo(() => [...new Set(o.map((e) => e.extra.application_id))], [o])),
                            (c = (0, A.bG)(
                                [di.A],
                                () =>
                                    d.length > 0 &&
                                    d.some(
                                        (e) =>
                                            di.A.isFetchingApplication(e) ||
                                            (null == di.A.getApplication(e) && !di.A.didFetchingApplicationFail(e)),
                                    ),
                            )),
                            (u = (0, dl.A)(d)),
                            (h = r.useMemo(
                                () =>
                                    Object.fromEntries(
                                        u
                                            .filter(r$.Vq)
                                            .map((e) => [e.id, (0, dt.t)(e)])
                                            .filter(r$.QE)
                                            .filter((e) => {
                                                let [n, t] = e;
                                                return E.has(t.id);
                                            }),
                                    ),
                                [E, u],
                            )),
                            (m = r.useMemo(
                                () => [
                                    ...new Set(o.filter((e) => e.extra.application_id in h).map((e) => e.author_id)),
                                ],
                                [o, h],
                            )),
                            { widgetApps: h, userIdsWhoMightHaveWidgetData: m, isFetchingApplications: c }),
                            { identitiesByUserId: _, isLoadingIdentities: T } =
                                ((p = (0, A.cf)([ds.A], () =>
                                    Object.fromEntries(y.map((e) => [e, ds.A.getUserIdentities(e)]).filter(r$.QE)),
                                )),
                                (g = (0, A.bG)([ds.A], () =>
                                    y.some((e) => ds.A.getFetchState(e) === ds.e.NOT_FETCHED || ds.A.isFetchingUser(e)),
                                )),
                                r.useEffect(() => {
                                    y.length > 0 && dr.P.fetchMany(...y.map((e) => [e]));
                                }, [y]),
                                { identitiesByUserId: p, isLoadingIdentities: g }),
                            { profilesByUserId: N, isLoadingProfiles: v } =
                                ((f = (0, A.cf)([a3.A], () =>
                                    Object.fromEntries(y.map((e) => [e, a3.A.getUserProfile(e) ?? null]).filter(r$.QE)),
                                )),
                                (x = (0, A.yK)([a3.A], () =>
                                    y.filter((e) => null == a3.A.getUserProfile(e) && !a3.A.isFetchingProfile(e)),
                                )),
                                (I = (0, A.bG)([a3.A], () => y.some((e) => a3.A.isFetchingProfile(e)))),
                                r.useEffect(() => {
                                    for (let e of x) (0, dd.A)(e);
                                }, [x]),
                                { profilesByUserId: f, isLoadingProfiles: x.length > 0 || I }),
                            S = (0, A.cf)(
                                [du.A],
                                () => Object.fromEntries([...E].map((e) => [e, du.A.getConfig(e)]).filter(r$.QE)),
                                [E],
                            ),
                            R = C || b || T || v,
                            L = r.useMemo(() => {
                                if (!R && void 0 !== e)
                                    return e.map((e) => {
                                        if (e.content_type !== dn.ContentInventoryEntryType.PLAYED_GAME) return e;
                                        let n = j[e.extra.application_id] ?? null;
                                        if (null == n) return e;
                                        let t = S[n.id] ?? null;
                                        if (null == t || null == t.surfaces[de.m.ACTIVITY_ACCESSORY]) return e;
                                        let i = _[e.author_id]?.find((e) => e.application_id === n.id) ?? null;
                                        if (i?.profile == null) return e;
                                        let l = N[e.author_id]?.widgets?.some((e) => (0, da.E)(e, n.id)) ?? !1;
                                        return {
                                            ...e,
                                            applicationWidgetPreview: { widgetApplicationId: n.id, hasWidget: l },
                                        };
                                    });
                            }, [R, e, j, S, _, N]),
                            [O, M] = r.useState(L);
                        return (
                            r.useEffect(() => {
                                R || M(L);
                            }, [R, L]),
                            O
                        );
                    })(e, n),
            }),
            [i, n],
        );
    return (0, l.jsx)(dh.Provider, { value: s, children: e.children });
}
var dm = t(900797),
    dp = t(847374),
    dg = t(320448),
    df = t(890856),
    dx = t(396696),
    dI = t(435738),
    dE = t(38055);
let dC = "content-inventory-feed",
    dj = `${dC}-settings`,
    dy = `${dC}-toggle`;
var db = t(569709);
function d_(e) {
    return !e.currentTarget.contains(e.target);
}
let dT = r.memo(function (e) {
        let n,
            { title: i, onToggleExpand: s, expanded: o, expandedCount: d } = e,
            u = (0, A.bG)([dI.A], () => dI.A.hidden),
            h = (0, c.omit)((0, j.rm)(dj), ["role", "tabIndex"]),
            m = (0, c.omit)((0, j.rm)(dy), ["role", "tabIndex"]),
            p = u || d > 3,
            g = r.useCallback((e) => {
                d_(e) ||
                    (0, C.L3)(e, async () => {
                        let { MemberListContentSettingsMenu: e } = await Promise.resolve().then(t.bind(t, 38055));
                        return () => (0, l.jsx)(e, { closePopout: C.Z_ });
                    });
            }, []),
            f = r.useCallback(
                (e) => {
                    if (!d_(e)) return u ? (0, dx.Il)() : s();
                },
                [u, s],
            ),
            x = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("span", { children: [i, " \u2014 ", d] }),
                    (0, l.jsx)(dE.A, { ...h }),
                    (0, l.jsx)("span", { className: db.AN }),
                    p
                        ? ((n = u
                              ? (0, l.jsx)(dm.ChevronSmallUpIcon, { className: db.wT })
                              : o
                                ? (0, l.jsx)(dp.ChevronSmallDownIcon, { className: db.wT })
                                : (0, l.jsx)(dg.ChevronSmallRightIcon, { className: db.wT })),
                          (0, l.jsx)("span", { className: db.wT, children: n }))
                        : null,
                ],
            });
        return (0, l.jsx)(w.A, {
            className: ec.lL,
            children: p
                ? (0, l.jsx)(df.s, {
                      ...m,
                      className: a()(db.N1, { [db.jJ]: p }),
                      "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: i, count: d }),
                      "aria-expanded": !u && o,
                      onClick: f,
                      onContextMenu: g,
                      children: x,
                  })
                : (0, l.jsx)("div", { className: db.N1, onContextMenu: g, children: x }),
        });
    }),
    dN = function () {
        return null;
    };
var dv = t(963307),
    dS = t(424994);
let dR = et.default.track;
function dL(e, n) {
    dR(eo.HAw.RANKING_ITEM_INTERACTED_MUST_BE_SAMPLED, {
        request_id: n.requestId,
        item_id: n.entry.id,
        surface_type: dS.UG.GUILD_MEMBER_LIST,
        channel_id: n.channelId,
        guild_id: n.guildId,
        interaction_type: e,
        destination_channel_id: n.destinationChannelId,
        destination_guild_id: n.destinationGuildId,
        rich_presence_name: n.richPresenceName,
    });
}
var dO = t(468581),
    dM = t(808666),
    dP = t(414499),
    dD = t(323384),
    dw = t(55730),
    dk = t(765379),
    dU = t(359549),
    dG = t(284525),
    dF = t(212613),
    dH = t(583846),
    dV = t(506326),
    dB = t(646514),
    dW = t(342952),
    dY = t(315710),
    dz = t(276293),
    dX = t(935063),
    dq = t(778712),
    d$ = t(696986),
    dK = t(97808),
    dZ = t(738188),
    dQ = t(31300),
    dJ = t(308528),
    d0 = t(401843),
    d1 = t(375499),
    d2 = t(429433),
    d6 = t(324688);
let d3 = (0, o3.createChannelRecord)({ id: "1", type: eo.rbe.DM });
function d5(e) {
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
        [A, m] = r.useState(""),
        [p, g] = r.useState((0, sc.x7)("")),
        f = t_.oU.ATOMIC_REACTOR_REPLY_INPUT,
        x = r.useRef(null);
    return (0, l.jsx)(su.Ay, {
        ref: x,
        placeholder: n,
        editorClassName: h,
        className: a()(d6.N8, h),
        showRemainingCharsAfterCount: -1,
        allowNewLines: !1,
        maxCharacterCount: 200,
        channel: u ?? d3,
        onChange: (e, n, t) => {
            (m(n), g(t));
        },
        type: s ? { ...f, emojis: { button: !0 } } : f,
        textValue: A,
        richValue: p,
        onSubmit: (e) => {
            let { value: n } = e;
            return n.length > 200
                ? Promise.resolve({ shouldClear: !1, shouldRefocus: !0 })
                : (t(n), m(""), g((0, sc.x7)("")), Promise.resolve({ shouldClear: !0, shouldRefocus: !1 }));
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
function d9(e) {
    var n;
    let { onSelectEmoji: t, onClick: i } = e,
        s = (0, s8.Ay)(),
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
        (0, l.jsx)(n4.Y, {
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
                            children: (0, l.jsx)(d2.C, {
                                messageId: "",
                                channel: d3,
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
                    text: z.intl.string(z.t.lfIHs4),
                    children: (0, l.jsx)("div", {
                        ref: c,
                        className: d6.mJ,
                        children: (0, l.jsx)(d1.A, {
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
var d7 = t(402216),
    d8 = t(822123),
    d4 = t(409626),
    ce = t(692969),
    cn = t(711589),
    ct = t(59127),
    ci = t(832163),
    cl = t(533562),
    cr = t(805901),
    cs = t(565645);
t(577383);
var ca = t(7584);
(t(850992), t(690521));
var co = t(806931),
    cd = t(307731),
    cc = t(866780);
function cu(e) {
    let { emoji: n, isDisabled: t = !1, onClick: i, className: s } = e,
        o = r.useRef(null),
        d = (0, an.M)(o);
    return (0, l.jsx)("span", {
        ref: o,
        children: (0, l.jsx)(tz.D, {
            onClick: i,
            focusProps: { enabled: !t },
            children: (0, l.jsx)(cr.c, {
                config: d1.B,
                from: { value: 0 },
                to: { value: +!!d },
                children: (e) => {
                    let { value: i } = e;
                    return (0, l.jsx)(av.animated.div, {
                        style: { transform: i.to([0, 1], [1, 1.14]).to((e) => `scale(${e})`) },
                        children: (0, l.jsx)(cs.A, {
                            className: a()(cc.Zg, s, { [cc.c4]: t }),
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
(cd.EmojiIntention.CHAT,
    [
        ca.Ay.getByName("thumbsup"),
        ca.Ay.getByName("eyes"),
        ca.Ay.getByName("laughing"),
        ca.Ay.getByName("watermelon"),
        ca.Ay.getByName("fork_and_knife"),
        ca.Ay.getByName("yum"),
    ].filter(r$.Vq));
var ch = t(636585),
    cA = t(543465),
    cm = t(607567),
    cp = t(325158),
    cg = t(20805),
    cf = t(22869),
    cx = t(623671),
    cI = t(428249),
    cE = t(327098),
    cC = t(576757),
    cj = t(202195),
    cy = t(823545),
    cb = t(345394);
let c_ = function (e) {
    let { children: n } = e,
        [t, i] = (0, aV.kn)([m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP]),
        [s, a] = r.useState(!1),
        o = r.useRef(null);
    r.useEffect(() => {
        let e = setTimeout(() => {
            a(!0);
        }, 300);
        return () => clearTimeout(e);
    }, []);
    let d = r.useCallback(() => {
        i(l9.i.USER_DISMISS);
    }, [i]);
    return t !== m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP
        ? n
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { ref: o, children: n }),
                  (0, l.jsx)(lV.A, {
                      targetElementRef: o,
                      shouldShow: s,
                      onRequestClose: d,
                      position: "left",
                      title: z.intl.string(z.t.V5y3qZ),
                      body: z.intl.string(z.t.eSDHDk),
                      graphic: { type: "image", src: cb.A },
                  }),
              ],
          });
};
var cT = t(315246),
    cN = t(866323),
    cv = t(994484);
let cS = (e) => {
    let { shown: n, sent: t, className: i } = e,
        r = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        s = (0, cN.p)(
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
                (0, l.jsx)(av.animated.div, {
                    className: i,
                    style: e,
                    children: t
                        ? (0, l.jsx)(cv.y, { text: z.intl.string(z.t.fjcCk5), variant: "success" })
                        : (0, l.jsx)(cv.y, { text: z.intl.string(z.t["5z/hlE"]) }),
                }),
        ),
    });
};
var cR = t(381941),
    cL = t(231188);
let cO = (0, tL.Fe)({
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
                t.e(300641),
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
                t.e(638282),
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
                t.e(905581),
                t.e(863232),
                t.e(332447),
                t.e(11301),
                t.e(959880),
                t.e(77333),
                t.e(633983),
                t.e(910471),
                t.e(813451),
                t.e(430858),
                t.e(364827),
                t.e(540126),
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
                t.e(222887),
                t.e(481987),
                t.e(595653),
                t.e(958038),
                t.e(719466),
                t.e(832728),
                t.e(406174),
                t.e(27355),
                t.e(282833),
                t.e(393766),
                t.e(152377),
                t.e(299854),
                t.e(770182),
                t.e(506620),
                t.e(683464),
                t.e(903714),
                t.e(556868),
                t.e(21134),
                t.e(677420),
                t.e(186212),
                t.e(919726),
                t.e(747359),
                t.e(144179),
                t.e(401980),
                t.e(946430),
                t.e(949013),
                t.e(820667),
            ]).then(t.bind(t, 128790)),
        webpackId: 128790,
    }),
    cM = r.createContext(void 0);
function cP(e) {
    let { children: n } = e,
        t = r.useRef(null),
        i = r.useId();
    return (
        (0, dY.tj)(t),
        (0, l.jsx)(cM.Provider, {
            value: i,
            children: (0, l.jsx)("div", {
                ref: t,
                className: cL.SW,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": i,
                tabIndex: -1,
                children: n,
            }),
        })
    );
}
function cD(e) {
    let { children: n, backgroundImgSrc: t, className: i, style: r = {} } = e,
        { primaryColor: s, secondaryColor: o } = (0, cy.A)(t);
    return (
        null != t && (r.background = `linear-gradient(45deg, ${s}, ${o})`),
        (0, l.jsx)(x.N, {
            theme: eo.NJ8.DARK,
            disableAdaptiveTheme: !0,
            children: (e) => (0, l.jsx)("div", { className: a()(cL.ZK, e, i), style: r, children: n }),
        })
    );
}
function cw(e) {
    let { children: n } = e;
    return (0, l.jsx)("div", { className: cL.$m, children: n });
}
function ck(e) {
    var n;
    let t,
        i,
        s,
        a,
        { channel: o, user: c, onReaction: u, entry: h, buttons: p = [], header: g, onVoiceChannelPreview: x } = e,
        [E, C] = r.useState(!1),
        [j, y] = r.useState(null),
        b = (0, A.bG)(
            [rh.A],
            () => null != o && eo.kvI.CONTENT_ENTRY_EMBEDS.has(o.type) && rh.A.can(eo.xBc.SEND_MESSAGES, o),
        ),
        [T, N] = r.useState(!1),
        [v, S] = r.useState(!1),
        { voiceBar: R, joinVoiceButton: L } = (function (e) {
            let { channel: n, entry: t, onVoiceChannelPreview: i } = e,
                { streamPreviewUrl: s, channel: a } = (0, cj.A)(t),
                o = (0, im.Ay)(a),
                { needSubscriptionToAccess: d } = (0, la.A)(n?.id),
                c = (0, A.bG)([t1.A], () => (null != a ? t1.A.getGuild(a.guild_id) : void 0)),
                u = (0, A.yK)([cm.Ay], () => (null != a ? cm.Ay.getVoiceStatesForChannel(a) : []), [a]),
                h = (0, A.bG)([l3.A], () => l3.A.isInChannel(a?.id)),
                m = r.useMemo(() => {
                    for (let e of u) {
                        let n = ek.A.getDMFromUserId(e.user.id),
                            t = null != n && cA.Ay.isChannelMuted(null, n),
                            i = l6.A.isBlockedOrIgnored(e.user.id);
                        if (t || i) return !0;
                    }
                    return !1;
                }, [u]);
            if (null == a || null == c) return { voiceBar: void 0, joinVoiceButton: void 0 };
            let p = null != s;
            function g(e) {
                let { children: n, text: t, hasRestrictedOrMutedVCParticipant: i } = e,
                    r = i
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(dZ.WarningIcon, {
                                      size: "custom",
                                      width: 13,
                                      height: 13,
                                      className: cL.vb,
                                  }),
                                  z.intl.string(z.t.d6DpXI),
                              ],
                          })
                        : t;
                return (0, l.jsx)(
                    eN.m,
                    {
                        "aria-label": i ? z.intl.string(z.t.d6DpXI) : (t ?? !1),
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
                            className: cL.kP,
                            children: [
                                (0, l.jsx)(g, {
                                    text: z.intl.string(z.t.WIVYqJ),
                                    hasRestrictedOrMutedVCParticipant: m,
                                    children: (0, l.jsxs)(tz.D, {
                                        "aria-label": z.intl.string(z.t.WIVYqJ),
                                        onClick: function () {
                                            null != a && (I.A.updateChatOpen(a.id, !0), (0, iU.iN)(a.id), i?.(a));
                                        },
                                        className: cL.I3,
                                        children: [
                                            (0, l.jsx)(tZ.Ay, {
                                                guild: c,
                                                size: tZ.Ay.Sizes.SMOL,
                                                className: cL.O9,
                                                active: !0,
                                            }),
                                            (0, l.jsx)(dg.ChevronSmallRightIcon, {
                                                size: "xxs",
                                                color: dB.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(nY.VoiceNormalIcon, {
                                                size: "xs",
                                                color: dB.A.colors.TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                color: "text-default",
                                                className: cL.NR,
                                                children: o,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, l.jsx)(ch.A, {
                                    guildId: c.id,
                                    users: u,
                                    max: 3,
                                    renderUser: (e, n) =>
                                        (0, l.jsx)(dK.eu, {
                                            src: e.user.getAvatarURL(c.id, 16),
                                            size: dq._3.SIZE_16,
                                            "aria-label": "avatar",
                                            className: n,
                                        }),
                                    renderMoreUsers: (e) =>
                                        (0, l.jsx)("div", {
                                            className: cL.V9,
                                            children: (0, l.jsx)(_.E, {
                                                variant: "footnote/semibold",
                                                color: "text-default",
                                                children: e,
                                            }),
                                        }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(d$.h, { size: 16 }),
                    ],
                }),
                joinVoiceButton: h
                    ? null
                    : (0, l.jsx)(g, {
                          hasRestrictedOrMutedVCParticipant: m,
                          children: (0, l.jsx)(f.$, {
                              onClick: function () {
                                  null != a &&
                                      rc.A.handleVoiceConnect({
                                          channel: a,
                                          connected: h,
                                          needSubscriptionToAccess: d,
                                          routeDirectlyToChannel: !0,
                                      });
                              },
                              fullWidth: !0,
                              text: p ? z.intl.string(z.t.I6JG46) : z.intl.string(z.t.VJlc0S),
                              icon: p ? dQ.ScreenIcon : nY.VoiceNormalIcon,
                              variant: "active",
                              size: "md",
                          }),
                      }),
            };
        })({ channel: o, entry: h, onVoiceChannelPreview: x }),
        { embeddedActivity: O } = (0, cE.A)(h),
        M =
            ((n = O),
            (t = (0, A.bG)([t1.A], () => t1.A.getGuild((0, e_.D)(n?.location)))),
            (i = (0, A.bG)([ek.A], () => ek.A.getChannel((0, e_.H)(n?.location)))),
            (s = (0, A.yK)([ee.default], () => n?.participants?.map((e) => ee.default.getUser(e.userId)) ?? [])),
            (a = (0, im.Ay)(i)),
            null != n && null != t && null != i && o3.k3.has(i.type)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: cL.kP,
                              children: [
                                  (0, l.jsxs)(tz.D, {
                                      "aria-label": z.intl.string(z.t["W/A4Qp"]),
                                      onClick: () => (0, iU.iN)(i.id),
                                      className: cL.I3,
                                      children: [
                                          (0, l.jsx)(tZ.Ay, {
                                              guild: t,
                                              size: tZ.Ay.Sizes.SMOL,
                                              className: cL.O9,
                                              active: !0,
                                          }),
                                          (0, l.jsx)(dg.ChevronSmallRightIcon, {
                                              size: "xxs",
                                              color: dB.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                          }),
                                          (0, l.jsx)(dz.TextIcon, { size: "xs", color: dB.A.colors.TEXT_DEFAULT }),
                                          (0, l.jsx)(_.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              className: cL.NR,
                                              children: a,
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(ch.A, {
                                      guildId: t.id,
                                      users: s,
                                      max: 3,
                                      renderUser: (e, n) =>
                                          (0, l.jsx)(dK.eu, {
                                              src: e.getAvatarURL(t.id, 16),
                                              size: dq._3.SIZE_16,
                                              "aria-label": "avatar",
                                              className: n,
                                          }),
                                      renderMoreUsers: (e) =>
                                          (0, l.jsx)("div", {
                                              className: cL.V9,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "footnote/semibold",
                                                  color: "text-default",
                                                  children: e,
                                              }),
                                          }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)(d$.h, { size: 16 }),
                      ],
                  })
                : null),
        P = null != L && 0 === p.length ? [L] : p,
        D = P.length > 0,
        w = P.length >= 2,
        [k, U] = r.useState(!D),
        G = s5.Ay.getName(o?.guild_id, o?.id, c),
        F = (0, im.Ay)(o, !0),
        H =
            null != o && E
                ? z.intl.formatToPlainString(z.t["8lzR/R"], { channel: F })
                : z.intl.formatToPlainString(z.t["4c+CAx"], { channel: `@${G}` }),
        V = E ? z.intl.string(z.t.Z2CUgn) : z.intl.string(z.t.XLGiTG);
    async function B(e) {
        let n,
            { emoji: t } = e;
        if (null != t) {
            if (
                (et.default.track(eo.HAw.CONTENT_POPOUT_EMOJI_CLICKED, {
                    surface_type: dS.UG.GUILD_MEMBER_LIST,
                    channel_id: o?.id,
                    guild_id: o?.guild_id,
                }),
                (0, ih.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP),
                N(!0),
                S(!1),
                E)
            )
                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"), (n = o));
            else {
                let e = await dJ.A.getOrEnsurePrivateChannel(c.id);
                n = ek.A.getChannel(e) ?? null;
            }
            return (
                d()(null != n, "Send channel must be defined"),
                W({
                    reply: `:${t.name}:`,
                    sendToChannel: n,
                    onComplete: (e, n) => {
                        (S(!0),
                            setTimeout(() => {
                                (N(!1), u(e, n));
                            }, 600));
                    },
                    interactionType: dS.PA.REACTION_EMOJI_REACT_SENT,
                    requiresChannelReadiness: !1,
                })
            );
        }
    }
    async function W(e) {
        let { reply: n, sendToChannel: t, onComplete: i, interactionType: l, requiresChannelReadiness: r } = e;
        (j?.focus(),
            await (0, cI.d)({
                channel: t,
                content: n,
                entry: h,
                whenReady: r,
                doNotNotifyOnError: !1,
                location: cR.Hx.CONTENT_INVENTORY_MEMBERLIST,
            }),
            i?.(l, t));
    }
    let Y = g ?? R ?? M;
    function X() {
        (C((e) => !e), k && j?.focus());
    }
    function q(e) {
        (U(e), e && j?.focus());
    }
    return (0, l.jsxs)("div", {
        style: { pointerEvents: T ? "none" : "all" },
        children: [
            (0, l.jsx)(cS, { sent: v, shown: T, className: cL.Jt }),
            Y ??
                (0, l.jsx)(c_, {
                    children: (0, l.jsxs)("div", {
                        className: cL.T7,
                        children: [
                            (0, l.jsx)(cU, { channel: o, onClickSuggestion: B }),
                            (0, l.jsx)(d9, { onSelectEmoji: B }),
                        ],
                    }),
                }),
            (0, l.jsxs)("div", {
                className: k ? cL.P2 : cL.VE,
                children: [
                    (0, l.jsx)(d5, {
                        placeholder: H,
                        onEnter: async function (e) {
                            let n;
                            if (((0, ih.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP), E))
                                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"),
                                    (n = o));
                            else {
                                let e = await dJ.A.openPrivateChannel({ recipientIds: c.id }),
                                    t = ek.A.getChannel(e);
                                (d()(null != t, "DM channel must be defined"), (n = t));
                            }
                            let t =
                                n.type === eo.rbe.DM
                                    ? dS.PA.DM_REACTION_MESSAGE_SENT
                                    : dS.PA.CHANNEL_REACTION_MESSAGE_SENT;
                            return W({
                                reply: e,
                                sendToChannel: n,
                                interactionType: t,
                                onComplete: u,
                                requiresChannelReadiness: !0,
                            });
                        },
                        setEditorRef: (e) => y(e),
                        channel: E ? o : void 0,
                        showEmojiButton: null != Y,
                        className: cL.N8,
                        autoFocus: !1,
                        renderAttachButton: b
                            ? () =>
                                  (0, l.jsx)(eN.m, {
                                      text: V,
                                      children: (0, l.jsx)(tz.D, {
                                          className: cL.wD,
                                          onClick: X,
                                          children: E
                                              ? (0, l.jsx)(dz.TextIcon, { size: "custom", width: 20, height: 20 })
                                              : (0, l.jsx)(dX.AtIcon, { size: "custom", width: 20, height: 20 }),
                                      }),
                                  })
                            : void 0,
                    }),
                    D &&
                        (0, l.jsx)(tz.D, {
                            onClick: () => q(!1),
                            className: cL.i3,
                            children: (0, l.jsx)(ij.XSmallIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: dB.A.colors.ICON_STRONG,
                            }),
                        }),
                ],
            }),
            !1 === k &&
                (0, l.jsxs)("div", {
                    className: cL.fh,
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
let cU = (e) => {
    let { channel: n, onClickSuggestion: t } = e,
        [i, s] = r.useState(!1);
    r.useEffect(() => {
        s(!0);
    }, []);
    let a = !!O.Ay.keyboardModeEnabled && !i,
        o = (0, d8.Fj)(n?.guild_id)
            .slice(0, 5)
            .map((e) =>
                null == e.id
                    ? { emoji: e, url: e.url }
                    : { emoji: e, url: (0, nO._O)({ id: e.id, animated: e.animated, size: 58 }) },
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
                              text: z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              position: "top",
                              "aria-label": z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              shouldShow: !a && void 0,
                              children: (0, l.jsx)(cu, {
                                  emoji: n,
                                  isDisabled: !i,
                                  onClick: () => t({ emoji: n }),
                                  className: cL.Zg,
                              }),
                          }),
                      },
                      n.name,
                  )
                : null;
        }),
    });
};
function cG(e) {
    let { channel: n, userDescription: t, entry: i, disableGameProfileLinks: r, onUserPopoutClosed: s } = e,
        o = n?.guild_id,
        { displayParticipants: d, participant1: c, participant2: u, numOtherParticipants: h } = (0, cC.A)(i, 3),
        m = (0, A.bG)([ee.default], () => ee.default.getUser(i.author_id)),
        { streamPreviewUrl: p } = (0, cj.A)(i),
        g = [c, u];
    return (0, l.jsxs)("div", {
        className: cL.MH,
        children: [
            (0, l.jsxs)("div", {
                className: cL.WP,
                children: [
                    (0, l.jsx)(dW.A, {
                        maxUsers: 3,
                        users: d,
                        guildId: o,
                        size: dq._3.SIZE_24,
                        hideOverflowCount: !0,
                        disableUsernameTooltip: !0,
                        onUserPopoutRequestClose: s,
                    }),
                    (0, l.jsx)(d$.h, { size: 8, horizontal: !0 }),
                    (0, l.jsx)(R.D, {
                        variant: "heading-xs/medium",
                        className: a()(cL.Xn, cL.zA),
                        children: z.intl.format(t, {
                            user0: s5.Ay.getName(o, n?.id, g[0]),
                            user1: s5.Ay.getName(o, n?.id, g[1]),
                            countOthers: h,
                            countOthersHook: (e, n) =>
                                (0, l.jsx)(
                                    _.E,
                                    { variant: "body-sm/medium", className: a()(cL.Mj, cL.nk), children: e },
                                    n,
                                ),
                            name0Hook: (e, t) =>
                                (0, l.jsx)(
                                    cf.A,
                                    {
                                        textClassName: a()(cL.Mj, cL.nk),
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
                                    cf.A,
                                    {
                                        textClassName: a()(cL.Mj, cL.nk),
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
            null != p && (0, l.jsx)(d7.Ay, { size: d7.Ay.Sizes.SMALL }),
            null != m && (0, l.jsx)(cT.A, { user: m, channel: n, guildId: o, entry: i, disableGameProfileLinks: r }),
        ],
    });
}
function cF(e) {
    let { children: n, onClick: t } = e;
    return null == t ? n : (0, l.jsx)(tz.D, { className: cL.Zw, onClick: t, children: n });
}
function cH(e) {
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
            showCoverImage: m = !0,
            onUserPopoutClosed: p,
            trackRankingItemInteraction: g,
            ...f
        } = e,
        { entry: x } = f,
        I = (0, cg.zD)(x),
        E = I ? x.extra?.application_id : void 0,
        C = (0, cl.W)();
    null != C && (E = C);
    let j = (0, ce.A)(
            {
                location: "ContentPopout",
                applicationId: h ? void 0 : E,
                source: d4.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: x.author_id,
            },
            { onOpened: () => g?.(dS.PA.OPENED_GAME_PROFILE) },
        ),
        { largeImage: y, smallImage: b } = (0, cp.nO)({
            entry: x,
            showCoverImage: m,
            trackingSource: "memberlist_content_popout",
        }),
        T = (0, A.bG)([ci.A], () => ci.A.getDetectableIdsToApplicationIds()),
        N = I ? j : void 0,
        v = r.useContext(cM);
    return (0, l.jsxs)("div", {
        className: cL.au,
        children: [
            (0, l.jsx)(cG, { disableGameProfileLinks: h, ...f, onUserPopoutClosed: p }),
            (0, l.jsxs)(cD, {
                backgroundImgSrc: y?.src,
                children: [
                    (0, l.jsxs)("div", {
                        className: cL.CG,
                        children: [
                            (0, l.jsx)("div", {
                                className: cL.Fb,
                                children: (0, l.jsx)(cx.d, {
                                    image: y,
                                    smallImage: b,
                                    aspectRatio: m ? "none" : void 0,
                                    onClick: o ?? N,
                                    size: cx.w.SIZE_72,
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: cL.iC,
                                children: [
                                    (0, l.jsx)(cF, {
                                        onClick: d ?? N,
                                        children: (0, l.jsx)(R.D, {
                                            id: v,
                                            variant: "heading-sm/medium",
                                            className: a()(cL.$2, { [cL.bC]: null != u }),
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cF, {
                                              onClick: c ?? N,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cL.LG,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(d$.h, { size: 8 }),
                                    i,
                                ],
                            }),
                            (0, l.jsx)("div", { className: cL.hO, children: u }),
                        ],
                    }),
                    s,
                ],
            }),
            null != E && null != T[E]
                ? (0, l.jsx)(cO, {
                      className: cL.zu,
                      applicationId: E,
                      userIds: [x.author_id],
                      location: "content_popout",
                      guildId: f.channel?.guild_id,
                      channelId: f.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: ov.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
function cV(e) {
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
            ...m
        } = e,
        { actionString: p, canWatch: g } = (0, cn.K)(a),
        { entry: f } = m,
        x = (0, cg.zD)(f),
        I = x ? f.extra?.application_id : void 0,
        E = (0, cl.W)();
    null != E && (I = E);
    let C = (0, ce.A)(
            {
                location: "ContentPopout",
                applicationId: I,
                source: d4.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: f.author_id,
            },
            { onOpened: () => h?.(dS.PA.OPENED_GAME_PROFILE) },
        ),
        j = x ? C : void 0,
        { activity: y, activityApplication: b, fallbackApplication: T } = (0, cE.A)(f),
        { largeImage: N, smallImage: v } = (0, cp.D8)(y, b ?? T),
        { largeImage: S } = (0, cp.nO)({ entry: f, trackingSource: "memberlist_streaming_content_popout" }),
        L = (0, A.bG)([ci.A], () => ci.A.getDetectableIdsToApplicationIds()),
        O = r.useContext(cM);
    return (0, l.jsxs)("div", {
        className: cL.au,
        children: [
            (0, l.jsx)(cG, { ...m, onUserPopoutClosed: u }),
            (0, l.jsxs)(cD, {
                backgroundImgSrc: S?.src,
                className: cL.uR,
                children: [
                    (0, l.jsx)(cF, {
                        onClick: g
                            ? () => {
                                  (lz.default.selectVoiceChannel(a.channelId), (0, d0.Nl)(a));
                              }
                            : void 0,
                        children: (0, l.jsxs)("div", {
                            className: cL.nh,
                            children: [
                                (0, l.jsx)(ct.A, { className: cL.j7, stream: a }),
                                g &&
                                    (0, l.jsx)("div", {
                                        className: cL.NE,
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
                        className: cL.$6,
                        children: [
                            null != N &&
                                (0, l.jsx)("div", {
                                    className: cL.Fb,
                                    children: (0, l.jsx)(cx.d, {
                                        image: N,
                                        smallImage: v,
                                        onClick: o ?? j,
                                        size: cx.w.SIZE_72,
                                    }),
                                }),
                            (0, l.jsxs)("div", {
                                className: cL.gv,
                                children: [
                                    (0, l.jsx)(cF, {
                                        onClick: d ?? j,
                                        children: (0, l.jsx)(R.D, {
                                            id: O,
                                            variant: "heading-sm/semibold",
                                            className: cL.nk,
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cF, {
                                              onClick: c ?? j,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cL.zA,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(d$.h, { size: 8 }),
                                    i,
                                ],
                            }),
                        ],
                    }),
                    s,
                ],
            }),
            null != I && null != L[I]
                ? (0, l.jsx)(cO, {
                      className: cL.zu,
                      applicationId: I,
                      userIds: [f.author_id],
                      location: "content_popout",
                      guildId: m.channel?.guild_id,
                      channelId: m.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: ov.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
var cB = t(299846);
let cW = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r, disableActivityProfileLinks: s } = e,
        { user: a, details: o, activity: d, embeddedActivity: c } = (0, cB.u)(t);
    function u() {
        (0, dF.hg)(t.extra.application_id);
    }
    let { data: h } = (0, ns.YY)(t.extra.application_id),
        A = (0, dU.Ay)({ application: h, analyticsLocations: [M.A.MEMBER_LIST_ACTIVITY_CONTENT_POPOUT] });
    if (null == a) return null;
    let m = (0, l.jsx)(dV.iT, { location: dV.N5.POPOUT, entry: t }),
        p = (0, l.jsx)(cH, {
            channel: n,
            userDescription: (0, dH.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
            title: t.extra.activity_name,
            subtitle: o,
            badges: m,
            entry: t,
            showCoverImage: !1,
            onClickTitle: s ? void 0 : u,
            onClickSubtitle: s ? void 0 : u,
            onClickThumbnail: s ? void 0 : u,
        }),
        g = (0, dw.A)(d, eo.jUm.JOIN) || (0, dk.A)(d),
        x = g
            ? (0, l.jsx)(dG.A, {
                  embeddedActivity: c,
                  activity: d,
                  user: a,
                  variant: "primary",
                  size: "md",
                  icon: dM.DoorEnterIcon,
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
                      icon: dP.CloudIcon,
                  }),
        E =
            null != I || s
                ? null
                : (0, l.jsx)(f.$, {
                      variant: "primary",
                      size: "md",
                      fullWidth: !0,
                      onClick: u,
                      text: z.intl.string(z.t.GDWYR8),
                      icon: dD.AppsIcon,
                  }),
        C = [I, g && !s ? x : E].filter(r$.Vq);
    return (0, l.jsxs)(cP, {
        children: [
            p,
            (0, l.jsx)(cw, {
                children: (0, l.jsx)(ck, {
                    onReaction: i,
                    onVoiceChannelPreview: r,
                    user: a,
                    channel: n,
                    entry: t,
                    buttons: C,
                }),
            }),
        ],
    });
};
var cY = t(322789),
    cz = t(808380),
    cX = t(687966),
    cq = t(39623),
    c$ = t(960076),
    cK = t(73963),
    cZ = t(613412),
    cQ = t(139286);
function cJ(e) {
    let { application: n, analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(t),
        r = (0, dU.Ay)({ application: n, analyticsLocations: i });
    return (
        (0, cQ.A)({
            name: cZ.ImpressionNames.CLOUD_PLAY_CTA,
            type: cZ.ImpressionTypes.VIEW,
            properties: { location_stack: i },
        }),
        (0, l.jsx)(
            f.$,
            {
                variant: "primary",
                size: "md",
                icon: dP.CloudIcon,
                text: z.intl.string(z.t["jaYS/h"]),
                onClick: function () {
                    r?.();
                },
                fullWidth: !0,
            },
            "cloud-play",
        )
    );
}
var c0 = t(607781),
    c1 = t(648246),
    c2 = t(308335),
    c6 = t(790381),
    c3 = t(266080),
    c5 = t(522978),
    c9 = t(417869);
function c7(e) {
    let n = (0, A.bG)([c9.A], () => c9.A.getAccounts().some((n) => n.type === e)),
        t = r.useCallback(() => {
            if (null == e) return null;
            (0, c5.A)({ platformType: e, location: "Member List Content Popout" });
        }, [e]);
    if (null != e) return n ? void 0 : t;
}
var c8 = t(18282);
let c4 = [...cY.n, dV.Yq],
    ue = {
        [cz.Y.DESKTOP]: null,
        [cz.Y.LINUX]: null,
        [cz.Y.MACOS]: null,
        [cz.Y.ROBLOX]: null,
        [cz.Y.NINTENDO]: null,
        [cz.Y.IOS]: null,
        [cz.Y.ANDROID]: null,
        [cz.Y.XBOX]: c3.A,
        [cz.Y.PLAYSTATION]: c6.A,
    },
    un = function (e) {
        let {
                channel: n,
                entry: t,
                disableGameProfileLinks: i,
                onReaction: r,
                onVoiceChannelPreview: s,
                onUserPopoutClosed: a,
                trackRankingItemInteraction: o,
            } = e,
            { user: d, details: c, appName: u, activity: h, embeddedActivity: A } = (0, cB.u)(t),
            { streamPreviewUrl: m, stream: p } = (0, cj.A)(t),
            g = t.extra.platform,
            f = t.extra.application_id,
            x = null != g ? ue[g] : null,
            I = c7(g === cz.Y.XBOX ? eo.fg2.XBOX : g === cz.Y.PLAYSTATION ? eo.fg2.PLAYSTATION : void 0),
            { data: E } = (0, ns.YY)(f),
            C = (0, cK.A)(f),
            { analyticsLocations: j } = (0, P.Ay)(M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT),
            y = (0, dU.JC)(E),
            b = (0, c2.o)(h?.application_id ?? A?.applicationId ?? E?.id);
        if (null == d) return null;
        let _ = (0, l.jsx)(dV.mG, {
                location: null == m ? dV.N5.POPOUT : dV.N5.STREAMING_POPOUT,
                children: c4.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
            }),
            T =
                null == p
                    ? (0, l.jsx)(cH, {
                          channel: n,
                          headerIcons:
                              null == x
                                  ? null
                                  : (0, l.jsx)(c8.A, { onClick: I, Icon: x, "aria-label": z.intl.string(z.t.YR4cHH) }),
                          userDescription: (0, dH.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
                          title: u,
                          subtitle: c,
                          badges: _,
                          entry: t,
                          disableGameProfileLinks: i,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(c0.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: j,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      })
                    : (0, l.jsx)(cV, {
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
                                  ? (0, l.jsx)(c0.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: j,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      }),
            N =
                !b && y
                    ? (0, l.jsx)(
                          cJ,
                          { application: E, analyticsLocation: M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT },
                          "cloud-play",
                      )
                    : null,
            v = [
                null == N && ((0, dw.A)(h, eo.jUm.JOIN) || (0, dk.A)(h))
                    ? (0, l.jsx)(
                          dG.A,
                          { activity: h, user: d, variant: "primary", size: "md", icon: cX.GameControllerIcon },
                          "join",
                      )
                    : null,
                (0, c$.A)(h)
                    ? (0, l.jsx)(c1.A, { activity: h, size: "md", variant: "primary", icon: cq.EyeIcon }, "watch")
                    : null,
                N,
            ].filter(r$.Vq);
        return (0, l.jsxs)(cP, {
            children: [
                T,
                (0, l.jsx)(cw, {
                    children: (0, l.jsx)(ck, {
                        onReaction: r,
                        onVoiceChannelPreview: s,
                        user: d,
                        channel: n,
                        entry: t,
                        buttons: v,
                    }),
                }),
            ],
        });
    },
    ut = (0, t(196765).v)((e) => ({ activeEntryId: null, setActiveEntryId: (n) => e({ activeEntryId: n }) }));
function ui(e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e,
        { data: s } = (0, ns.YY)(n.extra.application_id),
        { analyticsLocations: a } = (0, P.Ay)(M.A.CLOUD_PLAY_POPOVER),
        o = (0, dU.Ay)({ application: s, analyticsLocations: a }),
        d = (0, ih.HX)(m.M.CLOUD_PLAY_NEW_BADGE),
        c = null != o && !d && t,
        { activeEntryId: u, setActiveEntryId: h } = ut(),
        A = u === n.id,
        p = c && A ? [m.M.CLOUD_PLAY_POPOVER] : [],
        [g, f] = (0, aV.kn)(p),
        x = g === m.M.CLOUD_PLAY_POPOVER;
    (r.useEffect(() => {
        c && null === u && h(n.id);
    }, [u, c, n.id, h]),
        r.useEffect(
            () => () => {
                x && (f(l9.i.USER_DISMISS), h(null));
            },
            [x, f, h],
        ));
    let [I, E] = r.useState(!1);
    return (
        x && !I && E(!0),
        (0, cQ.A)(
            {
                name: cZ.ImpressionNames.CLOUD_PLAY_CTA,
                type: cZ.ImpressionTypes.VIEW,
                properties: { location_stack: a },
            },
            { disableTrack: !I },
            [I],
        ),
        (0, l.jsx)(lV.A, {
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
                    icon: dP.CloudIcon,
                    text: z.intl.string(z.t["jaYS/h"]),
                    onClick: function () {
                        o?.();
                    },
                },
            ],
            onRequestClose: function () {
                (f(l9.i.USER_DISMISS), h(null));
            },
        })
    );
}
let ul = function (e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e;
    return (0, l.jsx)(ui, { entry: n, targetElementRef: i, isFirstApplicationOccurrence: t });
};
var ur = t(363670),
    us = t(205327),
    ua = t(52133),
    uo = t(835723),
    ud = t(172710),
    uc = t(655116),
    uu = t(763758),
    uh = t(286617),
    uA = t(533207),
    um = t(121090),
    up = t(261020),
    ug = t(693879),
    uf = t(809854),
    ux = t(272984),
    uI = t(170699);
function uE(e) {
    let { activity: n } = e,
        t = n.timestamps,
        { now: i } = (0, uf.e)(),
        { durationTimestamp: s, seekBarStyles: a } = r.useMemo(() => {
            let { start: e, end: t } = n.timestamps ?? {};
            if (null == e || null == t) return {};
            let l = Math.min(t, i),
                r = t - e,
                s = Math.floor((Math.max(l - e, 0) / r) * 100);
            return { seekBarStyles: { width: `${s}%` }, durationTimestamp: (0, dH.W6)({ start: 0 }, r) };
        }, [n, i]);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              className: uI.lu,
              children: [
                  (0, l.jsx)(ug.z, { entry: t }),
                  (0, l.jsx)("div", { className: uI.Lt, children: (0, l.jsx)("div", { className: uI.Vp, style: a }) }),
                  (0, l.jsx)(_.E, {
                      className: uI.vE,
                      variant: "body-xs/normal",
                      tabularNumbers: !0,
                      color: void 0,
                      children: s,
                  }),
              ],
          });
}
function uC(e) {
    let n,
        t,
        i,
        r,
        { channel: s, entry: a, closePopout: o, onReaction: d, onVoiceChannelPreview: c } = e,
        { activity: u, currentEntry: h, artist: m, title: p, user: g, isPodcast: x } = (0, ur.u7)(a),
        I = c7(eo.fg2.SPOTIFY),
        E = (0, A.bG)(
            [uc.A, rw.default],
            () => (u?.type === o8.$.LISTENING && null != g ? (0, uh.A)(uc.A, rw.default, g, u) : void 0),
            [u, g],
            ua.A,
        );
    if (null == u || null == h) return null;
    let C = m,
        j = [];
    if (h.media.provider === us.X.SPOTIFY) {
        let { external_id: e, external_parent_id: s } = h.media;
        ((t = x ? () => (0, up.n)(ux.M0.EPISODE, e) : () => (0, ud.Mp)(u)),
            x ? "" !== s && (i = r = () => (0, up.n)(ux.M0.SHOW, s)) : (r = () => (0, ud.QX)(u, g.id)),
            (n = () => {
                null != I ? I() : t?.();
            }),
            x ||
                (C = (0, l.jsx)(uu.A, {
                    artists: m,
                    canOpen: null != u.sync_id,
                    linkClassName: cL.zA,
                    onOpenSpotifyArtist: function (e) {
                        null != u && null != g && (0, ud.mN)(u, g.id, e);
                    },
                })),
            E?.syncDisabled === !1 &&
                j.push(
                    (0, l.jsx)(
                        f.$,
                        {
                            variant: "primary",
                            size: "md",
                            fullWidth: !0,
                            text: z.intl.string(z.t.eU3inB),
                            icon: uo.UserPlayIcon,
                            onClick: function () {
                                null != E && ((0, uA.A)(E, ux.Qp.USER_ACTIVITY_SYNC), o());
                            },
                        },
                        "listen-along",
                    ),
                ));
    }
    let y = (0, l.jsx)(cH, {
        onClickThumbnail: r,
        channel: s,
        entry: a,
        headerIcons:
            h.media.provider === us.X.SPOTIFY
                ? (0, l.jsx)(c8.A, { onClick: n, "aria-label": z.intl.string(z.t.rRffNz), Icon: um.A })
                : null,
        userDescription: (0, dH.JM)(a) ? z.t.Tzx5D2 : z.t.CcVI1T,
        title: p,
        onClickTitle: t,
        subtitle: C,
        onClickSubtitle: i,
        badges: null,
        children: u.timestamps?.start != null && (0, l.jsx)(uE, { activity: u }),
    });
    return (0, l.jsxs)(cP, {
        children: [
            y,
            (0, l.jsx)(cw, {
                children: (0, l.jsx)(ck, {
                    onReaction: d,
                    onVoiceChannelPreview: c,
                    user: g,
                    channel: s,
                    entry: a,
                    buttons: j,
                }),
            }),
        ],
    });
}
var uj = t(903134),
    uy = t(56121),
    ub = t(263577),
    u_ = t(868065),
    uT = t(804779);
let uN = [dV.Y8],
    uv = [uy.j.WEEK],
    uS = r.memo(function (e) {
        let { entry: n, channel: t, selected: i } = e,
            { largeImage: r } = (0, cp.nO)({ entry: n, trackingSource: "memberlist_top_artist_content_row" }),
            s = (0, dH.TQ)(n);
        return null != s && (0, r$.S1)(s, uv)
            ? (0, l.jsxs)(u_.Zp, {
                  selected: i,
                  children: [
                      (0, l.jsxs)(u_.UA, {
                          children: [
                              (0, l.jsx)(u_.Hp, { entry: n, channelId: t.id, guildId: t.guild_id }),
                              (0, l.jsx)(u_.ZB, { children: n.extra.artist.name }),
                              (0, l.jsx)(dV.mG, {
                                  location: dV.N5.CARD,
                                  children: uN.map((e, t) => (0, l.jsx)(e, { entry: n }, t)),
                              }),
                          ],
                      }),
                      (0, l.jsx)(ub.V, { src: r?.src, size: 48, className: uT.xn }),
                  ],
              })
            : null;
    });
var uR = t(210528);
let uL = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        { parent_title: s, provider: a } = t.extra.media,
        o = t.extra.artist.name,
        d = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        c = (0, dH.TQ)(t),
        u = c7(eo.fg2.SPOTIFY);
    if (null == d || !(0, r$.S1)(c, uv)) return null;
    function h() {
        let e = ux.M0.ALBUM,
            n = uR.A.isProtocolRegistered()
                ? ux.RQ.PLAYER_OPEN(e, t.extra.media.external_parent_id)
                : ux.RQ.WEB_OPEN(e, t.extra.media.external_parent_id);
        window.open(n);
    }
    return (0, l.jsxs)(cP, {
        children: [
            (0, l.jsx)(cH, {
                onClickTitle: h,
                onClickSubtitle: function () {
                    let e = ux.M0.ARTIST,
                        n = uR.A.isProtocolRegistered()
                            ? ux.RQ.PLAYER_OPEN(e, t.extra.artist.external_id)
                            : ux.RQ.WEB_OPEN(e, t.extra.artist.external_id);
                    window.open(n);
                },
                onClickThumbnail: h,
                channel: n,
                entry: t,
                headerIcons:
                    a === us.X.SPOTIFY
                        ? (0, l.jsx)(c8.A, { onClick: u, Icon: um.A, "aria-label": z.intl.string(z.t["0ZB/XE"]) })
                        : null,
                userDescription: z.t.CcVI1T,
                title: s,
                subtitle: o,
                badges: (0, l.jsx)(dV.mG, {
                    location: dV.N5.POPOUT,
                    children: uN.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
            }),
            (0, l.jsx)(cw, {
                children: (0, l.jsx)(ck, { onReaction: i, onVoiceChannelPreview: r, user: d, channel: n, entry: t }),
            }),
        ],
    });
};
var uO = t(977001);
let uM = function (e) {
    let { channel: n, entry: t, disableGameProfileLinks: i, onReaction: r, onVoiceChannelPreview: s } = e,
        { user: a, details: o, appName: d } = (0, cB.u)(t),
        c = (0, dH.ty)(t),
        u = (0, dH.TQ)(t);
    if (null == a || null == c || null == u || !(0, uO._E)(u)) return null;
    let h = null != t.extra.platform ? ue[t.extra.platform] : null;
    return (0, l.jsxs)(cP, {
        children: [
            (0, l.jsx)(cH, {
                channel: n,
                headerIcons: null == h ? null : (0, l.jsx)(c8.A, { Icon: h, "aria-label": z.intl.string(z.t.YR4cHH) }),
                entry: t,
                userDescription: z.t.rPqqts,
                title: d,
                subtitle: o,
                badges: (0, l.jsx)(dV.mG, {
                    location: dV.N5.POPOUT,
                    children: uO.ac.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
                disableGameProfileLinks: i,
            }),
            (0, l.jsx)(cw, {
                children: (0, l.jsx)(ck, { onReaction: r, onVoiceChannelPreview: s, user: a, channel: n, entry: t }),
            }),
        ],
    });
};
var uP = t(514243),
    uD = t(347306),
    uw = t(421682),
    uk = t(998218);
let uU = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        s = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        a = c7(eo.fg2.CRUNCHYROLL);
    function o() {
        if (null == t.extra.url) return;
        let e = uk.A.safeParseWithQuery(t.extra.url);
        null != e && null != e.protocol && null != e.hostname && (0, uw.h)({ href: uk.A.format(e), trusted: !1 });
    }
    return null == s
        ? null
        : (0, l.jsxs)(cP, {
              children: [
                  (0, l.jsx)(cH, {
                      channel: n,
                      entry: t,
                      userDescription: (0, dH.JM)(t) ? z.t["LH+Z3y"] : z.t.YuKgml,
                      title: t.extra.media_title,
                      subtitle: t.extra.media_subtitle,
                      headerIcons: (0, l.jsx)(c8.A, {
                          onClick: a,
                          Icon: uD.CrunchyrollNeutralIcon,
                          "aria-label": z.intl.string(z.t.jdJYXw),
                      }),
                      badges: (0, l.jsx)(dV.mG, {
                          location: dV.N5.POPOUT,
                          children: uP.R.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                      }),
                      onClickTitle: o,
                      onClickThumbnail: o,
                  }),
                  (0, l.jsx)(cw, {
                      children: (0, l.jsx)(ck, {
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
function uG(e) {
    return e?.type === dv.S9.CONTENT_INVENTORY
        ? e.entry.content_type === dn.ContentInventoryEntryType.PLAYED_GAME && null != e.entry.applicationWidgetPreview
            ? 104
            : 72
        : 0;
}
function uF(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case dn.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(cY.A, { ...t, entry: n });
        case dn.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uP.A, { ...t, entry: n });
        case dn.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uO.Ay, { ...t, entry: n });
        case dn.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uS, { ...t, entry: n });
        case dn.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(ur.Ay, { ...t, entry: n });
        case dn.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(dO.A, { ...t, entry: n });
        default:
            return null;
    }
}
function uH(e) {
    let { entry: n, targetElementRef: t, ...i } = e;
    return n.content_type === dn.ContentInventoryEntryType.PLAYED_GAME
        ? (0, l.jsx)(ul, {
              entry: n,
              targetElementRef: t,
              isFirstApplicationOccurrence: i.isFirstApplicationOccurrence ?? !1,
          })
        : null;
}
function uV(e) {
    let { closePopout: n, ...t } = e;
    return (0, l.jsx)(uB, {
        onReaction: (e, i) => {
            (t.trackRankingItemInteraction(e, { destinationChannelId: i.id, destinationGuildId: i.guild_id }), n());
        },
        closePopout: n,
        onVoiceChannelPreview: (e) => {
            t.trackRankingItemInteraction(dS.PA.VOICE_CHANNEL_PREVIEWED, {
                destinationChannelId: e.id,
                destinationGuildId: e.guild_id,
            });
        },
        ...t,
    });
}
function uB(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case dn.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(un, { ...t, entry: n });
        case dn.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uU, { ...t, entry: n });
        case dn.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uM, { ...t, entry: n });
        case dn.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uL, { ...t, entry: n });
        case dn.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(uC, { ...t, entry: n });
        case dn.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(cW, { ...t, entry: n });
        default:
            return null;
    }
}
let uW = r.memo(function (e) {
    let { index: n, ref: i, ...s } = e,
        a = r.useRef(null),
        [o, d] = r.useState("default"),
        [c, h] = r.useState(!1),
        m = (0, j.rm)(`${n}`),
        p = ee.default.getCurrentUser()?.isStaff(),
        { isRich: g, appName: f } = (0, cB.u)(s.entry);
    !(function (e) {
        let { markAsVisible: n } = r.useContext(dh);
        r.useEffect(() => n(e), [n, e]);
    })(s.entry.id);
    let x = r.useMemo(
            () => ({
                entry: s.entry,
                channelId: s.channel.id,
                guildId: s.channel.guild_id,
                requestId: s.requestId,
                richPresenceName: g ? f : void 0,
            }),
            [f, s.channel.guild_id, s.channel.id, s.entry, s.requestId, g],
        ),
        I = r.useRef(!1),
        [E, y] = r.useState(!1),
        [b, _] = r.useState(!1),
        T = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled);
    (r.useEffect(() => {
        E && T && _(!0);
    }, [E, T]),
        r.useLayoutEffect(() => {
            null != a.current && h(!0);
        }, []));
    let N = r.useCallback(
            (e) => {
                p &&
                    (0, C.L3)(e, async () => {
                        let { default: e } = await t.e(789346).then(t.bind(t, 949881));
                        return () => (0, l.jsx)(e, { entry: s.entry, requestId: s.requestId });
                    });
            },
            [s, p],
        ),
        v = r.useCallback(() => {
            d(String(Date.now()));
        }, []),
        S = r.useCallback(
            function (e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                dL(e, { ...x, ...n });
            },
            [x],
        ),
        R = r.useMemo(
            () =>
                u().throttle(
                    (e) => {
                        dL(dS.PA.CARD_POPOUT_OPEN, e);
                    },
                    2e3,
                    { leading: !0, trailing: !1 },
                ),
            [],
        ),
        L = r.useCallback(() => {
            ((I.current = !1),
                setTimeout(() => {
                    I.current || (y(!1), _(T));
                }, 100));
        }, [T]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            c && (0, l.jsx)(uH, { ...s, targetElementRef: a }),
            (0, l.jsx)("div", {
                ref: i,
                onMouseEnter: () => {
                    ((I.current = !0),
                        setTimeout(() => {
                            (I.current && y(!0), R(x));
                        }, 100));
                },
                onMouseLeave: L,
                children: (0, l.jsx)(n4.Y, {
                    targetElementRef: a,
                    renderPopout: (e) => {
                        let { closePopout: n } = e;
                        return (0, l.jsx)(uj.J.Provider, {
                            value: L,
                            children: (0, l.jsx)(uV, {
                                closePopout: n,
                                updatePopoutPosition: v,
                                trackRankingItemInteraction: S,
                                ...s,
                            }),
                        });
                    },
                    position: "left",
                    shouldShow: E,
                    positionKey: o,
                    onRequestOpen: () => R(x),
                    onRequestClose: () => {
                        b && L();
                    },
                    spacing: 8,
                    children: (e, n) => {
                        let { isShown: t } = n;
                        return (0, l.jsx)(tz.D, {
                            ...e,
                            ...m,
                            role: "button",
                            innerRef: a,
                            focusProps: { offset: { top: 4, bottom: 4, left: 4, right: 4 } },
                            onClick: () => {
                                E || y(!0);
                            },
                            onContextMenu: N,
                            children: (0, l.jsx)(uF, {
                                ...s,
                                selected: t,
                                hovered: I.current,
                                trackRankingItemInteraction: S,
                            }),
                        });
                    },
                }),
            }),
        ],
    });
});
var uY = t(531685),
    uz = t(99066),
    uX = t(376261),
    uq = t(574520),
    u$ = t(99753),
    uK = t(136722),
    uZ = t(949744);
let uQ = [],
    uJ = new Set(),
    u0 = new Set();
var u1 = t(214693);
let u2 = new Set([
    dn.ContentInventoryEntryType.PLAYED_GAME,
    dn.ContentInventoryEntryType.WATCHED_MEDIA,
    dn.ContentInventoryEntryType.TOP_GAME,
    dn.ContentInventoryEntryType.TOP_ARTIST,
    dn.ContentInventoryEntryType.LISTENED_SESSION,
    dn.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var u6 = t(498642);
let u3 = (0, aY.mj)({
    name: "2026-10-contextual-referrals-server-channel-member-list",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var u5 = t(293860);
let u9 = { cooldownDurationMs: 60 * rM.A.Millis.DAY };
function u7(e) {
    let { guildId: n } = e,
        t = (function (e) {
            let { isInTreatment: n } = {
                    isInTreatment: u3.useConfig({ location: "ContextualReferralServerChannelMemberListEmbed" })
                        .showEmbed,
                },
                { isBaseEligible: t } = rG(),
                i = (0, A.bG)([u6.A], () => u6.A.getMemberCount(e), [e]);
            return null != e && !!t && !!n && null != i && !(i >= 200);
        })(n);
    return (0, l.jsx)(l$.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: u9,
        groupName: l9.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(rY, {
                      className: u5.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST,
                      markAsDismissed: t,
                      title: z.intl.string(z.t.GCMMir),
                      body: z.intl.string(z.t["0gqEHu"]),
                  });
        },
    });
}
var u8 = t(728321),
    u4 = t(282006);
let he = es.Ay.getEnableHardwareAcceleration(),
    hn = { origin: { x: 38, y: 11 }, targetWidth: 232, targetHeight: 40, offset: { x: 0, y: 0 } },
    ht = r.memo(function (e) {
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
                status: m,
                channel: p,
                guildId: g,
                isTyping: f,
                isMobileOnline: x,
                isVROnline: I,
                premiumSince: E,
                nameplate: j,
                ...y
            } = e,
            _ = r.useRef(null),
            [T, N] = r.useState(!1),
            v = null != E ? new Date(E) : null,
            { analyticsLocations: S } = (0, P.Ay)(),
            R = r.useCallback(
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
                                t.e(144472),
                                t.e(245996),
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
                            n = l3.A.isInChannel(eU.Ay.getVoiceChannelId(), c.id);
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                user: c,
                                guildId: g,
                                channel: p,
                                showMediaItems: n,
                                analyticsLocations: S,
                            });
                    });
                },
                [c, g, p, S],
            ),
            O = r.useCallback(() => {
                let e = `@${er.Ay.getUserTag(c, { decoration: "never" })}`,
                    n = `<@${c.id}>`;
                (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: p.id }),
                    ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: n }),
                    L.A.startTyping(p.id));
            }, [c, p.id]),
            M = r.useCallback(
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
            position: b.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: O,
            shouldShow: T,
            onRequestClose: () => {
                N(!1);
            },
            children: (e) => {
                let { onClick: t, onMouseDown: r, ...a } = e;
                return (0, l.jsx)(ea.A, {
                    ref: _,
                    className: ec.Dc,
                    onContextMenu: R,
                    shouldAnimateStatus: he,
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
                    colorRoleName: s,
                    isTyping: f,
                    channel: p,
                    guildId: g,
                    isMobile: x,
                    isVR: I,
                    onClickPremiumGuildIcon: M,
                    selected: T,
                    itemProps: y,
                    nameplate: j,
                    onClick: (e) => {
                        e.shiftKey ? O?.() : N((e) => !e);
                    },
                    onMouseDown: (e) => {
                        T ? e.stopPropagation() : r?.(e);
                    },
                    ...a,
                });
            },
        });
    }),
    hi = r.memo(function (e) {
        let { colorRoleId: n, ...t } = e,
            { channel: i, user: r, index: s } = e,
            a = (0, j.rm)(`${s}`),
            o = (0, A.bG)([J.A], () => J.A.isTyping(i.id, r.id)),
            d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            c = (0, A.bG)([B.A], () => (null != n ? B.A.getRole(i.guild_id, n)?.name : void 0), [i, n]),
            u = (0, D.r)({ user: r, guildId: i.guild_id });
        return (0, l.jsx)(ht, { ...t, ...a, isTyping: o, currentUser: d, colorRoleName: c, nameplate: u });
    });
function hl(e) {
    let { index: n } = e,
        t = (0, j.rm)(`${n}`);
    return (0, l.jsx)(ea.A, { itemProps: t });
}
class hr extends r.Component {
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
        if (s?.id === dC) return (0, r.createElement)(dT, { ...s, key: `section-${n}` });
        if (0 === n) {
            let { key: e } = s;
            return (0, l.jsx)(
                u8.A,
                {
                    tutorialId: "whos-online",
                    position: "left",
                    inlineSpecs: hn,
                    children: (0, r.createElement)(u4.Y, {
                        ...s,
                        key: `section-${e}`,
                        guildId: i.guild_id,
                        className: ec.lL,
                    }),
                },
                `section-${n}`,
            );
        }
        return (0, r.createElement)(u4.Y, { ...s, key: `section-${n}`, guildId: i.guild_id, className: ec.lL });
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
            if (null != n && n.type === dv.S9.CONTENT_INVENTORY) {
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
            if (s.type === dv.S9.MEMBER && "user" in s) {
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
                } = s;
                return (0, l.jsx)(
                    hi,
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
                        channel: r,
                        guildId: r.guild_id,
                        premiumSince: p,
                        isMobileOnline: c,
                        isVROnline: u,
                        index: i,
                    },
                    `member-${s.user.id}`,
                );
            }
            if (s.type === dv.S9.CONTENT_INVENTORY) {
                let e = `content-inventory-${s.entry.id}`;
                null != s.entry.original_id && (e += `-${s.entry.original_id}`);
                let n = this.getFirstApplicationIdOccurrences().has(s.entry.id);
                return (0, l.jsx)(
                    uW,
                    { ...s, channel: this.props.channel, index: i, isFirstApplicationOccurrence: n },
                    e,
                );
            }
            if (s.type === dv.S9.HIDDEN_CONTENT_INVENTORY) return (0, l.jsx)(dN, {}, "content-inventory-hidden-entry");
        }
        return (0, l.jsx)(hl, { index: i }, `placeholder-${n}:${t}`);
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
        if (e?.id === dC) return e;
    };
    hasContentFeed = () => null != this.getContentFeedGroup();
    getRowHeightComputer = () => {
        let e = this.getContentFeedGroup(),
            { rowHeight: n } = this.props;
        if (null != e) {
            let { rows: t } = this.props,
                i = e.index;
            return function (e, l) {
                return 0 === e ? uG(t[i + 1 + l]) : n;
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
            .filter(r$.Vq);
        if (0 === t.length) return;
        let i = t.reduce(
            (e, n) => (
                n.type !== dv.S9.MEMBER ||
                    (e.num_users_visible++,
                    n.isMobileOnline && e.num_users_visible_with_mobile_indicator++,
                    null != n.activities &&
                        n.activities.length > 0 &&
                        (e.num_users_visible_with_activity++,
                        n.activities.some((e) => e.type === o8.$.PLAYING) && e.num_users_visible_with_game_activity++),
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
        return (0, l.jsx)(N.sk, {
            children: (r) =>
                (0, l.jsx)(sA.V0, {
                    children: (s) =>
                        (0, l.jsx)("aside", {
                            className: a()(ec.yg, ec.ML),
                            "aria-labelledby": s,
                            children: (0, l.jsx)(s1.F, {
                                component: (0, l.jsx)(s2.A, {
                                    children: (0, l.jsx)(s1.H, {
                                        id: s,
                                        children: z.intl.format(z.t.JBQxV6, {
                                            channel: (0, im.m1)(t, ee.default, l6.A),
                                        }),
                                    }),
                                }),
                                children: (0, l.jsx)(j.PR, {
                                    children: (t) => {
                                        let { ref: s, role: o, ...d } = t;
                                        return (0, l.jsx)(
                                            v.OZ,
                                            {
                                                role: o,
                                                "aria-label": z.intl.string(z.t["9Oq93m"]),
                                                ref: (e) => {
                                                    ((this._list = e),
                                                        (this.props.listRef.current = e),
                                                        (s.current = e?.getScrollerNode() ?? null));
                                                },
                                                className: a()(ec.ol, { [ec.Ij]: b.Fr }),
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
function hs(e) {
    let { channel: n, className: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(M.A.MEMBER_LIST),
        s = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        o = (0, A.cf)([dv.Ay], () => dv.Ay.getProps(n.guild_id, n.id)),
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
                                i = (0, A.bG)([ek.A], () => ek.A.getChannel(t)),
                                l = i?.guild_id,
                                s = r.useRef(new Set()),
                                a = r.useMemo(() => {
                                    let e = new Set(n?.map((e) => e.author_id));
                                    return ((0, ua.v)([...s.current], [...e]) || (s.current = e), s.current);
                                }, [n]);
                            r.useEffect(() => {
                                null != l &&
                                    Array.from(a).forEach((e) => {
                                        uZ.A.requestMember(l, e);
                                    });
                            }, [a, l]);
                            let o = (0, A.yK)(
                                    [K.Ay],
                                    () => {
                                        if (null == l) return uQ;
                                        let e = [];
                                        for (let n of a) K.Ay.isMember(l, n) && e.push(n);
                                        return e;
                                    },
                                    [a, l],
                                ),
                                d = r.useMemo(() => {
                                    if (null == i || 0 === o.length) return uJ;
                                    let e = new Set();
                                    for (let n of o) {
                                        let t = el.cc({ user: n, context: i });
                                        uK.zy(t, Y.xB.VIEW_CHANNEL) && e.add(n);
                                    }
                                    return e;
                                }, [o, i]);
                            return r.useMemo(() => n?.filter((e) => d.has(e.author_id)), [n, d]);
                        })({
                            entries:
                                ((n = (0, u1.A)({ id: dS.X1.GLOBAL_FEED })),
                                (i = (0, A.yK)([uq.A], () => n?.filter((e) => !uq.A.isAuthorLeftVoice(e)) ?? [], [n])),
                                null == n ? void 0 : i),
                            channelId: e,
                        }),
                        { entries: a, filteredIds: o } =
                            ((t = r.useMemo(() => s?.filter((e) => u2.has(e.content_type)), [s])),
                            (l = (0, A.bG)(
                                [dI.A, u$.A],
                                () => {
                                    let e = u$.A.getDebugImpressionCappingDisabled();
                                    return !(0, uz.sE)("useFilterImpressionCappedContent") || e
                                        ? u0
                                        : dI.A.getImpressionCappedItemIds();
                                },
                                [t],
                            )),
                            r.useMemo(() => {
                                if (null == t) return { entries: t, filteredIds: u0 };
                                let e = new Set();
                                return {
                                    entries: t.filter((n) => !!(0, dH.JM)(n) || !l.has(n.id) || (e.add(n.id), !1)),
                                    filteredIds: e,
                                };
                            }, [t, l])),
                        d = (0, A.bG)([u$.A], () => u$.A.getFeedRequestId(dS.X1.GLOBAL_FEED)),
                        c = r.useContext(dh).useInjectEntriesWithPreviewData(a),
                        u = r.useMemo(() => new Set(a?.map(uq.$)), [a]);
                    return {
                        requestId: d,
                        entries: r.useMemo(
                            () =>
                                c?.filter(
                                    (e) =>
                                        e.content_type !== dn.ContentInventoryEntryType.LAUNCHED_ACTIVITY ||
                                        u.has((0, uq.$)(e)),
                                ),
                            [c, u],
                        ),
                        impressionCappedEntryIds: o,
                    };
                })(l),
                h = (0, A.bG)([dI.A], () => dI.A.hidden),
                m = (0, A.bG)([uY.A], () => uY.A.isFocused()),
                p = (0, A.bG)([ek.A], () => ek.A.getChannel(l)),
                g = (0, A.bG)([t1.A], () => t1.A.getGuild(s), [s]),
                f = ((0, uX.T)(g) ?? !1) && p?.isForumChannel() === !1,
                [x, I, E, C] = r.useMemo(() => {
                    let e;
                    if (null == c || 0 === c.length || null == d || !f) return [n, t, i];
                    let r = a ? c.length : 3,
                        u = c.slice(0, r);
                    e = h
                        ? [{ type: dv.S9.HIDDEN_CONTENT_INVENTORY }]
                        : u.map((e) => ({ type: dv.S9.CONTENT_INVENTORY, entry: e, requestId: d }));
                    let A = {
                        id: dC,
                        type: dv.S9.CONTENT_INVENTORY_GROUP,
                        key: dC,
                        count: e.length,
                        index: t.length,
                        title: z.intl.string(z.t["6gwSFY"]),
                        onToggleExpand: function () {
                            o((e) => {
                                let n = !e;
                                return (
                                    et.default.track(eo.HAw.MEMBERLIST_CONTENT_FEED_TOGGLED, {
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
                        feedHeight: e.map(uG).reduce((e, n) => e + n, 0),
                    };
                    return [[A, ...n], [...t, A, ...e], Math.random(), e];
                }, [l, c, a, n, s, d, t, i, h, f]),
                j = r.useRef(0),
                y = r.useRef(c),
                b = r.useRef(void 0),
                _ = r.useRef({ impressionCappedEntryIds: u }),
                T = r.useCallback(
                    (e) => {
                        let n = Math.floor(e / 72),
                            t = Math.min(C?.length ?? 0, n);
                        j.current = Math.max(j.current, t);
                    },
                    [C],
                );
            return (
                r.useEffect(() => {
                    y.current = c;
                }, [c]),
                r.useEffect(() => {
                    _.current = { impressionCappedEntryIds: u };
                }, [u]),
                r.useEffect(
                    () => (
                        (j.current = 0),
                        (b.current = Date.now()),
                        () => {
                            if (null == d || null == b.current || Date.now() - b.current < 3e3) return;
                            let e = y.current?.map((e) => e.id) ?? [],
                                n = e.slice(0, j.current);
                            !h &&
                                m &&
                                f &&
                                (dR(eo.HAw.RANKING_ITEMS_SEEN_MUST_BE_SAMPLED, {
                                    request_id: d,
                                    first_shown_at: b.current,
                                    item_ids: n,
                                    surface_type: dS.UG.GUILD_MEMBER_LIST,
                                    channel_id: l,
                                    guild_id: s,
                                    all_item_ids: e,
                                    impression_capped_item_ids: [..._.current.impressionCappedEntryIds],
                                }),
                                (0, uz.sE)("useInjectContentInventoryFeed") &&
                                    eq.h.dispatch({ type: "CONTENT_INVENTORY_TRACK_ITEM_IMPRESSIONS", itemIds: n }));
                        }
                    ),
                    [d, l, s, h, m, f],
                ),
                { groups: x, rows: I, version: E, updateMaxRowSeen: T }
            );
        })({ memberStoreProps: o, channelId: n.id, guildId: n.guild_id }),
        m = r.useRef(null),
        p = r.useRef(null);
    r.useEffect(() => {
        "u" < typeof document ||
            (null != document.activeElement &&
                document.activeElement !== document.body &&
                p.current?.focus({ preventScroll: !0 }));
    }, []);
    let g = (0, o4.W)("lg") + (0, o4.W)("xxs"),
        f = r.useCallback(
            (e, n) => {
                let t = m.current;
                if (null == t) return;
                let i = n === dj || n === dy ? 0 : parseInt(n, 10),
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
        x = r.useCallback(
            () =>
                new Promise((e) => {
                    let n = m.current;
                    if (null == n) return e();
                    n.scrollToTop({ callback: () => requestAnimationFrame(() => e()) });
                }),
            [],
        ),
        I = r.useCallback(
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
        E = (0, y.Ay)({ id: `members-${n.id}`, setFocus: f, isEnabled: s, scrollToStart: x, scrollToEnd: I });
    return (0, l.jsx)(P.f5, {
        value: i,
        children: (0, l.jsxs)("div", {
            ref: p,
            tabIndex: -1,
            className: a()(ec.kL, t),
            children: [
                (0, l.jsx)(u7, { guildId: n.guild_id }),
                (0, l.jsx)(j.hD, {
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
function ha(e) {
    let { channel: n, className: t } = e,
        i = r.useDeferredValue(n);
    return r.useMemo(() => (0, l.jsx)(dA, { children: (0, l.jsx)(hs, { channel: i, className: t }) }), [i, t]);
}
var ho = t(888904);
let hd = () => (
    r.useEffect(() => {
        eR.Ay.trackWithMetadata(eo.HAw.GUILD_OUTAGE_VIEWED, {});
    }, []),
    (0, l.jsxs)("div", {
        className: ho.kL,
        children: [
            (0, l.jsxs)(lH.A, {
                keepToastsBelow: !0,
                toolbar: (0, l.jsx)(r.Fragment, {}),
                children: [
                    (0, l.jsx)(lH.A.Icon, { icon: dz.TextIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(lH.A.Title, { children: z.intl.string(z.t["8LKchl"]) }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: ho.Qs,
                children: [
                    (0, l.jsx)(R.D, {
                        className: ho.Zd,
                        variant: "heading-lg/medium",
                        children: z.intl.string(z.t.m9gRVN),
                    }),
                    (0, l.jsx)(_.E, {
                        className: ho.fh,
                        variant: "body-md/normal",
                        children: z.intl.string(z.t.wC3j56),
                    }),
                ],
            }),
        ],
    })
);
var hc = t(909735),
    hu = t(377045),
    hh = t(108926),
    hA = t(746080),
    hm = t(516607),
    hp = t(999900);
function hg() {
    return (0, l.jsx)("div", { className: hp.wG, children: (0, l.jsx)(g.y, {}) });
}
let hf = (0, tL.Fe)({
    createPromise: () =>
        Promise.all([
            t.e(229511),
            t.e(599660),
            t.e(487146),
            t.e(426136),
            t.e(221933),
            t.e(470006),
            t.e(500194),
            t.e(207309),
            t.e(351598),
            t.e(920365),
            t.e(666140),
            t.e(583518),
            t.e(704374),
            t.e(777848),
            t.e(846083),
            t.e(689160),
            t.e(623685),
            t.e(722652),
            t.e(218911),
            t.e(421225),
            t.e(856656),
        ]).then(t.bind(t, 100462)),
    webpackId: 100462,
    renderLoader: hg,
    name: "ForumChannel",
});
function hx() {
    return Promise.all([
        t.e(991625),
        t.e(280574),
        t.e(113561),
        t.e(368991),
        t.e(655282),
        t.e(272807),
        t.e(593779),
        t.e(65206),
        t.e(656997),
        t.e(828849),
        t.e(944121),
        t.e(375971),
        t.e(792818),
        t.e(352694),
        t.e(460582),
        t.e(477751),
        t.e(245851),
        t.e(103377),
        t.e(655910),
        t.e(794188),
        t.e(915595),
        t.e(188526),
        t.e(374962),
        t.e(834541),
        t.e(907467),
        t.e(102170),
        t.e(28094),
        t.e(371547),
        t.e(673950),
        t.e(389684),
        t.e(45646),
        t.e(934081),
        t.e(253768),
        t.e(249727),
        t.e(686047),
        t.e(851359),
        t.e(700792),
        t.e(984105),
        t.e(552172),
        t.e(144179),
        t.e(528384),
        t.e(309291),
        t.e(886913),
        t.e(829260),
        t.e(555732),
        t.e(255895),
        t.e(469709),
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
        t.e(932011),
        t.e(769014),
        t.e(815057),
        t.e(654624),
        t.e(241411),
        t.e(304110),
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
        t.e(975076),
        t.e(949486),
        t.e(276293),
        t.e(676510),
        t.e(586546),
        t.e(431692),
        t.e(613637),
        t.e(792461),
    ]).then(t.bind(t, 540462));
}
let hI = (0, tL.Fe)({ createPromise: hx, webpackId: 540462, name: "ChannelCall", renderLoader: hg });
function hE() {
    return Promise.all([
        t.e(834541),
        t.e(103377),
        t.e(368991),
        t.e(280574),
        t.e(655282),
        t.e(272807),
        t.e(593779),
        t.e(65206),
        t.e(656997),
        t.e(828849),
        t.e(944121),
        t.e(375971),
        t.e(792818),
        t.e(352694),
        t.e(45646),
        t.e(389684),
        t.e(655910),
        t.e(794188),
        t.e(915595),
        t.e(460582),
        t.e(477751),
        t.e(188526),
        t.e(153965),
        t.e(851359),
        t.e(700792),
        t.e(984105),
        t.e(552172),
        t.e(144179),
        t.e(528384),
        t.e(309291),
        t.e(886913),
        t.e(829260),
        t.e(555732),
        t.e(255895),
        t.e(469709),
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
        t.e(654624),
        t.e(241411),
        t.e(304110),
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
        t.e(975076),
        t.e(564001),
        t.e(206328),
    ]).then(t.bind(t, 293785));
}
let hC = (0, tL.Fe)({ createPromise: hE, webpackId: 293785, name: "StageChannelCall", renderLoader: hg }),
    hj = (0, tL.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(969016),
                t.e(701420),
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
                t.e(369501),
                t.e(322274),
                t.e(220803),
                t.e(820076),
                t.e(79171),
                t.e(288507),
                t.e(85475),
                t.e(662368),
            ]).then(t.bind(t, 695438)),
        webpackId: 695438,
        name: "SearchResults",
        renderLoader: function () {
            return (0, l.jsx)(r5, {});
        },
    }),
    hy = (0, tL.Fe)({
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
                t.e(462984),
                t.e(369501),
                t.e(218489),
                t.e(322274),
                t.e(466913),
                t.e(71719),
                t.e(213848),
            ]).then(t.bind(t, 956972)),
        webpackId: 956972,
        name: "GuildMemberModViewSidebar",
    }),
    hb = (0, tL.Fe)({
        createPromise: () =>
            Promise.all([t.e(276604), t.e(269178), t.e(51919), t.e(53923), t.e(90445)]).then(t.bind(t, 839964)),
        webpackId: 839964,
        name: "FriendsSidebar",
    });
function h_(e) {
    let { channel: n, guild: t, showTopic: i } = e,
        r = (0, r_.ZF)(n, "channel_header_label");
    return (0, l.jsxs)(l.Fragment, {
        children: [r ? (0, l.jsx)(r_.yw, { channel: n }) : null, i ? (0, ig.EP)(n, t, r ? "bar" : "dot") : null],
    });
}
class hT extends r.PureComponent {
    state = { topicExpanded: !1, threadSidebarWidth: void 0, isThreadSidebarFloating: !1 };
    componentDidMount() {
        ((0, sJ.d0)("guild_channel"), this.maybePreloadChannelCall());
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
        return null != e && ((0, o3.ZV)(e.type) || null != n);
    }
    maybePreloadChannelCall() {
        let e = this.props.channel?.type;
        e === eo.rbe.GUILD_VOICE || (e === eo.rbe.GUILD_STAGE_VOICE && this.props.isStageUnifiedCall)
            ? hx()
            : e === eo.rbe.GUILD_STAGE_VOICE && hE();
    }
    handleTitleParentClick = () => {
        let { parentChannel: e } = this.props;
        null != e && (0, iU.iN)(e.id);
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
            (0, tc.openUserProfileModal)({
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
                let { default: e } = await Promise.all([t.e(926132), t.e(491001), t.e(965789), t.e(420105)]).then(
                    t.bind(t, 949488),
                );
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
                    t.e(965789),
                    t.e(245996),
                    t.e(700792),
                    t.e(552172),
                    t.e(150773),
                    t.e(529422),
                    t.e(823427),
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
        return e?.hasFlag(hA.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)
            ? (0, l.jsx)(lr.A, { channelId: e.id, showTrailingDivider: !0 })
            : null;
    };
    renderClipsEnabledIndicatorToolbarItem = () => {
        let { inCall: e, voiceChannel: n } = this.props;
        return e ? (0, l.jsx)(tT.A, { channelId: null != n ? n.id : null }) : null;
    };
    renderStreamQualityLiveIndicatorToolbarItem = () => {
        let { selectedParticipant: e, premiumIndicatorEnabled: n } = this.props;
        return e?.type !== co.lp.STREAM
            ? null
            : (0, l.jsx)(
                  li.A,
                  { size: d7.Ay.Sizes.LARGE, participant: e, showQuality: !0, premiumIndicator: n },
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
                    o.push((0, l.jsx)(l4, { channel: e }, "calls")),
                    o.push((0, l.jsx)(ly.A, { channel: e }, "pins")),
                    o.push((0, l.jsx)(re.Ay, { channel: e, tooltip: z.intl.string(z.t["PWkO7+"]) }, "invite")),
                    null != a && o.push((0, l.jsx)(nK, { channelId: e.id }, "chat")),
                    o.push((0, l.jsx)(rx, { channel: e, showCallOrActivityPanel: i || r || s }, "profile")),
                    o.push((0, l.jsx)(rd, { channel: e }, "safety_tools")));
                break;
            case eo.rbe.GROUP_DM:
                (o.push(this.renderJoinRequestInterviewButtons()),
                    o.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    o.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    o.push((0, l.jsx)(l4, { channel: e }, "calls")),
                    o.push((0, l.jsx)(ly.A, { channel: e }, "pins")),
                    e.isManaged() ||
                        o.push((0, l.jsx)(re.Ay, { channel: e, tooltip: z.intl.string(z.t.NB5DFD) }, "invite")),
                    o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                (e.isModeratorReportChannel() && o.push((0, l.jsx)(iX, { channel: e })),
                    null == n || n.isForumLikeChannel() || o.push((0, l.jsx)(sV.A, { channel: n }, "browser")),
                    e.isVocalThread() && o.push((0, l.jsx)(rA, { channel: e }, "thread-call")),
                    o.push((0, l.jsx)(i0, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(ly.A, { channel: e }, "pins")),
                    e.isArchivedThread() || o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")),
                    null != n && (0, eI.pk)(e) && o.push((0, l.jsx)(lv, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(sz, { channel: e }, "threads-overflow")));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
                (o.push((0, l.jsx)(sV.A, { channel: e }, "browser")),
                    t || o.push((0, l.jsx)(nJ.A, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(ly.A, { channel: e }, "pins")),
                    (0, tR.PD)(e.guild_id, "channel_header") && o.push((0, l.jsx)(lj, {}, "conversations")),
                    o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")),
                    (0, eI.pk)(e) && o.push((0, l.jsx)(lv, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(tS, { channel: e }, "conjure-close")));
                break;
            case eo.rbe.GUILD_APP:
                if (this.props.isAppChannelChatExpanded) {
                    (o.push((0, l.jsx)(sV.A, { channel: e }, "browser")),
                        t || o.push((0, l.jsx)(nJ.A, { channel: e }, "notifications")),
                        o.push((0, l.jsx)(ly.A, { channel: e }, "pins")),
                        o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")));
                    break;
                }
                o.push((0, l.jsx)(tI, { channel: e, isLurking: t }, "app-channel-actions"));
                break;
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
                (e.isGameInvitesChannel() && o.push((0, l.jsx)(lF, {}, "game-invite-channel-learn-more")),
                    t ||
                        (o.push((0, l.jsx)(lw, { channel: e }, "forum-onboarding")),
                        o.push((0, l.jsx)(nJ.A, { channel: e }, "notifications"))),
                    __OVERLAY__ || o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")));
                break;
            case eo.rbe.GUILD_DIRECTORY:
                o.push((0, l.jsx)(nQ, { channelId: e.id }, "members"));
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
                n.push((0, l.jsx)(nQ, { channelId: e.id }, "members"));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                e.isArchivedThread() || n.push((0, l.jsx)(nQ, { channelId: e.id }, "members"));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
            case eo.rbe.GUILD_DIRECTORY:
                n.push((0, l.jsx)(nQ, { channelId: e.id }, "members"));
        }
        return n;
    };
    renderFollowButton = () => {
        let { showFollowButton: e, channel: n } = this.props;
        return e && null != n
            ? (0, l.jsx)("div", {
                  className: hp.u8,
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
            className: hp.SC,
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
        } = this.props;
        (d()(null != e, "Missing channel in Channel.renderDefaultHeaderBar"),
            d()(null != n, "Should not be null if channel is not null."));
        let A = e.isDM() && !e.isSystemDM() ? this.openUserProfile : u ? () => (0, iU.iN)(e.id) : void 0,
            m = t?.guild_id != null && t?.id != null ? this.handleTitleParentClick : void 0,
            p = this.shouldRenderCall(),
            g = s || o,
            I = p || g;
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(x.N, {
                    theme: c && p ? eo.NJ8.DARK : void 0,
                    children: (s) =>
                        (0, l.jsxs)(
                            lH.A,
                            {
                                guildId: r,
                                channelId: e.id,
                                channelType: e.type,
                                hideSearch: e.isDirectory(),
                                toolbar: this.renderHeaderToolbar(),
                                mobileToolbar: this.renderMobileToolbar(),
                                className: a()(hp.DD, s, { [hp.zh]: e.type === eo.rbe.GROUP_DM }),
                                transparent: I,
                                hidden: o,
                                keepToastsBelow: !0,
                                "aria-label": z.intl.string(z.t.BIYAqa),
                                children: [
                                    u && (0, l.jsx)(ig.i$, { channel: e, guild: i, caretPosition: "right" }),
                                    (0, ig.zF)({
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
                                    (0, l.jsx)(h_, { channel: e, guild: i, showTopic: !h && !u }),
                                    h
                                        ? (0, l.jsx)("div", {
                                              className: hp.u8,
                                              children: (0, l.jsx)(nH, { channel: e }),
                                          })
                                        : u
                                          ? (0, l.jsx)("div", {
                                                className: hp.u8,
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
                (0, l.jsx)(r2.A, { channelId: e.id }),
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
                if (!n) return (0, l.jsx)(hC, { channel: e, popoutType: tb.N.NO_POPOUT }, e.id);
            case eo.rbe.GUILD_VOICE:
            case eo.rbe.DM:
            case eo.rbe.GROUP_DM:
            case eo.rbe.PUBLIC_THREAD:
            case eo.rbe.PRIVATE_THREAD:
                let t = this.props.height - 200;
                return (0, l.jsx)(
                    hI,
                    {
                        channel: e,
                        renderExternalHeader: this.renderHeaderBar,
                        maxHeight: t,
                        popoutType: tb.N.NO_POPOUT,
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
        return (0, l.jsx)(e4, { maxHeight: t, renderExternalHeader: this.renderHeaderBar });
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
                ? (0, l.jsx)(lh, { guildId: n.id })
                : (0, l.jsx)(ls.H, { guildId: n.id, children: (0, l.jsx)(lI, { channelId: e.id, guildId: n.id }) });
        if (i) return (0, l.jsx)(o1, { guild: n, channel: e });
        if (null != r) return (0, l.jsx)(iI.A, { guild: n, channelId: r });
        if (e.isGuildVocal() || (e.isVocalThread() && s)) return null;
        if (e.isDirectory())
            return (
                d()(null != n, "directory channels must exist within a guild"), (0, l.jsx)(iu, { channel: e, guild: n })
            );
        if (e.isForumLikeChannel()) {
            d()(null != n, "forum channels must exist within a guild");
            let t = {
                isThreadSidebarFloating: this.state.isThreadSidebarFloating,
                threadSidebarWidth: this.state.threadSidebarWidth,
            };
            return (0, l.jsx)(hf, { channel: e, guild: n, sidebarState: t }, e.id);
        }
        return (e.type !== eo.rbe.GUILD_APP || this.props.isAppChannelChatExpanded) &&
            null == this.props.dmAppChannelApplicationId
            ? (0, l.jsx)(ip.A, { channel: e, guild: n, chatInputType: t_.oU.NORMAL }, null != n ? n.id : "home")
            : (0, l.jsx)(nG, { channel: e }, e.id);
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
            i === eo.YvQ.PROFILE && e.isPrivate() && !r && !s && !a)
        )
            return (0, l.jsx)(oK, { channel: e }, `private-channel-profile-${e.id}`);
        if (i === eo.YvQ.MEMBERS)
            switch (e.type) {
                case eo.rbe.GROUP_DM:
                    return (0, l.jsx)(r0, { channel: e }, `private-channel-recipients-${e.id}`);
                case eo.rbe.GUILD_DIRECTORY:
                case eo.rbe.GUILD_FORUM:
                case eo.rbe.GUILD_MEDIA:
                case eo.rbe.GUILD_ANNOUNCEMENT:
                case eo.rbe.GUILD_TEXT:
                case eo.rbe.GUILD_APP:
                    let o = !0 === eo.kvI.GUILD_THREADS_ONLY.has(e.type) ? e.id : (e.guild_id ?? e.id);
                    return (0, l.jsx)(ha, { channel: e }, `channel-members-${o}`);
                case eo.rbe.ANNOUNCEMENT_THREAD:
                    if (null != n) return (0, l.jsx)(ha, { channel: n }, `channel-members-${n.id}`);
                    break;
                case eo.rbe.PUBLIC_THREAD:
                case eo.rbe.PRIVATE_THREAD:
                    if (!e.isArchivedThread() && null != t)
                        return (0, l.jsx)(ep, { channel: e, guild: t }, `channel-members-${e.id}`);
            }
        else if (i === eo.YvQ.SEARCH) return (0, l.jsx)(hj, { guildId: t?.id, channelId: e.id });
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
                    (0, p.mM)(
                        async () => {
                            let { default: e } = await t.e(638763).then(t.bind(t, 201510));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => ll(rj.REAL_NAME_PROMPT, n), modalKey: "Guild Hub Real Name Modal" },
                    ),
                r &&
                    (0, p.mM)(
                        async () => {
                            let { default: e } = await Promise.all([t.e(99643), t.e(217388)]).then(t.bind(t, 538471));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => (0, o2.ry)(n, s), modalKey: "Guild Welcome Screen Modal" },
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
            } = this.props;
        if (null == r && null == i) return null;
        if (t === eo.YvQ.SIDEBAR_CHAT && null != i) {
            if (a || null != o) return null;
            switch (i.type) {
                case r7.PE.CREATE_THREAD:
                    if (n?.isForumLikeChannel()) return null;
                    e = (0, l.jsx)(sD, {
                        parentChannelId: i.parentChannelId,
                        parentMessageId: i.parentMessageId,
                        location: i.location,
                    });
                    break;
                case r7.PE.VIEW_MOD_REPORT:
                    e = (0, l.jsx)(sQ, { channelId: i.channelId, baseChannelId: i.baseChannelId });
                    break;
                case r7.PE.VIEW_CHANNEL: {
                    let t = ek.A.getChannel(i.channelId);
                    if (t?.isThread()) {
                        let t = n?.isForumLikeChannel() ? i8 : sQ;
                        e = (0, l.jsx)(t, { channelId: i.channelId });
                        break;
                    }
                    if (this.isChatInSidebar()) {
                        e = (0, l.jsx)(hh.A, { channelId: i.channelId, baseChannelId: i.channelId });
                        break;
                    }
                    return null;
                }
                case r7.PE.VIEW_MESSAGE_REQUEST:
                default:
                    return null;
            }
        }
        if (null != r && null == e)
            if (r.type !== r7.QV.GUILD_MEMBER_MOD_VIEW) return null;
            else {
                let { guildId: e, userId: n, moderatorReportId: t } = r.details;
                return (0, l.jsx)("div", {
                    style: { width: 480 },
                    className: hp.uC,
                    children: (0, l.jsx)(hy, {
                        guildId: e,
                        userId: n,
                        moderatorReportId: t,
                        onClose: () => r9.A.closeGuildSidebar(e),
                    }),
                });
            }
        if (null == e) return null;
        let d = s - 240 - (n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? 528 : 450);
        return (
            (d += 375),
            (0, l.jsx)(o7.A, {
                sidebarType:
                    n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? o7.X.PostSidebar : o7.X.ThreadSidebar,
                maxWidth: d,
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
                layout: r,
                section: s,
                hasModalOpen: o,
                guildSidebarState: d,
                hasTextActivityInPanelMode: c,
                friendsSidebarExperimentEnabled: u,
                canShowFriendsSidebar: h,
                friendsSidebarAppBarToggleEnabled: A,
                friendsSidebarCollapsed: m,
            } = this.props,
            { threadSidebarWidth: p, isThreadSidebarFloating: g } = this.state,
            f = h && r !== eo.DUB.FULL_SCREEN && (!A || !m),
            x = this.shouldRenderCall();
        if (i) return (0, l.jsx)(hd, {});
        if (null == e) return (0, l.jsx)(hu.A, { channelId: this.props.channelId });
        let I = s === eo.YvQ.SIDEBAR_CHAT,
            E = (0, hc.UN)("Channel"),
            C = null != d && !I,
            j =
                ((0, o3.nO)(e.type) || this.props.isAppChannelChatExpanded) &&
                !o &&
                null == this.props.dmAppChannelApplicationId,
            y = n?.name,
            b = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("div", {
                        "data-has-border": e.type !== eo.rbe.GUILD_VOICE || !x,
                        className: a()(hp.TE, {
                            [hp.js]: (I && !E) || C,
                            [hp.Rs]: I ? !E || g : C || f,
                            [hp.jl]: I && g,
                        }),
                        children: [
                            j
                                ? (0, l.jsx)(ef.A, {
                                      style: { right: I ? p : void 0 },
                                      className: hp.x4,
                                      channel: e,
                                      draftType: i5.C.ChannelMessage,
                                  })
                                : null,
                            x || c ? null : this.renderHeaderBar(),
                            this.renderCall(),
                            this.renderEmbeddedActivityPanel(),
                            (0, l.jsxs)("div", {
                                className: a()(hp.Qs, { [hp.Oo]: r === eo.DUB.NO_CHAT }),
                                children: [this.renderChat(), this.renderSidebar()],
                            }),
                        ],
                    }),
                    this.renderThreadSidebar(),
                ],
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tO.HI, { location: y, subsection: t ?? void 0 }),
                u ? (0, l.jsx)("div", { className: hp.zP, children: b }) : b,
                f && (0, l.jsx)(hb, {}),
            ],
        });
    }
}
let hN = (0, ex.A)(hT),
    hv = r.memo(function (e) {
        var n, t, i;
        let s,
            { providedChannel: a } = e,
            [o, d] = r.useState(null),
            c = (0, A.bG)([eU.Ay], () => eU.Ay.getChannelId()),
            g = (0, A.bG)([eU.Ay], () => eU.Ay.getVoiceChannelId()),
            f = (0, A.bG)([ek.A], () => a ?? ek.A.getChannel(c), [c, a]),
            x = (0, iA.DZ)(),
            C = (0, iA.e4)(f),
            j = (0, A.bG)([nZ.A], () => nZ.A.getGuildId()),
            y = (0, r1.X)(j)?.content,
            b = (0, A.bG)([ek.A], () => ek.A.getChannel(g), [g]),
            _ = C?.parent_id,
            T = (0, A.bG)([ek.A], () => ek.A.getChannel(_), [_]),
            N = (0, A.bG)([t1.A], () => t1.A.getGuild(C?.guild_id), [C]),
            { needSubscriptionToAccess: v } = (0, la.A)(C?.id ?? void 0),
            S = (0, A.bG)(
                [ty.A],
                () => {
                    let e = null != c ? ty.A.getParticipants(c) : [],
                        n = null != c ? ty.A.getActivityParticipants(c) : [];
                    return e.length - n.length > 0;
                },
                [c],
            ),
            R = (0, lt.A)(),
            L = (0, A.bG)([eU.Ay], () => (R?.channelId ?? eU.Ay.getVoiceChannelId()) === C?.id),
            O = (0, A.bG)([eC.Ay], () => (null != C ? eC.Ay.getSelfEmbeddedActivityForChannel(C.id) : null), [C]),
            M = (0, A.bG)([o9.A], () => o9.A.isConnected()),
            P = (0, eE.Ay)(M),
            D = M && !1 === P;
        r.useEffect(() => {
            L &&
                D &&
                null != O &&
                null != C &&
                I.A.selectParticipant(
                    C.id,
                    (0, tj.Qt)({ applicationId: O.applicationId, instanceId: O.compositeInstanceId }),
                );
        }, [D, C, L, O]);
        let w = (0, A.bG)([eC.Ay], () => eC.Ay.getCurrentEmbeddedActivity()),
            k = (0, A.bG)([eC.Ay], () => eC.Ay.getActivityPanelMode()),
            U = null != w && !(0, eT.A)(C?.id) && k === eZ.Gd.PANEL,
            G = (0, h.zy)().state?.hideThreadCallUI === !0,
            { threadVoiceActive: F, isUserInThisVoice: H } = (0, A.cf)([l3.A], () =>
                null != C && C.isVocalThread()
                    ? {
                          threadVoiceActive: !u().isEmpty(l3.A.getVoiceStatesForChannel(C.id)),
                          isUserInThisVoice: l3.A.isInChannel(C.id),
                      }
                    : { threadVoiceActive: !1, isUserInThisVoice: !1 },
            ),
            V = null != C && C.isPrivate() && !U && S,
            B = C?.isGuildVocal() || V || (F && (H || !G)),
            W = (0, r4.e)(C, "channel"),
            Y = (0, A.bG)([nc.A], () => {
                let e = (0, tm.ny)(nc.A.getMainFrame());
                return e?.data.layoutMode === tm.y0.FOCUSED && e.intent === tm.sV.MAIN;
            }),
            { welcomeModalChannelId: z } = (0, h.zy)(),
            X = (0, A.bG)([iK.A], () => null != C && iK.A.isLurking(C.guild_id), [C]),
            q = (0, A.bG)([o6.A], () => o6.A.hasSeen(C?.guild_id, X), [C, X]),
            $ = (0, A.bG)(
                [ty.A, eC.Ay],
                () =>
                    null != eC.Ay.getConnectedActivityLocation() && eC.Ay.getActivityPanelMode() === eZ.Gd.PANEL
                        ? eC.Ay.getFocusedLayout() === eZ.E8.NO_CHAT
                            ? eo.DUB.NO_CHAT
                            : eo.DUB.NORMAL
                        : null != c
                          ? ty.A.getLayout(c)
                          : eo.DUB.NORMAL,
                [c],
            ),
            Q =
                ((n = N?.id),
                (s = (0, A.bG)([t1.A, rC, ee.default, K.Ay], () => {
                    let e = t1.A.getGuild(n);
                    if (
                        e?.features.has(eo.GuildFeatures.HUB) !== !0 ||
                        !0 === rC.hasViewedPrompt(rj.REAL_NAME_PROMPT, e.id)
                    )
                        return null;
                    let t = ee.default.getCurrentUser();
                    if (null == t) return null;
                    let i = K.Ay.getMember(e.id, t?.id);
                    return i?.nick == null;
                })),
                r.useEffect(() => {
                    null != n && null != s && (s || ll(rj.REAL_NAME_PROMPT, n));
                }, [s, n]),
                !0 === s),
            J =
                ((t = N?.id),
                (0, A.bG)([ek.A, t1.A, eU.Ay], () => {
                    let e = t1.A.getGuild(t);
                    if (
                        !(
                            e?.features.has(eo.GuildFeatures.WELCOME_SCREEN_ENABLED) === !0 &&
                            e.features.has(eo.GuildFeatures.COMMUNITY)
                        ) ||
                        e.features.has(eo.GuildFeatures.GUILD_SERVER_GUIDE)
                    )
                        return !1;
                    let n = ek.A.getChannel(z);
                    return z === eU.Ay.getChannelId(t) && null != n && n.getGuildId() === e.id && (0, o3.ke)(n.type);
                })),
            { section: en, channelSidebarState: et } = (0, A.cf)(
                [nE.Ay],
                () => ({ section: nE.Ay.getSection(c, C?.isDM()), channelSidebarState: nE.Ay.getSidebarState(c) }),
                [c, C],
            ),
            el = N?.id,
            er = (0, A.bG)([nE.Ay], () => nE.Ay.getGuildSidebarState(el), [el]),
            es = (0, rb.lI)(),
            ea = (0, ni.qz)() && C?.type === eo.rbe.GUILD_APP;
        ((i = C?.id),
            r.useEffect(() => {
                if (ea && null != i)
                    return tE.A.addRouteRewriter((e, n) => {
                        let { pathname: t, search: l, state: r } = e;
                        return "POP" === n || (0, ni.Dw)(l) || tC.exec(t)?.[1] !== i
                            ? null
                            : { path: (0, ni.gu)(t), state: r };
                    });
            }, [i, ea]));
        let ed = ea && et?.type === r7.PE.VIEW_CHANNEL && et.channelId === C.id,
            ec = (0, im.Ay)(C),
            eu = (0, im.Ay)(C, !0),
            eh = (0, A.bG)([ty.A], () => (null != C ? ty.A.getSelectedParticipant(C.id) : null)),
            eA = (0, nt.vL)(C),
            em = (0, ix.Uf)(C),
            ep = null != C && g === C.id,
            eg = null != C && C.isGuildStageVoice(),
            { sidebarEnabled: ef, appBarToggleEnabled: ex } = i4.A.useConfig({ location: "Channel" }),
            ej = (0, ln.c)(),
            ey = (0, A.bG)(
                [o5.A, nZ.A],
                () => {
                    let e = C?.guild_id ?? nZ.A.getGuildId();
                    return null != e && o5.A.isUnavailable(e);
                },
                [C],
            ),
            eb = ef && (0, le.A)() && null != C && !ey && !C.isGuildVocal();
        (r.useEffect(() => (E.A.setFriendsSidebarAvailable(eb), () => E.A.setFriendsSidebarAvailable(!1)), [eb]),
            (function (e) {
                let { onTransition: n } = e;
                r.useEffect(() => {
                    async function e(e) {
                        let { location: t } = e,
                            i = (0, e_.H)(t);
                        if (null == i || !(0, eT.A)(i)) return;
                        eU.Ay.getVoiceChannelId() !== i && (await (0, ne.A)({ channelId: i }));
                        let l = ek.A.getChannel(i),
                            r = l?.guild_id;
                        setTimeout(() => {
                            ((0, nn.A)(r, t), n?.());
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
            r.useEffect(() => {
                let e = (0, nF.JK)();
                if (e?.location?.state?.stageInviteKey === hm.J2) {
                    let { channelId: n } = (0, ry.vu)(e?.location?.pathname) ?? {};
                    null != n && d(n);
                }
            }, []));
        let eN = { channel: C, inCurrentVoiceChannel: ep },
            ev = r.useRef(eN);
        (r.useEffect(() => {
            ev.current = eN;
        }),
            r.useEffect(() => {
                let { channel: e, inCurrentVoiceChannel: n } = ev.current;
                null != o && null != e && eg && e.id === o && !n && ((0, r8.av)(e), d(null));
            }, [o, eg]));
        let eS = (0, eI.cI)(C),
            eR = null != C && C.isPrivate(),
            eL = (0, eE.Ay)(eR),
            eO = (0, eE.Ay)(C?.id);
        r.useEffect(() => {
            let e = eL && !eR,
                n = eL && eR && C?.id !== eO;
            (e || n) && (0, ih.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: l9.i.AUTO });
        }, [C?.id, eO, eR, eL]);
        let eM = (0, p.Rv)(),
            eP = (0, no.a)(C);
        return (0, l.jsx)(hN, {
            guildId: C?.guild_id,
            channelId: c,
            channel: C,
            channelName: ec,
            formattedChannelName: eu,
            parentChannel: T,
            voiceChannel: b,
            layout: $,
            needSubscriptionToAccess: v,
            isLurking: X,
            hasModalOpen: eM,
            section: en,
            channelSidebarState: ed ? void 0 : et,
            guildSidebarState: er,
            guild: N,
            showCall: !v && B,
            isStageUnifiedCall: W,
            showActivityPanel: U,
            showFramePanel: Y,
            channelIsContentGated: eA,
            spoilerGatingChannelId: em,
            isMobile: (0, A.bG)([Z.A], () => C?.type === eo.rbe.DM && Z.A.isMobileOnline(C.getRecipientId()), [C]),
            isUnavailable: ey,
            showRealNameModal: Q,
            showWelcomeModal: !q && J,
            showFollowButton: (C?.type === eo.rbe.GUILD_ANNOUNCEMENT && N?.features.has(eo.GuildFeatures.NEWS)) || !1,
            ...(0, A.cf)([l3.A], () => ({ hasVideo: null != C && l3.A.hasVideo(C.id) }), [C]),
            inCall: ep,
            selectedParticipant: eh,
            showChannelSummaries: eS,
            showHeaderGuildBreadcrumb: x || es,
            isAppChannelChatExpanded: ea,
            premiumIndicatorEnabled: !1,
            hasTextActivityInPanelMode: U,
            embeddedActivity: w,
            friendsSidebarExperimentEnabled: ef,
            canShowFriendsSidebar: eb,
            friendsSidebarAppBarToggleEnabled: ex,
            friendsSidebarCollapsed: ej,
            dmAppChannelApplicationId: eP,
            pseudoGuildContent: y,
        });
    });
