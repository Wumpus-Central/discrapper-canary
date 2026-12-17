(t.r(n), t.d(n, { default: () => hT }), t(321073));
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
                [B.A],
                () => (c?.colorRoleId != null ? B.A.getRole(n.guild_id, c.colorRoleId)?.name : void 0),
                [n.guild_id, c],
            ),
            h = (0, A.bG)([ee.default], () => ee.default.getUser(r)),
            m = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            p = h?.id === m?.id,
            g = (0, A.bG)([Z.A, Q.A], () => (p ? Q.A.getStatus() : Z.A.getStatus(r, n.guild_id))),
            f = (0, A.bG)([Z.A], () => Z.A.isMobileOnline(r)),
            x = (0, A.yK)([Z.A, Q.A], () => (p ? Q.A.getActivities() : Z.A.getActivities(r, n.guild_id))),
            I = (0, A.bG)([$.A], () => $.A.getAnyStreamForUser(r)),
            E = (0, j.rm)(r),
            y = (0, A.bG)([W.A], () => W.A.canUserViewChannel(n.id, i, r)),
            _ = h?.id != null && h.id === a,
            T = s.useCallback(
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
            N = s.useCallback(() => {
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
            S = (0, D.r)({ user: h, guildId: n.guild_id }),
            [R, O] = s.useState(!1);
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
                let { onClick: t, onMouseDown: i, ...s } = e;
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
        r,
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
                navigator: (0, y.Ay)({ id: n, setFocus: r, isEnabled: t, scrollToStart: o, scrollToEnd: d }),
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
                                        { userIds: i, id: s } = g[n];
                                    return (0, l.jsx)(
                                        eh,
                                        { channel: c, sectionId: s, userId: i[t], guildOwnerId: b },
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
        r = s.useRef(null),
        a = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout() === eZ.E8.RESIZABLE),
        o = s.useCallback(() => {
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
        className: e6.iE,
        children: [
            (0, l.jsx)(eP.l, {
                isTrayButton: !0,
                buttonRef: r,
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
        r = (0, eV.A)(),
        o = (0, A.yK)([eC.Ay], () => eC.Ay.getEmbeddedActivitiesForLocationIncludingHidden(t), [t]),
        d = (0, e_.H)(t),
        c = (0, A.bG)([ek.A], () => ek.A.getChannel(d)),
        u = (0, eF.IQ)(o),
        h = (0, eF.Rz)(u),
        m = s.useCallback(() => {
            (0, eG.gk)(eZ.Gd.PIP);
        }, []),
        p = s.useRef(null),
        g = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout()),
        f = g !== eZ.E8.NO_CHAT,
        [I, E] = s.useState(eM.Ay.activityPanelHeight ?? n ?? null),
        C = s.useCallback((e) => {
            eS.Ay.updatedUnsyncedSettings({ activityPanelHeight: e });
        }, []),
        j = s.useRef(null),
        [y, b] = s.useState({ width: 0, height: 0 });
    s.useLayoutEffect(() => {
        if (null == j.current) return;
        let e = new ResizeObserver(() => {
            b({ width: j.current?.clientWidth ?? 0, height: j.current?.clientHeight ?? 0 });
        });
        return (e.observe(j.current), () => e.disconnect());
    }, []);
    let T = y.width / Math.max(y.height, 1) < eZ.B5,
        N = 0,
        v = 0,
        S = (0, eH.A)(r?.id);
    if (!S) {
        let e = y.width,
            n = y.height;
        T
            ? ((n = y.width / eZ.B5) > y.height && (e = (n = y.height) * eZ.B5), (v = (y.height - n) / 2))
            : ((e = Math.min(y.height * eZ.B5)) > y.width && (n = (e = y.width) / eZ.B5), (N = (y.width - e) / 2));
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
                        (0, l.jsx)(eO.A, { type: "embedded-activity", applicationId: r.id }),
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
                                              children: r?.name,
                                          }),
                                      }),
                                (0, l.jsx)("div", {
                                    className: a()(e5.ht, { [e5.kK]: S }),
                                    style: { paddingLeft: N, paddingRight: N, paddingTop: v, paddingBottom: v },
                                    ref: j,
                                    children: (0, l.jsx)(eB.A, { className: e5.pU, embedId: (0, ez.A)(t.id, r.id) }),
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
            connectedActivity: s,
            activityPanelMode: r,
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
    let o = s?.applicationId;
    return r !== eZ.Gd.PANEL || null == o || a || null == i || null == s || (0, eT.A)(i)
        ? null
        : (0, l.jsx)(e8, { maxHeight: n, connectedLocation: s.location, renderExternalHeader: t });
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
    nd = t(138399),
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
        r = (0, p.Rv)(),
        a = s.useCallback(() => (0, nj.R2)(n, { refresh: !0 }), [n]);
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
                    (0, l.jsx)(nv.A, { frameId: r.id, level: nT.A.WithinAppContent, className: nP.Z7 }),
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
        { data: i } = (0, nr.YY)(n);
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
    (0, nN.A)(a);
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
        s = t === eo.YvQ.MEMBERS;
    return (0, l.jsx)(nz.In, {
        tooltip: s ? z.intl.string(z.t.Axvx8c) : z.intl.string(z.t.gxChDx),
        icon: S.GroupIcon,
        onClick: function () {
            (eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_TOGGLED, { channel_id: n, guild_id: i, member_list_open: !s }),
                E.A.toggleMembersSection());
        },
        selected: s,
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
    tt = t(365199),
    ti = t(586486),
    tl = t(439061),
    ts = t(625180),
    tr = t(284468),
    ta = t(156548),
    to = t(646973),
    td = t(100663),
    tc = t(253932),
    tu = t(475815),
    th = t(615606),
    tA = t(165610);
function tm(e) {
    let { channel: n, isConjured: i, isLurking: r = !1, notificationItems: a } = e,
        [o, d] = s.useState(!1),
        c = s.useRef(null),
        u = tc.Q_.useSetting(),
        h = (0, ti.A)(n, "app_channel_header"),
        A = (0, th.q)(n)?.bot,
        m = s.useMemo(
            () => ({ type: ns.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        g = (0, nu.A)(n.application_id ?? null, m),
        f = (0, tA.x1)(g) && g.data.proxyTicketRefreshing,
        x = (0, tl.A)(n, "AppChannelHeaderOverflowMenu", { includeSettings: !1 }),
        I = r ? null : x.remix,
        E = null != I || null != x.edit,
        { canPopout: C, isPoppedOut: j, popOut: y, popIn: b } = (0, to.A)(g),
        _ = s.useCallback(() => {
            null == g || f || ts.A.refreshProxyTicket(g.id, { refresh: !0 });
        }, [g, f]),
        T = z.intl.string(z.t["UKOtz+"]),
        N = (0, tA.x1)(g);
    if (!N && null == A && null == h && !E && null == a) return null;
    function v() {
        return (0, tA.x1)(g)
            ? (0, l.jsx)(n2.Dr, {
                  id: "close-app",
                  label: z.intl.string(z.t.VkMnR2),
                  action: () => (0, tr.A)(g.id),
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
        return u && N && null != g.data.iframeId
            ? (0, l.jsx)(n2.Dr, {
                  id: "view-app-launch-trace",
                  label: z.intl.string(z.t["9DOyj6"]),
                  icon: n7.SpeedometerIcon,
                  leadingAccessory: { type: "icon", icon: n7.SpeedometerIcon },
                  action: () =>
                      (0, p.mM)(async () => {
                          let { default: e } = await Promise.all([
                              t.e(733869),
                              t.e(507746),
                              t.e(510016),
                              t.e(66186),
                          ]).then(t.bind(t, 677969));
                          return (n) => (0, l.jsx)(e, { ...n, frameId: g.id, returnRef: c });
                      }),
              })
            : null;
    }
    function L() {
        let e = (0, tA.x1)(g) && !j ? (0, ta.fl)(g.id) : null;
        return null != e && (0, tu.Ub)(e)
            ? (0, l.jsx)(n2.Dr, {
                  id: "full-screen-app",
                  label: z.intl.string(z.t.OIDkcp),
                  icon: n8.FullscreenEnterIcon,
                  leadingAccessory: { type: "icon", icon: n8.FullscreenEnterIcon },
                  action: () => (0, tu.tl)(e),
              })
            : null;
    }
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
                                                L(),
                                                x.showOverlay,
                                            ],
                                        })
                                      : null,
                                  N || E
                                      ? (0, l.jsxs)(n2.rX, {
                                            children: [I, x.edit, x.devicePermissions, S(), R(), v()],
                                        })
                                      : null,
                              ],
                          })
                        : N
                          ? (0, l.jsxs)(n2.rX, { children: [L(), S(), R(), v()] })
                          : null,
                    null != a ? (0, l.jsx)(n2.rX, { children: a }) : null,
                    null != A || null != h
                        ? (0, l.jsxs)(n2.rX, {
                              children: [
                                  null != A
                                      ? (0, l.jsx)(n2.Dr, {
                                            id: "app-info",
                                            label: z.intl.string(z.t.Sh2z9g),
                                            action: () =>
                                                (0, td.openUserProfileModal)({
                                                    userId: A.id,
                                                    guildId: n.guild_id,
                                                    channelId: n.id,
                                                }),
                                            leadingAccessory: { type: "icon", icon: tn.CircleInformationIcon },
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
                icon: tt.MoreHorizontalIcon,
                "aria-label": T,
                selected: t,
            });
        },
    });
}
function tp(e) {
    let { frame: n } = e,
        { canPopout: t, isPoppedOut: i, popOut: s, popIn: r } = (0, to.A)(n);
    return (0, tA.x1)(n)
        ? i
            ? (0, l.jsx)(nz.In, {
                  icon: n6.WindowReturnIcon,
                  tooltip: z.intl.string(z.t["NKV/MO"]),
                  "aria-label": z.intl.string(z.t["NKV/MO"]),
                  onClick: r,
              })
            : t
              ? (0, l.jsx)(nz.In, {
                    icon: n3.WindowLaunchIcon,
                    tooltip: z.intl.string(z.t["3Zypbv"]),
                    "aria-label": z.intl.string(z.t["3Zypbv"]),
                    onClick: s,
                })
              : null
        : null;
}
function tg(e) {
    let { channel: n } = e,
        t = s.useMemo(
            () => ({ type: ns.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        i = (0, nu.A)(n.application_id ?? null, t);
    return (0, l.jsx)(tp, { frame: i });
}
function tf(e) {
    let { channel: n, isLurking: t } = e,
        i = s.useMemo(
            () => ({ type: ns.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        r = (0, nu.A)(n.application_id ?? null, i),
        a = (0, nV.A)(n),
        o = (0, nB.A)(n);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(nq, { frame: r }),
            (0, l.jsx)(nQ, { channelId: n.id }),
            (0, l.jsx)(nK, { channelId: n.id }),
            (0, l.jsx)(tm, {
                channel: n,
                isConjured: !0,
                isLurking: t,
                notificationItems: t ? null : (0, l.jsxs)(l.Fragment, { children: [a, o] }),
            }),
        ],
    });
}
function tx(e) {
    let { channel: n, isLurking: t } = e;
    return (0, n_.w$)(n, "AppChannelHeaderActions")
        ? (0, l.jsx)(tf, { channel: n, isLurking: t })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(tg, { channel: n }),
                  t ? null : (0, l.jsx)(nJ.A, { channel: n }),
                  (0, l.jsx)(nQ, { channelId: n.id }),
                  (0, l.jsx)(nK, { channelId: n.id }),
                  (0, l.jsx)(tm, { channel: n, isConjured: !1 }),
              ],
          });
}
var tI = t(128376);
let tE = /^\/channels\/[^/]+\/(\d+)\/\d+$/;
var tC = t(568598),
    tj = t(628983),
    ty = t(164617),
    tb = t(355622),
    t_ = t(689874),
    tT = t(499466),
    tN = t(258576);
function tv(e) {
    let { channel: n } = e,
        t = (0, A.bG)([nc.A], () => nc.A.getFramesForChannel(n.id).find((e) => (0, tA.x1)(e)), [n.id]),
        i = (0, nr.YY)(t?.applicationId).data,
        s = (0, tT.m0)({ guildId: n.guild_id, location: "ConjureHostedAppCloseButton" });
    if (null == t || i?.conjureProjectId == null || !s) return null;
    let r = z.intl.string(tN.default["/TlGcK"]);
    return (0, l.jsx)(nz.Ay.Icon, {
        icon: n5.DoorExitIcon,
        tooltip: r,
        "aria-label": r,
        onClick: () => (0, tr.A)(t.id),
    });
}
var tS = t(828488),
    tR = t(268218),
    tL = t(726249),
    tO = t(334738),
    tM = t(208882),
    tP = t(938764),
    tD = t(519480),
    tw = t(352123),
    tk = t(302125),
    tU = t(130696);
let tG = function (e) {
    let { guild: n, onAddGuild: i } = e,
        r = s.useCallback(() => {
            (0, p.mM)(async () => {
                let { default: e } = await Promise.all([
                    t.e(683621),
                    t.e(711162),
                    t.e(401425),
                    t.e(258398),
                    t.e(658216),
                    t.e(159957),
                    t.e(728136),
                    t.e(680029),
                    t.e(635864),
                    t.e(119454),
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
        className: tU.h2,
        children: [
            (0, l.jsx)("img", { className: tU.hd, alt: "", src: t(668778) }),
            (0, l.jsx)(R.D, {
                className: tU._U,
                variant: "heading-xl/semibold",
                children: z.intl.format(z.t.vyvrpC, { guildName: n.name }),
            }),
            (0, l.jsx)(_.E, { variant: "body-md/normal", className: tU.YI, children: z.intl.string(z.t.WypE0i) }),
            null != i
                ? (0, l.jsx)(tk.E, {
                      className: tU.c5,
                      iconUrl: t(928202),
                      header: z.intl.string(z.t.hyK15i),
                      completed: !1,
                      onClick: i,
                  })
                : null,
            (0, l.jsx)(tk.E, {
                className: tU.c5,
                iconUrl: t(799258),
                header: z.intl.string(z.t.L4bwJ9),
                completed: !1,
                onClick: r,
            }),
        ],
    });
};
var tF = t(683438),
    tH = t(516521),
    tV = t(761508),
    tB = t(765671),
    tW = t(23815),
    tY = t(939249),
    tz = t(22231),
    tX = t(778858),
    tq = t(573435),
    t$ = t(101555),
    tK = t(682163),
    tZ = t(714991),
    tQ = t(776231),
    tJ = t(345942),
    t0 = t(71393),
    t1 = t(537975),
    t2 = t(682557),
    t6 = t(524058);
let t3 = s.memo(function (e) {
    let { onClick: n } = e;
    return (0, l.jsxs)(tY.D, {
        onClick: n,
        className: t6.Eo,
        children: [
            (0, l.jsx)("img", { alt: "", src: "/assets/0b31557cff3db10f.svg" }),
            (0, l.jsx)(_.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                className: t6.Kk,
                children: z.intl.string(z.t.H9jxS1),
            }),
        ],
    });
});
function t5(e) {
    let { entry: n } = e,
        [i, r] = s.useState(!1),
        o = s.useRef(null),
        { canEdit: d } = (0, tw.A)(n);
    return (0, l.jsx)("div", {
        className: a()(t6.fc, { [t6.QX]: i }),
        children: (0, l.jsxs)(t$.Ay, {
            children: [
                d
                    ? (0, l.jsx)(eN.m, {
                          text: z.intl.string(z.t.XnuOvN),
                          children: (0, l.jsx)(t$.$n, {
                              onClick: () => {
                                  (0, p.mM)(async () => {
                                      let { default: e } = await Promise.all([t.e(533651), t.e(988869)]).then(
                                          t.bind(t, 201700),
                                      );
                                      return (t) => (0, l.jsx)(e, { ...t, entry: n });
                                  });
                              },
                              "aria-label": z.intl.string(z.t.XnuOvN),
                              children: (0, l.jsx)(tz.PencilIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: t6.IQ,
                              }),
                          }),
                      })
                    : null,
                (0, l.jsx)(t2.A, {
                    targetElementRef: o,
                    onRequestOpen: () => r(!0),
                    onRequestClose: () => r(!1),
                    entry: n,
                    hideEditButton: !0,
                    children: (e) => {
                        let { onClick: n, ...t } = e;
                        return (0, l.jsx)(eN.m, {
                            text: z.intl.string(z.t["UKOtz+"]),
                            children: (0, l.jsx)(t$.$n, {
                                ...t,
                                onClick: (e) => {
                                    n(e);
                                },
                                ref: o,
                                "aria-label": z.intl.string(z.t["UKOtz+"]),
                                children: (0, l.jsx)(tt.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: t6.IQ,
                                }),
                            }),
                        });
                    },
                }),
            ],
        }),
    });
}
let t9 = s.memo(function (e) {
    let { entry: n } = e,
        [i, r] = s.useState(!1),
        a = null != (0, A.bG)([t0.A], () => t0.A.getGuild(n.guildId)),
        o = nO.Ay.getGuildSplashURL({ id: n.guildId, splash: n.splash, size: 300 * (0, tQ.mZ)() }),
        d = nO.Ay.getGuildIconURL({ id: n.guildId, icon: n.icon, size: 40 }) ?? void 0,
        c = z.intl.string(z.t.VJlc0S);
    return (
        a && (c = z.intl.string(z.t.cqWE2Z)),
        (0, l.jsxs)("div", {
            className: t6.Nr,
            onContextMenu: function (e) {
                (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.resolve().then(t.bind(t, 283354));
                    return (t) => (0, l.jsx)(e, { ...t, entry: n });
                });
            },
            children: [
                (0, l.jsxs)("div", {
                    className: t6.MY,
                    children: [
                        (0, l.jsx)("div", {
                            className: t6.Yi,
                            children: null != o && (0, l.jsx)("img", { src: o, alt: "", className: t6.j0 }),
                        }),
                        (0, l.jsx)("div", {
                            className: t6.$f,
                            children: (0, l.jsx)(tq.Ay, {
                                mask: tq.Ay.Masks.SQUIRCLE,
                                width: 48,
                                height: 48,
                                children: (0, l.jsx)("div", {
                                    className: t6.SA,
                                    children: (0, l.jsx)(tK.Ay, {
                                        className: t6.rZ,
                                        iconSrc: d,
                                        guild: (0, t1.xi)(n),
                                        size: tK.Ay.Sizes.MEDIUM,
                                        active: !0,
                                    }),
                                }),
                            }),
                        }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: t6.OA,
                    children: [
                        (0, l.jsxs)("div", {
                            className: t6.DD,
                            children: [
                                (0, l.jsx)(tZ.A, { className: t6.n2, guild: n }),
                                (0, l.jsx)(_.E, {
                                    className: t6.J5,
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                        (0, l.jsx)(_.E, {
                            className: t6.h_,
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: n.description,
                        }),
                        (0, l.jsxs)("div", {
                            className: t6.Fj,
                            children: [
                                null != n.approximatePresenceCount &&
                                    (0, l.jsxs)("div", {
                                        className: t6.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: t6.JX }),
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
                                        className: t6.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: t6.Li }),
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
                            className: t6.PD,
                            children: (0, l.jsx)(f.$, {
                                loading: i,
                                variant: a ? "secondary" : "active",
                                onClick: async function () {
                                    r(!0);
                                    try {
                                        a
                                            ? (0, tJ.u)(n.guildId)
                                            : await tX.A.joinGuild(n.guildId, { source: eo.Q4z.DIRECTORY_ENTRY });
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
                (0, l.jsx)(t5, { entry: n }),
            ],
        })
    );
});
var t7 = t(946116),
    t8 = t(844086),
    t4 = t(770679);
function ie(e) {
    let { searchQuery: n, setSearchQuery: t, handleClearSearch: i, handleSearchKeyPress: s } = e,
        { ref: r, width: o } = (0, tB.Ay)();
    return (0, l.jsxs)("div", {
        ref: r,
        className: t4.wx,
        children: [
            (0, l.jsx)("div", { className: t4.y2, children: (0, l.jsx)(tW.A, {}) }),
            (0, l.jsx)("div", {
                className: t4.AZ,
                children: (0, l.jsxs)("div", {
                    className: a()(t4.VW, { [t4.eO]: null != o && o <= 800 }),
                    children: [
                        (0, l.jsx)(R.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: z.intl.string(z.t.IT7qoC),
                        }),
                        (0, l.jsx)(_.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            className: t4.R_,
                            children: z.intl.string(z.t["5PoYts"]),
                        }),
                        (0, l.jsx)("div", {
                            className: t4.MT,
                            children: (0, l.jsx)(tF.I, {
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
let it = function (e) {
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
        className: t8.$$,
        children: (0, l.jsxs)(tH.Gt, {
            className: t8.XG,
            children: [
                (0, l.jsx)(ie, { searchQuery: r, setSearchQuery: a, handleClearSearch: o, handleSearchKeyPress: d }),
                (0, l.jsx)(tH.Ch, {
                    orientation: "horizontal",
                    children: (0, l.jsxs)(tV.V, {
                        className: t4.$H,
                        type: "top",
                        look: "brand",
                        selectedItem: c,
                        onItemSelect: function (e) {
                            u(e);
                        },
                        children: [
                            (0, l.jsx)(
                                tV.V.Item,
                                { className: t4.YU, id: t7.mU.ALL, children: `${z.intl.string(z.t.hEAa2a)} (${A})` },
                                t7.mU.ALL,
                            ),
                            (0, t7.g2)(n.id).map((e) => {
                                let { value: n, label: t } = e;
                                return (0, l.jsx)(
                                    tV.V.Item,
                                    { className: t4.YU, id: n, children: `${t} ${null != h[n] ? `(${h[n]})` : ""}` },
                                    n,
                                );
                            }),
                        ],
                    }),
                }),
                m && null == t
                    ? (0, l.jsx)(g.y, { className: t8.u1 })
                    : t?.map((e, n) =>
                          (0, l.jsxs)(
                              s.Fragment,
                              {
                                  children: [
                                      void 0 !== e.header
                                          ? (0, l.jsx)(_.E, {
                                                variant: "body-md/semibold",
                                                className: t4.bV,
                                                children: e.header,
                                            })
                                          : null,
                                      (0, l.jsxs)("div", {
                                          className: t8.vY,
                                          children: [
                                              e.entries.map((e) => (0, l.jsx)(t9, { entry: e }, e.guildId)),
                                              e.appendEndCard && null != i ? (0, l.jsx)(t3, { onClick: i }) : null,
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
var ii = t(370876),
    il = t(28863),
    is = t(95362),
    ir = t(792831),
    ia = t(211862);
let io = function (e) {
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
    if (c) n = (0, l.jsx)("div", { className: t8.$$, children: (0, l.jsx)(g.y, { className: t8.u1 }) });
    else if (0 === d.length) {
        let e =
            null != o
                ? z.intl.format(z.t.qWFupn, {
                      addServerHook: function (e, n) {
                          return (0, l.jsx)(il.Anchor, { onClick: o, children: e }, n);
                      },
                  })
                : z.intl.string(z.t.vYyEnv);
        n = (0, l.jsxs)("div", {
            className: ia.Je,
            children: [
                (0, l.jsx)(R.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: z.intl.string(z.t["6HXiuE"]),
                }),
                (0, l.jsx)(_.E, { variant: "body-md/normal", color: "text-default", className: ia.av, children: e }),
            ],
        });
    } else n = (0, l.jsx)("div", { className: t8.vY, children: d.map((e) => (0, l.jsx)(t9, { entry: e }, e.guildId)) });
    return (0, l.jsx)("div", {
        className: t8.$$,
        children: (0, l.jsxs)(is.Ar, {
            className: t8.XG,
            children: [
                (0, l.jsxs)("div", {
                    className: ia.wL,
                    children: [
                        (0, l.jsxs)("div", {
                            className: ia.Dr,
                            children: [
                                (0, l.jsx)(tY.D, {
                                    onClick: r,
                                    className: ia.UE,
                                    children: (0, l.jsx)(ir.A, { direction: ir.A.Directions.LEFT }),
                                }),
                                (0, l.jsx)(R.D, {
                                    variant: "heading-xl/semibold",
                                    className: ia.s7,
                                    children: z.intl.format(z.t.UkOHRd, { numResults: d.length, query: s }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(tF.I, {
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
var id = t(650583);
let ic = function (e) {
    let { channel: n, guild: i } = e,
        {
            currentCategoryId: r,
            directoryEntries: a,
            categoryCounts: o,
            allEntriesCount: d,
            isLoading: c,
        } = (0, A.cf)([tD.A], () => {
            let e = tD.A.getCurrentCategoryId(n.id),
                t = tD.A.getDirectoryEntries(n.id, e === t7.mU.ALL ? null : e),
                i = tD.A.getDirectoryCategoryCounts(n.id);
            return {
                currentCategoryId: e,
                directoryEntries: t,
                categoryCounts: i,
                allEntriesCount: tD.A.getDirectoryAllEntriesCount(n.id),
                isLoading: tD.A.isFetching(),
            };
        });
    s.useEffect(
        () => () => {
            let e = e1.Ay.lastMessageId(n.id);
            null != e &&
                (0, tO.I_)(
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
                          if (n !== t7.mU.ALL) return [{ entries: (0, ii._t)(e), appendEndCard: !0 }];
                          let t = [],
                              i = (0, ii.A3)(e),
                              l = new Set(i.map((e) => e.guildId));
                          i.length > 0 && t.push({ header: z.intl.string(z.t.CbaapP), entries: i, appendEndCard: !1 });
                          let s = e.filter((e) => !l.has(e.guildId));
                          return (
                              (s = (0, ii.DN)(s)).length > 0 &&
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
        } = (0, A.cf)([tP.A], () => {
            let { mostRecentQuery: e, fetching: t } = tP.A.getSearchState(n.id);
            return { mostRecentQuery: e, searchFetching: t, searchResults: tP.A.getSearchResults(n.id, e) };
        }),
        [x, I] = s.useState(h),
        E = "" !== h,
        C = { mostRecentQuery: h },
        j = s.useRef(C);
    (s.useEffect(() => {
        j.current = C;
    }),
        s.useEffect(() => {
            let { mostRecentQuery: e } = j.current;
            (tM.Yc(n.id), tM.YS(n.id), I(e));
        }, [n.id]),
        s.useEffect(() => {
            et.default.track(eo.HAw.GUILD_DIRECTORY_CHANNEL_VIEWED, {
                directory_channel_id: n.id,
                directory_guild_id: i.id,
                primary_category_id: r,
            });
        }, [n.id, i.id, r]));
    let y = (0, tw.b)(n),
        b = s.useMemo(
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
                                      currentCategoryId: r === t7.mU.ALL ? null : r,
                                  });
                          });
                      }
                    : void 0,
            [y, i.name, i.id, n.id, r],
        );
    function _(e) {
        0 !== x.trim().length &&
            e.key === id.dh.ENTER &&
            (tM.Se(n.id, x),
            et.default.track(eo.HAw.GUILD_DIRECTORY_SEARCH, { directory_channel_id: n.id, directory_guild_id: i.id }));
    }
    function T() {
        (I(""), tM.BA(n.id));
    }
    return E
        ? (0, l.jsx)(io, {
              searchQuery: x,
              setSearchQuery: I,
              mostRecentQuery: h,
              handleSearchKeyPress: _,
              handleClearSearch: T,
              handleCreateOrAddGuild: b,
              searchResults: f,
              searchFetching: m,
          })
        : null == u && null == r
          ? (0, l.jsx)("div", { className: t8.$$, children: (0, l.jsx)(g.y, { className: t8.u1 }) })
          : u?.length === 0 && null == r
            ? (0, l.jsx)("div", { className: t8.$$, children: (0, l.jsx)(tG, { guild: i, onAddGuild: b }) })
            : (0, l.jsx)(it, {
                  channel: n,
                  searchQuery: x,
                  setSearchQuery: I,
                  handleSearchKeyPress: _,
                  handleClearSearch: T,
                  handleCreateOrAddGuild: b,
                  currentCategoryId: r,
                  handleSelectCategory: function (e) {
                      tM.uU(n.id, e);
                  },
                  directoryEntries: u,
                  categoryCounts: o,
                  allEntriesCount: d,
                  isLoading: c,
              });
};
var iu = t(826673),
    ih = t(93055),
    iA = t(47167),
    im = t(5206),
    ip = t(353428),
    ig = t(288254),
    ix = t(873614),
    iI = t(649852),
    iE = t.n(iI),
    iC = t(789645),
    ij = t(163126),
    iy = t(182061),
    ib = t(886393),
    i_ = t(307623),
    iT = t(660273),
    iN = t(804006),
    iv = t(707792),
    iS = t(41402),
    iR = t(271456),
    iL = t(200273),
    iO = t(565846),
    iM = t(57907),
    iP = t(375500),
    iD = t(707653),
    iw = t(50268),
    ik = t(378570),
    iU = t(431725),
    iG = t(713608),
    iF = t(473503),
    iH = t(474196),
    iV = t(267102),
    iB = t(474397),
    iW = t(486974),
    iY = t(964079);
function iz(e) {
    let { channel: n } = e,
        t = s.useContext(et.Ig),
        i = (0, iV.aL)(),
        r = z.intl.string(iY.default["Beo/7v"]),
        { firstMessage: a } = (0, iF.OA)(n),
        o = a?.messageSnapshots?.[0],
        d = o?.moderatorReport?.reported_user_id;
    return n.isModeratorReportChannel() && null != d
        ? (0, l.jsx)(nz.Ay.Icon, {
              onClick: function () {
                  null != d &&
                      ((0, ik.iN)(n.id),
                      (0, iB.A)(),
                      (0, iH.z)(n.guild_id, d, n.id, {
                          modViewPanel: iW.g.INFO,
                          sourceLocation: location ?? t.location,
                      }),
                      i.dispatch(eo.jej.POPOUT_CLOSE));
              },
              tooltip: r,
              icon: iG.ModerationIcon,
              "aria-label": r,
          })
        : null;
}
var iX = t(780338),
    iq = t(782603),
    i$ = t(857071),
    iK = t(607508),
    iZ = t(914703),
    iQ = t(37411);
function iJ(e) {
    let { channel: n } = e,
        t = (0, iK.X)(n),
        [i, r] = s.useState(!1),
        a = s.useRef(null),
        o = (0, A.bG)([i$.A], () => null != n.guild_id && i$.A.isLurking(n.guild_id));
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
    return (0, l.jsx)(n4.Y, {
        targetElementRef: a,
        shouldShow: i,
        animation: n4.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => r(!1),
        renderPopout: (e) =>
            (0, l.jsx)(iZ.A, { ...e, channel: n, navId: "thread-context", label: z.intl.string(z.t["1NBjqb"]) }),
        children: (e, n) => {
            let { isShown: i } = n;
            return (0, l.jsx)(nz.Ay.Icon, {
                ...e,
                ref: a,
                onClick: () => r((e) => !e),
                tooltip: i ? null : d,
                icon: t === iQ.CP.NO_MESSAGES ? iX.BellSlashIcon : iq.BellIcon,
                "aria-label": d,
                selected: i,
            });
        },
    });
}
var i0 = t(747926);
function i1(e) {
    let { channel: n } = e,
        [t, i] = s.useState(!1),
        r = s.useRef(null);
    function a() {
        i((e) => !e);
    }
    let o = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(n4.Y, {
        targetElementRef: r,
        shouldShow: t,
        animation: n4.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => i(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(i2, { ...e, channel: n });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nz.Ay.Icon, {
                ...e,
                ref: r,
                onClick: a,
                tooltip: t ? null : o,
                icon: tt.MoreHorizontalIcon,
                "aria-label": o,
                selected: t,
            });
        },
    });
}
function i2(e) {
    let { channel: n, closePopout: t, onSelect: i } = e,
        s = (0, iT.A)(n, "Sidebar Overflow"),
        r = (0, iN.A)(n, "Sidebar Overflow"),
        a = (0, iS.A)(n),
        o = (0, iM.A)(n),
        d = (0, iP.A)(n),
        c = (0, iy.A)(n),
        u = (0, iv.A)(n),
        h = (0, iO.A)(n.id),
        A = (0, iL.A)(n),
        m = (0, i_.A)(n),
        p = (0, ib.A)(n),
        g = (0, iw.A)({ id: n.id, label: z.intl.string(z.t.DQ797g) }),
        f = (0, iD.A)(n),
        x = (0, iR.A)(n),
        I = (0, ij.$)(1e3);
    function E() {
        (0, ik.iN)(n.id);
    }
    function C(e) {
        let t = iE()(() => {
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
                children: [s, (0, l.jsx)(n2.Dr, { id: "open", label: z.intl.string(z.t.IxVmZi), action: E })],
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
            (0, l.jsx)(n2.rX, { children: r }),
            (0, l.jsxs)(n2.rX, { children: [p, g] }),
        ],
    });
}
function i6(e) {
    let { channel: n, baseChannelId: t } = e,
        i = (0, l.jsx)(nz.Ay.Icon, {
            icon: iC.XSmallIcon,
            tooltip: z.intl.string(z.t.cpT0Cq),
            onClick: () => (0, i0.xu)((0, iU.j0)(n), t ?? n.parent_id),
        });
    return n.isMediaThread()
        ? i
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  n.isForumPost() ? null : (0, l.jsx)(iJ, { channel: n }),
                  n.isModeratorReportChannel() ? (0, l.jsx)(iz, { channel: n }) : null,
                  (0, l.jsx)(i1, { channel: n }),
                  i,
              ],
          });
}
var i3 = t(31717),
    i5 = t(853742),
    i9 = t(85190);
function i7(e) {
    let { channelId: n } = e,
        i = (0, A.bG)([ek.A], () => ek.A.getChannel(n)),
        r = (0, A.bG)([ek.A], () => ek.A.getChannel(i?.parent_id)),
        a = (0, A.bG)([t0.A], () => t0.A.getGuild(i?.getGuildId())),
        o = (0, iA.Ay)(i),
        d = (0, ig.Uf)(i),
        c = s.useRef(!1);
    if (
        (s.useEffect(() => {
            null == i || c.current || ((c.current = !0), (0, i5.rH)(i));
        }, [i]),
        null == i || null == a)
    )
        return null;
    if (null != d) return (0, l.jsx)(ix.A, { guild: a, channelId: d });
    let u = (0, l.jsx)(i6, { channel: i });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: i, draftType: i3.C.ChannelMessage }),
            (0, l.jsx)(nz.Ay, {
                toolbar: u,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, ip.zF)({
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
                className: i9.T,
                children: (0, l.jsx)(im.A, { channel: i, guild: a, chatInputType: tb.oU.SIDEBAR }, n),
            }),
        ],
    });
}
var i8 = t(925166),
    i4 = t(76268),
    le = t(605117),
    ln = t(857253),
    lt = t(872363);
let li = function (e, n) {
    eq.h.dispatch({ type: "GUILD_PROMPT_VIEWED", prompt: e, guildId: n });
};
var ll = t(561446),
    ls = t(300233),
    lr = t(499211),
    la = t(727419),
    lo = t(529942),
    ld = t(739455),
    lc = t(709017);
function lu(e) {
    let { guildId: n } = e;
    return (0, l.jsx)("div", {
        className: lc.t7,
        children: (0, l.jsxs)("div", {
            className: lc.Zj,
            children: [
                (0, l.jsx)("img", { src: "/assets/ca761ca633a6781b.svg", alt: "" }),
                (0, l.jsxs)("div", {
                    className: lc.xw,
                    children: [
                        (0, l.jsx)(R.D, { variant: "heading-xl/semibold", children: z.intl.string(z.t["8gJGPs"]) }),
                        (0, l.jsx)(_.E, {
                            variant: "body-sm/normal",
                            className: lc.G3,
                            children: z.intl.string(z.t.GpOWIi),
                        }),
                        (0, l.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: lc.__invalid_button,
                            children: (0, l.jsx)(f.$, {
                                variant: "primary",
                                text: z.intl.string(z.t["I/XhUn"]),
                                onClick: function () {
                                    ((0, lo.rf)(n),
                                        la.A.open(n, eo.BEX.ROLE_SUBSCRIPTIONS, void 0, eo.nd0.ROLE_SUBSCRIPTION_TIERS),
                                        (0, ld.Fx)(n));
                                },
                            }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
var lh = t(599941),
    lA = t(29385),
    lm = t(950344),
    lp = t(316369),
    lg = t(31637),
    lf = t(325348);
function lx(e) {
    let { guildId: n, channelId: t } = e,
        i = (0, lA.e)({ guildId: n, channelId: t }),
        r = (0, lh.uk)(n),
        a = (0, lh.Tq)(n),
        o = (0, A.bG)([t0.A], () => t0.A.getGuild(n), [n]),
        d = o?.name,
        c = (0, A.bG)([ek.A], () => ek.A.getChannel(t)),
        u = (0, iA.Ay)(c),
        h = s.useMemo(() => {
            let e = {};
            for (let n of r) for (let t of n.subscription_listings_ids) e[t] = n.id;
            return e;
        }, [r]);
    return ((0, lm.A)({
        guildId: n,
        location: eo.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
        relevantSubscriptionListingIds: i.map((e) => e.id),
    }),
    null == o)
        ? (0, l.jsx)("div", {
              className: lf.__invalid_spinnerContainer,
              children: (0, l.jsx)(g.y, { className: lf.__invalid_spinner }),
          })
        : (0, l.jsxs)(is.Ar, {
              className: lf.$$,
              children: [
                  (0, l.jsx)(R.D, {
                      variant: "heading-xl/semibold",
                      className: lf.DX,
                      children: z.intl.format(z.t.xHMpym, { serverName: d, channelName: u }),
                  }),
                  (0, l.jsx)(_.E, {
                      className: lf.Lv,
                      variant: "body-md/normal",
                      color: "text-default",
                      children: a?.description,
                  }),
                  (0, l.jsx)(lp.A, {
                      children: i
                          .filter((e) => null != h[e.id])
                          .map((e) =>
                              (0, l.jsx)(
                                  lg.A,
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
var lI = t(256331),
    lE = t(856896);
function lC() {
    let e = (0, A.bG)([lI.A], () => lI.A.isHighlightingEnabled()),
        n = e ? "Hide Highlights" : "Highlight Conversations";
    return (0, l.jsx)(nz.In, {
        onClick: lE.Eg,
        tooltip: n,
        icon: n$.ChatIcon,
        iconSize: 20,
        "aria-label": n,
        role: "switch",
        "aria-checked": e,
        selected: e,
    });
}
var lj = t(287074),
    ly = t(306788),
    lb = t(863922),
    l_ = t(391820),
    lT = t(521732);
function lN(e) {
    let { channel: n } = e,
        t = (0, nt.ni)(n),
        i = (0, A.bG)([l_.A], () => l_.A.shouldShowTopicsBar());
    return (0, l.jsx)(nz.Ay.Icon, {
        icon: ly.TopicsIcon,
        onClick: function () {
            (et.default.track(eo.HAw.SUMMARIES_SIDEBAR_TOGGLED, {
                summaries_sidebar_open: !i,
                source: lT.er.TOOLBAR_BUTTON,
                guild_id: n.guild_id,
                channel_id: n.id,
                channel_type: n.type,
            }),
                (0, lb.Oz)());
        },
        tooltip: i ? z.intl.string(z.t.nGs3kO) : z.intl.string(z.t.bIm2sF),
        selected: i,
        "aria-expanded": i,
        disabled: t,
    });
}
var lv = t(947094),
    lS = t(919577),
    lR = t(207777),
    lL = t(422844),
    lO = t(435470),
    lM = t(892110),
    lP = t(45494);
function lD(e) {
    let { channel: n } = e,
        t = (0, lO.S4)(n),
        i = (0, A.bG)([lv.A], () => lv.A.hasHidden(n.id)),
        s = (0, lM.l)(n.id),
        { sortOrder: r, tagFilter: a, tagSetting: o } = (0, lL.R)(n.id),
        d = (0, A.bG)(
            [lR.A, lP.A],
            () => !!(lR.A.getThreadIds(n.id, r, a, o).length > 0) || !!(lP.A.getThreads(n.id, r, a, o).length > 0),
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
    return (0, l.jsx)(nz.In, {
        tooltip: u,
        icon: tn.CircleInformationIcon,
        onClick: function () {
            return lS.A.hideAdminOnboarding(n.id, !i);
        },
        selected: !i,
    });
}
var lw = t(290136),
    lk = t(975571),
    lU = t(657371);
function lG() {
    let e = z.intl.string(lU.default.pdipXI);
    return (0, l.jsx)(nz.In, {
        tooltip: e,
        icon: lw.CircleQuestionIcon,
        onClick: function () {
            window.open(lk.A.getArticleURL(eo.MVz.LFG_CHANNELS), "_blank");
        },
    });
}
var lF = t(742589),
    lH = t(43105),
    lV = t(428689),
    lB = t(978940),
    lW = t(387755),
    lY = t(597798),
    lz = t(641703),
    lX = t(384059),
    lq = t(379848),
    l$ = t(753727),
    lK = t(625075),
    lZ = t(222692),
    lQ = t(442353),
    lJ = t(470710),
    l0 = t(186111),
    l1 = t(24898),
    l2 = t(994500),
    l6 = t(977997),
    l3 = t(487887),
    l5 = t(49999),
    l9 = t(731854);
class l7 extends s.PureComponent {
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
                : l1.Ay.supports(l9.O5.VIDEO)
                  ? s
                      ? ((c = z.intl.string(z.t.PHzjvX)), (u = !0))
                      : t && a === eo._Of.VIDEO
                        ? ((e = this.handleJoinVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.W68MhH)))
                        : ((e = this.handleStartVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.oCqlGG)))
                  : lK.k.getConfig({ location: "PrivateChannelCallButton" }).videoEnabled
                    ? ((u = !0), (e = this.handleBrowserNotSupported), (c = z.intl.string(z.t.UVpg3U)))
                    : ((u = !0), (c = z.intl.string(z.t.UoW002))),
            (0, l.jsx)(nz.Ay.Icon, { icon: lV.VideoIcon, onClick: e, disabled: u || i, tooltip: c })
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
        let u = (0, l.jsx)(nz.Ay.Icon, {
            ref: this.iconRef,
            icon: lB.PhoneCallIcon,
            onClick: this.handleVoiceClick,
            disabled: c,
            tooltip: e,
        });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                u,
                (0, l.jsx)(lq.Ay, {
                    contentTypes: a,
                    children: (e) => {
                        let { visibleContent: n, markAsDismissed: t } = e;
                        return n === m.M.ACTIVITY_GDM_CALL_TOOLTIP
                            ? (0, l.jsx)(lH.A, {
                                  targetElementRef: this.iconRef,
                                  title: z.intl.string(z.t.HOPqzR),
                                  body: z.intl.format(z.t.xAW71b, { helpdeskUrl: l3.DY }),
                                  position: "bottom",
                                  align: "center",
                                  caretConfig: { align: "center" },
                                  onRequestClose: () => t(l5.i.USER_DISMISS),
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
                (0, lX.lO)(M.A.CHANNEL_HEADER, n ? lX.OP.START_VIDEO_CALL : lX.OP.START_CALL, t.id),
                lW.A.call(t.id, n, !i && !t.isManaged() && !e?.shiftKey, s)
            );
        }
        n ? (0, lQ.A)(r, l) : r();
    };
    handleJoinCall = (e) => {
        ((0, lX.lO)(M.A.CHANNEL_HEADER, e ? lX.OP.JOIN_VIDEO_CALL : lX.OP.JOIN_CALL, this.props.channel.id),
            lY.default.selectVoiceChannel(this.props.channel.id, e));
    };
    handleVoiceClick = (e) => {
        let { callUnavailable: n, callActive: t, dismissibleContentTypes: i } = this.props;
        if (
            (i.includes(m.M.ACTIVITY_GDM_CALL_TOOLTIP) &&
                (0, iu.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: l5.i.AUTO }),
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
        (0, lQ.A)(n, e);
    };
    handleBrowserNotSupported = () => {
        (0, lZ.A)();
    };
}
function l8(e) {
    let { channel: n } = e,
        t = (0, l$.A)(),
        i = (0, A.bG)([tj.A], () => tj.A.getMode(n.id)),
        s = (0, A.bG)([l6.A], () => l6.A.isInChannel(n.id)),
        r = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        { callActive: a, callUnavailable: o } = (0, A.cf)([lJ.A], () => ({
            callActive: lJ.A.isCallActive(n.id),
            callUnavailable: lJ.A.isCallUnavailable(n.id),
        })),
        d = n.getRecipientId(),
        { notFriend: c, isBlocked: u } = (0, A.cf)([l2.A], () => ({
            notFriend: n.type === eo.rbe.DM && null != d && !l2.A.isFriend(d),
            isBlocked: n.type === eo.rbe.DM && null != d && l2.A.isBlocked(d),
        })),
        h = (0, A.bG)([ee.default], () => ee.default.getUser(d)),
        p = (0, iV.Us)(),
        g = [],
        f = (0, lz.A)(n.id),
        x = (0, A.bG)([l0.A], () => l0.A.hasLayers());
    return (f && !x && g.push(m.M.ACTIVITY_GDM_CALL_TOOLTIP), t || h?.bot)
        ? null
        : (0, l.jsx)(l7, {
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
var l4 = t(142920),
    se = t(765178),
    sn = t(231483),
    st = t(544231),
    si = t(338510),
    sl = t(151119),
    ss = t(278941),
    sr = t(665909),
    sa = t(327337);
let so = s.memo(function (e) {
    let { channel: n } = e,
        i = (0, si.u)(n.id),
        r = (0, sl.S)(n.id),
        a = (0, ss.e)(n.id),
        o = (0, p.Rv)(),
        d = (0, A.bG)([l0.A], () => l0.A.hasLayers()),
        c = s.useCallback(
            () => (r ? z.intl.string(z.t["16QyDv"]) : null != a ? z.intl.string(z.t.kCN9i0) : null),
            [r, a],
        ),
        u = s.useMemo(() => (r || null != a) && !o && !d, [r, a, o, d]),
        [h, m] = s.useState(c());
    (s.useEffect(() => {
        (null != a &&
            null != i &&
            (se.O.announce(z.intl.string(z.t.acsXuG)),
            setTimeout(() => {
                (0, st.xi)(n.id, [a.id]);
            }, 5e3),
            (0, sr.QF)({
                channelId: n.id,
                senderId: n.getRecipientId(),
                warningId: a.id,
                warningType: a.type,
                isNudgeWarning: null != a,
                viewName: sr.gN.SAFETY_TOOLS_NUDGE_TOOLTIP,
            })),
            r &&
                (se.O.announce(z.intl.string(z.t["1dxCqG"])),
                setTimeout(() => {
                    (0, st.bg)(n.id);
                }, 5e3)));
    }, [n, a, i, r]),
        (0, H.Ay)(() => {
            null != i &&
                (0, sr.QF)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    isNudgeWarning: null != a,
                    viewName: sr.gN.SAFETY_TOOLS_BUTTON,
                });
        }),
        s.useEffect(() => {
            let e = c();
            null != e && m(e);
        }, [r, a, c]));
    let g = s.useCallback(() => {
        (null != a && (0, st.xi)(n.id, [a.id]),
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
                    { modalKey: sa.V },
                ),
                (0, sr._$)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    cta: sr.Wm.USER_SAFETY_TOOLS_BUTTON_CLICK,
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
                  icon: sn.ShieldIcon,
                  onClick: g,
                  tooltip: z.intl.string(z.t.rpc2qv),
                  tooltipDisabled: null != a,
              }),
          });
});
var sd = t(262763),
    sc = t(406704),
    su = t(576705);
let sh = s.memo(function (e) {
    let { channel: n } = e,
        t = (0, l$.A)(),
        i = (0, A.bG)([l6.A], () => l6.A.isInChannel(n.id)),
        r = (0, A.bG)([l6.A], () => !u().isEmpty(l6.A.getVoiceStatesForChannel(n.id))),
        a = (0, A.bG)([su.A], () => su.A.can(eo.xBc.CONNECT, n)),
        { needSubscriptionToAccess: o } = (0, lr.A)(n.id),
        d = (0, sc.Id)(n),
        { enabled: c } = sc.io.useExperiment({ guildId: n.guild_id, location: "63250c_1" }, { autoTrackExposure: !1 }),
        h = s.useCallback(() => {
            sd.A.handleVoiceConnect({ channel: n, connected: i, needSubscriptionToAccess: o, locked: !1 });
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
        ? (0, l.jsx)(nz.Ay.Icon, {
              icon: lB.PhoneCallIcon,
              onClick: h,
              tooltip: r ? z.intl.string(z.t.fdEeb5) : z.intl.string(z.t.focH1t),
          })
        : null;
});
var sA = t(812991),
    sm = t(741534),
    sp = t(527212);
function sg() {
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
function sf(e) {
    let { channel: n, showCallOrActivityPanel: t } = e,
        i = (0, A.bG)([nE.Ay], () => nE.Ay.getSection(n.id, n?.isDM())),
        s = (0, sp.Ay)(n.getRecipientId()),
        r = sg(),
        a = i === eo.YvQ.PROFILE && r;
    return (0, l.jsx)(nz.In, {
        disabled: !r || t,
        tooltip: !r || t ? z.intl.string(z.t.YneDgF) : a ? z.intl.string(z.t.niD64e) : z.intl.string(z.t["+FAsHq"]),
        icon: sA.UserCircleStatusIcon,
        onClick: function () {
            ((0, sm.am)({ displayProfile: s, isProfileOpen: !a }), E.A.toggleUserProfileSidebarSection());
        },
        selected: a && !t,
    });
}
let sx = {};
class sI extends A.Ay.PersistedStore {
    static displayName = "GuildPromptsStore";
    static persistKey = "GuildPromptsStore";
    initialize(e) {
        for (let n in e) {
            let t = e[n];
            sx[n] = new Set(t);
        }
    }
    hasViewedPrompt(e, n) {
        let t = sx[n];
        return null != t && !!t.has(e);
    }
    getState() {
        return sx;
    }
}
let sE = new sI(eq.h, {
    GUILD_PROMPT_VIEWED: function (e) {
        let { prompt: n, guildId: t } = e,
            i = sx[t];
        return null == i ? ((sx[t] = new Set()), sx[t].add(n), !0) : !i.has(n) && (i.add(n), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: n } = e;
        return null != sx[n.id] && !n.unavailable && (delete sx[n.id], !0);
    },
});
var sC = (((i = {}).REAL_NAME_PROMPT = "REAL_NAME_PROMPT"), i),
    sj = t(376943),
    sy = t(394953),
    sb = t(941504),
    s_ = t(683063),
    sT = t(403581),
    sN = t(241541),
    sv = t(709066),
    sS = t(87664),
    sR = t(247676),
    sL = t(695526),
    sO = t(927813),
    sM = t(812020),
    sP = t(686124),
    sD = t(46653),
    sw = t(851746),
    sk = t(103411);
function sU() {
    let e = (0, sk.m)(),
        n = (0, A.bG)([sw.A], () => sw.A.getReferralsRemaining());
    return {
        isBaseEligible: e && null != n && n > 0,
        currentUserId: (0, A.bG)([sD.default], () => sD.default.getId()),
    };
}
var sG = t(315629),
    sF = t(610709),
    sH = t(303682),
    sV = t(224370),
    sB = t(544879);
function sW(e) {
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
    return (0, l.jsxs)(sG.h, {
        color: "nitro-pink",
        className: a()(sV.kL, i),
        "data-testid": "contextual-referral-embed-card",
        children: [
            (0, l.jsxs)("div", {
                className: sV.lj,
                children: [
                    (0, l.jsx)("img", { className: sV.Dp, src: sB.A, alt: "", role: "presentation" }),
                    (0, l.jsxs)("div", {
                        className: sV.Qq,
                        children: [
                            (0, l.jsx)(R.D, {
                                variant: "heading-xs/semibold",
                                color: "text-default",
                                className: sV.DD,
                                children: s,
                            }),
                            (0, l.jsx)(_.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                className: sV.rf,
                                children: r,
                            }),
                        ],
                    }),
                    (0, l.jsx)(tY.D, {
                        className: sV.VN,
                        "aria-label": z.intl.string(z.t.H2NPrR),
                        onClick: function () {
                            t(l5.i.USER_DISMISS);
                        },
                        children: (0, l.jsx)(iC.XSmallIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: sV.v0,
                children: (0, l.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: o,
                    onClick: function () {
                        (t(l5.i.TAKE_ACTION), null != d)
                            ? d(c)
                            : (0, sF.jM)({
                                  startingScreen: sH.SelectFriendsModalScreens.SELECT_FRIENDS,
                                  analyticsLocations: c,
                              });
                    },
                }),
            }),
        ],
    });
}
var sY = t(349420);
let sz = { cooldownDurationMs: 60 * sO.A.Millis.DAY };
function sX(e) {
    let { channel: n } = e,
        t = (function (e) {
            let { isBaseEligible: n, currentUserId: t } = sU(),
                i = (0, A.yK)(
                    [l2.A, ee.default, sM.A],
                    () =>
                        n
                            ? e.recipients.filter((e) => {
                                  if (e === t || null == ee.default.getUser(e) || l2.A.isBlockedOrIgnored(e)) return !1;
                                  let n = sM.A.getUserAffinity(e);
                                  return null != n && null != n.communicationRank && n.communicationRank <= 20;
                              })
                            : [],
                    [e.recipients, t, n],
                );
            return (0, sP.A)(i);
        })(n);
    return (0, l.jsx)(lq.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: sz,
        groupName: l5.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(sW, {
                      className: sY.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST,
                      markAsDismissed: t,
                  });
        },
    });
}
t(667532);
var sq = t(403362);
t(696101);
let s$ = [],
    sK = er.Ay.getEnableHardwareAcceleration();
function sZ(e) {
    let { user: n, channel: i, status: r, activities: a } = e,
        o = (0, A.bG)([J.A], () => null != J.A.getTypingUsers(i.id)[n.id]),
        d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        c = (0, A.bG)([Z.A], () => Z.A.isMobileOnline(n.id)),
        u = (0, A.bG)([l2.A], () => l2.A.getNickname(n.id)),
        h = (0, sS.A)(n.id),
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
        position: b.Fr ? "window_center" : "left",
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
                    shouldAnimateStatus: sK,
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
function sQ(e, n) {
    if (e.listItems.length !== n.listItems.length) return !1;
    for (let t = 0; t < e.listItems.length; t++) {
        let i = e.listItems[t],
            l = n.listItems[t];
        if (i.user !== l.user || i.status !== l.status || i.activities !== l.activities) return !1;
    }
    return !0;
}
function sJ(e) {
    let { channel: n } = e,
        t = ee.default.getCurrentUser(),
        i = t?.isStaff(),
        { analyticsLocations: r } = (0, P.Ay)(M.A.MEMBER_LIST),
        { listItems: a } = (0, A.bG)(
            [l2.A, ee.default, Z.A],
            () => {
                var e, t;
                let i =
                        ((e = n.recipients),
                        (t = ee.default),
                        u()(e)
                            .map(t.getUser)
                            .unshift(t.getCurrentUser())
                            .filter(sq.Vq)
                            .sortBy((e) => e.username.toLowerCase())
                            .value()),
                    l = {};
                for (let e of i)
                    l2.A.isFriend(e.id) || e.id === ee.default.getCurrentUser()?.id
                        ? (l[e.id] = {
                              status: Z.A.getStatus(e.id) ?? eo.clD.OFFLINE,
                              activities: Z.A.getActivities(e.id) ?? s$,
                          })
                        : (l[e.id] = { status: eo.clD.OFFLINE, activities: s$ });
                let s = [];
                for (let e of i) {
                    let n = { user: e, status: l[e.id].status, activities: l[e.id].activities };
                    s.push(n);
                }
                return { listItems: s };
            },
            [n],
            sQ,
        );
    s.useEffect(() => {
        et.default.track(eo.HAw.MEMBER_LIST_VIEWED, { channel_id: n.id, channel_type: n.type, guild_id: n.guild_id });
    }, [n.guild_id, n.id, n.type]);
    let o = i && a.every((e) => e.user.isStaff()),
        d = (0, p.Rv)(),
        c = (0, sR.A)(),
        h = (0, sL.qH)(),
        m = n.isMultiUserDM() && "entitled" === h && c > 10;
    return (0, l.jsx)(P.f5, {
        value: r,
        children: (0, l.jsx)("div", {
            className: ec.kL,
            children: (0, l.jsx)("aside", {
                className: ec.yg,
                children: (0, l.jsxs)(is.Ip, {
                    className: ec.ol,
                    fade: !0,
                    children: [
                        (0, l.jsx)(sX, { channel: n }),
                        (0, l.jsxs)(w.A, {
                            className: ec.nN,
                            children: [
                                m
                                    ? (0, l.jsx)(s_.u, {
                                          title: z.intl.string(z.t.u1ilug),
                                          body: z.intl.format(z.t["mr27w/"], { number: 25 }),
                                          position: "left",
                                          align: "center",
                                          spacing: 16,
                                          children: (0, l.jsxs)("span", {
                                              className: ec.BY,
                                              children: [
                                                  (0, l.jsx)(sT.NitroWheelIcon, {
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
                                o && (0, l.jsx)(sv.A, { type: sv.A.Types.STAFF_ONLY_DM }),
                            ],
                        }),
                        a.map((e) =>
                            (0, l.jsx)(
                                sZ,
                                { user: e.user, status: e.status, activities: e.activities, channel: n },
                                e.user.id,
                            ),
                        ),
                        a.length < c
                            ? (0, l.jsx)("div", {
                                  className: ec.Uf,
                                  children: (0, l.jsx)(l4.NE, {
                                      channel: n,
                                      text: z.intl.string(z.t.NB5DFD),
                                      icon: sN.GroupPlusIcon,
                                      variant: "secondary",
                                      fullWidth: !0,
                                      allowFrictionlessGDMUpsell: !d,
                                      entryPointType: l4.YW.MEMBER_LIST,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        }),
    });
}
var s0 = t(425887),
    s1 = t(120410),
    s2 = t(36537);
function s6() {
    return (0, l.jsx)("div", {
        className: s2.zt,
        children: (0, l.jsx)("header", {
            className: s1.wL,
            children: (0, l.jsxs)("div", {
                className: s1.TN,
                role: "status",
                children: [
                    (0, l.jsx)(_.E, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: z.intl.string(z.t.uixzLf),
                    }),
                    (0, l.jsx)("div", {
                        className: s1.zp,
                        children: (0, l.jsx)(g.y, {
                            type: g.y.Type.SPINNING_CIRCLE,
                            className: s1.u1,
                            itemClassName: s1.pu,
                        }),
                    }),
                ],
            }),
        }),
    });
}
var s3 = t(138298),
    s5 = t(940382),
    s9 = t(129095),
    s7 = t(718734),
    s8 = t(163328),
    s4 = t(425557),
    re = t(270003),
    rn = t(150934),
    rt = t(452027),
    ri = t(95477),
    rl = t(281595),
    rs = t(465532),
    rr = t(579872),
    ra = t(654006),
    ro = t(408018),
    rd = t(152678),
    rc = t(102077),
    ru = t(915089),
    rh = t(314307),
    rA = t(636922),
    rm = t(931664),
    rp = t(631576),
    rg = t(596344),
    rf = t(522602),
    rx = t(710272),
    rI = t(518960),
    rE = t(753738);
function rC(e, n) {
    return { type: e, message: n ?? null };
}
function rj(e, n) {
    return null == e || (0 === e.type && null != n.content && n.content.trim().length > 0) ? null : (e.message ?? null);
}
var ry = t(971389),
    rb = t(474078),
    r_ = t(620632),
    rT = t(152367),
    rN = t(408278),
    rv = t(147087),
    rS = t(55294),
    rR = t(143161),
    rL = t(909833);
let rO = tb.oU.THREAD_CREATION;
function rM(e) {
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
                      className: rR.kL,
                      children: [
                          (0, l.jsx)(ef.A, { channel: s, draftType: i3.C.FirstThreadMessage }),
                          (0, l.jsx)(rP, { parentChannelId: n }),
                          (0, l.jsx)(rD, { parentChannel: s, parentMessageId: t, location: i }),
                      ],
                  }),
              }),
          });
}
function rP(e) {
    let { parentChannelId: n } = e,
        t = s.useCallback(() => {
            let e = i3.A.getThreadSettings(n),
                t = i3.A.getDraft(n, i3.C.FirstThreadMessage).trim(),
                i = rf.A.getUploads(n, i3.C.FirstThreadMessage);
            (e?.name != null && e?.name !== "") || 0 !== t.length || 0 !== i.length
                ? rr.A.show({
                      title: z.intl.string(z.t["6kDZh1"]),
                      body: z.intl.string(z.t.NgS9jX),
                      confirmText: z.intl.string(z.t["7WGI4H"]),
                      confirmVariant: "critical-primary",
                      cancelText: z.intl.string(z.t["olcKd/"]),
                      onConfirm: () => {
                          (0, i0.bA)(n);
                      },
                  })
                : (0, i0.bA)(n);
        }, [n]);
    return (0, l.jsxs)(nz.Ay, {
        toolbar: (0, l.jsx)(nz.Ay.Icon, { icon: iC.XSmallIcon, tooltip: z.intl.string(z.t.cpT0Cq), onClick: t }),
        children: [
            (0, l.jsx)(nz.Ay.Icon, { icon: s8.ThreadIcon, disabled: !0, "aria-label": z.intl.string(z.t["7Xm5QI"]) }),
            (0, l.jsx)(nz.Ay.Title, { children: z.intl.string(z.t["4WNcpu"]) }),
        ],
    });
}
function rD(e) {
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
            let t = (0, A.bG)([i3.A], () => i3.A.getThreadSettings(e.id) ?? {}, [e.id]),
                [i, l] = s.useState(t),
                r = s.useCallback(
                    (t) => {
                        (l((e) => ({ ...e, ...t })), rs.A.changeThreadSettings(e.id, { ...t, parentMessageId: n }));
                    },
                    [e.id, n],
                );
            return { threadSettings: i, setThreadSettings: l, updateThreadSettings: r };
        })(t, i),
        { textAreaState: m, setTextAreaState: p } = (function (e, n) {
            let [t, i] = s.useState((0, ro.N3)());
            return (
                s.useEffect(() => {
                    function t(t) {
                        let l = i3.A.getDraft(e.id, i3.C.FirstThreadMessage);
                        ((0 === l.length || !0 === t) && i((0, ro.ur)(l)), n(i3.A.getThreadSettings(e.id) ?? {}));
                    }
                    return (
                        t(!0),
                        i3.A.addChangeListener(t),
                        () => {
                            i3.A.removeChangeListener(t);
                        }
                    );
                }, [e.id, n]),
                { textAreaState: t, setTextAreaState: i }
            );
        })(t, u),
        g = (0, ry.EN)(t),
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
                h = (0, rv.b)(),
                A = s.useCallback(async () => {
                    if (h) {
                        d(!0);
                        try {
                            let e = null;
                            if (null != t) {
                                let i = rg.A.getMessage(n.id, t);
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
                                        let n = await r_.Bo.post({
                                            url: eo.Rsh.AI_TITLE,
                                            body: { content: e },
                                            oldFormErrors: !0,
                                            rejectWithError: (0, r_.fT)(),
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
                                icon: rT.MagicWandIcon,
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
                            ? (0, l.jsx)(eN.m, {
                                  text: z.intl.string(z.t.ZF2oBs),
                                  children: (0, l.jsx)(rN.K, {
                                      icon: rT.MagicWandIcon,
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
                    textAreaState: r,
                    location: a,
                    enableAIFeatures: o,
                } = e,
                [d, c] = s.useState(null),
                [u, h] = s.useState(null),
                [A, m] = s.useState(!1),
                p = (0, rS.Ay)({
                    parentChannel: n,
                    parentMessageId: t,
                    threadSettings: i,
                    privateThreadMode: l,
                    location: a,
                    onThreadCreated: i0.GS,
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
                                (l = rm.A.getStickerPreview(n.id, rO.drafts.type)?.map((e) => e.id)),
                            (null == s || 0 === s.length) && (s = rf.A.getUploads(n.id, i3.C.FirstThreadMessage)));
                        let a = (i.name ?? "").trim(),
                            d = (o || null == t) && 0 === a.length,
                            u = "" === e && (null == l || 0 === l.length) && 0 === s.length;
                        if (
                            (c(d ? rC(0, z.intl.string(z.t.uXA573)) : null),
                            h(u ? rC(0, z.intl.string(z.t.kesTVT)) : null),
                            d || u)
                        )
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        let { valid: g } = await (0, rx.i)({
                            content: e,
                            hasStickers: null != l && l.length > 0,
                            hasAttachments: s.length > 0,
                            type: rO,
                            channel: null == t ? n : null,
                        });
                        if (!g) return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        try {
                            await p(e, l, s);
                        } catch (e) {
                            if (e.body?.code === eo.t02.AUTOMOD_TITLE_BLOCKED) {
                                var f;
                                c(((f = e.body), rC(1, (0, rE.cw)(f, n?.id))));
                            } else
                                e.body?.code === eo.t02.INVALID_FORM_BODY &&
                                    e.body?.errors?.name != null &&
                                    c(rC(2, z.intl.string(z.t.uXA573)));
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        }
                        return ((0, rp.x5)(n.id, rO.drafts.type), m(!1), { shouldClear: !0, shouldRefocus: !1 });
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
        b = (0, ry.Iy)(c, g) ? s4.ThreadLockIcon : s8.ThreadIcon;
    return (0, l.jsx)("div", {
        className: rR.TE,
        onMouseDown: d,
        onFocus: d,
        children: (0, l.jsx)("div", {
            className: a()(rR.Og, `group-spacing-${o}`),
            children: (0, l.jsxs)("form", {
                onSubmit: (e) => {
                    (e.preventDefault(), j());
                },
                className: rR.Zd,
                children: [
                    (0, l.jsx)(is.Ip, {
                        className: rR.XG,
                        fade: !0,
                        children: (0, l.jsxs)("div", {
                            className: rR.bv,
                            children: [
                                (0, l.jsxs)(rh.Ay, {
                                    channelId: "create-thread-null",
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: a()(rL.P0, rR.P0),
                                            children: (0, l.jsx)(b, { className: rL.Kk }),
                                        }),
                                        (0, l.jsxs)(re.n, {
                                            children: [
                                                (0, l.jsx)(rk, {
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
                                                (0, l.jsx)(rw, {
                                                    startedFromMessage: null != i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    privateThreadMode: g,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(rG, { parentChannel: t, parentMessageId: i }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: rR.Eh,
                        children: [
                            (0, l.jsx)(rU, {
                                parentChannel: t,
                                textAreaState: m,
                                setTextAreaState: p,
                                submit: j,
                                error: C,
                            }),
                            (0, l.jsx)(ra.Ay, {
                                channel: t,
                                isThreadCreation: !0,
                                className: rR.RL,
                                isInTextChannel: !0,
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function rw(e) {
    let { startedFromMessage: n, threadSettings: t, updateThreadSettings: i, privateThreadMode: s } = e,
        r = (0, ry.Iy)(t, s),
        a = (0, l.jsx)(rn.S, {
            disabled: s === ry.jk.PrivateOnly,
            checked: r,
            onChange: (e) => i({ isPrivate: e }),
            label: z.intl.string(z.t.TRPp3g),
        });
    return n || s === ry.jk.Disabled
        ? null
        : (0, l.jsx)(rt.D, {
              label: z.intl.string(z.t.F1zyvU),
              helperText: r ? z.intl.string(z.t.EWXycz) : void 0,
              children: a,
          });
}
function rk(e) {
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
        h = rj(r, { content: u }),
        A = (0, ry.l1)(n, t),
        m = null != t && !d,
        p = (0, ru.GV)(),
        g = d ? z.intl.string(z.t["Nb2/RE"]) : "" !== A ? A : z.intl.string(z.t["Nb2/RE"]);
    return (0, l.jsx)(ri.k, {
        label: z.intl.string(m ? z.t.JPvIiL : z.t.j3XWjD),
        trailing: c(a),
        value: u,
        id: p,
        placeholder: g,
        maxLength: 100,
        onChange: function (e) {
            (s({ name: (0, rb.A)(e, !1) }), "" !== e ? L.A.startTyping(n.id) : L.A.stopTyping(n.id));
        },
        onBlur: function () {
            let e = (0, rb.A)(u, !0);
            e !== u && s({ name: e });
        },
        error: h,
        disabled: a || o,
    });
}
function rU(e) {
    let { parentChannel: n, textAreaState: t, setTextAreaState: i, submit: r, error: o } = e,
        [d, c] = s.useState(!0),
        u = s.useRef(null),
        h = s.useCallback((e) => {
            (c(!0), e?.wasEnterPressed && (e?.event?.preventDefault(), u.current?.submit()));
        }, []),
        m = s.useCallback(() => c(!1), []),
        p = s.useCallback(
            (e, t, l) => {
                (rs.A.saveDraft(n.id, t, i3.C.FirstThreadMessage),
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
    let f = (0, A.bG)([su.A], () => su.A.can(eo.xBc.ATTACH_FILES, n)),
        x = rj(o, { content: t.textValue });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(rc.A, { channelId: n.id, type: rO, canAttachFiles: f }),
            (0, l.jsx)("div", { className: rR.xN, children: (0, l.jsx)(rl.U, { error: x }) }),
            (0, l.jsx)(rd.Ay, {
                type: rO,
                channel: n,
                placeholder: z.intl.string(z.t.taZfIC),
                textValue: t.textValue,
                richValue: t.richValue,
                focused: d,
                className: a()(rR.gM, rR.Yy),
                innerClassName: a()(rR.SL, { [rR.cr]: null != x }),
                onFocus: h,
                onBlur: m,
                onChange: p,
                onSubmit: g,
                promptToUpload: rI.R,
                setEditorRef: (e) => {
                    u.current = e;
                },
            }),
        ],
    });
}
function rG(e) {
    let { parentChannel: n, parentMessageId: t } = e,
        i = (0, A.bG)([rg.A], () => (null == t ? null : rg.A.getMessage(n.id, t))),
        s = tc.hH.useSetting();
    return null != i
        ? (0, l.jsx)(rA.A, {
              className: rR.IL,
              message: i,
              channel: n,
              compact: s,
              renderThreadAccessory: !1,
              trackAnnouncementViews: !0,
          })
        : null;
}
var rF = t(494208),
    rH = t(40389),
    rV = t(56562),
    rB = t(438653);
function rW(e) {
    let { channel: n, additionalItems: t, copyLinkItem: i } = e,
        [r, a] = s.useState(!1),
        o = s.useRef(null);
    function d() {
        a((e) => !e);
    }
    let c = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(n4.Y, {
        targetElementRef: o,
        shouldShow: r,
        animation: n4.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => a(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(rY, { ...e, channel: n, additionalItems: t, copyLinkItem: i });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nz.Ay.Icon, {
                ...e,
                ref: o,
                onClick: d,
                tooltip: t ? null : c,
                icon: tt.MoreHorizontalIcon,
                "aria-label": c,
                selected: t,
            });
        },
    });
}
function rY(e) {
    let { channel: n, closePopout: t, onSelect: i, additionalItems: s, copyLinkItem: r } = e,
        a = (function (e) {
            let {
                    copyLinkItem: n,
                    includeCopyLink: t = !0,
                    includeLeave: i = !0,
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                s = (0, iy.A)(e),
                r = (0, iv.A)(e),
                a = (0, iO.A)(e.id),
                o = (0, iL.A)(e),
                d = (0, iw.A)({ id: e.id, label: z.intl.string(z.t.DQ797g) }),
                c = (0, ib.A)(e),
                h = (0, i_.A)(e),
                m = (0, iT.A)(e, "Toolbar Overflow"),
                p = (0, iN.A)(e, "Toolbar Overflow"),
                g = (0, iS.A)(e),
                f = (0, rH.A)(e),
                x = (0, iD.A)(e),
                I = (0, iR.A)(e),
                E = e.isThread()
                    ? (0, l.jsx)(n2.Dr, {
                          id: "jump-to-top",
                          label: z.intl.string(z.t.nFP4oa),
                          action: function () {
                              nd.A.jumpToMessage({ channelId: e.id, messageId: "0", jumpType: rV.vx.INSTANT });
                          },
                      })
                    : null,
                C = (0, rB.z)(e),
                j = (0, rB.C)(e),
                y = tc.SY.useSetting(),
                b = (0, A.bG)([l6.A], () => !u().isEmpty(l6.A.getVoiceStatesForChannel(e.id))),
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
                                          (0, i0.JA)(e);
                                      },
                                  }),
                            I,
                        ],
                    },
                    "thread-navigation",
                ),
                (0, l.jsx)(n2.rX, { children: C }, "thread-favorites"),
                (0, l.jsxs)(n2.rX, { children: [x, s, r, h] }, "thread-management"),
                (0, l.jsxs)(n2.rX, { children: [i && p, j] }, "thread-leave"),
                (0, l.jsxs)(n2.rX, { children: [t && (n ?? c), d] }, "thread-links"),
            ];
        })(n, { copyLinkItem: r });
    return (0, l.jsxs)(te.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: t,
        "aria-label": z.intl.string(z.t["1NBjqb"]),
        onSelect: i,
        children: [s ?? null, a],
    });
}
var rz = t(332456),
    rX = t(889812),
    rq = t(973854),
    r$ = t(62502);
function rK(e) {
    var n;
    let i,
        { channelId: r, baseChannelId: a, channelViewSource: o = "Split View" } = e,
        d = (0, A.bG)([ek.A], () => ek.A.getChannel(r)),
        c = (0, A.bG)([t0.A], () => t0.A.getGuild(d?.getGuildId())),
        h = (0, iA.Ay)(d),
        m = (0, ig.Uf)(d);
    ((n = d),
        (i = (0, A.bG)([l6.A], () => null != n && !u().isEmpty(l6.A.getVoiceStatesForChannel(n.id)))),
        s.useEffect(() => {
            i &&
                null != n &&
                (eq.h.dispatch({ type: "SIDEBAR_CLOSE", baseChannelId: n.parent_id }),
                (0, ik.N9)(n, { source: iQ.H9.VOICE_AUTO_OPEN }));
        }, [i, n]));
    let p = s.useRef(!1);
    if (
        (s.useEffect(() => {
            if (null == d || p.current) return;
            p.current = !0;
            let e = (0, rz.C)(ek.A.getChannel(d.id), !0);
            ((0, eR.zV)(eo.HAw.CHANNEL_OPENED, { ...e, ...(0, rX.q)(d.id), channel_view: o }),
                (0, rq.A)({ channelId: d.id }));
        }, [d, o]),
        null == d || null == c)
    )
        return null;
    if (null != m) return (0, l.jsx)(ix.A, { guild: c, channelId: m });
    let g = (0, l.jsx)(i6, { channel: d, baseChannelId: a });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: d, draftType: i3.C.ChannelMessage }),
            (0, l.jsx)(nz.Ay, {
                toolbar: g,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, ip.zF)({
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
                        null != d && (0, ik.iN)(d.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: r$.T,
                children: (0, l.jsx)(im.A, { channel: d, guild: c, chatInputType: tb.oU.SIDEBAR }, r),
            }),
        ],
    });
}
var rZ = t(210714),
    rQ = t(51906),
    rJ = t(707554),
    r0 = t(140735),
    r1 = t(590180),
    r2 = t(287727),
    r6 = t(562153),
    r3 = t(215530),
    r5 = t(365958),
    r9 = t(736653),
    r7 = t(311016),
    r8 = t(971217),
    r4 = t(713517),
    ae = t(397562),
    an = t(183555),
    at = t(718019),
    ai = t(522411),
    al = t(915614),
    as = t(743987),
    ar = t(900179),
    aa = t(946356),
    ao = t(465829),
    ad = t(603131),
    ac = t(587168),
    au = t(442228),
    ah = t(827428);
function aA(e) {
    let { context: n, analyticsLocations: t, handleOpenProfile: i } = e;
    return (0, l.jsx)("div", {
        className: ah.l,
        children: (0, l.jsx)(f.$, {
            variant: "secondary",
            size: "md",
            fullWidth: !0,
            text: z.intl.string(z.t["+Xp3hq"]),
            onClick: function () {
                (i(), (0, sm.Wn)({ action: "PRESS_VIEW_PROFILE", analyticsLocations: t, ...n }));
            },
        }),
    });
}
var am = t(518477),
    ap = t(996988),
    ag = t(207634),
    af = t(561419),
    ax = t(396095);
function aI(e) {
    let { user: n, channel: t } = e,
        i = __OVERLAY__ || !(0, r7.A)(n.id),
        r = (0, sp.Ay)(n.id),
        o = (0, r9.Ay)(),
        d = s.useRef(Date.now()),
        { analyticsLocations: c } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        u = (0, an.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, ae.A)(c, r, am.R7.SIDEBAR);
    let h = s.useRef(null),
        { isHoveringOrFocusing: A, isHovering: m } = (0, r4.A)(h);
    function p() {
        (0, td.openUserProfileModal)({ sourceAnalyticsLocations: c, hideRestrictedProfile: !0, ...u });
    }
    return (0, l.jsx)(P.f5, {
        value: c,
        children: (0, l.jsx)(an.of, {
            value: u,
            openedAt: d.current,
            fetchStartedAt: r?.fetchStartedAt,
            fetchEndedAt: r?.fetchEndedAt,
            isLoaded: r?.isLoaded,
            children: (0, l.jsxs)(aa.A, {
                ref: h,
                user: n,
                displayProfile: r,
                themeType: ap.d.SIDEBAR,
                themeOverride: o,
                className: a()(af.BK, "user-profile-sidebar-redesign"),
                children: [
                    (0, l.jsxs)(is.d_, {
                        className: af.BE,
                        children: [
                            (0, l.jsx)(ac.A, { children: (0, l.jsx)(ad.C, { user: n }) }),
                            (0, l.jsxs)("div", {
                                className: af.wx,
                                children: [
                                    (0, l.jsx)(al.A, {
                                        user: n,
                                        displayProfile: r,
                                        themeType: ap.d.SIDEBAR,
                                        specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                        animateOnHoverOrFocusOnly: !A,
                                    }),
                                    (0, l.jsx)(at.A, {
                                        user: n,
                                        displayProfile: r,
                                        channelId: t.id,
                                        avatarSize: ag.T[ap.d.SIDEBAR].avatarSize,
                                        onOpenProfile: i ? void 0 : p,
                                    }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: ax.rf,
                                children: [
                                    (0, l.jsx)(ao.Ay, {
                                        user: n,
                                        guildId: t.guild_id,
                                        displayName: r6.Ay.getName(null, t.id, n),
                                        onClickName: i ? void 0 : p,
                                        pronouns: r?.pronouns,
                                        trailing: (0, l.jsx)(ai.A, { displayProfile: r, themeType: ap.d.SIDEBAR }),
                                    }),
                                    (0, l.jsx)(au.A, {
                                        userId: n.id,
                                        userBio: r?.bio,
                                        isHoveringOrFocusing: A,
                                        animateOnHoverOrFocusOnly: !0,
                                        hideRestrictedProfile: !0,
                                    }),
                                    (0, l.jsx)(ar.A, {
                                        heading: z.intl.string(z.t["A//N4k"]),
                                        headingColor: "text-strong",
                                        children: (0, l.jsx)(as.A, { userId: n.id }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    !i && (0, l.jsx)(aA, { handleOpenProfile: p, analyticsLocations: c, context: u }),
                    r?.profileEffect != null && (0, l.jsx)(r8.A, { skuId: r?.profileEffect?.skuId, isHovering: m }),
                ],
            }),
        }),
    });
}
var aE = t(331322),
    aC = t(249790),
    aj = t(254828),
    ay = t(783123),
    ab = t(966430);
function a_(e) {
    let { user: n, channel: t, onHide: i } = e,
        r = (0, sp.Ay)(n.id),
        a = (0, r9.Ay)(),
        o = (0, A.bG)([l2.A], () => l2.A.isBlocked(n.id)),
        { analyticsLocations: d } = (0, P.Ay)(o ? M.A.BLOCKED_PROFILE_PANEL : M.A.IGNORED_PROFILE_PANEL),
        c = (0, an.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, ae.A)(d, r, am.R7.SIDEBAR);
    let u = s.useRef(null);
    return (0, l.jsx)(P.f5, {
        value: d,
        children: (0, l.jsx)(an.of, {
            value: c,
            fetchStartedAt: r?.fetchStartedAt,
            fetchEndedAt: r?.fetchEndedAt,
            isLoaded: r?.isLoaded,
            children: (0, l.jsx)(aa.A, {
                ref: u,
                user: n,
                displayProfile: r,
                themeType: ap.d.SIDEBAR,
                themeOverride: a,
                className: "user-profile-sidebar-redesign",
                children: (0, l.jsx)(is.d_, {
                    children: (0, l.jsxs)("div", {
                        className: ab.kL,
                        children: [
                            (0, l.jsx)("img", {
                                alt: "",
                                src: "/assets/5682f76b7c3741bd.svg",
                                className: ab.VH,
                                "aria-hidden": !0,
                            }),
                            (0, l.jsxs)("div", {
                                className: ab.rf,
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: ab.N1,
                                        children: [
                                            (0, l.jsx)(aC.A, { user: n }),
                                            (0, l.jsx)(R.D, {
                                                variant: "heading-lg/semibold",
                                                children: z.intl.string(z.t.b33pLD),
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                children: z.intl.format(o ? z.t["8F+WNz"] : z.t["/cZp5s"], {
                                                    username: r6.Ay.getName(t.guild_id, t.id, n),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(aE.B, {
                                        align: "center",
                                        children: [
                                            (0, l.jsx)(ay.A, {
                                                isBlocked: o,
                                                onClick: () => {
                                                    (i(),
                                                        (0, sm.Wn)({
                                                            action: o ? "VIEW_BLOCKED_PROFILE" : "VIEW_IGNORED_PROFILE",
                                                            analyticsLocations: d,
                                                            ...c,
                                                        }));
                                                },
                                            }),
                                            (0, l.jsx)(aj.A, {
                                                userId: n.id,
                                                onClick: () => {
                                                    (i(),
                                                        (0, sm.Wn)({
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
var aT = t(156150),
    aN = t(717421),
    av = t(31956),
    aS = t(744808),
    aR = t(679492),
    aL = t(439053),
    aO = t(312381),
    aM = t(200035),
    aP = t(193738),
    aD = t(706482),
    aw = t(804329),
    ak = t(695366),
    aU = t(922590),
    aG = t(821269),
    aF = t(263775),
    aH = t(326084),
    aV = t(834708),
    aB = t(945810);
let aW = (0, aB.mj)({
    name: "2026-10-contextual-referrals-user-dm-sidebar",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var aY = t(158390),
    az = t(906573);
let aX = new aY.A(30 * sO.A.Millis.SECOND, 5 * sO.A.Millis.MINUTE, !0),
    aq = 0;
var a$ = t(504492);
function aK(e) {
    let { targetUserId: n } = e,
        { isInTreatment: t } = {
            isInTreatment: aW.useConfig({ location: "ContextualReferralUserDMSidebarEmbed" }).showEmbed,
        },
        i = (0, A.bG)([ee.default], () => ee.default.getUser(n) ?? null, [n]),
        r = (0, aV.d)(i),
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
            } = (0, A.cf)([az.A], () => {
                let n = Number(az.A.getVersion());
                return {
                    isDismissed: null != e && az.A.isDismissedFor(e),
                    hasFetched: az.A.hasFetched(),
                    version: Number.isFinite(n) ? n : 0,
                };
            });
            return (
                s.useEffect(() => {
                    null != e &&
                        (async function () {
                            if (az.A.shouldFetch() && !(Date.now() < aq)) {
                                eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_START" });
                                try {
                                    let e = await r_.Bo.get({
                                        url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                        oldFormErrors: !0,
                                        rejectWithError: !0,
                                    });
                                    (aX.succeed(),
                                        (aq = 0),
                                        eq.h.dispatch({
                                            type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_SUCCESS",
                                            version: String(e.body?.version ?? "0"),
                                            targetIds: Array.isArray(e.body?.target_ids)
                                                ? e.body.target_ids.map((e) => String(e))
                                                : [],
                                        }));
                                } catch {
                                    ((aq = Date.now() + aX.fail()),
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
                            (az.A.isDismissedFor(e) ||
                                (eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISS", targetId: e }),
                                r_.Bo.post({
                                    url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                    body: { target_id: e },
                                    oldFormErrors: !0,
                                    rejectWithError: !1,
                                }).catch(() => {})));
                    }, [e]),
                }
            );
        })(a ? n : null);
    return a && d && !o && null != i ? (0, l.jsx)(aZ, { targetUser: i, version: c, onDismiss: u }) : null;
}
function aZ(e) {
    let { targetUser: n, version: i, onDismiss: r } = e,
        a = (0, sP.A)([n.id]),
        [o, d] = (0, aF.RF)(a ? m.M.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED : null, i + 1, l5.m.SIDEBAR, !0),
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
                                (0, aH.xm)([n.id]),
                            ]),
                            s = i.get(n.id) ?? aH.o.FAIL;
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
    return (0, l.jsx)(sW, {
        className: a$.K,
        analyticsLocation: M.A.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR,
        markAsDismissed: c,
        title: z.intl.string(z.t.KXbhzo),
        body: z.intl.formatToPlainString(z.t.tJvaQ8, { recipientName: h }),
        ctaText: z.intl.string(z.t.JSSBzo),
        onPrimaryAction: u,
    });
}
var aQ = t(433380),
    aJ = t(673843),
    a0 = t(634110),
    a1 = t(351906),
    a2 = t(851767),
    a6 = t(987112),
    a3 = t(559506),
    a5 = t(361311),
    a9 = t(477534),
    a7 = t(791556),
    a8 = t(501193),
    a4 = t(383448),
    oe = t(646986),
    on = t(494213),
    ot = t(243166),
    oi = t(828150),
    ol = t(805251),
    os = t(123292),
    or = t(698253),
    oa = t(174947),
    oo = t(840411);
let od = (0, aB.mj)({
    name: "2026-07-smag-dm-sidebar-nitro-recommendation",
    kind: "user",
    defaultConfig: { isEnabled: !1 },
    variations: { 0: { isEnabled: !1 }, 1: { isEnabled: !0 } },
});
var oc = t(387325),
    ou = t(416415),
    oh = t(88940),
    oA = t(394300),
    om = t(575593),
    op = t(329921),
    og = t(44120),
    of = t(778705),
    ox = t(317560),
    oI = t(306984),
    oE = t(661492),
    oC = t(146423),
    oj = t(662349),
    oy = t(802290),
    ob = t(479026),
    o_ = t(636374),
    oT = t(699976),
    oN = t(682901),
    ov = t(733484),
    oS = t(880465);
function oR(e) {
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
        { trackUserProfileWishlistAction: x } = (0, an.NJ)(),
        I = s.useId(),
        E = (0, oh.A)(f),
        C = oT.y.SIZE_78,
        j = oT.Z[C],
        y = s.useCallback(() => {
            (m?.(),
                x({
                    action: am.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: r,
                    productLines: new Set([t.productLine]),
                }),
                h());
        }, [t, r, h, m, x]),
        b = s.useCallback(() => {
            (m?.(),
                x({
                    action: am.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: r,
                    productLines: new Set([t.productLine]),
                }),
                A());
        }, [A, m, t.id, r, t.productLine, x]),
        {
            onBodyClick: _,
            onOverlayClick: T,
            showOverlayButton: N,
            routesToGift: v,
            label: S,
            icon: R,
        } = (0, o_.P)({ wishlistOwner: i, isOwned: !1, shortText: !0, onDetailsClick: y, onPurchaseClick: b }),
        [L, O] = s.useState(!1);
    return (0, l.jsx)("div", {
        className: ov.kL,
        children: (0, l.jsxs)(oC.A, {
            disableHoverOrFocus: !0,
            disableRiveHover: u,
            sku: t,
            user: i,
            spec: j,
            cardStyle: a()(ov.Nr, o),
            skuPreviewStyle: a()(ov.ho, d),
            skuAssetClassName: L ? c : void 0,
            onClick: _,
            "aria-label":
                ((n = v ? (0, oE.T)(t) : z.intl.formatToPlainString(z.t.ZBB4Ty, { productName: (0, oE.T)(t) })),
                !0 === g ? z.intl.formatToPlainString(z.t.s9RZ1r, { label: n }) : n),
            "aria-describedby": null != E ? I : void 0,
            topLeftContent: null != E ? (0, l.jsx)(oy.A, { id: I, countdown: E, variant: "sidebar" }) : void 0,
            onHoverOrFocusChange: O,
            children: [
                !0 === g && (0, l.jsx)(op.N, { className: ov.Pf }),
                N &&
                    (0, l.jsx)(oj.A, {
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
function oL(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...r } = e,
        { analyticsLocations: a } = (0, P.Ay)(
            ...(i ?? []),
            M.A.SLAYER_STOREFRONT_BREADCRUMB_WISHLIST_ITEM_CARD_GIFT_BUTTON,
        ),
        o = s.useCallback(() => {
            (0, oI.a)(
                n,
                { isGift: !0, giftRecipient: t, giftingOrigin: oN.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: a },
            );
        }, [n, t, a]),
        d = s.useCallback(() => {
            (0, ox.R)({
                skuId: n.id,
                applicationId: n.applicationId,
                isStorefront: !1,
                giftRecipient: t,
                giftingOrigin: oN.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [n.id, n.applicationId, t, a]);
    return (0, l.jsx)(oR, {
        sku: n,
        analyticsLocations: a,
        wishlistOwner: t,
        onDetailsClick: d,
        onPurchaseClick: o,
        ...r,
    });
}
function oO(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...r } = e,
        o = s.useCallback(() => {
            (0, og.A)({
                skuId: n.id,
                isGift: !0,
                giftingOrigin: oN.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: i ?? [],
                giftRecipient: t,
            });
        }, [n.id, t, i]),
        d = (0, ob.e)({ sku: n, giftRecipient: t, giftingOrigin: oN.vQ.USER_PROFILE_WISHLIST, analyticsLocations: i }),
        c = s.useMemo(
            () =>
                a()(ov.ML, {
                    [ov.M]: n?.tenantMetadata?.collectibles?.type === om.R.AVATAR_DECORATION,
                    [ov.Hm]: n?.tenantMetadata?.collectibles?.type === om.R.PROFILE_EFFECT,
                    [ov.hH]: n?.tenantMetadata?.collectibles?.type === om.R.PROFILE_FRAME,
                    [ov.qF]: n?.tenantMetadata?.collectibles?.type === om.R.NAMEPLATE,
                    [ov.l2]: n?.tenantMetadata?.collectibles?.type === om.R.BUNDLE,
                }),
            [n?.tenantMetadata?.collectibles?.type],
        );
    return (0, l.jsx)(oR, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        onDetailsClick: d,
        onPurchaseClick: o,
        skuPreviewStyle: c,
        ...r,
    });
}
function oM(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, source: r, style: o, ...d } = e,
        c = s.useCallback(() => {
            let e = n.id;
            (0, of.A)({
                isGift: !0,
                giftRecipient: t,
                giftingOrigin: oN.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: e,
                analyticsLocations: i ?? [],
            });
        }, [n.id, t, i]),
        u = r === a0.uS.POPULAR,
        h = z.intl.string(z.t.HbJ7eD);
    return (0, l.jsx)(oR, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        source: r,
        onDetailsClick: c,
        onPurchaseClick: c,
        skuPreviewStyle: a()(oS.MO, { [ov.F5]: u }),
        style: o,
        disableRiveHover: !0,
        renderChildren: (e) =>
            u
                ? (0, l.jsx)("div", {
                      className: a()(ov.fi, { [ov.sp]: e }),
                      children: (0, l.jsx)(_.E, {
                          className: a()(ov.p7, { [ov.SW]: h.length >= 10, [ov.ot]: h.length >= 12 }),
                          variant: "body-xs/semibold",
                          lineClamp: 1,
                          children: h,
                      }),
                  })
                : null,
        ...d,
    });
}
function oP(e) {
    let { sku: n, ...t } = e;
    switch (n.productLine) {
        case eo.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, l.jsx)(oL, { sku: n, ...t });
        case eo.EZt.COLLECTIBLES:
            return (0, l.jsx)(oO, { sku: n, ...t });
        case eo.EZt.PREMIUM:
            return (0, l.jsx)(oM, { sku: n, ...t });
        default:
            return null;
    }
}
var oD = t(927578),
    ow = t(695904),
    ok = t(573238),
    oU = t(342442),
    oG = t(658946),
    oF = t(419731),
    oH = t(535089),
    oV = t(815637);
function oB(e) {
    let { unownedWishlistItems: n, profileOwner: t, onClick: i, wishlistId: r, isNitroRecEnabled: a } = e,
        { analyticsLocations: o } = (0, P.Ay)(),
        { labelsEnabled: d, reorderEnabled: c } = (0, oc.Zf)("UserProfileSidebarWishlistBreadcrumb"),
        u = ee.default.getCurrentUser(),
        { trackUserProfileAction: h, trackUserProfileWishlistAction: m } = (0, an.NJ)(),
        p = (0, s.useId)(),
        { hasNewWishlistItems: g, newWishlistItemCount: f, shouldLogExposure: x } = (0, ok.A)(t),
        I = (0, s.useCallback)(() => {
            h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: am.RP.WISHLIST });
        }, [h]),
        { isItemNew: E, onItemPress: C } = (function (e, n) {
            let t = (0, ow.bq)(),
                i = (0, A.bG)(
                    [a2.A],
                    () => {
                        let n = a2.A.getProfileReadState(e);
                        return null == n ? void 0 : (n[oU.o.WISHLIST] ?? null);
                    },
                    [e],
                ),
                [l, r] = s.useState(void 0);
            null == t || void 0 !== l || (t.enabled && void 0 === i) || r(t.enabled ? i : null);
            let [a, o] = s.useState(() => new Set()),
                d = s.useCallback(
                    (e) => t?.enabled === !0 && !a.has(e.skuId) && (0, oF.f3)(e.addedAt, l),
                    [t?.enabled, a, l],
                ),
                c = s.useCallback(
                    (i) => {
                        null != t && (o((e) => new Set(e).add(i.skuId)), d(i) && n(), (0, oG.UR)(e));
                    },
                    [t, e, d, n],
                );
            return { isItemNew: d, onItemPress: c };
        })(t.id, I),
        j = (0, s.useCallback)(() => {
            (g && h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: am.RP.WISHLIST }), i());
        }, [g, i, h]),
        y = (0, s.useMemo)(() => n ?? [], [n]),
        b = null != u && u.id !== t.id,
        _ = (0, ou.Ay)(y, b),
        T = c && b ? _ : y,
        N = b && (0, ou.Oh)(y, _, 3),
        v = (0, s.useCallback)(
            (e) => {
                let { wishlistId: n, action: t, productLines: i } = e;
                null != n && m({ wishlistId: n, action: t, productLines: i });
            },
            [m],
        ),
        S = (0, s.useMemo)(() => {
            let e = T.slice(0, 3).map((e) => ({ item: e, source: a0.uS.WISHLIST }));
            if (a && e.length < 3) {
                let n = T.some((e) => oD.Ay.isPremiumSku(e.skuId));
                if (!oD.Ay.isPremiumAtLeast(t.premiumType, oN.PremiumTypes.TIER_2) && !n) {
                    let n = oA.A.fromSKU((0, oo.rI)());
                    null != n && e.push({ item: n, source: a0.uS.POPULAR });
                }
            }
            return e;
        }, [T, a, t.premiumType]),
        L = (0, s.useMemo)(
            () =>
                y
                    .slice(0, 3)
                    .filter(oa.xZ)
                    .map((e) => e.shopUnpublishedAt),
            [y],
        ),
        O = (0, oh.N)(L),
        M = (0, s.useMemo)(
            () =>
                new Set(
                    S.map((e) => {
                        let { item: n } = e;
                        return n.skuProductLine;
                    }),
                ),
            [S],
        ),
        D = (0, oH.A)({ wishlistId: r ?? null, onAction: v, productLines: M }),
        w = (0, s.useMemo)(
            () =>
                S.map((e, n) => {
                    let { item: i, source: s } = e;
                    return null == i.sku
                        ? null
                        : (0, l.jsx)(
                              oP,
                              {
                                  sku: i.sku,
                                  index: n,
                                  wishlistOwner: t,
                                  wishlistId: r,
                                  analyticsLocations: o,
                                  onViewWishlist: j,
                                  source: s,
                                  onItemClick: s === a0.uS.WISHLIST ? () => C(i) : void 0,
                                  isNew: s === a0.uS.WISHLIST && E(i),
                                  shopUnpublishedAt: d && s === a0.uS.WISHLIST ? i.shopUnpublishedAt : void 0,
                              },
                              i.skuId,
                          );
                }).filter(sq.Vq),
            [o, j, t, S, r, E, C, d],
        ),
        k = g && w.length > 0,
        U = (0, s.useRef)(!1);
    (0, s.useEffect)(() => {
        k && !U.current && ((U.current = !0), h({ action: "VIEW_NEW_CONTENT_SIDEBAR" }));
    }, [k, h]);
    let G = N ? (0, l.jsx)(oc.m4, { location: "UserProfileSidebarWishlistReorderOpportunity" }) : null;
    return 0 === w.length
        ? G
        : (0, l.jsxs)("section", {
              "aria-labelledby": p,
              children: [
                  O && (0, l.jsx)(oc.m4, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                  G,
                  (0, l.jsxs)(aa.A.Overlay, {
                      ref: D,
                      className: oV.kL,
                      children: [
                          x && (0, l.jsx)(ow.kM, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                          (0, l.jsxs)("div", {
                              className: oV.wx,
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: oV.qd,
                                      children: [
                                          (0, l.jsx)(R.D, {
                                              variant: "body-sm/medium",
                                              id: p,
                                              children: z.intl.string(z.t["7lZ31J"]),
                                          }),
                                          g &&
                                              (0, l.jsx)(ol.E, {
                                                  type: { text: z.intl.formatToPlainString(z.t.akCCqu, { count: f }) },
                                                  variant: "primary",
                                              }),
                                      ],
                                  }),
                                  (T.length > 3 || g) &&
                                      (0, l.jsx)(os.Q, {
                                          variant: "secondary",
                                          textVariant: "body-xs/normal",
                                          onClick: j,
                                          text: z.intl.string(z.t.y6PSA3),
                                      }),
                              ],
                          }),
                          (0, l.jsx)(rJ.F, { children: (0, l.jsx)("div", { className: oV.vY, children: w }) }),
                      ],
                  }),
              ],
          });
}
function oW(e) {
    let { isLoading: n, unownedWishlistItems: t, canSeeWishlist: i = !1, ...s } = e,
        r = od.useConfig({ location: "UserProfileSidebarWishlistBreadcrumb" }).isEnabled && i;
    if (n || s.profileOwner.bot || ((null == t || 0 === t.length) && !r)) return null;
    let a = ee.default.getCurrentUser()?.id,
        o = null != a && a !== s.profileOwner.id;
    return (0, l.jsx)(or.P, {
        isGifting: o,
        children: (0, l.jsx)(oB, { ...s, unownedWishlistItems: t, isNitroRecEnabled: r }, s.profileOwner.id),
    });
}
function oY(e) {
    let { user: n, currentUser: t, displayProfile: i, channel: r, isHoveringOrFocusing: a, onOpenProfile: o } = e,
        { relationshipType: d, originApplicationId: c } = (0, A.cf)([l2.A], () => ({
            relationshipType: l2.A.getRelationshipType(n.id),
            originApplicationId: l2.A.getOriginApplicationId(n.id),
        })),
        u = (0, aU.fi)(n.id),
        h = (0, aG.q)({ userId: n.id }),
        m = (0, A.bG)([a1.A], () => a1.A.hidePersonalInformation),
        p = (0, A.bG)([a2.A], () => a2.A.getUserProfile(n.id)?.application),
        g = i?.widgets != null && i.widgets.length > 0,
        { defaultWishlistId: f } = (0, A.cf)([a2.A], () => ({ defaultWishlistId: a2.A.getFirstWishlistId(n.id) })),
        { wishlist: x, isFetching: I } = (0, a0.fw)({ wishlistId: f, userId: n.id });
    (0, aJ.A)(x);
    let E = s.useMemo(() => x?.items.filter((e) => !e.isOwned) ?? null, [x]);
    return (0, l.jsxs)("div", {
        className: ax.rf,
        children: [
            (0, l.jsx)(a3.A, { userId: n.id }),
            (0, l.jsxs)("div", {
                className: ax.pq,
                children: [
                    (0, l.jsx)(ao.Ay, {
                        user: n,
                        guildId: r.guild_id,
                        displayName: r6.Ay.getName(null, r.id, n),
                        onClickName: o,
                        displayNameTrailing: m
                            ? null
                            : (0, l.jsx)(ot.A, { userId: n.id, isVisible: a, onOpenProfile: o }),
                        pronouns: i?.pronouns,
                        trailing: (0, l.jsx)(ai.A, { displayProfile: i, themeType: ap.d.SIDEBAR }),
                    }),
                    (0, l.jsx)(a7.A, { user: n, onOpenProfile: (e) => o?.({ tabSection: e }) }),
                ],
            }),
            d === eo.eA$.PENDING_INCOMING &&
                (0, l.jsx)(aa.A.Overlay, {
                    children: (0, l.jsx)(a9.A, { user: n, channelId: r.id, applicationId: c }),
                }),
            u.map((e) =>
                (0, l.jsx)(
                    aa.A.Overlay,
                    {
                        children: (0, l.jsx)(a9.A, {
                            user: n,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: r.id,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, l.jsx)(a4.A, { user: n }),
            i?.private &&
                (0, l.jsx)(aa.A.Overlay, { children: (0, l.jsx)(a8.A, { username: r6.Ay.getName(null, r.id, n) }) }),
            n.isProvisional &&
                (0, l.jsx)(aa.A.Overlay, {
                    className: ax.Lw,
                    children: (0, l.jsx)(ar.A, {
                        heading: z.intl.string(z.t.Iyka0U),
                        headingIcon: ak.CircleErrorIcon,
                        headingColor: "text-strong",
                        children: (0, l.jsx)(aQ.T, { userId: n.id }),
                    }),
                }),
            (0, l.jsx)(au.A, {
                userId: n.id,
                userBio: i?.bio,
                hidePersonalInformation: m,
                isHoveringOrFocusing: a,
                animateOnHoverOrFocusOnly: !0,
                hideRestrictedProfile: !0,
            }),
            (0, l.jsx)(ar.A, {
                heading: n.bot ? z.intl.string(z.t["A//N4k"]) : z.intl.string(z.t.a6XYD9),
                headingColor: "text-strong",
                children: (0, l.jsx)(as.A, { userId: n.id }),
            }),
            (0, l.jsxs)("div", {
                className: ax.kR,
                children: [
                    (0, l.jsx)(oi.A, {
                        user: n,
                        onOpenProfile: o,
                        includeWishlist: !1,
                        exposureLocation: "UserProfileSidebar",
                    }),
                    g && (0, l.jsx)(on.A, { user: n, widgets: i?.widgets, onOpenUserProfileModal: o }),
                    (0, l.jsx)(oe.A, { user: n, currentUser: t, onOpenUserProfileModal: o }),
                    p?.popularApplicationCommandIds != null &&
                        (0, l.jsx)(a6.A, {
                            applicationId: p.id,
                            commandIds: p.popularApplicationCommandIds,
                            channel: r,
                        }),
                    h.length > 0 &&
                        (0, l.jsx)(ar.A, {
                            heading: z.intl.string(z.t["Uv/eTx"]),
                            headingColor: "text-strong",
                            children: (0, l.jsx)(a5.A, { applicationIds: h }),
                        }),
                    (0, l.jsx)(oW, {
                        profileOwner: n,
                        unownedWishlistItems: E,
                        wishlistId: f,
                        isLoading: I,
                        onClick: () => {
                            o?.({ tabSection: am.RP.WISHLIST });
                        },
                        canSeeWishlist: null != x,
                    }),
                    r.isDM() && (0, l.jsx)(aK, { targetUserId: n.id }),
                ],
            }),
        ],
    });
}
function oz(e) {
    let { user: n, currentUser: t, channel: i } = e,
        r = __OVERLAY__,
        o = (0, sp.Ay)(n.id),
        d = (0, r9.Ay)(),
        c = s.useRef(void 0),
        u = s.useRef(void 0);
    u.current !== n.id && ((u.current = n.id), (c.current = Date.now()));
    let { analyticsLocations: h } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        A = (0, an.pb)({ layout: "SIDEBAR", userId: n.id, channelId: i.id });
    (0, ae.A)(h, o, am.R7.SIDEBAR);
    let m = s.useRef(null),
        { isHoveringOrFocusing: p, isHovering: g } = (0, r4.A)(m),
        f = (0, aR.fC)(),
        x = (0, r2.A)(o?.profileFrame?.skuId);
    (0, av.A)({ skuId: o?.profileFrame?.skuId, openedAt: c.current, context: A, analyticsLocations: h });
    let I = (0, aN.z)({ opacity: +(null != f.interactionType), config: { duration: 150 } });
    function E(e) {
        (0, td.openUserProfileModal)({ sourceAnalyticsLocations: h, hideRestrictedProfile: !0, ...A, ...e });
    }
    return (0, l.jsx)(P.f5, {
        value: h,
        children: (0, l.jsx)(an.of, {
            value: A,
            openedAt: c.current,
            fetchStartedAt: o?.fetchStartedAt,
            fetchEndedAt: o?.fetchEndedAt,
            isLoaded: o?.isLoaded,
            children: (0, l.jsx)(aR.Hl, {
                value: f,
                children: (0, l.jsxs)(aa.A, {
                    ref: m,
                    user: n,
                    displayProfile: o,
                    themeType: ap.d.SIDEBAR,
                    themeOverride: d,
                    profileFrameSkuIdOverride: o?.profileFrame?.skuId,
                    className: a()(af.BK, "user-profile-sidebar-redesign"),
                    isPrivate: o?.private === !0,
                    children: [
                        o?.private === !0 && (0, l.jsx)(aO.A, {}),
                        null != f.interactionType && (0, l.jsx)(aT.animated.div, { style: I, className: af.tB }),
                        (0, l.jsxs)(is.d_, {
                            className: af.BE,
                            children: [
                                (0, l.jsxs)(ac.A, {
                                    children: [
                                        (0, l.jsx)(aP.A, { user: n }),
                                        n.bot ? (0, l.jsx)(aM.$, { user: n }) : (0, l.jsx)(aD.yo, { user: n }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: af.wx,
                                    children: [
                                        (0, l.jsx)(al.A, {
                                            user: n,
                                            displayProfile: o,
                                            themeType: ap.d.SIDEBAR,
                                            specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                            animateOnHoverOrFocusOnly: !p,
                                            className: af.vK,
                                        }),
                                        (0, l.jsx)(aL.A, { className: af.oR }),
                                        (0, l.jsx)(at.A, {
                                            user: n,
                                            displayProfile: o,
                                            channelId: i.id,
                                            avatarSize: ag.T[ap.d.SIDEBAR].avatarSize,
                                            onOpenProfile: r ? void 0 : E,
                                        }),
                                        (0, l.jsx)(aw.A, {
                                            user: n,
                                            channelId: i.id,
                                            themeType: ap.d.SIDEBAR,
                                            disableToolbar: n.bot,
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(oY, {
                                    user: n,
                                    currentUser: t,
                                    displayProfile: o,
                                    channel: i,
                                    isHoveringOrFocusing: null == f.interactionType && p,
                                    onOpenProfile: r ? void 0 : E,
                                }),
                            ],
                        }),
                        !r && (0, l.jsx)(aA, { context: A, analyticsLocations: h, handleOpenProfile: E }),
                        o?.profileEffect != null && (0, l.jsx)(r8.A, { skuId: o?.profileEffect?.skuId, isHovering: g }),
                        null != x && (0, l.jsx)(aS.A, { frame: x, fadeIn: !1 }),
                    ],
                }),
            }),
        }),
    });
}
var oX = t(901600);
function oq(e) {
    let { channel: n } = e,
        [t] = n.recipients,
        i = (0, A.bG)([ee.default], () => ee.default.getUser(t)),
        r = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        a = sg(),
        [o, d] = (0, r3.A)(t),
        [c, u] = s.useState(!1),
        h = (0, sp.Ay)(t),
        m = h?.profileFrame?.skuId,
        p = (0, r2.A)(m),
        g = (0, A.bG)([r1.A], () => r1.A.getProductFetch(m));
    if (
        (s.useEffect(() => {
            let e = {
                type: "sidebar",
                withMutualFriendsCount: i?.bot !== !0,
                withMutualFriends: i?.bot !== !0,
                withMutualGuilds: !0,
                channelId: n.id,
            };
            null != i ? (0, rQ.yO)((0, r5.A)(i, e)) : (0, rQ.yO)((0, r5.A)(t, void 0, e));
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
        x = r6.Ay.getName(null, n.id, i);
    return (0, l.jsx)("aside", {
        "aria-labelledby": f,
        className: oX.H,
        children: (0, l.jsx)(rJ.F, {
            component: (0, l.jsx)(r0.A, {
                children: (0, l.jsx)(rJ.H, { id: f, children: z.intl.format(z.t.KRe1Fk, { name: x }) }),
            }),
            children:
                null == i || null == r
                    ? null
                    : o
                      ? (0, l.jsx)(a_, { user: i, currentUser: r, onHide: d, ...e })
                      : i.isNonUserBot()
                        ? (0, l.jsx)(aI, { user: i, currentUser: r, ...e })
                        : (0, l.jsx)(oz, { user: i, currentUser: r, ...e }),
        }),
    });
}
var o$ = t(235761),
    oK = t(926995),
    oZ = t(506164),
    oQ = t(522556);
function oJ(e) {
    let { guild: n, channel: t, className: i } = e,
        s = (0, o$.af)(n, (0, oK.Mn)(t));
    return null == s
        ? (0, l.jsx)(oQ.A, { guild: n, channelId: t.id, className: i })
        : (0, l.jsx)(oQ.k, {
              className: i,
              children: (0, l.jsx)(oZ.A, {
                  ...s,
                  guildId: n?.id,
                  channelId: t.id,
                  "data-testid": `age-gate-${s.modalType}`,
              }),
          });
}
var o0 = t(225315),
    o1 = t(684407),
    o2 = t(95701),
    o6 = t(919638),
    o3 = t(495867),
    o5 = t(812771),
    o9 = t(350835),
    o7 = t(506309),
    o8 = t(598748),
    o4 = t(681154),
    de = t(975460),
    dn = t(587895),
    dt = t(429913),
    di = t(201718),
    dl = t(339580),
    ds = t(633075),
    dr = t(917445),
    da = t(382483),
    dd = t(385113);
let dc = s.createContext({ markAsVisible: () => {}, useInjectEntriesWithPreviewData: (e) => e });
function du(e) {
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
                                ((t = tc.Q_.useSetting()),
                                s.useEffect(() => {
                                    (0, da.Wq)().catch(() => {});
                                }, []),
                                s.useEffect(() => {
                                    t && (0, da.i$)().catch(() => {});
                                }, [t]),
                                (i = (0, A.bG)([dd.A], () => dd.A.getFeaturedFetchState())),
                                (l = (0, A.bG)([dd.A], () => dd.A.getDeveloperFetchState())),
                                (r = (0, A.yK)([dd.A], () => dd.A.getFeaturedApplicationIds())),
                                (a = (0, A.yK)([dd.A], () => dd.A.getDeveloperApplicationIds())),
                                {
                                    appsWithConfigs: s.useMemo(() => new Set([...r, ...a]), [r, a]),
                                    isLoadingConfigs:
                                        i === dd.e.NOT_FETCHED ||
                                        i === dd.e.FETCHING ||
                                        (t && (l === dd.e.NOT_FETCHED || l === dd.e.FETCHING)),
                                }),
                            {
                                widgetApps: j,
                                userIdsWhoMightHaveWidgetData: y,
                                isFetchingApplications: b,
                            } = ((o = s.useMemo(
                                () =>
                                    e
                                        ?.filter((e) => e.content_type === o4.ContentInventoryEntryType.PLAYED_GAME)
                                        .filter((e) => n.has(e.id)) ?? [],
                                [e, n],
                            )),
                            (d = s.useMemo(() => [...new Set(o.map((e) => e.extra.application_id))], [o])),
                            (c = (0, A.bG)(
                                [dn.A],
                                () =>
                                    d.length > 0 &&
                                    d.some(
                                        (e) =>
                                            dn.A.isFetchingApplication(e) ||
                                            (null == dn.A.getApplication(e) && !dn.A.didFetchingApplicationFail(e)),
                                    ),
                            )),
                            (u = (0, dt.A)(d)),
                            (h = s.useMemo(
                                () =>
                                    Object.fromEntries(
                                        u
                                            .filter(sq.Vq)
                                            .map((e) => [e.id, (0, de.t)(e)])
                                            .filter(sq.QE)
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
                            { identitiesByUserId: _, isLoadingIdentities: T } =
                                ((p = (0, A.cf)([dl.A], () =>
                                    Object.fromEntries(y.map((e) => [e, dl.A.getUserIdentities(e)]).filter(sq.QE)),
                                )),
                                (g = (0, A.bG)([dl.A], () =>
                                    y.some((e) => dl.A.getFetchState(e) === dl.e.NOT_FETCHED || dl.A.isFetchingUser(e)),
                                )),
                                s.useEffect(() => {
                                    y.length > 0 && di.P.fetchMany(...y.map((e) => [e]));
                                }, [y]),
                                { identitiesByUserId: p, isLoadingIdentities: g }),
                            { profilesByUserId: N, isLoadingProfiles: v } =
                                ((f = (0, A.cf)([a2.A], () =>
                                    Object.fromEntries(y.map((e) => [e, a2.A.getUserProfile(e) ?? null]).filter(sq.QE)),
                                )),
                                (x = (0, A.yK)([a2.A], () =>
                                    y.filter((e) => null == a2.A.getUserProfile(e) && !a2.A.isFetchingProfile(e)),
                                )),
                                (I = (0, A.bG)([a2.A], () => y.some((e) => a2.A.isFetchingProfile(e)))),
                                s.useEffect(() => {
                                    for (let e of x) (0, dr.A)(e);
                                }, [x]),
                                { profilesByUserId: f, isLoadingProfiles: x.length > 0 || I }),
                            S = (0, A.cf)(
                                [dd.A],
                                () => Object.fromEntries([...E].map((e) => [e, dd.A.getConfig(e)]).filter(sq.QE)),
                                [E],
                            ),
                            R = C || b || T || v,
                            L = s.useMemo(() => {
                                if (!R && void 0 !== e)
                                    return e.map((e) => {
                                        if (e.content_type !== o4.ContentInventoryEntryType.PLAYED_GAME) return e;
                                        let n = j[e.extra.application_id] ?? null;
                                        if (null == n) return e;
                                        let t = S[n.id] ?? null;
                                        if (null == t || null == t.surfaces[o8.m.ACTIVITY_ACCESSORY]) return e;
                                        let i = _[e.author_id]?.find((e) => e.application_id === n.id) ?? null;
                                        if (i?.profile == null) return e;
                                        let l = N[e.author_id]?.widgets?.some((e) => (0, ds.E)(e, n.id)) ?? !1;
                                        return {
                                            ...e,
                                            applicationWidgetPreview: { widgetApplicationId: n.id, hasWidget: l },
                                        };
                                    });
                            }, [R, e, j, S, _, N]),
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
    return (0, l.jsx)(dc.Provider, { value: r, children: e.children });
}
var dh = t(900797),
    dA = t(847374),
    dm = t(320448),
    dp = t(890856),
    dg = t(396696),
    df = t(435738),
    dx = t(38055);
let dI = "content-inventory-feed",
    dE = `${dI}-settings`,
    dC = `${dI}-toggle`;
var dj = t(569709);
function dy(e) {
    return !e.currentTarget.contains(e.target);
}
let db = s.memo(function (e) {
        let n,
            { title: i, onToggleExpand: r, expanded: o, expandedCount: d } = e,
            u = (0, A.bG)([df.A], () => df.A.hidden),
            h = (0, c.omit)((0, j.rm)(dE), ["role", "tabIndex"]),
            m = (0, c.omit)((0, j.rm)(dC), ["role", "tabIndex"]),
            p = u || d > 3,
            g = s.useCallback((e) => {
                dy(e) ||
                    (0, C.L3)(e, async () => {
                        let { MemberListContentSettingsMenu: e } = await Promise.resolve().then(t.bind(t, 38055));
                        return () => (0, l.jsx)(e, { closePopout: C.Z_ });
                    });
            }, []),
            f = s.useCallback(
                (e) => {
                    if (!dy(e)) return u ? (0, dg.Il)() : r();
                },
                [u, r],
            ),
            x = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("span", { children: [i, " \u2014 ", d] }),
                    (0, l.jsx)(dx.A, { ...h }),
                    (0, l.jsx)("span", { className: dj.AN }),
                    p
                        ? ((n = u
                              ? (0, l.jsx)(dh.ChevronSmallUpIcon, { className: dj.wT })
                              : o
                                ? (0, l.jsx)(dA.ChevronSmallDownIcon, { className: dj.wT })
                                : (0, l.jsx)(dm.ChevronSmallRightIcon, { className: dj.wT })),
                          (0, l.jsx)("span", { className: dj.wT, children: n }))
                        : null,
                ],
            });
        return (0, l.jsx)(w.A, {
            className: ec.lL,
            children: p
                ? (0, l.jsx)(dp.s, {
                      ...m,
                      className: a()(dj.N1, { [dj.jJ]: p }),
                      "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: i, count: d }),
                      "aria-expanded": !u && o,
                      onClick: f,
                      onContextMenu: g,
                      children: x,
                  })
                : (0, l.jsx)("div", { className: dj.N1, onContextMenu: g, children: x }),
        });
    }),
    d_ = function () {
        return null;
    };
var dT = t(963307),
    dN = t(424994);
let dv = et.default.track;
function dS(e, n) {
    dv(eo.HAw.RANKING_ITEM_INTERACTED_MUST_BE_SAMPLED, {
        request_id: n.requestId,
        item_id: n.entry.id,
        surface_type: dN.UG.GUILD_MEMBER_LIST,
        channel_id: n.channelId,
        guild_id: n.guildId,
        interaction_type: e,
        destination_channel_id: n.destinationChannelId,
        destination_guild_id: n.destinationGuildId,
        rich_presence_name: n.richPresenceName,
    });
}
var dR = t(468581),
    dL = t(808666),
    dO = t(414499),
    dM = t(323384),
    dP = t(55730),
    dD = t(765379),
    dw = t(359549),
    dk = t(284525),
    dU = t(212613),
    dG = t(583846),
    dF = t(506326),
    dH = t(646514),
    dV = t(342952),
    dB = t(315710),
    dW = t(276293),
    dY = t(935063),
    dz = t(778712),
    dX = t(696986),
    dq = t(97808),
    d$ = t(738188),
    dK = t(31300),
    dZ = t(308528),
    dQ = t(401843),
    dJ = t(375499),
    d0 = t(429433),
    d1 = t(324688);
let d2 = (0, o2.createChannelRecord)({ id: "1", type: eo.rbe.DM });
function d6(e) {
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
        [p, g] = s.useState((0, ro.x7)("")),
        f = tb.oU.ATOMIC_REACTOR_REPLY_INPUT,
        x = s.useRef(null);
    return (0, l.jsx)(rd.Ay, {
        ref: x,
        placeholder: n,
        editorClassName: h,
        className: a()(d1.N8, h),
        showRemainingCharsAfterCount: -1,
        allowNewLines: !1,
        maxCharacterCount: 200,
        channel: u ?? d2,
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
                : (t(n), m(""), g((0, ro.x7)("")), Promise.resolve({ shouldClear: !0, shouldRefocus: !1 }));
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
function d3(e) {
    var n;
    let { onSelectEmoji: t, onClick: i } = e,
        r = (0, r9.Ay)(),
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
        (0, l.jsx)(n4.Y, {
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
                            children: (0, l.jsx)(d0.C, {
                                messageId: "",
                                channel: d2,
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
                        className: d1.mJ,
                        children: (0, l.jsx)(dJ.A, {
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
    d9 = t(822123),
    d7 = t(409626),
    d8 = t(692969),
    d4 = t(711589),
    ce = t(59127),
    cn = t(832163),
    ct = t(533562),
    ci = t(805901),
    cl = t(565645);
t(577383);
var cs = t(7584);
(t(850992), t(690521));
var cr = t(806931),
    ca = t(307731),
    co = t(866780);
function cd(e) {
    let { emoji: n, isDisabled: t = !1, onClick: i, className: r } = e,
        o = s.useRef(null),
        d = (0, r4.M)(o);
    return (0, l.jsx)("span", {
        ref: o,
        children: (0, l.jsx)(tY.D, {
            onClick: i,
            focusProps: { enabled: !t },
            children: (0, l.jsx)(ci.c, {
                config: dJ.B,
                from: { value: 0 },
                to: { value: +!!d },
                children: (e) => {
                    let { value: i } = e;
                    return (0, l.jsx)(aT.animated.div, {
                        style: { transform: i.to([0, 1], [1, 1.14]).to((e) => `scale(${e})`) },
                        children: (0, l.jsx)(cl.A, {
                            className: a()(co.Zg, r, { [co.c4]: t }),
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
(ca.EmojiIntention.CHAT,
    [
        cs.Ay.getByName("thumbsup"),
        cs.Ay.getByName("eyes"),
        cs.Ay.getByName("laughing"),
        cs.Ay.getByName("watermelon"),
        cs.Ay.getByName("fork_and_knife"),
        cs.Ay.getByName("yum"),
    ].filter(sq.Vq));
var cc = t(636585),
    cu = t(543465),
    ch = t(607567),
    cA = t(325158),
    cm = t(20805),
    cp = t(22869),
    cg = t(623671),
    cf = t(428249),
    cx = t(327098),
    cI = t(576757),
    cE = t(202195),
    cC = t(823545),
    cj = t(345394);
let cy = function (e) {
    let { children: n } = e,
        [t, i] = (0, aF.kn)([m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP]),
        [r, a] = s.useState(!1),
        o = s.useRef(null);
    s.useEffect(() => {
        let e = setTimeout(() => {
            a(!0);
        }, 300);
        return () => clearTimeout(e);
    }, []);
    let d = s.useCallback(() => {
        i(l5.i.USER_DISMISS);
    }, [i]);
    return t !== m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP
        ? n
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { ref: o, children: n }),
                  (0, l.jsx)(lH.A, {
                      targetElementRef: o,
                      shouldShow: r,
                      onRequestClose: d,
                      position: "left",
                      title: z.intl.string(z.t.V5y3qZ),
                      body: z.intl.string(z.t.eSDHDk),
                      graphic: { type: "image", src: cj.A },
                  }),
              ],
          });
};
var cb = t(315246),
    c_ = t(866323),
    cT = t(994484);
let cN = (e) => {
    let { shown: n, sent: t, className: i } = e,
        s = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        r = (0, c_.p)(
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
                (0, l.jsx)(aT.animated.div, {
                    className: i,
                    style: e,
                    children: t
                        ? (0, l.jsx)(cT.y, { text: z.intl.string(z.t.fjcCk5), variant: "success" })
                        : (0, l.jsx)(cT.y, { text: z.intl.string(z.t["5z/hlE"]) }),
                }),
        ),
    });
};
var cv = t(381941),
    cS = t(231188);
let cR = (0, tR.Fe)({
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
                t.e(437961),
                t.e(401980),
                t.e(946430),
                t.e(949013),
                t.e(820667),
            ]).then(t.bind(t, 128790)),
        webpackId: 128790,
    }),
    cL = s.createContext(void 0);
function cO(e) {
    let { children: n } = e,
        t = s.useRef(null),
        i = s.useId();
    return (
        (0, dB.tj)(t),
        (0, l.jsx)(cL.Provider, {
            value: i,
            children: (0, l.jsx)("div", {
                ref: t,
                className: cS.SW,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": i,
                tabIndex: -1,
                children: n,
            }),
        })
    );
}
function cM(e) {
    let { children: n, backgroundImgSrc: t, className: i, style: s = {} } = e,
        { primaryColor: r, secondaryColor: o } = (0, cC.A)(t);
    return (
        null != t && (s.background = `linear-gradient(45deg, ${r}, ${o})`),
        (0, l.jsx)(x.N, {
            theme: eo.NJ8.DARK,
            disableAdaptiveTheme: !0,
            children: (e) => (0, l.jsx)("div", { className: a()(cS.ZK, e, i), style: s, children: n }),
        })
    );
}
function cP(e) {
    let { children: n } = e;
    return (0, l.jsx)("div", { className: cS.$m, children: n });
}
function cD(e) {
    var n;
    let t,
        i,
        r,
        a,
        { channel: o, user: c, onReaction: u, entry: h, buttons: p = [], header: g, onVoiceChannelPreview: x } = e,
        [E, C] = s.useState(!1),
        [j, y] = s.useState(null),
        b = (0, A.bG)(
            [su.A],
            () => null != o && eo.kvI.CONTENT_ENTRY_EMBEDS.has(o.type) && su.A.can(eo.xBc.SEND_MESSAGES, o),
        ),
        [T, N] = s.useState(!1),
        [v, S] = s.useState(!1),
        { voiceBar: R, joinVoiceButton: L } = (function (e) {
            let { channel: n, entry: t, onVoiceChannelPreview: i } = e,
                { streamPreviewUrl: r, channel: a } = (0, cE.A)(t),
                o = (0, iA.Ay)(a),
                { needSubscriptionToAccess: d } = (0, lr.A)(n?.id),
                c = (0, A.bG)([t0.A], () => (null != a ? t0.A.getGuild(a.guild_id) : void 0)),
                u = (0, A.yK)([ch.Ay], () => (null != a ? ch.Ay.getVoiceStatesForChannel(a) : []), [a]),
                h = (0, A.bG)([l6.A], () => l6.A.isInChannel(a?.id)),
                m = s.useMemo(() => {
                    for (let e of u) {
                        let n = ek.A.getDMFromUserId(e.user.id),
                            t = null != n && cu.Ay.isChannelMuted(null, n),
                            i = l2.A.isBlockedOrIgnored(e.user.id);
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
                                  (0, l.jsx)(d$.WarningIcon, {
                                      size: "custom",
                                      width: 13,
                                      height: 13,
                                      className: cS.vb,
                                  }),
                                  z.intl.string(z.t.d6DpXI),
                              ],
                          })
                        : t;
                return (0, l.jsx)(
                    eN.m,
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
                            className: cS.kP,
                            children: [
                                (0, l.jsx)(g, {
                                    text: z.intl.string(z.t.WIVYqJ),
                                    hasRestrictedOrMutedVCParticipant: m,
                                    children: (0, l.jsxs)(tY.D, {
                                        "aria-label": z.intl.string(z.t.WIVYqJ),
                                        onClick: function () {
                                            null != a && (I.A.updateChatOpen(a.id, !0), (0, ik.iN)(a.id), i?.(a));
                                        },
                                        className: cS.I3,
                                        children: [
                                            (0, l.jsx)(tK.Ay, {
                                                guild: c,
                                                size: tK.Ay.Sizes.SMOL,
                                                className: cS.O9,
                                                active: !0,
                                            }),
                                            (0, l.jsx)(dm.ChevronSmallRightIcon, {
                                                size: "xxs",
                                                color: dH.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(nY.VoiceNormalIcon, {
                                                size: "xs",
                                                color: dH.A.colors.TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                color: "text-default",
                                                className: cS.NR,
                                                children: o,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, l.jsx)(cc.A, {
                                    guildId: c.id,
                                    users: u,
                                    max: 3,
                                    renderUser: (e, n) =>
                                        (0, l.jsx)(dq.eu, {
                                            src: e.user.getAvatarURL(c.id, 16),
                                            size: dz._3.SIZE_16,
                                            "aria-label": "avatar",
                                            className: n,
                                        }),
                                    renderMoreUsers: (e) =>
                                        (0, l.jsx)("div", {
                                            className: cS.V9,
                                            children: (0, l.jsx)(_.E, {
                                                variant: "footnote/semibold",
                                                color: "text-default",
                                                children: e,
                                            }),
                                        }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(dX.h, { size: 16 }),
                    ],
                }),
                joinVoiceButton: h
                    ? null
                    : (0, l.jsx)(g, {
                          hasRestrictedOrMutedVCParticipant: m,
                          children: (0, l.jsx)(f.$, {
                              onClick: function () {
                                  null != a &&
                                      sd.A.handleVoiceConnect({
                                          channel: a,
                                          connected: h,
                                          needSubscriptionToAccess: d,
                                          routeDirectlyToChannel: !0,
                                      });
                              },
                              fullWidth: !0,
                              text: p ? z.intl.string(z.t.I6JG46) : z.intl.string(z.t.VJlc0S),
                              icon: p ? dK.ScreenIcon : nY.VoiceNormalIcon,
                              variant: "active",
                              size: "md",
                          }),
                      }),
            };
        })({ channel: o, entry: h, onVoiceChannelPreview: x }),
        { embeddedActivity: O } = (0, cx.A)(h),
        M =
            ((n = O),
            (t = (0, A.bG)([t0.A], () => t0.A.getGuild((0, e_.D)(n?.location)))),
            (i = (0, A.bG)([ek.A], () => ek.A.getChannel((0, e_.H)(n?.location)))),
            (r = (0, A.yK)([ee.default], () => n?.participants?.map((e) => ee.default.getUser(e.userId)) ?? [])),
            (a = (0, iA.Ay)(i)),
            null != n && null != t && null != i && o2.k3.has(i.type)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: cS.kP,
                              children: [
                                  (0, l.jsxs)(tY.D, {
                                      "aria-label": z.intl.string(z.t["W/A4Qp"]),
                                      onClick: () => (0, ik.iN)(i.id),
                                      className: cS.I3,
                                      children: [
                                          (0, l.jsx)(tK.Ay, {
                                              guild: t,
                                              size: tK.Ay.Sizes.SMOL,
                                              className: cS.O9,
                                              active: !0,
                                          }),
                                          (0, l.jsx)(dm.ChevronSmallRightIcon, {
                                              size: "xxs",
                                              color: dH.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                          }),
                                          (0, l.jsx)(dW.TextIcon, { size: "xs", color: dH.A.colors.TEXT_DEFAULT }),
                                          (0, l.jsx)(_.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              className: cS.NR,
                                              children: a,
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(cc.A, {
                                      guildId: t.id,
                                      users: r,
                                      max: 3,
                                      renderUser: (e, n) =>
                                          (0, l.jsx)(dq.eu, {
                                              src: e.getAvatarURL(t.id, 16),
                                              size: dz._3.SIZE_16,
                                              "aria-label": "avatar",
                                              className: n,
                                          }),
                                      renderMoreUsers: (e) =>
                                          (0, l.jsx)("div", {
                                              className: cS.V9,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "footnote/semibold",
                                                  color: "text-default",
                                                  children: e,
                                              }),
                                          }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)(dX.h, { size: 16 }),
                      ],
                  })
                : null),
        P = null != L && 0 === p.length ? [L] : p,
        D = P.length > 0,
        w = P.length >= 2,
        [k, U] = s.useState(!D),
        G = r6.Ay.getName(o?.guild_id, o?.id, c),
        F = (0, iA.Ay)(o, !0),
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
                    surface_type: dN.UG.GUILD_MEMBER_LIST,
                    channel_id: o?.id,
                    guild_id: o?.guild_id,
                }),
                (0, iu.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP),
                N(!0),
                S(!1),
                E)
            )
                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"), (n = o));
            else {
                let e = await dZ.A.getOrEnsurePrivateChannel(c.id);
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
                    interactionType: dN.PA.REACTION_EMOJI_REACT_SENT,
                    requiresChannelReadiness: !1,
                })
            );
        }
    }
    async function W(e) {
        let { reply: n, sendToChannel: t, onComplete: i, interactionType: l, requiresChannelReadiness: s } = e;
        (j?.focus(),
            await (0, cf.d)({
                channel: t,
                content: n,
                entry: h,
                whenReady: s,
                doNotNotifyOnError: !1,
                location: cv.Hx.CONTENT_INVENTORY_MEMBERLIST,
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
            (0, l.jsx)(cN, { sent: v, shown: T, className: cS.Jt }),
            Y ??
                (0, l.jsx)(cy, {
                    children: (0, l.jsxs)("div", {
                        className: cS.T7,
                        children: [
                            (0, l.jsx)(cw, { channel: o, onClickSuggestion: B }),
                            (0, l.jsx)(d3, { onSelectEmoji: B }),
                        ],
                    }),
                }),
            (0, l.jsxs)("div", {
                className: k ? cS.P2 : cS.VE,
                children: [
                    (0, l.jsx)(d6, {
                        placeholder: H,
                        onEnter: async function (e) {
                            let n;
                            if (((0, iu.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP), E))
                                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"),
                                    (n = o));
                            else {
                                let e = await dZ.A.openPrivateChannel({ recipientIds: c.id }),
                                    t = ek.A.getChannel(e);
                                (d()(null != t, "DM channel must be defined"), (n = t));
                            }
                            let t =
                                n.type === eo.rbe.DM
                                    ? dN.PA.DM_REACTION_MESSAGE_SENT
                                    : dN.PA.CHANNEL_REACTION_MESSAGE_SENT;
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
                        className: cS.N8,
                        autoFocus: !1,
                        renderAttachButton: b
                            ? () =>
                                  (0, l.jsx)(eN.m, {
                                      text: V,
                                      children: (0, l.jsx)(tY.D, {
                                          className: cS.wD,
                                          onClick: X,
                                          children: E
                                              ? (0, l.jsx)(dW.TextIcon, { size: "custom", width: 20, height: 20 })
                                              : (0, l.jsx)(dY.AtIcon, { size: "custom", width: 20, height: 20 }),
                                      }),
                                  })
                            : void 0,
                    }),
                    D &&
                        (0, l.jsx)(tY.D, {
                            onClick: () => q(!1),
                            className: cS.i3,
                            children: (0, l.jsx)(iC.XSmallIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: dH.A.colors.ICON_STRONG,
                            }),
                        }),
                ],
            }),
            !1 === k &&
                (0, l.jsxs)("div", {
                    className: cS.fh,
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
let cw = (e) => {
    let { channel: n, onClickSuggestion: t } = e,
        [i, r] = s.useState(!1);
    s.useEffect(() => {
        r(!0);
    }, []);
    let a = !!O.Ay.keyboardModeEnabled && !i,
        o = (0, d9.Fj)(n?.guild_id)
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
                          children: (0, l.jsx)(eN.m, {
                              asContainer: !0,
                              text: z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              position: "top",
                              "aria-label": z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              shouldShow: !a && void 0,
                              children: (0, l.jsx)(cd, {
                                  emoji: n,
                                  isDisabled: !i,
                                  onClick: () => t({ emoji: n }),
                                  className: cS.Zg,
                              }),
                          }),
                      },
                      n.name,
                  )
                : null;
        }),
    });
};
function ck(e) {
    let { channel: n, userDescription: t, entry: i, disableGameProfileLinks: s, onUserPopoutClosed: r } = e,
        o = n?.guild_id,
        { displayParticipants: d, participant1: c, participant2: u, numOtherParticipants: h } = (0, cI.A)(i, 3),
        m = (0, A.bG)([ee.default], () => ee.default.getUser(i.author_id)),
        { streamPreviewUrl: p } = (0, cE.A)(i),
        g = [c, u];
    return (0, l.jsxs)("div", {
        className: cS.MH,
        children: [
            (0, l.jsxs)("div", {
                className: cS.WP,
                children: [
                    (0, l.jsx)(dV.A, {
                        maxUsers: 3,
                        users: d,
                        guildId: o,
                        size: dz._3.SIZE_24,
                        hideOverflowCount: !0,
                        disableUsernameTooltip: !0,
                        onUserPopoutRequestClose: r,
                    }),
                    (0, l.jsx)(dX.h, { size: 8, horizontal: !0 }),
                    (0, l.jsx)(R.D, {
                        variant: "heading-xs/medium",
                        className: a()(cS.Xn, cS.zA),
                        children: z.intl.format(t, {
                            user0: r6.Ay.getName(o, n?.id, g[0]),
                            user1: r6.Ay.getName(o, n?.id, g[1]),
                            countOthers: h,
                            countOthersHook: (e, n) =>
                                (0, l.jsx)(
                                    _.E,
                                    { variant: "body-sm/medium", className: a()(cS.Mj, cS.nk), children: e },
                                    n,
                                ),
                            name0Hook: (e, t) =>
                                (0, l.jsx)(
                                    cp.A,
                                    {
                                        textClassName: a()(cS.Mj, cS.nk),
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
                                    cp.A,
                                    {
                                        textClassName: a()(cS.Mj, cS.nk),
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
            null != m && (0, l.jsx)(cb.A, { user: m, channel: n, guildId: o, entry: i, disableGameProfileLinks: s }),
        ],
    });
}
function cU(e) {
    let { children: n, onClick: t } = e;
    return null == t ? n : (0, l.jsx)(tY.D, { className: cS.Zw, onClick: t, children: n });
}
function cG(e) {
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
        I = (0, cm.zD)(x),
        E = I ? x.extra?.application_id : void 0,
        C = (0, ct.W)();
    null != C && (E = C);
    let j = (0, d8.A)(
            {
                location: "ContentPopout",
                applicationId: h ? void 0 : E,
                source: d7.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: x.author_id,
            },
            { onOpened: () => g?.(dN.PA.OPENED_GAME_PROFILE) },
        ),
        { largeImage: y, smallImage: b } = (0, cA.nO)({
            entry: x,
            showCoverImage: m,
            trackingSource: "memberlist_content_popout",
        }),
        T = (0, A.bG)([cn.A], () => cn.A.getDetectableIdsToApplicationIds()),
        N = I ? j : void 0,
        v = s.useContext(cL);
    return (0, l.jsxs)("div", {
        className: cS.au,
        children: [
            (0, l.jsx)(ck, { disableGameProfileLinks: h, ...f, onUserPopoutClosed: p }),
            (0, l.jsxs)(cM, {
                backgroundImgSrc: y?.src,
                children: [
                    (0, l.jsxs)("div", {
                        className: cS.CG,
                        children: [
                            (0, l.jsx)("div", {
                                className: cS.Fb,
                                children: (0, l.jsx)(cg.d, {
                                    image: y,
                                    smallImage: b,
                                    aspectRatio: m ? "none" : void 0,
                                    onClick: o ?? N,
                                    size: cg.w.SIZE_72,
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: cS.iC,
                                children: [
                                    (0, l.jsx)(cU, {
                                        onClick: d ?? N,
                                        children: (0, l.jsx)(R.D, {
                                            id: v,
                                            variant: "heading-sm/medium",
                                            className: a()(cS.$2, { [cS.bC]: null != u }),
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cU, {
                                              onClick: c ?? N,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cS.LG,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(dX.h, { size: 8 }),
                                    i,
                                ],
                            }),
                            (0, l.jsx)("div", { className: cS.hO, children: u }),
                        ],
                    }),
                    r,
                ],
            }),
            null != E && null != T[E]
                ? (0, l.jsx)(cR, {
                      className: cS.zu,
                      applicationId: E,
                      userIds: [x.author_id],
                      location: "content_popout",
                      guildId: f.channel?.guild_id,
                      channelId: f.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: oT.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
function cF(e) {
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
        { actionString: p, canWatch: g } = (0, d4.K)(a),
        { entry: f } = m,
        x = (0, cm.zD)(f),
        I = x ? f.extra?.application_id : void 0,
        E = (0, ct.W)();
    null != E && (I = E);
    let C = (0, d8.A)(
            {
                location: "ContentPopout",
                applicationId: I,
                source: d7.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: f.author_id,
            },
            { onOpened: () => h?.(dN.PA.OPENED_GAME_PROFILE) },
        ),
        j = x ? C : void 0,
        { activity: y, activityApplication: b, fallbackApplication: T } = (0, cx.A)(f),
        { largeImage: N, smallImage: v } = (0, cA.D8)(y, b ?? T),
        { largeImage: S } = (0, cA.nO)({ entry: f, trackingSource: "memberlist_streaming_content_popout" }),
        L = (0, A.bG)([cn.A], () => cn.A.getDetectableIdsToApplicationIds()),
        O = s.useContext(cL);
    return (0, l.jsxs)("div", {
        className: cS.au,
        children: [
            (0, l.jsx)(ck, { ...m, onUserPopoutClosed: u }),
            (0, l.jsxs)(cM, {
                backgroundImgSrc: S?.src,
                className: cS.uR,
                children: [
                    (0, l.jsx)(cU, {
                        onClick: g
                            ? () => {
                                  (lY.default.selectVoiceChannel(a.channelId), (0, dQ.Nl)(a));
                              }
                            : void 0,
                        children: (0, l.jsxs)("div", {
                            className: cS.nh,
                            children: [
                                (0, l.jsx)(ce.A, { className: cS.j7, stream: a }),
                                g &&
                                    (0, l.jsx)("div", {
                                        className: cS.NE,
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
                        className: cS.$6,
                        children: [
                            null != N &&
                                (0, l.jsx)("div", {
                                    className: cS.Fb,
                                    children: (0, l.jsx)(cg.d, {
                                        image: N,
                                        smallImage: v,
                                        onClick: o ?? j,
                                        size: cg.w.SIZE_72,
                                    }),
                                }),
                            (0, l.jsxs)("div", {
                                className: cS.gv,
                                children: [
                                    (0, l.jsx)(cU, {
                                        onClick: d ?? j,
                                        children: (0, l.jsx)(R.D, {
                                            id: O,
                                            variant: "heading-sm/semibold",
                                            className: cS.nk,
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cU, {
                                              onClick: c ?? j,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cS.zA,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(dX.h, { size: 8 }),
                                    i,
                                ],
                            }),
                        ],
                    }),
                    r,
                ],
            }),
            null != I && null != L[I]
                ? (0, l.jsx)(cR, {
                      className: cS.zu,
                      applicationId: I,
                      userIds: [f.author_id],
                      location: "content_popout",
                      guildId: m.channel?.guild_id,
                      channelId: m.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: oT.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
var cH = t(299846);
let cV = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: s, disableActivityProfileLinks: r } = e,
        { user: a, details: o, activity: d, embeddedActivity: c } = (0, cH.u)(t);
    function u() {
        (0, dU.hg)(t.extra.application_id);
    }
    let { data: h } = (0, nr.YY)(t.extra.application_id),
        A = (0, dw.Ay)({ application: h, analyticsLocations: [M.A.MEMBER_LIST_ACTIVITY_CONTENT_POPOUT] });
    if (null == a) return null;
    let m = (0, l.jsx)(dF.iT, { location: dF.N5.POPOUT, entry: t }),
        p = (0, l.jsx)(cG, {
            channel: n,
            userDescription: (0, dG.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
            title: t.extra.activity_name,
            subtitle: o,
            badges: m,
            entry: t,
            showCoverImage: !1,
            onClickTitle: r ? void 0 : u,
            onClickSubtitle: r ? void 0 : u,
            onClickThumbnail: r ? void 0 : u,
        }),
        g = (0, dP.A)(d, eo.jUm.JOIN) || (0, dD.A)(d),
        x = g
            ? (0, l.jsx)(dk.A, {
                  embeddedActivity: c,
                  activity: d,
                  user: a,
                  variant: "primary",
                  size: "md",
                  icon: dL.DoorEnterIcon,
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
                      icon: dO.CloudIcon,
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
                      icon: dM.AppsIcon,
                  }),
        C = [I, g && !r ? x : E].filter(sq.Vq);
    return (0, l.jsxs)(cO, {
        children: [
            p,
            (0, l.jsx)(cP, {
                children: (0, l.jsx)(cD, {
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
var cB = t(322789),
    cW = t(808380),
    cY = t(687966),
    cz = t(39623),
    cX = t(960076),
    cq = t(73963),
    c$ = t(613412),
    cK = t(139286);
function cZ(e) {
    let { application: n, analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(t),
        s = (0, dw.Ay)({ application: n, analyticsLocations: i });
    return (
        (0, cK.A)({
            name: c$.ImpressionNames.CLOUD_PLAY_CTA,
            type: c$.ImpressionTypes.VIEW,
            properties: { location_stack: i },
        }),
        (0, l.jsx)(
            f.$,
            {
                variant: "primary",
                size: "md",
                icon: dO.CloudIcon,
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
var cQ = t(607781),
    cJ = t(648246),
    c0 = t(308335),
    c1 = t(790381),
    c2 = t(266080),
    c6 = t(522978),
    c3 = t(417869);
function c5(e) {
    let n = (0, A.bG)([c3.A], () => c3.A.getAccounts().some((n) => n.type === e)),
        t = s.useCallback(() => {
            if (null == e) return null;
            (0, c6.A)({ platformType: e, location: "Member List Content Popout" });
        }, [e]);
    if (null != e) return n ? void 0 : t;
}
var c9 = t(18282);
let c7 = [...cB.n, dF.Yq],
    c8 = {
        [cW.Y.DESKTOP]: null,
        [cW.Y.LINUX]: null,
        [cW.Y.MACOS]: null,
        [cW.Y.ROBLOX]: null,
        [cW.Y.NINTENDO]: null,
        [cW.Y.IOS]: null,
        [cW.Y.ANDROID]: null,
        [cW.Y.XBOX]: c2.A,
        [cW.Y.PLAYSTATION]: c1.A,
    },
    c4 = function (e) {
        let {
                channel: n,
                entry: t,
                disableGameProfileLinks: i,
                onReaction: s,
                onVoiceChannelPreview: r,
                onUserPopoutClosed: a,
                trackRankingItemInteraction: o,
            } = e,
            { user: d, details: c, appName: u, activity: h, embeddedActivity: A } = (0, cH.u)(t),
            { streamPreviewUrl: m, stream: p } = (0, cE.A)(t),
            g = t.extra.platform,
            f = t.extra.application_id,
            x = null != g ? c8[g] : null,
            I = c5(g === cW.Y.XBOX ? eo.fg2.XBOX : g === cW.Y.PLAYSTATION ? eo.fg2.PLAYSTATION : void 0),
            { data: E } = (0, nr.YY)(f),
            C = (0, cq.A)(f),
            { analyticsLocations: j } = (0, P.Ay)(M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT),
            y = (0, dw.JC)(E),
            b = (0, c0.o)(h?.application_id ?? A?.applicationId ?? E?.id);
        if (null == d) return null;
        let _ = (0, l.jsx)(dF.mG, {
                location: null == m ? dF.N5.POPOUT : dF.N5.STREAMING_POPOUT,
                children: c7.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
            }),
            T =
                null == p
                    ? (0, l.jsx)(cG, {
                          channel: n,
                          headerIcons:
                              null == x
                                  ? null
                                  : (0, l.jsx)(c9.A, { onClick: I, Icon: x, "aria-label": z.intl.string(z.t.YR4cHH) }),
                          userDescription: (0, dG.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
                          title: u,
                          subtitle: c,
                          badges: _,
                          entry: t,
                          disableGameProfileLinks: i,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(cQ.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: j,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      })
                    : (0, l.jsx)(cF, {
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
                                  ? (0, l.jsx)(cQ.A, {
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
                          cZ,
                          { application: E, analyticsLocation: M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT },
                          "cloud-play",
                      )
                    : null,
            v = [
                null == N && ((0, dP.A)(h, eo.jUm.JOIN) || (0, dD.A)(h))
                    ? (0, l.jsx)(
                          dk.A,
                          { activity: h, user: d, variant: "primary", size: "md", icon: cY.GameControllerIcon },
                          "join",
                      )
                    : null,
                (0, cX.A)(h)
                    ? (0, l.jsx)(cJ.A, { activity: h, size: "md", variant: "primary", icon: cz.EyeIcon }, "watch")
                    : null,
                N,
            ].filter(sq.Vq);
        return (0, l.jsxs)(cO, {
            children: [
                T,
                (0, l.jsx)(cP, {
                    children: (0, l.jsx)(cD, {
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
    ue = (0, t(196765).v)((e) => ({ activeEntryId: null, setActiveEntryId: (n) => e({ activeEntryId: n }) }));
function un(e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e,
        { data: r } = (0, nr.YY)(n.extra.application_id),
        { analyticsLocations: a } = (0, P.Ay)(M.A.CLOUD_PLAY_POPOVER),
        o = (0, dw.Ay)({ application: r, analyticsLocations: a }),
        d = (0, iu.HX)(m.M.CLOUD_PLAY_NEW_BADGE),
        c = null != o && !d && t,
        { activeEntryId: u, setActiveEntryId: h } = ue(),
        A = u === n.id,
        p = c && A ? [m.M.CLOUD_PLAY_POPOVER] : [],
        [g, f] = (0, aF.kn)(p),
        x = g === m.M.CLOUD_PLAY_POPOVER;
    (s.useEffect(() => {
        c && null === u && h(n.id);
    }, [u, c, n.id, h]),
        s.useEffect(
            () => () => {
                x && (f(l5.i.USER_DISMISS), h(null));
            },
            [x, f, h],
        ));
    let [I, E] = s.useState(!1);
    return (
        x && !I && E(!0),
        (0, cK.A)(
            {
                name: c$.ImpressionNames.CLOUD_PLAY_CTA,
                type: c$.ImpressionTypes.VIEW,
                properties: { location_stack: a },
            },
            { disableTrack: !I },
            [I],
        ),
        (0, l.jsx)(lH.A, {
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
                    icon: dO.CloudIcon,
                    text: z.intl.string(z.t["jaYS/h"]),
                    onClick: function () {
                        o?.();
                    },
                },
            ],
            onRequestClose: function () {
                (f(l5.i.USER_DISMISS), h(null));
            },
        })
    );
}
let ut = function (e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e;
    return (0, l.jsx)(un, { entry: n, targetElementRef: i, isFirstApplicationOccurrence: t });
};
var ui = t(363670),
    ul = t(205327),
    us = t(52133),
    ur = t(835723),
    ua = t(172710),
    uo = t(655116),
    ud = t(763758),
    uc = t(286617),
    uu = t(533207),
    uh = t(121090),
    uA = t(261020),
    um = t(693879),
    up = t(809854),
    ug = t(272984),
    uf = t(170699);
function ux(e) {
    let { activity: n } = e,
        t = n.timestamps,
        { now: i } = (0, up.e)(),
        { durationTimestamp: r, seekBarStyles: a } = s.useMemo(() => {
            let { start: e, end: t } = n.timestamps ?? {};
            if (null == e || null == t) return {};
            let l = Math.min(t, i),
                s = t - e,
                r = Math.floor((Math.max(l - e, 0) / s) * 100);
            return { seekBarStyles: { width: `${r}%` }, durationTimestamp: (0, dG.W6)({ start: 0 }, s) };
        }, [n, i]);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              className: uf.lu,
              children: [
                  (0, l.jsx)(um.z, { entry: t }),
                  (0, l.jsx)("div", { className: uf.Lt, children: (0, l.jsx)("div", { className: uf.Vp, style: a }) }),
                  (0, l.jsx)(_.E, {
                      className: uf.vE,
                      variant: "body-xs/normal",
                      tabularNumbers: !0,
                      color: void 0,
                      children: r,
                  }),
              ],
          });
}
function uI(e) {
    let n,
        t,
        i,
        s,
        { channel: r, entry: a, closePopout: o, onReaction: d, onVoiceChannelPreview: c } = e,
        { activity: u, currentEntry: h, artist: m, title: p, user: g, isPodcast: x } = (0, ui.u7)(a),
        I = c5(eo.fg2.SPOTIFY),
        E = (0, A.bG)(
            [uo.A, sD.default],
            () => (u?.type === o9.$.LISTENING && null != g ? (0, uc.A)(uo.A, sD.default, g, u) : void 0),
            [u, g],
            us.A,
        );
    if (null == u || null == h) return null;
    let C = m,
        j = [];
    if (h.media.provider === ul.X.SPOTIFY) {
        let { external_id: e, external_parent_id: r } = h.media;
        ((t = x ? () => (0, uA.n)(ug.M0.EPISODE, e) : () => (0, ua.Mp)(u)),
            x ? "" !== r && (i = s = () => (0, uA.n)(ug.M0.SHOW, r)) : (s = () => (0, ua.QX)(u, g.id)),
            (n = () => {
                null != I ? I() : t?.();
            }),
            x ||
                (C = (0, l.jsx)(ud.A, {
                    artists: m,
                    canOpen: null != u.sync_id,
                    linkClassName: cS.zA,
                    onOpenSpotifyArtist: function (e) {
                        null != u && null != g && (0, ua.mN)(u, g.id, e);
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
                            icon: ur.UserPlayIcon,
                            onClick: function () {
                                null != E && ((0, uu.A)(E, ug.Qp.USER_ACTIVITY_SYNC), o());
                            },
                        },
                        "listen-along",
                    ),
                ));
    }
    let y = (0, l.jsx)(cG, {
        onClickThumbnail: s,
        channel: r,
        entry: a,
        headerIcons:
            h.media.provider === ul.X.SPOTIFY
                ? (0, l.jsx)(c9.A, { onClick: n, "aria-label": z.intl.string(z.t.rRffNz), Icon: uh.A })
                : null,
        userDescription: (0, dG.JM)(a) ? z.t.Tzx5D2 : z.t.CcVI1T,
        title: p,
        onClickTitle: t,
        subtitle: C,
        onClickSubtitle: i,
        badges: null,
        children: u.timestamps?.start != null && (0, l.jsx)(ux, { activity: u }),
    });
    return (0, l.jsxs)(cO, {
        children: [
            y,
            (0, l.jsx)(cP, {
                children: (0, l.jsx)(cD, {
                    onReaction: d,
                    onVoiceChannelPreview: c,
                    user: g,
                    channel: r,
                    entry: a,
                    buttons: j,
                }),
            }),
        ],
    });
}
var uE = t(903134),
    uC = t(56121),
    uj = t(263577),
    uy = t(868065),
    ub = t(804779);
let u_ = [dF.Y8],
    uT = [uC.j.WEEK],
    uN = s.memo(function (e) {
        let { entry: n, channel: t, selected: i } = e,
            { largeImage: s } = (0, cA.nO)({ entry: n, trackingSource: "memberlist_top_artist_content_row" }),
            r = (0, dG.TQ)(n);
        return null != r && (0, sq.S1)(r, uT)
            ? (0, l.jsxs)(uy.Zp, {
                  selected: i,
                  children: [
                      (0, l.jsxs)(uy.UA, {
                          children: [
                              (0, l.jsx)(uy.Hp, { entry: n, channelId: t.id, guildId: t.guild_id }),
                              (0, l.jsx)(uy.ZB, { children: n.extra.artist.name }),
                              (0, l.jsx)(dF.mG, {
                                  location: dF.N5.CARD,
                                  children: u_.map((e, t) => (0, l.jsx)(e, { entry: n }, t)),
                              }),
                          ],
                      }),
                      (0, l.jsx)(uj.V, { src: s?.src, size: 48, className: ub.xn }),
                  ],
              })
            : null;
    });
var uv = t(210528);
let uS = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: s } = e,
        { parent_title: r, provider: a } = t.extra.media,
        o = t.extra.artist.name,
        d = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        c = (0, dG.TQ)(t),
        u = c5(eo.fg2.SPOTIFY);
    if (null == d || !(0, sq.S1)(c, uT)) return null;
    function h() {
        let e = ug.M0.ALBUM,
            n = uv.A.isProtocolRegistered()
                ? ug.RQ.PLAYER_OPEN(e, t.extra.media.external_parent_id)
                : ug.RQ.WEB_OPEN(e, t.extra.media.external_parent_id);
        window.open(n);
    }
    return (0, l.jsxs)(cO, {
        children: [
            (0, l.jsx)(cG, {
                onClickTitle: h,
                onClickSubtitle: function () {
                    let e = ug.M0.ARTIST,
                        n = uv.A.isProtocolRegistered()
                            ? ug.RQ.PLAYER_OPEN(e, t.extra.artist.external_id)
                            : ug.RQ.WEB_OPEN(e, t.extra.artist.external_id);
                    window.open(n);
                },
                onClickThumbnail: h,
                channel: n,
                entry: t,
                headerIcons:
                    a === ul.X.SPOTIFY
                        ? (0, l.jsx)(c9.A, { onClick: u, Icon: uh.A, "aria-label": z.intl.string(z.t["0ZB/XE"]) })
                        : null,
                userDescription: z.t.CcVI1T,
                title: r,
                subtitle: o,
                badges: (0, l.jsx)(dF.mG, {
                    location: dF.N5.POPOUT,
                    children: u_.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
            }),
            (0, l.jsx)(cP, {
                children: (0, l.jsx)(cD, { onReaction: i, onVoiceChannelPreview: s, user: d, channel: n, entry: t }),
            }),
        ],
    });
};
var uR = t(977001);
let uL = function (e) {
    let { channel: n, entry: t, disableGameProfileLinks: i, onReaction: s, onVoiceChannelPreview: r } = e,
        { user: a, details: o, appName: d } = (0, cH.u)(t),
        c = (0, dG.ty)(t),
        u = (0, dG.TQ)(t);
    if (null == a || null == c || null == u || !(0, uR._E)(u)) return null;
    let h = null != t.extra.platform ? c8[t.extra.platform] : null;
    return (0, l.jsxs)(cO, {
        children: [
            (0, l.jsx)(cG, {
                channel: n,
                headerIcons: null == h ? null : (0, l.jsx)(c9.A, { Icon: h, "aria-label": z.intl.string(z.t.YR4cHH) }),
                entry: t,
                userDescription: z.t.rPqqts,
                title: d,
                subtitle: o,
                badges: (0, l.jsx)(dF.mG, {
                    location: dF.N5.POPOUT,
                    children: uR.ac.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
                disableGameProfileLinks: i,
            }),
            (0, l.jsx)(cP, {
                children: (0, l.jsx)(cD, { onReaction: s, onVoiceChannelPreview: r, user: a, channel: n, entry: t }),
            }),
        ],
    });
};
var uO = t(514243),
    uM = t(347306),
    uP = t(421682),
    uD = t(998218);
let uw = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: s } = e,
        r = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        a = c5(eo.fg2.CRUNCHYROLL);
    function o() {
        if (null == t.extra.url) return;
        let e = uD.A.safeParseWithQuery(t.extra.url);
        null != e && null != e.protocol && null != e.hostname && (0, uP.h)({ href: uD.A.format(e), trusted: !1 });
    }
    return null == r
        ? null
        : (0, l.jsxs)(cO, {
              children: [
                  (0, l.jsx)(cG, {
                      channel: n,
                      entry: t,
                      userDescription: (0, dG.JM)(t) ? z.t["LH+Z3y"] : z.t.YuKgml,
                      title: t.extra.media_title,
                      subtitle: t.extra.media_subtitle,
                      headerIcons: (0, l.jsx)(c9.A, {
                          onClick: a,
                          Icon: uM.CrunchyrollNeutralIcon,
                          "aria-label": z.intl.string(z.t.jdJYXw),
                      }),
                      badges: (0, l.jsx)(dF.mG, {
                          location: dF.N5.POPOUT,
                          children: uO.R.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                      }),
                      onClickTitle: o,
                      onClickThumbnail: o,
                  }),
                  (0, l.jsx)(cP, {
                      children: (0, l.jsx)(cD, {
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
function uk(e) {
    return e?.type === dT.S9.CONTENT_INVENTORY
        ? e.entry.content_type === o4.ContentInventoryEntryType.PLAYED_GAME && null != e.entry.applicationWidgetPreview
            ? 104
            : 72
        : 0;
}
function uU(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case o4.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(cB.A, { ...t, entry: n });
        case o4.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uO.A, { ...t, entry: n });
        case o4.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uR.Ay, { ...t, entry: n });
        case o4.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uN, { ...t, entry: n });
        case o4.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(ui.Ay, { ...t, entry: n });
        case o4.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(dR.A, { ...t, entry: n });
        default:
            return null;
    }
}
function uG(e) {
    let { entry: n, targetElementRef: t, ...i } = e;
    return n.content_type === o4.ContentInventoryEntryType.PLAYED_GAME
        ? (0, l.jsx)(ut, {
              entry: n,
              targetElementRef: t,
              isFirstApplicationOccurrence: i.isFirstApplicationOccurrence ?? !1,
          })
        : null;
}
function uF(e) {
    let { closePopout: n, ...t } = e;
    return (0, l.jsx)(uH, {
        onReaction: (e, i) => {
            (t.trackRankingItemInteraction(e, { destinationChannelId: i.id, destinationGuildId: i.guild_id }), n());
        },
        closePopout: n,
        onVoiceChannelPreview: (e) => {
            t.trackRankingItemInteraction(dN.PA.VOICE_CHANNEL_PREVIEWED, {
                destinationChannelId: e.id,
                destinationGuildId: e.guild_id,
            });
        },
        ...t,
    });
}
function uH(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case o4.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(c4, { ...t, entry: n });
        case o4.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uw, { ...t, entry: n });
        case o4.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uL, { ...t, entry: n });
        case o4.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uS, { ...t, entry: n });
        case o4.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(uI, { ...t, entry: n });
        case o4.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(cV, { ...t, entry: n });
        default:
            return null;
    }
}
let uV = s.memo(function (e) {
    let { index: n, ref: i, ...r } = e,
        a = s.useRef(null),
        [o, d] = s.useState("default"),
        [c, h] = s.useState(!1),
        m = (0, j.rm)(`${n}`),
        p = ee.default.getCurrentUser()?.isStaff(),
        { isRich: g, appName: f } = (0, cH.u)(r.entry);
    !(function (e) {
        let { markAsVisible: n } = s.useContext(dc);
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
        [E, y] = s.useState(!1),
        [b, _] = s.useState(!1),
        T = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled);
    (s.useEffect(() => {
        E && T && _(!0);
    }, [E, T]),
        s.useLayoutEffect(() => {
            null != a.current && h(!0);
        }, []));
    let N = s.useCallback(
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
        S = s.useCallback(
            function (e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                dS(e, { ...x, ...n });
            },
            [x],
        ),
        R = s.useMemo(
            () =>
                u().throttle(
                    (e) => {
                        dS(dN.PA.CARD_POPOUT_OPEN, e);
                    },
                    2e3,
                    { leading: !0, trailing: !1 },
                ),
            [],
        ),
        L = s.useCallback(() => {
            ((I.current = !1),
                setTimeout(() => {
                    I.current || (y(!1), _(T));
                }, 100));
        }, [T]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            c && (0, l.jsx)(uG, { ...r, targetElementRef: a }),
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
                        return (0, l.jsx)(uE.J.Provider, {
                            value: L,
                            children: (0, l.jsx)(uF, {
                                closePopout: n,
                                updatePopoutPosition: v,
                                trackRankingItemInteraction: S,
                                ...r,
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
                        return (0, l.jsx)(tY.D, {
                            ...e,
                            ...m,
                            role: "button",
                            innerRef: a,
                            focusProps: { offset: { top: 4, bottom: 4, left: 4, right: 4 } },
                            onClick: () => {
                                E || y(!0);
                            },
                            onContextMenu: N,
                            children: (0, l.jsx)(uU, {
                                ...r,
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
var uB = t(531685),
    uW = t(99066),
    uY = t(376261),
    uz = t(574520),
    uX = t(99753),
    uq = t(136722),
    u$ = t(949744);
let uK = [],
    uZ = new Set(),
    uQ = new Set();
var uJ = t(214693);
let u0 = new Set([
    o4.ContentInventoryEntryType.PLAYED_GAME,
    o4.ContentInventoryEntryType.WATCHED_MEDIA,
    o4.ContentInventoryEntryType.TOP_GAME,
    o4.ContentInventoryEntryType.TOP_ARTIST,
    o4.ContentInventoryEntryType.LISTENED_SESSION,
    o4.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var u1 = t(498642);
let u2 = (0, aB.mj)({
    name: "2026-10-contextual-referrals-server-channel-member-list",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var u6 = t(293860);
let u3 = { cooldownDurationMs: 60 * sO.A.Millis.DAY };
function u5(e) {
    let { guildId: n } = e,
        t = (function (e) {
            let { isInTreatment: n } = {
                    isInTreatment: u2.useConfig({ location: "ContextualReferralServerChannelMemberListEmbed" })
                        .showEmbed,
                },
                { isBaseEligible: t } = sU(),
                i = (0, A.bG)([u1.A], () => u1.A.getMemberCount(e), [e]);
            return null != e && !!t && !!n && null != i && !(i >= 200);
        })(n);
    return (0, l.jsx)(lq.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: u3,
        groupName: l5.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(sW, {
                      className: u6.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST,
                      markAsDismissed: t,
                      title: z.intl.string(z.t.GCMMir),
                      body: z.intl.string(z.t["0gqEHu"]),
                  });
        },
    });
}
var u9 = t(728321),
    u7 = t(282006);
let u8 = er.Ay.getEnableHardwareAcceleration(),
    u4 = { origin: { x: 38, y: 11 }, targetWidth: 232, targetHeight: 40, offset: { x: 0, y: 0 } },
    he = s.memo(function (e) {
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
                nameplate: j,
                ...y
            } = e,
            _ = s.useRef(null),
            [T, N] = s.useState(!1),
            v = null != E ? new Date(E) : null,
            { analyticsLocations: S } = (0, P.Ay)(),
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
                            n = l6.A.isInChannel(eU.Ay.getVoiceChannelId(), c.id);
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
            position: b.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: O,
            shouldShow: T,
            onRequestClose: () => {
                N(!1);
            },
            children: (e) => {
                let { onClick: t, onMouseDown: s, ...a } = e;
                return (0, l.jsx)(ea.A, {
                    ref: _,
                    className: ec.Dc,
                    onContextMenu: R,
                    shouldAnimateStatus: u8,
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
                    selected: T,
                    itemProps: y,
                    nameplate: j,
                    onClick: (e) => {
                        e.shiftKey ? O?.() : N((e) => !e);
                    },
                    onMouseDown: (e) => {
                        T ? e.stopPropagation() : s?.(e);
                    },
                    ...a,
                });
            },
        });
    }),
    hn = s.memo(function (e) {
        let { colorRoleId: n, ...t } = e,
            { channel: i, user: s, index: r } = e,
            a = (0, j.rm)(`${r}`),
            o = (0, A.bG)([J.A], () => J.A.isTyping(i.id, s.id)),
            d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            c = (0, A.bG)([B.A], () => (null != n ? B.A.getRole(i.guild_id, n)?.name : void 0), [i, n]),
            u = (0, D.r)({ user: s, guildId: i.guild_id });
        return (0, l.jsx)(he, { ...t, ...a, isTyping: o, currentUser: d, colorRoleName: c, nameplate: u });
    });
function ht(e) {
    let { index: n } = e,
        t = (0, j.rm)(`${n}`);
    return (0, l.jsx)(ea.A, { itemProps: t });
}
class hi extends s.Component {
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
        if (r?.id === dI) return (0, s.createElement)(db, { ...r, key: `section-${n}` });
        if (0 === n) {
            let { key: e } = r;
            return (0, l.jsx)(
                u9.A,
                {
                    tutorialId: "whos-online",
                    position: "left",
                    inlineSpecs: u4,
                    children: (0, s.createElement)(u7.Y, {
                        ...r,
                        key: `section-${e}`,
                        guildId: i.guild_id,
                        className: ec.lL,
                    }),
                },
                `section-${n}`,
            );
        }
        return (0, s.createElement)(u7.Y, { ...r, key: `section-${n}`, guildId: i.guild_id, className: ec.lL });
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
            if (null != n && n.type === dT.S9.CONTENT_INVENTORY) {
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
            if (r.type === dT.S9.MEMBER && "user" in r) {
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
                    hn,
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
            if (r.type === dT.S9.CONTENT_INVENTORY) {
                let e = `content-inventory-${r.entry.id}`;
                null != r.entry.original_id && (e += `-${r.entry.original_id}`);
                let n = this.getFirstApplicationIdOccurrences().has(r.entry.id);
                return (0, l.jsx)(
                    uV,
                    { ...r, channel: this.props.channel, index: i, isFirstApplicationOccurrence: n },
                    e,
                );
            }
            if (r.type === dT.S9.HIDDEN_CONTENT_INVENTORY) return (0, l.jsx)(d_, {}, "content-inventory-hidden-entry");
        }
        return (0, l.jsx)(ht, { index: i }, `placeholder-${n}:${t}`);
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
        if (e?.id === dI) return e;
    };
    hasContentFeed = () => null != this.getContentFeedGroup();
    getRowHeightComputer = () => {
        let e = this.getContentFeedGroup(),
            { rowHeight: n } = this.props;
        if (null != e) {
            let { rows: t } = this.props,
                i = e.index;
            return function (e, l) {
                return 0 === e ? uk(t[i + 1 + l]) : n;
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
            .filter(sq.Vq);
        if (0 === t.length) return;
        let i = t.reduce(
            (e, n) => (
                n.type !== dT.S9.MEMBER ||
                    (e.num_users_visible++,
                    n.isMobileOnline && e.num_users_visible_with_mobile_indicator++,
                    null != n.activities &&
                        n.activities.length > 0 &&
                        (e.num_users_visible_with_activity++,
                        n.activities.some((e) => e.type === o9.$.PLAYING) && e.num_users_visible_with_game_activity++),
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
            children: (s) =>
                (0, l.jsx)(ru.V0, {
                    children: (r) =>
                        (0, l.jsx)("aside", {
                            className: a()(ec.yg, ec.ML),
                            "aria-labelledby": r,
                            children: (0, l.jsx)(rJ.F, {
                                component: (0, l.jsx)(r0.A, {
                                    children: (0, l.jsx)(rJ.H, {
                                        id: r,
                                        children: z.intl.format(z.t.JBQxV6, {
                                            channel: (0, iA.m1)(t, ee.default, l2.A),
                                        }),
                                    }),
                                }),
                                children: (0, l.jsx)(j.PR, {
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
function hl(e) {
    let { channel: n, className: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(M.A.MEMBER_LIST),
        r = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        o = (0, A.cf)([dT.Ay], () => dT.Ay.getProps(n.guild_id, n.id)),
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
                                    return ((0, us.v)([...r.current], [...e]) || (r.current = e), r.current);
                                }, [n]);
                            s.useEffect(() => {
                                null != l &&
                                    Array.from(a).forEach((e) => {
                                        u$.A.requestMember(l, e);
                                    });
                            }, [a, l]);
                            let o = (0, A.yK)(
                                    [K.Ay],
                                    () => {
                                        if (null == l) return uK;
                                        let e = [];
                                        for (let n of a) K.Ay.isMember(l, n) && e.push(n);
                                        return e;
                                    },
                                    [a, l],
                                ),
                                d = s.useMemo(() => {
                                    if (null == i || 0 === o.length) return uZ;
                                    let e = new Set();
                                    for (let n of o) {
                                        let t = el.cc({ user: n, context: i });
                                        uq.zy(t, Y.xB.VIEW_CHANNEL) && e.add(n);
                                    }
                                    return e;
                                }, [o, i]);
                            return s.useMemo(() => n?.filter((e) => d.has(e.author_id)), [n, d]);
                        })({
                            entries:
                                ((n = (0, uJ.A)({ id: dN.X1.GLOBAL_FEED })),
                                (i = (0, A.yK)([uz.A], () => n?.filter((e) => !uz.A.isAuthorLeftVoice(e)) ?? [], [n])),
                                null == n ? void 0 : i),
                            channelId: e,
                        }),
                        { entries: a, filteredIds: o } =
                            ((t = s.useMemo(() => r?.filter((e) => u0.has(e.content_type)), [r])),
                            (l = (0, A.bG)(
                                [df.A, uX.A],
                                () => {
                                    let e = uX.A.getDebugImpressionCappingDisabled();
                                    return !(0, uW.sE)("useFilterImpressionCappedContent") || e
                                        ? uQ
                                        : df.A.getImpressionCappedItemIds();
                                },
                                [t],
                            )),
                            s.useMemo(() => {
                                if (null == t) return { entries: t, filteredIds: uQ };
                                let e = new Set();
                                return {
                                    entries: t.filter((n) => !!(0, dG.JM)(n) || !l.has(n.id) || (e.add(n.id), !1)),
                                    filteredIds: e,
                                };
                            }, [t, l])),
                        d = (0, A.bG)([uX.A], () => uX.A.getFeedRequestId(dN.X1.GLOBAL_FEED)),
                        c = s.useContext(dc).useInjectEntriesWithPreviewData(a),
                        u = s.useMemo(() => new Set(a?.map(uz.$)), [a]);
                    return {
                        requestId: d,
                        entries: s.useMemo(
                            () =>
                                c?.filter(
                                    (e) =>
                                        e.content_type !== o4.ContentInventoryEntryType.LAUNCHED_ACTIVITY ||
                                        u.has((0, uz.$)(e)),
                                ),
                            [c, u],
                        ),
                        impressionCappedEntryIds: o,
                    };
                })(l),
                h = (0, A.bG)([df.A], () => df.A.hidden),
                m = (0, A.bG)([uB.A], () => uB.A.isFocused()),
                p = (0, A.bG)([ek.A], () => ek.A.getChannel(l)),
                g = (0, A.bG)([t0.A], () => t0.A.getGuild(r), [r]),
                f = ((0, uY.T)(g) ?? !1) && p?.isForumChannel() === !1,
                [x, I, E, C] = s.useMemo(() => {
                    let e;
                    if (null == c || 0 === c.length || null == d || !f) return [n, t, i];
                    let s = a ? c.length : 3,
                        u = c.slice(0, s);
                    e = h
                        ? [{ type: dT.S9.HIDDEN_CONTENT_INVENTORY }]
                        : u.map((e) => ({ type: dT.S9.CONTENT_INVENTORY, entry: e, requestId: d }));
                    let A = {
                        id: dI,
                        type: dT.S9.CONTENT_INVENTORY_GROUP,
                        key: dI,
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
                        feedHeight: e.map(uk).reduce((e, n) => e + n, 0),
                    };
                    return [[A, ...n], [...t, A, ...e], Math.random(), e];
                }, [l, c, a, n, r, d, t, i, h, f]),
                j = s.useRef(0),
                y = s.useRef(c),
                b = s.useRef(void 0),
                _ = s.useRef({ impressionCappedEntryIds: u }),
                T = s.useCallback(
                    (e) => {
                        let n = Math.floor(e / 72),
                            t = Math.min(C?.length ?? 0, n);
                        j.current = Math.max(j.current, t);
                    },
                    [C],
                );
            return (
                s.useEffect(() => {
                    y.current = c;
                }, [c]),
                s.useEffect(() => {
                    _.current = { impressionCappedEntryIds: u };
                }, [u]),
                s.useEffect(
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
                                (dv(eo.HAw.RANKING_ITEMS_SEEN_MUST_BE_SAMPLED, {
                                    request_id: d,
                                    first_shown_at: b.current,
                                    item_ids: n,
                                    surface_type: dN.UG.GUILD_MEMBER_LIST,
                                    channel_id: l,
                                    guild_id: r,
                                    all_item_ids: e,
                                    impression_capped_item_ids: [..._.current.impressionCappedEntryIds],
                                }),
                                (0, uW.sE)("useInjectContentInventoryFeed") &&
                                    eq.h.dispatch({ type: "CONTENT_INVENTORY_TRACK_ITEM_IMPRESSIONS", itemIds: n }));
                        }
                    ),
                    [d, l, r, h, m, f],
                ),
                { groups: x, rows: I, version: E, updateMaxRowSeen: T }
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
    let g = (0, o7.W)("lg") + (0, o7.W)("xxs"),
        f = s.useCallback(
            (e, n) => {
                let t = m.current;
                if (null == t) return;
                let i = n === dE || n === dC ? 0 : parseInt(n, 10),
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
        E = (0, y.Ay)({ id: `members-${n.id}`, setFocus: f, isEnabled: r, scrollToStart: x, scrollToEnd: I });
    return (0, l.jsx)(P.f5, {
        value: i,
        children: (0, l.jsxs)("div", {
            ref: p,
            tabIndex: -1,
            className: a()(ec.kL, t),
            children: [
                (0, l.jsx)(u5, { guildId: n.guild_id }),
                (0, l.jsx)(j.hD, {
                    navigator: E,
                    children: (0, l.jsx)(hi, {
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
function hs(e) {
    let { channel: n, className: t } = e,
        i = s.useDeferredValue(n);
    return s.useMemo(() => (0, l.jsx)(du, { children: (0, l.jsx)(hl, { channel: i, className: t }) }), [i, t]);
}
var hr = t(888904);
let ha = () => (
    s.useEffect(() => {
        eR.Ay.trackWithMetadata(eo.HAw.GUILD_OUTAGE_VIEWED, {});
    }, []),
    (0, l.jsxs)("div", {
        className: hr.kL,
        children: [
            (0, l.jsxs)(lF.A, {
                keepToastsBelow: !0,
                toolbar: (0, l.jsx)(s.Fragment, {}),
                children: [
                    (0, l.jsx)(lF.A.Icon, { icon: dW.TextIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(lF.A.Title, { children: z.intl.string(z.t["8LKchl"]) }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: hr.Qs,
                children: [
                    (0, l.jsx)(R.D, {
                        className: hr.Zd,
                        variant: "heading-lg/medium",
                        children: z.intl.string(z.t.m9gRVN),
                    }),
                    (0, l.jsx)(_.E, {
                        className: hr.fh,
                        variant: "body-md/normal",
                        children: z.intl.string(z.t.wC3j56),
                    }),
                ],
            }),
        ],
    })
);
var ho = t(909735),
    hd = t(205375),
    hc = t(108926),
    hu = t(746080),
    hh = t(516607),
    hA = t(999900);
function hm() {
    return (0, l.jsx)("div", { className: hA.wG, children: (0, l.jsx)(g.y, {}) });
}
let hp = (0, tR.Fe)({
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
    renderLoader: hm,
    name: "ForumChannel",
});
function hg() {
    return Promise.all([
        t.e(991625),
        t.e(280574),
        t.e(401425),
        t.e(113561),
        t.e(368991),
        t.e(655282),
        t.e(272807),
        t.e(593779),
        t.e(918221),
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
        t.e(880186),
        t.e(253768),
        t.e(971848),
        t.e(798533),
        t.e(249727),
        t.e(784573),
        t.e(258398),
        t.e(658216),
        t.e(700792),
        t.e(552172),
        t.e(144179),
        t.e(437961),
        t.e(309291),
        t.e(528384),
        t.e(886913),
        t.e(829260),
        t.e(555732),
        t.e(255895),
        t.e(746479),
        t.e(749736),
        t.e(119454),
        t.e(124916),
        t.e(795752),
        t.e(79216),
        t.e(545006),
        t.e(419360),
        t.e(949013),
        t.e(202669),
        t.e(256373),
        t.e(998882),
        t.e(587732),
        t.e(499353),
        t.e(297663),
        t.e(40811),
        t.e(420577),
        t.e(961246),
        t.e(360536),
        t.e(704374),
        t.e(830224),
        t.e(300619),
        t.e(465694),
        t.e(874821),
        t.e(13107),
        t.e(932011),
        t.e(528966),
        t.e(769014),
        t.e(736793),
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
let hf = (0, tR.Fe)({ createPromise: hg, webpackId: 540462, name: "ChannelCall", renderLoader: hm });
function hx() {
    return Promise.all([
        t.e(834541),
        t.e(103377),
        t.e(368991),
        t.e(280574),
        t.e(655282),
        t.e(272807),
        t.e(593779),
        t.e(918221),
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
        t.e(258398),
        t.e(700792),
        t.e(552172),
        t.e(144179),
        t.e(437961),
        t.e(309291),
        t.e(528384),
        t.e(886913),
        t.e(829260),
        t.e(555732),
        t.e(255895),
        t.e(746479),
        t.e(749736),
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
let hI = (0, tR.Fe)({ createPromise: hx, webpackId: 293785, name: "StageChannelCall", renderLoader: hm }),
    hE = (0, tR.Fe)({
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
            return (0, l.jsx)(s6, {});
        },
    }),
    hC = (0, tR.Fe)({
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
    hj = (0, tR.Fe)({
        createPromise: () =>
            Promise.all([t.e(276604), t.e(269178), t.e(51919), t.e(53923), t.e(90445)]).then(t.bind(t, 839964)),
        webpackId: 839964,
        name: "FriendsSidebar",
    });
function hy(e) {
    let { channel: n, guild: t, showTopic: i } = e,
        s = (0, sb.ZF)(n, "channel_header_label");
    return (0, l.jsxs)(l.Fragment, {
        children: [s ? (0, l.jsx)(sb.yw, { channel: n }) : null, i ? (0, ip.EP)(n, t, s ? "bar" : "dot") : null],
    });
}
class hb extends s.PureComponent {
    state = { topicExpanded: !1, threadSidebarWidth: void 0, isThreadSidebarFloating: !1 };
    componentDidMount() {
        ((0, rZ.d0)("guild_channel"), this.maybePreloadChannelCall());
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
        return null != e && ((0, o2.ZV)(e.type) || null != n);
    }
    maybePreloadChannelCall() {
        let e = this.props.channel?.type;
        e === eo.rbe.GUILD_VOICE || (e === eo.rbe.GUILD_STAGE_VOICE && this.props.isStageUnifiedCall)
            ? hg()
            : e === eo.rbe.GUILD_STAGE_VOICE && hx();
    }
    handleTitleParentClick = () => {
        let { parentChannel: e } = this.props;
        null != e && (0, ik.iN)(e.id);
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
            (0, td.openUserProfileModal)({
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
                    t.e(935483),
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
        return e?.hasFlag(hu.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)
            ? (0, l.jsx)(ll.A, { channelId: e.id, showTrailingDivider: !0 })
            : null;
    };
    renderClipsEnabledIndicatorToolbarItem = () => {
        let { inCall: e, voiceChannel: n } = this.props;
        return e ? (0, l.jsx)(t_.A, { channelId: null != n ? n.id : null }) : null;
    };
    renderStreamQualityLiveIndicatorToolbarItem = () => {
        let { selectedParticipant: e, premiumIndicatorEnabled: n } = this.props;
        return e?.type !== cr.lp.STREAM
            ? null
            : (0, l.jsx)(
                  lt.A,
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
                    o.push((0, l.jsx)(l8, { channel: e }, "calls")),
                    o.push((0, l.jsx)(lj.A, { channel: e }, "pins")),
                    o.push((0, l.jsx)(l4.Ay, { channel: e, tooltip: z.intl.string(z.t["PWkO7+"]) }, "invite")),
                    null != a && o.push((0, l.jsx)(nK, { channelId: e.id }, "chat")),
                    o.push((0, l.jsx)(sf, { channel: e, showCallOrActivityPanel: i || s || r }, "profile")),
                    o.push((0, l.jsx)(so, { channel: e }, "safety_tools")));
                break;
            case eo.rbe.GROUP_DM:
                (o.push(this.renderJoinRequestInterviewButtons()),
                    o.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    o.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    o.push((0, l.jsx)(l8, { channel: e }, "calls")),
                    o.push((0, l.jsx)(lj.A, { channel: e }, "pins")),
                    e.isManaged() ||
                        o.push((0, l.jsx)(l4.Ay, { channel: e, tooltip: z.intl.string(z.t.NB5DFD) }, "invite")),
                    o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                (e.isModeratorReportChannel() && o.push((0, l.jsx)(iz, { channel: e })),
                    null == n || n.isForumLikeChannel() || o.push((0, l.jsx)(rF.A, { channel: n }, "browser")),
                    e.isVocalThread() && o.push((0, l.jsx)(sh, { channel: e }, "thread-call")),
                    o.push((0, l.jsx)(iJ, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(lj.A, { channel: e }, "pins")),
                    e.isArchivedThread() || o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")),
                    null != n && (0, eI.pk)(e) && o.push((0, l.jsx)(lN, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(rW, { channel: e }, "threads-overflow")));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
                (o.push((0, l.jsx)(rF.A, { channel: e }, "browser")),
                    t || o.push((0, l.jsx)(nJ.A, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(lj.A, { channel: e }, "pins")),
                    (0, tS.PD)(e.guild_id, "channel_header") && o.push((0, l.jsx)(lC, {}, "conversations")),
                    o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")),
                    (0, eI.pk)(e) && o.push((0, l.jsx)(lN, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(tv, { channel: e }, "conjure-close")));
                break;
            case eo.rbe.GUILD_APP:
                if (this.props.isAppChannelChatExpanded) {
                    (o.push((0, l.jsx)(rF.A, { channel: e }, "browser")),
                        t || o.push((0, l.jsx)(nJ.A, { channel: e }, "notifications")),
                        o.push((0, l.jsx)(lj.A, { channel: e }, "pins")),
                        o.push((0, l.jsx)(nQ, { channelId: e.id }, "members")));
                    break;
                }
                o.push((0, l.jsx)(tx, { channel: e, isLurking: t }, "app-channel-actions"));
                break;
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
                (e.isGameInvitesChannel() && o.push((0, l.jsx)(lG, {}, "game-invite-channel-learn-more")),
                    t ||
                        (o.push((0, l.jsx)(lD, { channel: e }, "forum-onboarding")),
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
                  className: hA.u8,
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
        (d()(null != e, "Missing channel in Channel.renderHeaderBar"),
            d()(null != n, "Should not be null if channel is not null."));
        let A = e.isDM() && !e.isSystemDM() ? this.openUserProfile : u ? () => (0, ik.iN)(e.id) : void 0,
            m = t?.guild_id != null && t?.id != null ? this.handleTitleParentClick : void 0,
            p = this.shouldRenderCall(),
            g = r || o,
            I = p || g;
        return (0, l.jsxs)("div", {
            className: hA.SC,
            children: [
                (0, l.jsx)(x.N, {
                    theme: c && p ? eo.NJ8.DARK : void 0,
                    children: (r) =>
                        (0, l.jsxs)(
                            lF.A,
                            {
                                guildId: s,
                                channelId: e.id,
                                channelType: e.type,
                                hideSearch: e.isDirectory(),
                                toolbar: this.renderHeaderToolbar(),
                                mobileToolbar: this.renderMobileToolbar(),
                                className: a()(hA.DD, r, { [hA.zh]: e.type === eo.rbe.GROUP_DM }),
                                transparent: I,
                                hidden: o,
                                keepToastsBelow: !0,
                                "aria-label": z.intl.string(z.t.BIYAqa),
                                children: [
                                    u && (0, l.jsx)(ip.i$, { channel: e, guild: i, caretPosition: "right" }),
                                    (0, ip.zF)({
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
                                    (0, l.jsx)(hy, { channel: e, guild: i, showTopic: !h && !u }),
                                    h
                                        ? (0, l.jsx)("div", {
                                              className: hA.u8,
                                              children: (0, l.jsx)(nH, { channel: e }),
                                          })
                                        : u
                                          ? (0, l.jsx)("div", {
                                                className: hA.u8,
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
                (0, l.jsx)(s0.A, { channelId: e.id }),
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
                if (!n) return (0, l.jsx)(hI, { channel: e, popoutType: ty.N.NO_POPOUT }, e.id);
            case eo.rbe.GUILD_VOICE:
            case eo.rbe.DM:
            case eo.rbe.GROUP_DM:
            case eo.rbe.PUBLIC_THREAD:
            case eo.rbe.PRIVATE_THREAD:
                let t = this.props.height - 200;
                return (0, l.jsx)(
                    hf,
                    {
                        channel: e,
                        renderExternalHeader: this.renderHeaderBar,
                        maxHeight: t,
                        popoutType: ty.N.NO_POPOUT,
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
            spoilerGatingChannelId: s,
            showCall: r,
        } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderChat"), t))
            return (d()(null != n, "premium channels must exist within a guild"),
            e?.isRoleSubscriptionTemplatePreviewChannel())
                ? (0, l.jsx)(lu, { guildId: n.id })
                : (0, l.jsx)(ls.H, { guildId: n.id, children: (0, l.jsx)(lx, { channelId: e.id, guildId: n.id }) });
        if (i) return (0, l.jsx)(oJ, { guild: n, channel: e });
        if (null != s) return (0, l.jsx)(ix.A, { guild: n, channelId: s });
        if (e.isGuildVocal() || (e.isVocalThread() && r)) return null;
        if (e.isDirectory())
            return (
                d()(null != n, "directory channels must exist within a guild"), (0, l.jsx)(ic, { channel: e, guild: n })
            );
        if (e.isForumLikeChannel()) {
            d()(null != n, "forum channels must exist within a guild");
            let t = {
                isThreadSidebarFloating: this.state.isThreadSidebarFloating,
                threadSidebarWidth: this.state.threadSidebarWidth,
            };
            return (0, l.jsx)(hp, { channel: e, guild: n, sidebarState: t }, e.id);
        }
        return (e.type !== eo.rbe.GUILD_APP || this.props.isAppChannelChatExpanded) &&
            null == this.props.dmAppChannelApplicationId
            ? (0, l.jsx)(im.A, { channel: e, guild: n, chatInputType: tb.oU.NORMAL }, null != n ? n.id : "home")
            : (0, l.jsx)(nG, { channel: e }, e.id);
    }
    renderSidebar() {
        let {
            channel: e,
            parentChannel: n,
            guild: t,
            needSubscriptionToAccess: i,
            section: s,
            showCall: r,
            showActivityPanel: a,
            showFramePanel: o,
        } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderSidebar"), __OVERLAY__ || i));
        else if (s === eo.YvQ.PROFILE && e.isPrivate() && !r && !a && !o)
            return (0, l.jsx)(oq, { channel: e }, `private-channel-profile-${e.id}`);
        else if (s === eo.YvQ.MEMBERS)
            switch (e.type) {
                case eo.rbe.GROUP_DM:
                    return (0, l.jsx)(sJ, { channel: e }, `private-channel-recipients-${e.id}`);
                case eo.rbe.GUILD_DIRECTORY:
                case eo.rbe.GUILD_FORUM:
                case eo.rbe.GUILD_MEDIA:
                case eo.rbe.GUILD_ANNOUNCEMENT:
                case eo.rbe.GUILD_TEXT:
                case eo.rbe.GUILD_APP:
                    let c = !0 === eo.kvI.GUILD_THREADS_ONLY.has(e.type) ? e.id : (e.guild_id ?? e.id);
                    return (0, l.jsx)(hs, { channel: e }, `channel-members-${c}`);
                case eo.rbe.ANNOUNCEMENT_THREAD:
                    if (null != n) return (0, l.jsx)(hs, { channel: n }, `channel-members-${n.id}`);
                    break;
                case eo.rbe.PUBLIC_THREAD:
                case eo.rbe.PRIVATE_THREAD:
                    if (!e.isArchivedThread() && null != t)
                        return (0, l.jsx)(ep, { channel: e, guild: t }, `channel-members-${e.id}`);
            }
        else if (s === eo.YvQ.SEARCH) return (0, l.jsx)(hE, { guildId: t?.id, channelId: e.id });
        return null;
    }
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
                        { onCloseCallback: () => li(sC.REAL_NAME_PROMPT, n), modalKey: "Guild Hub Real Name Modal" },
                    ),
                s &&
                    (0, p.mM)(
                        async () => {
                            let { default: e } = await Promise.all([t.e(99643), t.e(217388)]).then(t.bind(t, 538471));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => (0, o0.ry)(n, r), modalKey: "Guild Welcome Screen Modal" },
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
            } = this.props;
        if (null == s && null == i) return null;
        if (t === eo.YvQ.SIDEBAR_CHAT && null != i) {
            if (a || null != o) return null;
            switch (i.type) {
                case s5.PE.CREATE_THREAD:
                    if (n?.isForumLikeChannel()) return null;
                    e = (0, l.jsx)(rM, {
                        parentChannelId: i.parentChannelId,
                        parentMessageId: i.parentMessageId,
                        location: i.location,
                    });
                    break;
                case s5.PE.VIEW_MOD_REPORT:
                    e = (0, l.jsx)(rK, { channelId: i.channelId, baseChannelId: i.baseChannelId });
                    break;
                case s5.PE.VIEW_CHANNEL: {
                    let t = ek.A.getChannel(i.channelId);
                    if (t?.isThread()) {
                        let t = n?.isForumLikeChannel() ? i7 : rK;
                        e = (0, l.jsx)(t, { channelId: i.channelId });
                        break;
                    }
                    if (this.isChatInSidebar()) {
                        e = (0, l.jsx)(hc.A, { channelId: i.channelId, baseChannelId: i.channelId });
                        break;
                    }
                    return null;
                }
                case s5.PE.VIEW_MESSAGE_REQUEST:
                default:
                    return null;
            }
        }
        if (null != s && null == e)
            if (s.type !== s5.QV.GUILD_MEMBER_MOD_VIEW) return null;
            else {
                let { guildId: e, userId: n, moderatorReportId: t } = s.details;
                return (0, l.jsx)("div", {
                    style: { width: 480 },
                    className: hA.uC,
                    children: (0, l.jsx)(hC, {
                        guildId: e,
                        userId: n,
                        moderatorReportId: t,
                        onClose: () => s3.A.closeGuildSidebar(e),
                    }),
                });
            }
        if (null == e) return null;
        let d = r - 240 - (n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? 528 : 450);
        return (
            (d += 375),
            (0, l.jsx)(o5.A, {
                sidebarType:
                    n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? o5.X.PostSidebar : o5.X.ThreadSidebar,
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
        if (i) return (0, l.jsx)(ha, {});
        if (null == e) return (0, l.jsx)(hd.A, { channelId: this.props.channelId });
        let I = r === eo.YvQ.SIDEBAR_CHAT,
            E = (0, ho.UN)("Channel"),
            C = null != d && !I,
            j =
                ((0, o2.nO)(e.type) || this.props.isAppChannelChatExpanded) &&
                !o &&
                null == this.props.dmAppChannelApplicationId,
            y = n?.name,
            b = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("div", {
                        "data-has-border": e.type !== eo.rbe.GUILD_VOICE || !x,
                        className: a()(hA.TE, {
                            [hA.js]: (I && !E) || C,
                            [hA.Rs]: I ? !E || g : C || f,
                            [hA.jl]: I && g,
                        }),
                        children: [
                            j
                                ? (0, l.jsx)(ef.A, {
                                      style: { right: I ? p : void 0 },
                                      className: hA.x4,
                                      channel: e,
                                      draftType: i3.C.ChannelMessage,
                                  })
                                : null,
                            x || c ? null : this.renderHeaderBar(),
                            this.renderCall(),
                            this.renderEmbeddedActivityPanel(),
                            (0, l.jsxs)("div", {
                                className: a()(hA.Qs, { [hA.Oo]: s === eo.DUB.NO_CHAT }),
                                children: [this.renderChat(), this.renderSidebar()],
                            }),
                        ],
                    }),
                    this.renderThreadSidebar(),
                ],
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tL.HI, { location: y, subsection: t ?? void 0 }),
                u ? (0, l.jsx)("div", { className: hA.zP, children: b }) : b,
                f && (0, l.jsx)(hj, {}),
            ],
        });
    }
}
let h_ = (0, ex.A)(hb),
    hT = s.memo(function (e) {
        var n, t, i;
        let r,
            { providedChannel: a } = e,
            [o, d] = s.useState(null),
            c = (0, A.bG)([eU.Ay], () => eU.Ay.getChannelId()),
            g = (0, A.bG)([eU.Ay], () => eU.Ay.getVoiceChannelId()),
            f = (0, A.bG)([ek.A], () => a ?? ek.A.getChannel(c), [c, a]),
            x = (0, ih.DZ)(),
            C = (0, ih.e4)(f),
            j = (0, A.bG)([ek.A], () => ek.A.getChannel(g), [g]),
            y = C?.parent_id,
            b = (0, A.bG)([ek.A], () => ek.A.getChannel(y), [y]),
            _ = (0, A.bG)([t0.A], () => t0.A.getGuild(C?.guild_id), [C]),
            { needSubscriptionToAccess: T } = (0, lr.A)(C?.id ?? void 0),
            N = (0, A.bG)(
                [tj.A],
                () => {
                    let e = null != c ? tj.A.getParticipants(c) : [],
                        n = null != c ? tj.A.getActivityParticipants(c) : [];
                    return e.length - n.length > 0;
                },
                [c],
            ),
            v = (0, ln.A)(),
            S = (0, A.bG)([eU.Ay], () => (v?.channelId ?? eU.Ay.getVoiceChannelId()) === C?.id),
            R = (0, A.bG)([eC.Ay], () => (null != C ? eC.Ay.getSelfEmbeddedActivityForChannel(C.id) : null), [C]),
            L = (0, A.bG)([o3.A], () => o3.A.isConnected()),
            O = (0, eE.Ay)(L),
            M = L && !1 === O;
        s.useEffect(() => {
            S &&
                M &&
                null != R &&
                null != C &&
                I.A.selectParticipant(
                    C.id,
                    (0, tC.Qt)({ applicationId: R.applicationId, instanceId: R.compositeInstanceId }),
                );
        }, [M, C, S, R]);
        let P = (0, A.bG)([eC.Ay], () => eC.Ay.getCurrentEmbeddedActivity()),
            D = (0, A.bG)([eC.Ay], () => eC.Ay.getActivityPanelMode()),
            w = null != P && !(0, eT.A)(C?.id) && D === eZ.Gd.PANEL,
            k = (0, h.zy)().state?.hideThreadCallUI === !0,
            { threadVoiceActive: U, isUserInThisVoice: G } = (0, A.cf)([l6.A], () =>
                null != C && C.isVocalThread()
                    ? {
                          threadVoiceActive: !u().isEmpty(l6.A.getVoiceStatesForChannel(C.id)),
                          isUserInThisVoice: l6.A.isInChannel(C.id),
                      }
                    : { threadVoiceActive: !1, isUserInThisVoice: !1 },
            ),
            F = null != C && C.isPrivate() && !w && N,
            H = C?.isGuildVocal() || F || (U && (G || !k)),
            V = (0, s7.e)(C, "channel"),
            B = (0, A.bG)([nc.A], () => {
                let e = (0, tA.ny)(nc.A.getMainFrame());
                return e?.data.layoutMode === tA.y0.FOCUSED && e.intent === tA.sV.MAIN;
            }),
            { welcomeModalChannelId: W } = (0, h.zy)(),
            Y = (0, A.bG)([i$.A], () => null != C && i$.A.isLurking(C.guild_id), [C]),
            z = (0, A.bG)([o1.A], () => o1.A.hasSeen(C?.guild_id, Y), [C, Y]),
            X = (0, A.bG)(
                [tj.A, eC.Ay],
                () =>
                    null != eC.Ay.getConnectedActivityLocation() && eC.Ay.getActivityPanelMode() === eZ.Gd.PANEL
                        ? eC.Ay.getFocusedLayout() === eZ.E8.NO_CHAT
                            ? eo.DUB.NO_CHAT
                            : eo.DUB.NORMAL
                        : null != c
                          ? tj.A.getLayout(c)
                          : eo.DUB.NORMAL,
                [c],
            ),
            q =
                ((n = _?.id),
                (r = (0, A.bG)([t0.A, sE, ee.default, K.Ay], () => {
                    let e = t0.A.getGuild(n);
                    if (
                        e?.features.has(eo.GuildFeatures.HUB) !== !0 ||
                        !0 === sE.hasViewedPrompt(sC.REAL_NAME_PROMPT, e.id)
                    )
                        return null;
                    let t = ee.default.getCurrentUser();
                    if (null == t) return null;
                    let i = K.Ay.getMember(e.id, t?.id);
                    return i?.nick == null;
                })),
                s.useEffect(() => {
                    null != n && null != r && (r || li(sC.REAL_NAME_PROMPT, n));
                }, [r, n]),
                !0 === r),
            $ =
                ((t = _?.id),
                (0, A.bG)([ek.A, t0.A, eU.Ay], () => {
                    let e = t0.A.getGuild(t);
                    if (
                        !(
                            e?.features.has(eo.GuildFeatures.WELCOME_SCREEN_ENABLED) === !0 &&
                            e.features.has(eo.GuildFeatures.COMMUNITY)
                        ) ||
                        e.features.has(eo.GuildFeatures.GUILD_SERVER_GUIDE)
                    )
                        return !1;
                    let n = ek.A.getChannel(W);
                    return W === eU.Ay.getChannelId(t) && null != n && n.getGuildId() === e.id && (0, o2.ke)(n.type);
                })),
            { section: Q, channelSidebarState: J } = (0, A.cf)(
                [nE.Ay],
                () => ({ section: nE.Ay.getSection(c, C?.isDM()), channelSidebarState: nE.Ay.getSidebarState(c) }),
                [c, C],
            ),
            en = _?.id,
            et = (0, A.bG)([nE.Ay], () => nE.Ay.getGuildSidebarState(en), [en]),
            el = (0, sy.lI)(),
            es = (0, ni.qz)() && C?.type === eo.rbe.GUILD_APP;
        ((i = C?.id),
            s.useEffect(() => {
                if (es && null != i)
                    return tI.A.addRouteRewriter((e, n) => {
                        let { pathname: t, search: l, state: s } = e;
                        return "POP" === n || (0, ni.Dw)(l) || tE.exec(t)?.[1] !== i
                            ? null
                            : { path: (0, ni.gu)(t), state: s };
                    });
            }, [i, es]));
        let er = es && J?.type === s5.PE.VIEW_CHANNEL && J.channelId === C.id,
            ea = (0, iA.Ay)(C),
            ed = (0, iA.Ay)(C, !0),
            ec = (0, A.bG)([tj.A], () => (null != C ? tj.A.getSelectedParticipant(C.id) : null)),
            eu = (0, nt.vL)(C),
            eh = (0, ig.Uf)(C),
            eA = null != C && g === C.id,
            em = null != C && C.isGuildStageVoice(),
            { sidebarEnabled: ep, appBarToggleEnabled: eg } = i8.A.useConfig({ location: "Channel" }),
            ef = (0, le.c)(),
            ex = (0, A.bG)(
                [o6.A, nZ.A],
                () => {
                    let e = C?.guild_id ?? nZ.A.getGuildId();
                    return null != e && o6.A.isUnavailable(e);
                },
                [C],
            ),
            ej = ep && (0, i4.A)() && null != C && !ex && !C.isGuildVocal();
        (s.useEffect(() => (E.A.setFriendsSidebarAvailable(ej), () => E.A.setFriendsSidebarAvailable(!1)), [ej]),
            (function (e) {
                let { onTransition: n } = e;
                s.useEffect(() => {
                    async function e(e) {
                        let { location: t } = e,
                            i = (0, e_.H)(t);
                        if (null == i || !(0, eT.A)(i)) return;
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
                if (e?.location?.state?.stageInviteKey === hh.J2) {
                    let { channelId: n } = (0, sj.vu)(e?.location?.pathname) ?? {};
                    null != n && d(n);
                }
            }, []));
        let ey = { channel: C, inCurrentVoiceChannel: eA },
            eb = s.useRef(ey);
        (s.useEffect(() => {
            eb.current = ey;
        }),
            s.useEffect(() => {
                let { channel: e, inCurrentVoiceChannel: n } = eb.current;
                null != o && null != e && em && e.id === o && !n && ((0, s9.av)(e), d(null));
            }, [o, em]));
        let eN = (0, eI.cI)(C),
            ev = null != C && C.isPrivate(),
            eS = (0, eE.Ay)(ev),
            eR = (0, eE.Ay)(C?.id);
        s.useEffect(() => {
            let e = eS && !ev,
                n = eS && ev && C?.id !== eR;
            (e || n) && (0, iu.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: l5.i.AUTO });
        }, [C?.id, eR, ev, eS]);
        let eL = (0, p.Rv)(),
            eO = (0, no.a)(C);
        return (0, l.jsx)(h_, {
            guildId: C?.guild_id,
            channelId: c,
            channel: C,
            channelName: ea,
            formattedChannelName: ed,
            parentChannel: b,
            voiceChannel: j,
            layout: X,
            needSubscriptionToAccess: T,
            isLurking: Y,
            hasModalOpen: eL,
            section: Q,
            channelSidebarState: er ? void 0 : J,
            guildSidebarState: et,
            guild: _,
            showCall: !T && H,
            isStageUnifiedCall: V,
            showActivityPanel: w,
            showFramePanel: B,
            channelIsContentGated: eu,
            spoilerGatingChannelId: eh,
            isMobile: (0, A.bG)([Z.A], () => C?.type === eo.rbe.DM && Z.A.isMobileOnline(C.getRecipientId()), [C]),
            isUnavailable: ex,
            showRealNameModal: q,
            showWelcomeModal: !z && $,
            showFollowButton: (C?.type === eo.rbe.GUILD_ANNOUNCEMENT && _?.features.has(eo.GuildFeatures.NEWS)) || !1,
            ...(0, A.cf)([l6.A], () => ({ hasVideo: null != C && l6.A.hasVideo(C.id) }), [C]),
            inCall: eA,
            selectedParticipant: ec,
            showChannelSummaries: eN,
            showHeaderGuildBreadcrumb: x || el,
            isAppChannelChatExpanded: es,
            premiumIndicatorEnabled: !1,
            hasTextActivityInPanelMode: w,
            embeddedActivity: P,
            friendsSidebarExperimentEnabled: ep,
            canShowFriendsSidebar: ej,
            friendsSidebarAppBarToggleEnabled: eg,
            friendsSidebarCollapsed: ef,
            dmAppChannelApplicationId: eO,
        });
    });
