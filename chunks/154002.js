(t.r(n), t.d(n, { default: () => he }), t(321073));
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
    f = t(821609),
    x = t(43990),
    I = t(367513),
    E = t(604681),
    C = t(442433);
t(183994);
var y = t(837381),
    j = t(116903),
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
    k = t(485947),
    w = t(233824),
    U = t(69282),
    G = t(657048),
    F = t(361610),
    H = t(964486),
    V = t(36124),
    B = t(317525),
    W = t(219065),
    Y = t(818348),
    z = t(792996);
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
    ei = t(188567),
    el = t(488926),
    er = t(427262),
    es = t(253400),
    ea = t(110574),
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
            E = (0, y.rm)(s),
            j = (0, A.bG)([W.A], () => W.A.canUserViewChannel(n.id, i, s)),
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
                        (0, w.K4)({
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
                    lostPermissionTooltipText: j ? void 0 : z.intl.string(z.t["/QcoTz"]),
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
            : (0, l.jsxs)(k.A, {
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
                navigator: (0, j.Ay)({ id: n, setFocus: s, isEnabled: t, scrollToStart: o, scrollToEnd: d }),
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
        children: (0, l.jsx)(y.hD, {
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
    ey = t(164636),
    ej = t(293432),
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
    ek = t(128286),
    ew = t(734057),
    eU = t(309010),
    eG = t(795816),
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
    e1 = t(218461),
    e2 = t(234320),
    e3 = t(248310);
function e6(e) {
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
        className: e3.iE,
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
            x ? (0, l.jsx)(e0.A, { hasMentions: u > 0, truncatedCount: f > 99 ? "99+" : f, className: e3.qS }) : null,
        ],
    });
}
var e9 = t(538303);
let e5 = eW.DN.SIZE_32,
    e7 = { [eZ.E8.NO_CHAT]: e9.Oo, [eZ.E8.RESIZABLE]: e9.Ig };
function e8(e) {
    let { maxHeight: n, connectedLocation: t, renderExternalHeader: i } = e,
        s = (0, eV.A)(),
        o = (0, A.yK)([eC.Ay], () => eC.Ay.getEmbeddedActivitiesForLocationIncludingHidden(t), [t]),
        d = (0, e_.H)(t),
        c = (0, A.bG)([ew.A], () => ew.A.getChannel(d)),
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
        y = r.useRef(null),
        [j, b] = r.useState({ width: 0, height: 0 });
    r.useLayoutEffect(() => {
        if (null == y.current) return;
        let e = new ResizeObserver(() => {
            b({ width: y.current?.clientWidth ?? 0, height: y.current?.clientHeight ?? 0 });
        });
        return (e.observe(y.current), () => e.disconnect());
    }, []);
    let T = j.width / Math.max(j.height, 1) < eZ.B5,
        N = 0,
        v = 0,
        S = (0, eH.A)(s?.id);
    if (!S) {
        let e = j.width,
            n = j.height;
        T
            ? ((n = j.width / eZ.B5) > j.height && (e = (n = j.height) * eZ.B5), (v = (j.height - n) / 2))
            : ((e = Math.min(j.height * eZ.B5)) > j.width && (n = (e = j.width) / eZ.B5), (N = (j.width - e) / 2));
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
        k = (0, eX.G)();
    if (null == s) return null;
    let w = [];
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
                children: (0, l.jsx)("img", { src: e.getAvatarURL(c?.guild_id, e5), alt: t, className: e9.my }, e.id),
            },
            e.id,
        );
    }
    return (
        null != R &&
            (w = Array.from(R.embeddedActivity.userIds)
                .map((e) => ee.default.getUser(e))
                .filter((e) => null != e && void 0 !== e)),
        (0, l.jsx)(x.N, {
            theme: eo.NJ8.DARK,
            children: (e) =>
                (0, l.jsxs)("div", {
                    className: a()(e9.iE, e7[g], e),
                    ref: p,
                    style: D,
                    children: [
                        i?.(),
                        (0, l.jsx)(eO.A, { type: "embedded-activity", applicationId: s.id }),
                        (0, l.jsxs)("div", {
                            className: e9.lq,
                            children: [
                                f
                                    ? null
                                    : (0, l.jsx)("div", {
                                          className: e9.wx,
                                          children: (0, l.jsx)(_.E, {
                                              color: "text-strong",
                                              variant: "body-md/semibold",
                                              className: e9.qd,
                                              children: s?.name,
                                          }),
                                      }),
                                (0, l.jsx)("div", {
                                    className: a()(e9.ht, { [e9.kK]: S }),
                                    style: { paddingLeft: N, paddingRight: N, paddingTop: v, paddingBottom: v },
                                    ref: y,
                                    children: (0, l.jsx)(eB.A, { className: e9.pU, embedId: (0, ez.A)(t.id, s.id) }),
                                }),
                                null != L
                                    ? (0, l.jsxs)("div", {
                                          className: e9.qr,
                                          children: [
                                              (0, l.jsx)(eW.Ay, {
                                                  renderIcon: !1,
                                                  users: w,
                                                  size: e5,
                                                  max: 6,
                                                  renderUser: U,
                                              }),
                                              (0, l.jsxs)("div", {
                                                  className: e9.Hq,
                                                  children: [
                                                      (0, l.jsxs)("div", {
                                                          className: e9.qi,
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
                                                          className: e9.pt,
                                                          children: (0, l.jsx)(eD.A, {
                                                              applicationId: s.id,
                                                              location: t,
                                                              centerButton: !0,
                                                              color: "disconnect",
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                              k
                                                  ? (0, l.jsx)(ek.A, {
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
        } = (0, ey.cf)([eC.Ay], () => {
            let e = eC.Ay.getConnectedActivityLocation(),
                n = eC.Ay.getSelfEmbeddedActivityForLocation(e);
            return {
                connectedChannelId: (0, e_.H)(e),
                connectedActivity: n,
                activityPanelMode: eC.Ay.getActivityPanelMode(),
            };
        }),
        a = (0, ey.bG)([ej.A], () => ej.A.getWindowOpen(eo.MLl.ACTIVITY_POPOUT));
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
    nl = t(483510),
    nr = t(976860);
function ns(e) {
    let { channel: n } = e;
    return (0, l.jsx)(f.$, {
        onClick: function () {
            let e = n.getGuildId();
            (ei._.dispatch(eo.jej.SEARCH_RESULTS_CLOSE), (0, nr.pX)(eo.BVt.CHANNEL(e, n.id)), (0, nl.ci)(e, n.id));
        },
        variant: "secondary",
        size: "sm",
        text: z.intl.string(z.t.vLgj1J),
    });
}
var na = t(991690),
    no = t(70688),
    nd = t(995102),
    nc = t(288104),
    nu = t(857071),
    nh = t(233470),
    nA = t(260498),
    nm = t(95264),
    np = t(914315),
    ng = t(258576);
function nf(e) {
    let { channel: n } = e,
        t = n.guild_id ?? null,
        i = (0, np.A)(n, "ConjureAppChannelRemixButton"),
        s = (0, A.bG)([nu.A], () => null != t && nu.A.isLurking(t), [t]),
        a =
            (r.useEffect(() => {
                (0, nh.b8)();
            }, []),
            (0, A.bG)([nA.Ay], () => {
                let e = nA.Ay.getMaxProjects();
                return null != e && nA.Ay.hasFetchedOwnedProjects()
                    ? Math.max(0, e - nA.Ay.getOwnedProjects().length)
                    : null;
            }));
    return null == i || null == t || s || 0 === a
        ? null
        : (0, l.jsx)(f.$, {
              variant: "secondary",
              size: "sm",
              text: z.intl.string(ng.default.XWgAfc),
              onClick: () => (0, nm.A)(i, t),
          });
}
var nx = t(358618),
    nI = t(983851),
    nE = t(58736),
    nC = t(152916);
function ny(e) {
    let { frame: n } = e,
        t = (0, nC.A)(n);
    return null == t
        ? null
        : (0, l.jsx)(nE.Ay.Icon, {
              icon: t.muted ? nx.VoiceXIcon : nI.VoiceNormalIcon,
              tooltip: t.label,
              "aria-label": t.label,
              onClick: t.toggle,
          });
}
var nj = t(246338),
    nb = t(947162),
    n_ = t(672929),
    nT = t(534890);
function nN(e) {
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
    let a = (0, nl.HP)(n),
        o = (0, A.bG)([ew.A], () => ew.A.getBasicChannel(n)?.guild_id, [n]);
    return (0, l.jsx)(nE.In, {
        ref: i,
        tooltip: a ? z.intl.string(z.t["5MstTl"]) : z.intl.string(z.t.kkKapG),
        icon: nT.ChatIcon,
        iconSize: 20,
        onClick: () => {
            a
                ? (0, nl.m)(n)
                : ((0, nl.ci)(o, n),
                  setTimeout(() => ei._.dispatch(eo.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: n }), 0));
        },
        selected: a,
        badge: t,
    });
}
var nv = t(799704),
    nS = t(967198);
function nR(e) {
    let { channelId: n } = e,
        t = (0, A.bG)([nv.Ay], () => nv.Ay.getSection(n)),
        i = (0, A.bG)([nS.A], () => nS.A.getGuildId()),
        r = t === eo.YvQ.MEMBERS;
    return (0, l.jsx)(nE.In, {
        tooltip: r ? z.intl.string(z.t.Axvx8c) : z.intl.string(z.t.gxChDx),
        icon: S.GroupIcon,
        onClick: function () {
            (eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_TOGGLED, { channel_id: n, guild_id: i, member_list_open: !r }),
                E.A.toggleMembersSection());
        },
        selected: r,
    });
}
var nL = t(187360),
    nO = t(621466),
    nM = t(453903),
    nP = t(477782),
    nD = t(12470),
    nk = t(811893),
    nw = t(663417),
    nU = t(729475),
    nG = t(265872),
    nF = t(165862),
    nH = t(885574),
    nV = t(365199),
    nB = t(586486),
    nW = t(130332),
    nY = t(625180),
    nz = t(156548),
    nX = t(646973),
    nq = t(100663),
    n$ = t(475815),
    nK = t(615606),
    nZ = t(165610);
function nQ(e) {
    let { channel: n, isConjured: t, notificationItems: i } = e,
        [s, a] = r.useState(!1),
        o = r.useRef(null),
        d = (0, nB.A)(n, "app_channel_header"),
        c = (0, nK.q)(n)?.bot,
        u = r.useMemo(
            () => ({ type: na.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        h = (0, n_.A)(n.application_id ?? null, u),
        A = (0, nZ.x1)(h) && h.data.proxyTicketRefreshing,
        m = (0, nW.A)(n, "AppChannelHeaderOverflowMenu", { includeSettings: !1 }),
        p = null != m.edit,
        { canPopout: g, isPoppedOut: f, popOut: x, popIn: I } = (0, nX.A)(h),
        E = r.useCallback(() => {
            null == h || A || nY.A.refreshProxyTicket(h.id);
        }, [h, A]),
        C = z.intl.string(z.t["UKOtz+"]),
        y = (0, nZ.x1)(h);
    if (!y && null == c && null == d && !p && null == i) return null;
    function j() {
        return y
            ? (0, l.jsx)(nP.Dr, {
                  id: "reload-app",
                  label: z.intl.string(z.t.kHie4V),
                  action: E,
                  icon: nw.RefreshIcon,
                  leadingAccessory: { type: "icon", icon: nw.RefreshIcon },
                  disabled: A,
              })
            : null;
    }
    function b() {
        let e = (0, nZ.x1)(h) && !f ? (0, nz.fl)(h.id) : null;
        return null != e && (0, n$.Ub)(e)
            ? (0, l.jsx)(nP.Dr, {
                  id: "full-screen-app",
                  label: z.intl.string(z.t.OIDkcp),
                  icon: nU.FullscreenEnterIcon,
                  leadingAccessory: { type: "icon", icon: nU.FullscreenEnterIcon },
                  action: () => (0, n$.tl)(e),
              })
            : null;
    }
    return (0, l.jsx)(nG.Y, {
        targetElementRef: o,
        shouldShow: s,
        animation: nG.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: (e, n) => {
            if ("user:escape" === n && (0, nO.vq)(document.activeElement, HTMLIFrameElement)) return nM.oU;
            a(!1);
        },
        renderPopout: (e) => {
            let { closePopout: r } = e;
            return (0, l.jsxs)(nF.W, {
                "data-menu-migrated": !0,
                navId: "app-channel-header-overflow",
                onClose: r,
                onSelect: r,
                "aria-label": z.intl.string(z.t.Xm41aV),
                children: [
                    t
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  y
                                      ? (0, l.jsxs)(nP.rX, {
                                            children: [
                                                y
                                                    ? f
                                                        ? (0, l.jsx)(nP.Dr, {
                                                              id: "pop-in-app",
                                                              label: z.intl.string(z.t["NKV/MO"]),
                                                              icon: nD.WindowReturnIcon,
                                                              leadingAccessory: {
                                                                  type: "icon",
                                                                  icon: nD.WindowReturnIcon,
                                                              },
                                                              action: I,
                                                          })
                                                        : g
                                                          ? (0, l.jsx)(nP.Dr, {
                                                                id: "pop-out-app",
                                                                label: z.intl.string(z.t["3Zypbv"]),
                                                                icon: nk.WindowLaunchIcon,
                                                                leadingAccessory: {
                                                                    type: "icon",
                                                                    icon: nk.WindowLaunchIcon,
                                                                },
                                                                action: x,
                                                            })
                                                          : null
                                                    : null,
                                                b(),
                                                m.showOverlay,
                                            ],
                                        })
                                      : null,
                                  y || p ? (0, l.jsxs)(nP.rX, { children: [m.edit, m.devicePermissions, j()] }) : null,
                              ],
                          })
                        : y
                          ? (0, l.jsxs)(nP.rX, {
                                children: [
                                    b(),
                                    j(),
                                    (0, nZ.x1)(h)
                                        ? (0, l.jsx)(nP.Dr, {
                                              id: "close-app",
                                              label: z.intl.string(z.t.VkMnR2),
                                              action: () => (0, nb.A)(h.id),
                                              icon: no.DoorExitIcon,
                                              leadingAccessory: { type: "icon", icon: no.DoorExitIcon },
                                          })
                                        : null,
                                ],
                            })
                          : null,
                    null != i ? (0, l.jsx)(nP.rX, { children: i }) : null,
                    null != c || null != d
                        ? (0, l.jsxs)(nP.rX, {
                              children: [
                                  null != c
                                      ? (0, l.jsx)(nP.Dr, {
                                            id: "app-info",
                                            label: z.intl.string(z.t.Sh2z9g),
                                            action: () =>
                                                (0, nq.openUserProfileModal)({
                                                    userId: c.id,
                                                    guildId: n.guild_id,
                                                    channelId: n.id,
                                                }),
                                            leadingAccessory: { type: "icon", icon: nH.CircleInformationIcon },
                                        })
                                      : null,
                                  d,
                              ],
                          })
                        : null,
                ],
            });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nE.Ay.Icon, {
                ...e,
                ref: o,
                onClick: () => a((e) => !e),
                tooltip: t ? null : C,
                icon: nV.MoreHorizontalIcon,
                "aria-label": C,
                selected: t,
            });
        },
    });
}
function nJ(e) {
    let { frame: n } = e,
        { canPopout: t, isPoppedOut: i, popOut: r, popIn: s } = (0, nX.A)(n);
    return (0, nZ.x1)(n)
        ? i
            ? (0, l.jsx)(nE.In, {
                  icon: nD.WindowReturnIcon,
                  tooltip: z.intl.string(z.t["NKV/MO"]),
                  "aria-label": z.intl.string(z.t["NKV/MO"]),
                  onClick: s,
              })
            : t
              ? (0, l.jsx)(nE.In, {
                    icon: nk.WindowLaunchIcon,
                    tooltip: z.intl.string(z.t["3Zypbv"]),
                    "aria-label": z.intl.string(z.t["3Zypbv"]),
                    onClick: r,
                })
              : null
        : null;
}
function n0(e) {
    let { channel: n } = e,
        t = r.useMemo(
            () => ({ type: na.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        i = (0, n_.A)(n.application_id ?? null, t);
    return (0, l.jsx)(nJ, { frame: i });
}
function n1(e) {
    let { frame: n } = e;
    if (!(0, nZ.x1)(n)) return null;
    let t = z.intl.string(z.t.VkMnR2);
    return (0, l.jsx)(nE.Ay.Icon, {
        icon: no.DoorExitIcon,
        tooltip: t,
        "aria-label": t,
        onClick: () => (0, nb.A)(n.id),
    });
}
function n2(e) {
    let { channel: n, isLurking: t } = e,
        i = r.useMemo(
            () => ({ type: na.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        s = (0, n_.A)(n.application_id ?? null, i),
        a = (0, nd.A)(n),
        o = (0, nc.A)(n);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(n1, { frame: s }),
            (0, l.jsx)(nf, { channel: n }),
            (0, l.jsx)(ny, { frame: s }),
            (0, l.jsx)(nR, { channelId: n.id }),
            (0, l.jsx)(nN, { channelId: n.id }),
            (0, l.jsx)(nQ, {
                channel: n,
                isConjured: !0,
                notificationItems: t ? null : (0, l.jsxs)(l.Fragment, { children: [a, o] }),
            }),
        ],
    });
}
function n3(e) {
    let { channel: n, isLurking: t } = e;
    return (0, nj.w$)(n, "AppChannelHeaderActions")
        ? (0, l.jsx)(n2, { channel: n, isLurking: t })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(n0, { channel: n }),
                  t ? null : (0, l.jsx)(nL.A, { channel: n }),
                  (0, l.jsx)(nR, { channelId: n.id }),
                  (0, l.jsx)(nN, { channelId: n.id }),
                  (0, l.jsx)(nQ, { channel: n, isConjured: !1 }),
              ],
          });
}
var n6 = t(128376);
let n9 = /^\/channels\/[^/]+\/(\d+)\/\d+$/;
var n5 = t(568598),
    n7 = t(628983),
    n8 = t(164617),
    n4 = t(355622),
    te = t(689874),
    tn = t(631828),
    tt = t(627363),
    ti = t(91242),
    tl = t(499466);
function tr(e) {
    let { channel: n } = e,
        t = (0, A.bG)([ti.A], () => ti.A.getFramesForChannel(n.id).find((e) => (0, nZ.x1)(e)), [n.id]),
        i = (0, tt.YY)(t?.applicationId).data,
        r = (0, tl.m0)({ guildId: n.guild_id, location: "ConjureHostedAppCloseButton" });
    if (null == t || i?.conjureProjectId == null || !r) return null;
    let s = z.intl.string(ng.default["/TlGcK"]);
    return (0, l.jsx)(nE.Ay.Icon, {
        icon: no.DoorExitIcon,
        tooltip: s,
        "aria-label": s,
        onClick: () => (0, nb.A)(t.id),
    });
}
var ts = t(828488),
    ta = t(268218),
    to = t(726249),
    td = t(334738),
    tc = t(208882),
    tu = t(938764),
    th = t(519480),
    tA = t(352123),
    tm = t(302125),
    tp = t(130696);
let tg = function (e) {
    let { guild: n, onAddGuild: i } = e,
        s = r.useCallback(() => {
            (0, p.mM)(async () => {
                let { default: e } = await Promise.all([
                    t.e(683621),
                    t.e(711162),
                    t.e(401425),
                    t.e(258398),
                    t.e(159957),
                    t.e(658216),
                    t.e(728136),
                    t.e(680029),
                    t.e(635864),
                    t.e(447864),
                    t.e(794704),
                    t.e(119454),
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
        className: tp.h2,
        children: [
            (0, l.jsx)("img", { className: tp.hd, alt: "", src: t(668778) }),
            (0, l.jsx)(R.D, {
                className: tp._U,
                variant: "heading-xl/semibold",
                children: z.intl.format(z.t.vyvrpC, { guildName: n.name }),
            }),
            (0, l.jsx)(_.E, { variant: "body-md/normal", className: tp.YI, children: z.intl.string(z.t.WypE0i) }),
            null != i
                ? (0, l.jsx)(tm.E, {
                      className: tp.c5,
                      iconUrl: t(928202),
                      header: z.intl.string(z.t.hyK15i),
                      completed: !1,
                      onClick: i,
                  })
                : null,
            (0, l.jsx)(tm.E, {
                className: tp.c5,
                iconUrl: t(799258),
                header: z.intl.string(z.t.L4bwJ9),
                completed: !1,
                onClick: s,
            }),
        ],
    });
};
var tf = t(683438),
    tx = t(516521),
    tI = t(761508),
    tE = t(765671),
    tC = t(23815),
    ty = t(939249),
    tj = t(22231),
    tb = t(778858),
    t_ = t(573435),
    tT = t(101555),
    tN = t(682163),
    tv = t(714991),
    tS = t(776231),
    tR = t(345942),
    tL = t(71393),
    tO = t(486020),
    tM = t(537975),
    tP = t(682557),
    tD = t(524058);
let tk = r.memo(function (e) {
    let { onClick: n } = e;
    return (0, l.jsxs)(ty.D, {
        onClick: n,
        className: tD.Eo,
        children: [
            (0, l.jsx)("img", { alt: "", src: "/assets/0b31557cff3db10f.svg" }),
            (0, l.jsx)(_.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                className: tD.Kk,
                children: z.intl.string(z.t.H9jxS1),
            }),
        ],
    });
});
function tw(e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        o = r.useRef(null),
        { canEdit: d } = (0, tA.A)(n);
    return (0, l.jsx)("div", {
        className: a()(tD.fc, { [tD.QX]: i }),
        children: (0, l.jsxs)(tT.Ay, {
            children: [
                d
                    ? (0, l.jsx)(eN.m, {
                          text: z.intl.string(z.t.XnuOvN),
                          children: (0, l.jsx)(tT.$n, {
                              onClick: () => {
                                  (0, p.mM)(async () => {
                                      let { default: e } = await Promise.all([t.e(533651), t.e(988869)]).then(
                                          t.bind(t, 201700),
                                      );
                                      return (t) => (0, l.jsx)(e, { ...t, entry: n });
                                  });
                              },
                              "aria-label": z.intl.string(z.t.XnuOvN),
                              children: (0, l.jsx)(tj.PencilIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: tD.IQ,
                              }),
                          }),
                      })
                    : null,
                (0, l.jsx)(tP.A, {
                    targetElementRef: o,
                    onRequestOpen: () => s(!0),
                    onRequestClose: () => s(!1),
                    entry: n,
                    hideEditButton: !0,
                    children: (e) => {
                        let { onClick: n, ...t } = e;
                        return (0, l.jsx)(eN.m, {
                            text: z.intl.string(z.t["UKOtz+"]),
                            children: (0, l.jsx)(tT.$n, {
                                ...t,
                                onClick: (e) => {
                                    n(e);
                                },
                                ref: o,
                                "aria-label": z.intl.string(z.t["UKOtz+"]),
                                children: (0, l.jsx)(nV.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: tD.IQ,
                                }),
                            }),
                        });
                    },
                }),
            ],
        }),
    });
}
let tU = r.memo(function (e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        a = null != (0, A.bG)([tL.A], () => tL.A.getGuild(n.guildId)),
        o = tO.Ay.getGuildSplashURL({ id: n.guildId, splash: n.splash, size: 300 * (0, tS.mZ)() }),
        d = tO.Ay.getGuildIconURL({ id: n.guildId, icon: n.icon, size: 40 }) ?? void 0,
        c = z.intl.string(z.t.VJlc0S);
    return (
        a && (c = z.intl.string(z.t.cqWE2Z)),
        (0, l.jsxs)("div", {
            className: tD.Nr,
            onContextMenu: function (e) {
                (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.resolve().then(t.bind(t, 283354));
                    return (t) => (0, l.jsx)(e, { ...t, entry: n });
                });
            },
            children: [
                (0, l.jsxs)("div", {
                    className: tD.MY,
                    children: [
                        (0, l.jsx)("div", {
                            className: tD.Yi,
                            children: null != o && (0, l.jsx)("img", { src: o, alt: "", className: tD.j0 }),
                        }),
                        (0, l.jsx)("div", {
                            className: tD.$f,
                            children: (0, l.jsx)(t_.Ay, {
                                mask: t_.Ay.Masks.SQUIRCLE,
                                width: 48,
                                height: 48,
                                children: (0, l.jsx)("div", {
                                    className: tD.SA,
                                    children: (0, l.jsx)(tN.Ay, {
                                        className: tD.rZ,
                                        iconSrc: d,
                                        guild: (0, tM.xi)(n),
                                        size: tN.Ay.Sizes.MEDIUM,
                                        active: !0,
                                    }),
                                }),
                            }),
                        }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: tD.OA,
                    children: [
                        (0, l.jsxs)("div", {
                            className: tD.DD,
                            children: [
                                (0, l.jsx)(tv.A, { className: tD.n2, guild: n }),
                                (0, l.jsx)(_.E, {
                                    className: tD.J5,
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                        (0, l.jsx)(_.E, {
                            className: tD.h_,
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: n.description,
                        }),
                        (0, l.jsxs)("div", {
                            className: tD.Fj,
                            children: [
                                null != n.approximatePresenceCount &&
                                    (0, l.jsxs)("div", {
                                        className: tD.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: tD.JX }),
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
                                        className: tD.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: tD.Li }),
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
                            className: tD.PD,
                            children: (0, l.jsx)(f.$, {
                                loading: i,
                                variant: a ? "secondary" : "active",
                                onClick: async function () {
                                    s(!0);
                                    try {
                                        a
                                            ? (0, tR.u)(n.guildId)
                                            : await tb.A.joinGuild(n.guildId, { source: eo.Q4z.DIRECTORY_ENTRY });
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
                (0, l.jsx)(tw, { entry: n }),
            ],
        })
    );
});
var tG = t(946116),
    tF = t(844086),
    tH = t(770679);
function tV(e) {
    let { searchQuery: n, setSearchQuery: t, handleClearSearch: i, handleSearchKeyPress: r } = e,
        { ref: s, width: o } = (0, tE.Ay)();
    return (0, l.jsxs)("div", {
        ref: s,
        className: tH.wx,
        children: [
            (0, l.jsx)("div", { className: tH.y2, children: (0, l.jsx)(tC.A, {}) }),
            (0, l.jsx)("div", {
                className: tH.AZ,
                children: (0, l.jsxs)("div", {
                    className: a()(tH.VW, { [tH.eO]: null != o && o <= 800 }),
                    children: [
                        (0, l.jsx)(R.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: z.intl.string(z.t.IT7qoC),
                        }),
                        (0, l.jsx)(_.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            className: tH.R_,
                            children: z.intl.string(z.t["5PoYts"]),
                        }),
                        (0, l.jsx)("div", {
                            className: tH.MT,
                            children: (0, l.jsx)(tf.I, {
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
let tB = function (e) {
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
        className: tF.$$,
        children: (0, l.jsxs)(tx.Gt, {
            className: tF.XG,
            children: [
                (0, l.jsx)(tV, { searchQuery: s, setSearchQuery: a, handleClearSearch: o, handleSearchKeyPress: d }),
                (0, l.jsx)(tx.Ch, {
                    orientation: "horizontal",
                    children: (0, l.jsxs)(tI.V, {
                        className: tH.$H,
                        type: "top",
                        look: "brand",
                        selectedItem: c,
                        onItemSelect: function (e) {
                            u(e);
                        },
                        children: [
                            (0, l.jsx)(
                                tI.V.Item,
                                { className: tH.YU, id: tG.mU.ALL, children: `${z.intl.string(z.t.hEAa2a)} (${A})` },
                                tG.mU.ALL,
                            ),
                            (0, tG.g2)(n.id).map((e) => {
                                let { value: n, label: t } = e;
                                return (0, l.jsx)(
                                    tI.V.Item,
                                    { className: tH.YU, id: n, children: `${t} ${null != h[n] ? `(${h[n]})` : ""}` },
                                    n,
                                );
                            }),
                        ],
                    }),
                }),
                m && null == t
                    ? (0, l.jsx)(g.y, { className: tF.u1 })
                    : t?.map((e, n) =>
                          (0, l.jsxs)(
                              r.Fragment,
                              {
                                  children: [
                                      void 0 !== e.header
                                          ? (0, l.jsx)(_.E, {
                                                variant: "body-md/semibold",
                                                className: tH.bV,
                                                children: e.header,
                                            })
                                          : null,
                                      (0, l.jsxs)("div", {
                                          className: tF.vY,
                                          children: [
                                              e.entries.map((e) => (0, l.jsx)(tU, { entry: e }, e.guildId)),
                                              e.appendEndCard && null != i ? (0, l.jsx)(tk, { onClick: i }) : null,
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
var tW = t(370876),
    tY = t(28863),
    tz = t(95362),
    tX = t(792831),
    tq = t(211862);
let t$ = function (e) {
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
    if (c) n = (0, l.jsx)("div", { className: tF.$$, children: (0, l.jsx)(g.y, { className: tF.u1 }) });
    else if (0 === d.length) {
        let e =
            null != o
                ? z.intl.format(z.t.qWFupn, {
                      addServerHook: function (e, n) {
                          return (0, l.jsx)(tY.Anchor, { onClick: o, children: e }, n);
                      },
                  })
                : z.intl.string(z.t.vYyEnv);
        n = (0, l.jsxs)("div", {
            className: tq.Je,
            children: [
                (0, l.jsx)(R.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: z.intl.string(z.t["6HXiuE"]),
                }),
                (0, l.jsx)(_.E, { variant: "body-md/normal", color: "text-default", className: tq.av, children: e }),
            ],
        });
    } else n = (0, l.jsx)("div", { className: tF.vY, children: d.map((e) => (0, l.jsx)(tU, { entry: e }, e.guildId)) });
    return (0, l.jsx)("div", {
        className: tF.$$,
        children: (0, l.jsxs)(tz.Ar, {
            className: tF.XG,
            children: [
                (0, l.jsxs)("div", {
                    className: tq.wL,
                    children: [
                        (0, l.jsxs)("div", {
                            className: tq.Dr,
                            children: [
                                (0, l.jsx)(ty.D, {
                                    onClick: s,
                                    className: tq.UE,
                                    children: (0, l.jsx)(tX.A, { direction: tX.A.Directions.LEFT }),
                                }),
                                (0, l.jsx)(R.D, {
                                    variant: "heading-xl/semibold",
                                    className: tq.s7,
                                    children: z.intl.format(z.t.UkOHRd, { numResults: d.length, query: r }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(tf.I, {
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
var tK = t(650583);
let tZ = function (e) {
    let { channel: n, guild: i } = e,
        {
            currentCategoryId: s,
            directoryEntries: a,
            categoryCounts: o,
            allEntriesCount: d,
            isLoading: c,
        } = (0, A.cf)([th.A], () => {
            let e = th.A.getCurrentCategoryId(n.id),
                t = th.A.getDirectoryEntries(n.id, e === tG.mU.ALL ? null : e),
                i = th.A.getDirectoryCategoryCounts(n.id);
            return {
                currentCategoryId: e,
                directoryEntries: t,
                categoryCounts: i,
                allEntriesCount: th.A.getDirectoryAllEntriesCount(n.id),
                isLoading: th.A.isFetching(),
            };
        });
    r.useEffect(
        () => () => {
            let e = e1.Ay.lastMessageId(n.id);
            null != e &&
                (0, td.I_)(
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
                          if (n !== tG.mU.ALL) return [{ entries: (0, tW._t)(e), appendEndCard: !0 }];
                          let t = [],
                              i = (0, tW.A3)(e),
                              l = new Set(i.map((e) => e.guildId));
                          i.length > 0 && t.push({ header: z.intl.string(z.t.CbaapP), entries: i, appendEndCard: !1 });
                          let r = e.filter((e) => !l.has(e.guildId));
                          return (
                              (r = (0, tW.DN)(r)).length > 0 &&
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
        } = (0, A.cf)([tu.A], () => {
            let { mostRecentQuery: e, fetching: t } = tu.A.getSearchState(n.id);
            return { mostRecentQuery: e, searchFetching: t, searchResults: tu.A.getSearchResults(n.id, e) };
        }),
        [x, I] = r.useState(h),
        E = "" !== h,
        C = { mostRecentQuery: h },
        y = r.useRef(C);
    (r.useEffect(() => {
        y.current = C;
    }),
        r.useEffect(() => {
            let { mostRecentQuery: e } = y.current;
            (tc.Yc(n.id), tc.YS(n.id), I(e));
        }, [n.id]),
        r.useEffect(() => {
            et.default.track(eo.HAw.GUILD_DIRECTORY_CHANNEL_VIEWED, {
                directory_channel_id: n.id,
                directory_guild_id: i.id,
                primary_category_id: s,
            });
        }, [n.id, i.id, s]));
    let j = (0, tA.b)(n),
        b = r.useMemo(
            () =>
                j
                    ? () => {
                          (0, p.mM)(async () => {
                              let { default: e } = await Promise.all([
                                  t.e(122326),
                                  t.e(533651),
                                  t.e(538288),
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
                                      currentCategoryId: s === tG.mU.ALL ? null : s,
                                  });
                          });
                      }
                    : void 0,
            [j, i.name, i.id, n.id, s],
        );
    function _(e) {
        0 !== x.trim().length &&
            e.key === tK.dh.ENTER &&
            (tc.Se(n.id, x),
            et.default.track(eo.HAw.GUILD_DIRECTORY_SEARCH, { directory_channel_id: n.id, directory_guild_id: i.id }));
    }
    function T() {
        (I(""), tc.BA(n.id));
    }
    return E
        ? (0, l.jsx)(t$, {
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
          ? (0, l.jsx)("div", { className: tF.$$, children: (0, l.jsx)(g.y, { className: tF.u1 }) })
          : u?.length === 0 && null == s
            ? (0, l.jsx)("div", { className: tF.$$, children: (0, l.jsx)(tg, { guild: i, onAddGuild: b }) })
            : (0, l.jsx)(tB, {
                  channel: n,
                  searchQuery: x,
                  setSearchQuery: I,
                  handleSearchKeyPress: _,
                  handleClearSearch: T,
                  handleCreateOrAddGuild: b,
                  currentCategoryId: s,
                  handleSelectCategory: function (e) {
                      tc.uU(n.id, e);
                  },
                  directoryEntries: u,
                  categoryCounts: o,
                  allEntriesCount: d,
                  isLoading: c,
              });
};
var tQ = t(826673),
    tJ = t(93055),
    t0 = t(47167),
    t1 = t(5206),
    t2 = t(353428),
    t3 = t(288254),
    t6 = t(873614),
    t9 = t(649852),
    t5 = t.n(t9),
    t7 = t(789645),
    t8 = t(163126),
    t4 = t(182061),
    ie = t(886393),
    it = t(307623),
    ii = t(660273),
    il = t(804006),
    ir = t(707792),
    is = t(41402),
    ia = t(271456),
    io = t(200273),
    id = t(565846),
    ic = t(57907),
    iu = t(375500),
    ih = t(707653),
    iA = t(50268),
    im = t(378570),
    ip = t(162199),
    ig = t(713608),
    ix = t(473503),
    iI = t(474196),
    iE = t(267102),
    iC = t(474397),
    iy = t(486974),
    ij = t(964079);
function ib(e) {
    let { channel: n } = e,
        t = r.useContext(et.Ig),
        i = (0, iE.aL)(),
        s = z.intl.string(ij.default["Beo/7v"]),
        { firstMessage: a } = (0, ix.OA)(n),
        o = a?.messageSnapshots?.[0],
        d = o?.moderatorReport?.reported_user_id;
    return n.isModeratorReportChannel() && null != d
        ? (0, l.jsx)(nE.Ay.Icon, {
              onClick: function () {
                  null != d &&
                      ((0, im.iN)(n.id),
                      (0, iC.A)(),
                      (0, iI.z)(n.guild_id, d, n.id, {
                          modViewPanel: iy.g.INFO,
                          sourceLocation: location ?? t.location,
                      }),
                      i.dispatch(eo.jej.POPOUT_CLOSE));
              },
              tooltip: s,
              icon: ig.ModerationIcon,
              "aria-label": s,
          })
        : null;
}
var i_ = t(780338),
    iT = t(782603),
    iN = t(607508),
    iv = t(914703),
    iS = t(37411);
function iR(e) {
    let { channel: n } = e,
        t = (0, iN.X)(n),
        [i, s] = r.useState(!1),
        a = r.useRef(null),
        o = (0, A.bG)([nu.A], () => null != n.guild_id && nu.A.isLurking(n.guild_id));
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
    return (0, l.jsx)(nG.Y, {
        targetElementRef: a,
        shouldShow: i,
        animation: nG.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => s(!1),
        renderPopout: (e) =>
            (0, l.jsx)(iv.A, { ...e, channel: n, navId: "thread-context", label: z.intl.string(z.t["1NBjqb"]) }),
        children: (e, n) => {
            let { isShown: i } = n;
            return (0, l.jsx)(nE.Ay.Icon, {
                ...e,
                ref: a,
                onClick: () => s((e) => !e),
                tooltip: i ? null : d,
                icon: t === iS.CP.NO_MESSAGES ? i_.BellSlashIcon : iT.BellIcon,
                "aria-label": d,
                selected: i,
            });
        },
    });
}
var iL = t(747926);
function iO(e) {
    let { channel: n } = e,
        [t, i] = r.useState(!1),
        s = r.useRef(null);
    function a() {
        i((e) => !e);
    }
    let o = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(nG.Y, {
        targetElementRef: s,
        shouldShow: t,
        animation: nG.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => i(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(iM, { ...e, channel: n });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nE.Ay.Icon, {
                ...e,
                ref: s,
                onClick: a,
                tooltip: t ? null : o,
                icon: nV.MoreHorizontalIcon,
                "aria-label": o,
                selected: t,
            });
        },
    });
}
function iM(e) {
    let { channel: n, closePopout: t, onSelect: i } = e,
        r = (0, ii.A)(n, "Sidebar Overflow"),
        s = (0, il.A)(n, "Sidebar Overflow"),
        a = (0, is.A)(n),
        o = (0, ic.A)(n),
        d = (0, iu.A)(n),
        c = (0, t4.A)(n),
        u = (0, ir.A)(n),
        h = (0, id.A)(n.id),
        A = (0, io.A)(n),
        m = (0, it.A)(n),
        p = (0, ie.A)(n),
        g = (0, iA.A)({ id: n.id, label: z.intl.string(z.t.DQ797g) }),
        f = (0, ih.A)(n),
        x = (0, ia.A)(n),
        I = (0, t8.$)(1e3);
    function E() {
        (0, im.iN)(n.id);
    }
    function C(e) {
        let t = t5()(() => {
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
    return (0, l.jsxs)(nF.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: t,
        "aria-label": z.intl.string(z.t["1NBjqb"]),
        onSelect: i,
        children: [
            (0, l.jsxs)(nP.rX, {
                children: [r, (0, l.jsx)(nP.Dr, { id: "open", label: z.intl.string(z.t.IxVmZi), action: E })],
            }),
            (0, l.jsxs)(nP.rX, { children: [o, d] }),
            (0, l.jsxs)(nP.rX, { children: [A, a, h, x] }),
            (0, l.jsxs)(nP.rX, {
                children: [
                    (0, l.jsx)(nP.Dr, {
                        id: "search",
                        label: z.intl.string(z.t["5h0QOP"]),
                        icon: nk.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: nk.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.FOCUS_SEARCH, { prefillCurrentChannel: !1 });
                            }),
                                E());
                        },
                    }),
                    (0, l.jsx)(nP.Dr, {
                        id: "pins",
                        label: z.intl.string(z.t["2BSH7n"]),
                        icon: nk.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: nk.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.TOGGLE_CHANNEL_PINS);
                            }),
                                E());
                        },
                    }),
                ],
            }),
            (0, l.jsxs)(nP.rX, { children: [f, c, u, m] }),
            (0, l.jsx)(nP.rX, { children: s }),
            (0, l.jsxs)(nP.rX, { children: [p, g] }),
        ],
    });
}
function iP(e) {
    let { channel: n, baseChannelId: t } = e,
        i = (0, l.jsx)(nE.Ay.Icon, {
            icon: t7.XSmallIcon,
            tooltip: z.intl.string(z.t.cpT0Cq),
            onClick: () => (0, iL.xu)((0, ip.j)(n), t ?? n.parent_id),
        });
    return n.isMediaThread()
        ? i
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  n.isForumPost() ? null : (0, l.jsx)(iR, { channel: n }),
                  n.isModeratorReportChannel() ? (0, l.jsx)(ib, { channel: n }) : null,
                  (0, l.jsx)(iO, { channel: n }),
                  i,
              ],
          });
}
var iD = t(31717),
    ik = t(853742),
    iw = t(85190);
function iU(e) {
    let { channelId: n } = e,
        i = (0, A.bG)([ew.A], () => ew.A.getChannel(n)),
        s = (0, A.bG)([ew.A], () => ew.A.getChannel(i?.parent_id)),
        a = (0, A.bG)([tL.A], () => tL.A.getGuild(i?.getGuildId())),
        o = (0, t0.Ay)(i),
        d = (0, t3.Uf)(i),
        c = r.useRef(!1);
    if (
        (r.useEffect(() => {
            null == i || c.current || ((c.current = !0), (0, ik.rH)(i));
        }, [i]),
        null == i || null == a)
    )
        return null;
    if (null != d) return (0, l.jsx)(t6.A, { guild: a, channelId: d });
    let u = (0, l.jsx)(iP, { channel: i });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: i, draftType: iD.C.ChannelMessage }),
            (0, l.jsx)(nE.Ay, {
                toolbar: u,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, t2.zF)({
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
                        null != i && (0, nr.uh)(i.guild_id, i.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: iw.T,
                children: (0, l.jsx)(t1.A, { channel: i, guild: a, chatInputType: n4.oU.SIDEBAR }, n),
            }),
        ],
    });
}
var iG = t(925166),
    iF = t(76268),
    iH = t(605117),
    iV = t(857253),
    iB = t(872363);
let iW = function (e, n) {
    eq.h.dispatch({ type: "GUILD_PROMPT_VIEWED", prompt: e, guildId: n });
};
var iY = t(561446),
    iz = t(300233),
    iX = t(499211),
    iq = t(727419),
    i$ = t(529942),
    iK = t(739455),
    iZ = t(709017);
function iQ(e) {
    let { guildId: n } = e;
    return (0, l.jsx)("div", {
        className: iZ.t7,
        children: (0, l.jsxs)("div", {
            className: iZ.Zj,
            children: [
                (0, l.jsx)("img", { src: "/assets/ca761ca633a6781b.svg", alt: "" }),
                (0, l.jsxs)("div", {
                    className: iZ.xw,
                    children: [
                        (0, l.jsx)(R.D, { variant: "heading-xl/semibold", children: z.intl.string(z.t["8gJGPs"]) }),
                        (0, l.jsx)(_.E, {
                            variant: "body-sm/normal",
                            className: iZ.G3,
                            children: z.intl.string(z.t.GpOWIi),
                        }),
                        (0, l.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: iZ.__invalid_button,
                            children: (0, l.jsx)(f.$, {
                                variant: "primary",
                                text: z.intl.string(z.t["I/XhUn"]),
                                onClick: function () {
                                    ((0, i$.rf)(n),
                                        iq.A.open(n, eo.BEX.ROLE_SUBSCRIPTIONS, void 0, eo.nd0.ROLE_SUBSCRIPTION_TIERS),
                                        (0, iK.Fx)(n));
                                },
                            }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
var iJ = t(599941),
    i0 = t(29385),
    i1 = t(950344),
    i2 = t(316369),
    i3 = t(31637),
    i6 = t(325348);
function i9(e) {
    let { guildId: n, channelId: t } = e,
        i = (0, i0.e)({ guildId: n, channelId: t }),
        s = (0, iJ.uk)(n),
        a = (0, iJ.Tq)(n),
        o = (0, A.bG)([tL.A], () => tL.A.getGuild(n), [n]),
        d = o?.name,
        c = (0, A.bG)([ew.A], () => ew.A.getChannel(t)),
        u = (0, t0.Ay)(c),
        h = r.useMemo(() => {
            let e = {};
            for (let n of s) for (let t of n.subscription_listings_ids) e[t] = n.id;
            return e;
        }, [s]);
    return ((0, i1.A)({
        guildId: n,
        location: eo.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
        relevantSubscriptionListingIds: i.map((e) => e.id),
    }),
    null == o)
        ? (0, l.jsx)("div", {
              className: i6.__invalid_spinnerContainer,
              children: (0, l.jsx)(g.y, { className: i6.__invalid_spinner }),
          })
        : (0, l.jsxs)(tz.Ar, {
              className: i6.$$,
              children: [
                  (0, l.jsx)(R.D, {
                      variant: "heading-xl/semibold",
                      className: i6.DX,
                      children: z.intl.format(z.t.xHMpym, { serverName: d, channelName: u }),
                  }),
                  (0, l.jsx)(_.E, {
                      className: i6.Lv,
                      variant: "body-md/normal",
                      color: "text-default",
                      children: a?.description,
                  }),
                  (0, l.jsx)(i2.A, {
                      children: i
                          .filter((e) => null != h[e.id])
                          .map((e) =>
                              (0, l.jsx)(
                                  i3.A,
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
var i5 = t(256331),
    i7 = t(856896);
function i8() {
    let e = (0, A.bG)([i5.A], () => i5.A.isHighlightingEnabled()),
        n = e ? "Hide Highlights" : "Highlight Conversations";
    return (0, l.jsx)(nE.In, {
        onClick: i7.Eg,
        tooltip: n,
        icon: nT.ChatIcon,
        iconSize: 20,
        "aria-label": n,
        role: "switch",
        "aria-checked": e,
        selected: e,
    });
}
var i4 = t(287074),
    le = t(306788),
    ln = t(863922),
    lt = t(391820),
    li = t(521732);
function ll(e) {
    let { channel: n } = e,
        t = (0, nt.ni)(n),
        i = (0, A.bG)([lt.A], () => lt.A.shouldShowTopicsBar());
    return (0, l.jsx)(nE.Ay.Icon, {
        icon: le.TopicsIcon,
        onClick: function () {
            (et.default.track(eo.HAw.SUMMARIES_SIDEBAR_TOGGLED, {
                summaries_sidebar_open: !i,
                source: li.er.TOOLBAR_BUTTON,
                guild_id: n.guild_id,
                channel_id: n.id,
                channel_type: n.type,
            }),
                (0, ln.Oz)());
        },
        tooltip: i ? z.intl.string(z.t.nGs3kO) : z.intl.string(z.t.bIm2sF),
        selected: i,
        "aria-expanded": i,
        disabled: t,
    });
}
var lr = t(947094),
    ls = t(919577),
    la = t(207777),
    lo = t(422844),
    ld = t(435470),
    lc = t(892110),
    lu = t(45494);
function lh(e) {
    let { channel: n } = e,
        t = (0, ld.S4)(n),
        i = (0, A.bG)([lr.A], () => lr.A.hasHidden(n.id)),
        r = (0, lc.l)(n.id),
        { sortOrder: s, tagFilter: a, tagSetting: o } = (0, lo.R)(n.id),
        d = (0, A.bG)(
            [la.A, lu.A],
            () => !!(la.A.getThreadIds(n.id, s, a, o).length > 0) || !!(lu.A.getThreads(n.id, s, a, o).length > 0),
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
    return (0, l.jsx)(nE.In, {
        tooltip: u,
        icon: nH.CircleInformationIcon,
        onClick: function () {
            return ls.A.hideAdminOnboarding(n.id, !i);
        },
        selected: !i,
    });
}
var lA = t(290136),
    lm = t(975571),
    lp = t(657371);
function lg() {
    let e = z.intl.string(lp.default.pdipXI);
    return (0, l.jsx)(nE.In, {
        tooltip: e,
        icon: lA.CircleQuestionIcon,
        onClick: function () {
            window.open(lm.A.getArticleURL(eo.MVz.LFG_CHANNELS), "_blank");
        },
    });
}
var lf = t(742589),
    lx = t(43105),
    lI = t(428689),
    lE = t(978940),
    lC = t(387755),
    ly = t(597798),
    lj = t(641703),
    lb = t(384059),
    l_ = t(379848),
    lT = t(753727),
    lN = t(625075),
    lv = t(222692),
    lS = t(442353),
    lR = t(470710),
    lL = t(186111),
    lO = t(988468),
    lM = t(994500),
    lP = t(977997),
    lD = t(487887),
    lk = t(49999),
    lw = t(731854);
class lU extends r.PureComponent {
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
                : lO.Ay.supports(lw.O5.VIDEO)
                  ? r
                      ? ((c = z.intl.string(z.t.PHzjvX)), (u = !0))
                      : t && a === eo._Of.VIDEO
                        ? ((e = this.handleJoinVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.W68MhH)))
                        : ((e = this.handleStartVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.oCqlGG)))
                  : lN.k.getConfig({ location: "PrivateChannelCallButton" }).videoEnabled
                    ? ((u = !0), (e = this.handleBrowserNotSupported), (c = z.intl.string(z.t.UVpg3U)))
                    : ((u = !0), (c = z.intl.string(z.t.UoW002))),
            (0, l.jsx)(nE.Ay.Icon, { icon: lI.VideoIcon, onClick: e, disabled: u || i, tooltip: c })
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
        let u = (0, l.jsx)(nE.Ay.Icon, {
            ref: this.iconRef,
            icon: lE.PhoneCallIcon,
            onClick: this.handleVoiceClick,
            disabled: c,
            tooltip: e,
        });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                u,
                (0, l.jsx)(l_.Ay, {
                    contentTypes: a,
                    children: (e) => {
                        let { visibleContent: n, markAsDismissed: t } = e;
                        return n === m.M.ACTIVITY_GDM_CALL_TOOLTIP
                            ? (0, l.jsx)(lx.A, {
                                  targetElementRef: this.iconRef,
                                  title: z.intl.string(z.t.HOPqzR),
                                  body: z.intl.format(z.t.xAW71b, { helpdeskUrl: lD.DY }),
                                  position: "bottom",
                                  align: "center",
                                  caretConfig: { align: "center" },
                                  onRequestClose: () => t(lk.i.USER_DISMISS),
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
                (0, lb.lO)(M.A.CHANNEL_HEADER, n ? lb.OP.START_VIDEO_CALL : lb.OP.START_CALL, t.id),
                lC.A.call(t.id, n, !i && !t.isManaged() && !e?.shiftKey, r)
            );
        }
        n ? (0, lS.A)(s, l) : s();
    };
    handleJoinCall = (e) => {
        ((0, lb.lO)(M.A.CHANNEL_HEADER, e ? lb.OP.JOIN_VIDEO_CALL : lb.OP.JOIN_CALL, this.props.channel.id),
            ly.default.selectVoiceChannel(this.props.channel.id, e));
    };
    handleVoiceClick = (e) => {
        let { callUnavailable: n, callActive: t, dismissibleContentTypes: i } = this.props;
        if (
            (i.includes(m.M.ACTIVITY_GDM_CALL_TOOLTIP) &&
                (0, tQ.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: lk.i.AUTO }),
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
        (0, lS.A)(n, e);
    };
    handleBrowserNotSupported = () => {
        (0, lv.A)();
    };
}
function lG(e) {
    let { channel: n } = e,
        t = (0, lT.A)(),
        i = (0, A.bG)([n7.A], () => n7.A.getMode(n.id)),
        r = (0, A.bG)([lP.A], () => lP.A.isInChannel(n.id)),
        s = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        { callActive: a, callUnavailable: o } = (0, A.cf)([lR.A], () => ({
            callActive: lR.A.isCallActive(n.id),
            callUnavailable: lR.A.isCallUnavailable(n.id),
        })),
        d = n.getRecipientId(),
        { notFriend: c, isBlocked: u } = (0, A.cf)([lM.A], () => ({
            notFriend: n.type === eo.rbe.DM && null != d && !lM.A.isFriend(d),
            isBlocked: n.type === eo.rbe.DM && null != d && lM.A.isBlocked(d),
        })),
        h = (0, A.bG)([ee.default], () => ee.default.getUser(d)),
        p = (0, iE.Us)(),
        g = [],
        f = (0, lj.A)(n.id),
        x = (0, A.bG)([lL.A], () => lL.A.hasLayers());
    return (f && !x && g.push(m.M.ACTIVITY_GDM_CALL_TOOLTIP), t || h?.bot)
        ? null
        : (0, l.jsx)(lU, {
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
var lF = t(753190),
    lH = t(765178),
    lV = t(231483),
    lB = t(544231),
    lW = t(338510),
    lY = t(151119),
    lz = t(278941),
    lX = t(665909),
    lq = t(327337);
let l$ = r.memo(function (e) {
    let { channel: n } = e,
        i = (0, lW.u)(n.id),
        s = (0, lY.S)(n.id),
        a = (0, lz.e)(n.id),
        o = (0, p.Rv)(),
        d = (0, A.bG)([lL.A], () => lL.A.hasLayers()),
        c = r.useCallback(
            () => (s ? z.intl.string(z.t["16QyDv"]) : null != a ? z.intl.string(z.t.kCN9i0) : null),
            [s, a],
        ),
        u = r.useMemo(() => (s || null != a) && !o && !d, [s, a, o, d]),
        [h, m] = r.useState(c());
    (r.useEffect(() => {
        (null != a &&
            null != i &&
            (lH.O.announce(z.intl.string(z.t.acsXuG)),
            setTimeout(() => {
                (0, lB.xi)(n.id, [a.id]);
            }, 5e3),
            (0, lX.QF)({
                channelId: n.id,
                senderId: n.getRecipientId(),
                warningId: a.id,
                warningType: a.type,
                isNudgeWarning: null != a,
                viewName: lX.gN.SAFETY_TOOLS_NUDGE_TOOLTIP,
            })),
            s &&
                (lH.O.announce(z.intl.string(z.t["1dxCqG"])),
                setTimeout(() => {
                    (0, lB.bg)(n.id);
                }, 5e3)));
    }, [n, a, i, s]),
        (0, H.Ay)(() => {
            null != i &&
                (0, lX.QF)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    isNudgeWarning: null != a,
                    viewName: lX.gN.SAFETY_TOOLS_BUTTON,
                });
        }),
        r.useEffect(() => {
            let e = c();
            null != e && m(e);
        }, [s, a, c]));
    let g = r.useCallback(() => {
        (null != a && (0, lB.xi)(n.id, [a.id]),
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
                    { modalKey: lq.V },
                ),
                (0, lX._$)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    cta: lX.Wm.USER_SAFETY_TOOLS_BUTTON_CLICK,
                    isNudgeWarning: null != a,
                })));
    }, [a, i, n]);
    return null == i
        ? null
        : (0, l.jsx)(eN.m, {
              forceOpen: u,
              text: h,
              position: "bottom",
              children: (0, l.jsx)(nE.Ay.Icon, {
                  icon: lV.ShieldIcon,
                  onClick: g,
                  tooltip: z.intl.string(z.t.rpc2qv),
                  tooltipDisabled: null != a,
              }),
          });
});
var lK = t(262763),
    lZ = t(406704),
    lQ = t(576705);
let lJ = r.memo(function (e) {
    let { channel: n } = e,
        t = (0, lT.A)(),
        i = (0, A.bG)([lP.A], () => lP.A.isInChannel(n.id)),
        s = (0, A.bG)([lP.A], () => !u().isEmpty(lP.A.getVoiceStatesForChannel(n.id))),
        a = (0, A.bG)([lQ.A], () => lQ.A.can(eo.xBc.CONNECT, n)),
        { needSubscriptionToAccess: o } = (0, iX.A)(n.id),
        d = (0, lZ.Id)(n),
        { enabled: c } = lZ.io.useExperiment({ guildId: n.guild_id, location: "63250c_1" }, { autoTrackExposure: !1 }),
        h = r.useCallback(() => {
            lK.A.handleVoiceConnect({ channel: n, connected: i, needSubscriptionToAccess: o, locked: !1 });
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
        ? (0, l.jsx)(nE.Ay.Icon, {
              icon: lE.PhoneCallIcon,
              onClick: h,
              tooltip: s ? z.intl.string(z.t.fdEeb5) : z.intl.string(z.t.focH1t),
          })
        : null;
});
var l0 = t(812991),
    l1 = t(741534),
    l2 = t(527212);
function l3() {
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
function l6(e) {
    let { channel: n, showCallOrActivityPanel: t } = e,
        i = (0, A.bG)([nv.Ay], () => nv.Ay.getSection(n.id, n?.isDM())),
        r = (0, l2.Ay)(n.getRecipientId()),
        s = l3(),
        a = i === eo.YvQ.PROFILE && s;
    return (0, l.jsx)(nE.In, {
        disabled: !s || t,
        tooltip: !s || t ? z.intl.string(z.t.YneDgF) : a ? z.intl.string(z.t.niD64e) : z.intl.string(z.t["+FAsHq"]),
        icon: l0.UserCircleStatusIcon,
        onClick: function () {
            ((0, l1.am)({ displayProfile: r, isProfileOpen: !a }), E.A.toggleUserProfileSidebarSection());
        },
        selected: a && !t,
    });
}
let l9 = {};
class l5 extends A.Ay.PersistedStore {
    static displayName = "GuildPromptsStore";
    static persistKey = "GuildPromptsStore";
    initialize(e) {
        for (let n in e) {
            let t = e[n];
            l9[n] = new Set(t);
        }
    }
    hasViewedPrompt(e, n) {
        let t = l9[n];
        return null != t && !!t.has(e);
    }
    getState() {
        return l9;
    }
}
let l7 = new l5(eq.h, {
    GUILD_PROMPT_VIEWED: function (e) {
        let { prompt: n, guildId: t } = e,
            i = l9[t];
        return null == i ? ((l9[t] = new Set()), l9[t].add(n), !0) : !i.has(n) && (i.add(n), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: n } = e;
        return null != l9[n.id] && !n.unavailable && (delete l9[n.id], !0);
    },
});
var l8 = (((i = {}).REAL_NAME_PROMPT = "REAL_NAME_PROMPT"), i),
    l4 = t(376943),
    re = t(394953),
    rn = t(941504),
    rt = t(683063),
    ri = t(403581),
    rl = t(241541),
    rr = t(709066),
    rs = t(87664),
    ra = t(247676),
    ro = t(695526),
    rd = t(927813),
    rc = t(812020),
    ru = t(945810);
let rh = (0, ru.mj)({
    name: "2026-10-contextual-referrals-gdm-member-list",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var rA = t(46653),
    rm = t(851746),
    rp = t(103411);
function rg() {
    let e = (0, rp.m)(),
        n = (0, A.bG)([rm.A], () => rm.A.getReferralsRemaining());
    return {
        isBaseEligible: e && null != n && n > 0,
        currentUserId: (0, A.bG)([rA.default], () => rA.default.getId()),
    };
}
var rf = t(315629),
    rx = t(610709),
    rI = t(303682),
    rE = t(224370),
    rC = t(544879);
function ry(e) {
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
    return (0, l.jsxs)(rf.h, {
        color: "nitro-pink",
        className: a()(rE.kL, i),
        "data-testid": "contextual-referral-embed-card",
        children: [
            (0, l.jsxs)("div", {
                className: rE.lj,
                children: [
                    (0, l.jsx)("img", { className: rE.Dp, src: rC.A, alt: "", role: "presentation" }),
                    (0, l.jsxs)("div", {
                        className: rE.Qq,
                        children: [
                            (0, l.jsx)(R.D, {
                                variant: "heading-xs/semibold",
                                color: "text-default",
                                className: rE.DD,
                                children: r,
                            }),
                            (0, l.jsx)(_.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                className: rE.rf,
                                children: s,
                            }),
                        ],
                    }),
                    (0, l.jsx)(ty.D, {
                        className: rE.VN,
                        "aria-label": z.intl.string(z.t.H2NPrR),
                        onClick: function () {
                            t(lk.i.USER_DISMISS);
                        },
                        children: (0, l.jsx)(t7.XSmallIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: rE.v0,
                children: (0, l.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: o,
                    onClick: function () {
                        (t(lk.i.TAKE_ACTION), null != d)
                            ? d(c)
                            : (0, rx.jM)({
                                  startingScreen: rI.SelectFriendsModalScreens.SELECT_FRIENDS,
                                  analyticsLocations: c,
                              });
                    },
                }),
            }),
        ],
    });
}
var rj = t(349420);
let rb = { cooldownDurationMs: 60 * rd.A.Millis.DAY };
function r_(e) {
    let { channel: n } = e,
        t = (function (e) {
            let { isInTreatment: n } = {
                    isInTreatment: rh.useConfig({ location: "ContextualReferralGDMMemberListEmbed" }).showEmbed,
                },
                { isBaseEligible: t, currentUserId: i } = rg(),
                l = (0, A.bG)(
                    [lM.A, ee.default, rc.A],
                    () =>
                        e.recipients.some((e) => {
                            if (e === i) return !1;
                            let n = ee.default.getUser(e);
                            if (null == n || lM.A.isBlockedOrIgnored(e)) return !1;
                            let t = rc.A.getUserAffinity(e);
                            return (
                                null != t &&
                                null != t.communicationRank &&
                                t.communicationRank <= 20 &&
                                null == n.premiumType
                            );
                        }),
                    [e.recipients, i],
                );
            return !!t && !!n && !!l;
        })(n);
    return (0, l.jsx)(l_.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: rb,
        groupName: lk.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(ry, {
                      className: rj.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST,
                      markAsDismissed: t,
                  });
        },
    });
}
t(667532);
var rT = t(403362);
t(696101);
let rN = [],
    rv = es.Ay.getEnableHardwareAcceleration();
function rS(e) {
    let { user: n, channel: i, status: s, activities: a } = e,
        o = (0, A.bG)([J.A], () => null != J.A.getTypingUsers(i.id)[n.id]),
        d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        c = (0, A.bG)([Z.A], () => Z.A.isMobileOnline(n.id)),
        u = (0, A.bG)([lM.A], () => lM.A.getNickname(n.id)),
        h = (0, rs.A)(n.id),
        m = r.useRef(null);
    function p(e) {
        (0, C.L3)(e, async () => {
            let { default: e } = await Promise.all([
                t.e(463317),
                t.e(926132),
                t.e(893190),
                t.e(146652),
                t.e(189673),
                t.e(576432),
                t.e(797558),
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
                    shouldAnimateStatus: rv,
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
function rR(e, n) {
    if (e.listItems.length !== n.listItems.length) return !1;
    for (let t = 0; t < e.listItems.length; t++) {
        let i = e.listItems[t],
            l = n.listItems[t];
        if (i.user !== l.user || i.status !== l.status || i.activities !== l.activities) return !1;
    }
    return !0;
}
function rL(e) {
    let { channel: n } = e,
        t = ee.default.getCurrentUser(),
        i = t?.isStaff(),
        { analyticsLocations: s } = (0, P.Ay)(M.A.MEMBER_LIST),
        { listItems: a } = (0, A.bG)(
            [lM.A, ee.default, Z.A],
            () => {
                var e, t;
                let i =
                        ((e = n.recipients),
                        (t = ee.default),
                        u()(e)
                            .map(t.getUser)
                            .unshift(t.getCurrentUser())
                            .filter(rT.Vq)
                            .sortBy((e) => e.username.toLowerCase())
                            .value()),
                    l = {};
                for (let e of i)
                    lM.A.isFriend(e.id) || e.id === ee.default.getCurrentUser()?.id
                        ? (l[e.id] = {
                              status: Z.A.getStatus(e.id) ?? eo.clD.OFFLINE,
                              activities: Z.A.getActivities(e.id) ?? rN,
                          })
                        : (l[e.id] = { status: eo.clD.OFFLINE, activities: rN });
                let r = [];
                for (let e of i) {
                    let n = { user: e, status: l[e.id].status, activities: l[e.id].activities };
                    r.push(n);
                }
                return { listItems: r };
            },
            [n],
            rR,
        );
    r.useEffect(() => {
        et.default.track(eo.HAw.MEMBER_LIST_VIEWED, { channel_id: n.id, channel_type: n.type, guild_id: n.guild_id });
    }, [n.guild_id, n.id, n.type]);
    let o = i && a.every((e) => e.user.isStaff()),
        d = (0, p.Rv)(),
        c = (0, ra.A)({ useNitroCapExperiment: !0 }),
        h = (0, ro.qH)(),
        m = n.isMultiUserDM() && "entitled" === h && c > 10;
    return (0, l.jsx)(P.f5, {
        value: s,
        children: (0, l.jsx)("div", {
            className: ec.kL,
            children: (0, l.jsx)("aside", {
                className: ec.yg,
                children: (0, l.jsxs)(tz.Ip, {
                    className: ec.ol,
                    fade: !0,
                    children: [
                        (0, l.jsx)(r_, { channel: n }),
                        (0, l.jsxs)(k.A, {
                            className: ec.nN,
                            children: [
                                m
                                    ? (0, l.jsx)(rt.u, {
                                          title: z.intl.string(z.t.u1ilug),
                                          body: z.intl.format(z.t["mr27w/"], { number: 25 }),
                                          position: "left",
                                          align: "center",
                                          spacing: 16,
                                          children: (0, l.jsxs)("span", {
                                              className: ec.BY,
                                              children: [
                                                  (0, l.jsx)(ri.NitroWheelIcon, {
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
                                o && (0, l.jsx)(rr.A, { type: rr.A.Types.STAFF_ONLY_DM }),
                            ],
                        }),
                        a.map((e) =>
                            (0, l.jsx)(
                                rS,
                                { user: e.user, status: e.status, activities: e.activities, channel: n },
                                e.user.id,
                            ),
                        ),
                        a.length < c
                            ? (0, l.jsx)("div", {
                                  className: ec.Uf,
                                  children: (0, l.jsx)(lF.NE, {
                                      channel: n,
                                      text: z.intl.string(z.t.NB5DFD),
                                      icon: rl.GroupPlusIcon,
                                      variant: "secondary",
                                      fullWidth: !0,
                                      allowFrictionlessGDMUpsell: !d,
                                      entryPointType: lF.YW.MEMBER_LIST,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        }),
    });
}
var rO = t(10394),
    rM = t(898029),
    rP = t(36537);
function rD() {
    return (0, l.jsx)("div", {
        className: rP.zt,
        children: (0, l.jsx)("header", {
            className: rM.wL,
            children: (0, l.jsxs)("div", {
                className: rM.TN,
                role: "status",
                children: [
                    (0, l.jsx)(_.E, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: z.intl.string(z.t.uixzLf),
                    }),
                    (0, l.jsx)("div", {
                        className: rM.zp,
                        children: (0, l.jsx)(g.y, {
                            type: g.y.Type.SPINNING_CIRCLE,
                            className: rM.u1,
                            itemClassName: rM.pu,
                        }),
                    }),
                ],
            }),
        }),
    });
}
var rk = t(138298),
    rw = t(940382),
    rU = t(129095),
    rG = t(718734),
    rF = t(163328),
    rH = t(425557),
    rV = t(270003),
    rB = t(150934),
    rW = t(452027),
    rY = t(95477),
    rz = t(281595),
    rX = t(465532),
    rq = t(579872),
    r$ = t(134357),
    rK = t(408018),
    rZ = t(989161),
    rQ = t(102077),
    rJ = t(915089),
    r0 = t(314307),
    r1 = t(636922),
    r2 = t(931664),
    r3 = t(631576),
    r6 = t(253932),
    r9 = t(596344),
    r5 = t(522602),
    r7 = t(710272),
    r8 = t(518960),
    r4 = t(753738);
function se(e, n) {
    return { type: e, message: n ?? null };
}
function sn(e, n) {
    return null == e || (0 === e.type && null != n.content && n.content.trim().length > 0) ? null : (e.message ?? null);
}
var st = t(971389),
    si = t(474078),
    sl = t(620632),
    sr = t(152367),
    ss = t(408278),
    sa = t(147087),
    so = t(55294),
    sd = t(143161),
    sc = t(909833);
let su = n4.oU.THREAD_CREATION;
function sh(e) {
    let { parentChannelId: n, parentMessageId: t, location: i } = e,
        r = (0, A.bG)([ew.A], () => ew.A.getChannel(n)),
        { analyticsLocations: s } = (0, P.Ay)(M.A.CREATE_THREAD);
    return null == r
        ? null
        : (0, l.jsx)(P.f5, {
              value: s,
              children: (0, l.jsx)(e2.Ah, {
                  children: (0, l.jsxs)("section", {
                      "aria-label": z.intl.string(z.t.rBIGBL),
                      className: sd.kL,
                      children: [
                          (0, l.jsx)(ef.A, { channel: r, draftType: iD.C.FirstThreadMessage }),
                          (0, l.jsx)(sA, { parentChannelId: n }),
                          (0, l.jsx)(sm, { parentChannel: r, parentMessageId: t, location: i }),
                      ],
                  }),
              }),
          });
}
function sA(e) {
    let { parentChannelId: n } = e,
        t = r.useCallback(() => {
            let e = iD.A.getThreadSettings(n),
                t = iD.A.getDraft(n, iD.C.FirstThreadMessage).trim(),
                i = r5.A.getUploads(n, iD.C.FirstThreadMessage);
            (e?.name != null && e?.name !== "") || 0 !== t.length || 0 !== i.length
                ? rq.A.show({
                      title: z.intl.string(z.t["6kDZh1"]),
                      body: z.intl.string(z.t.NgS9jX),
                      confirmText: z.intl.string(z.t["7WGI4H"]),
                      confirmVariant: "critical-primary",
                      cancelText: z.intl.string(z.t["olcKd/"]),
                      onConfirm: () => {
                          (0, iL.bA)(n);
                      },
                  })
                : (0, iL.bA)(n);
        }, [n]);
    return (0, l.jsxs)(nE.Ay, {
        toolbar: (0, l.jsx)(nE.Ay.Icon, { icon: t7.XSmallIcon, tooltip: z.intl.string(z.t.cpT0Cq), onClick: t }),
        children: [
            (0, l.jsx)(nE.Ay.Icon, { icon: rF.ThreadIcon, disabled: !0, "aria-label": z.intl.string(z.t["7Xm5QI"]) }),
            (0, l.jsx)(nE.Ay.Title, { children: z.intl.string(z.t["4WNcpu"]) }),
        ],
    });
}
function sm(e) {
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
            let t = (0, A.bG)([iD.A], () => iD.A.getThreadSettings(e.id) ?? {}, [e.id]),
                [i, l] = r.useState(t),
                s = r.useCallback(
                    (t) => {
                        (l((e) => ({ ...e, ...t })), rX.A.changeThreadSettings(e.id, { ...t, parentMessageId: n }));
                    },
                    [e.id, n],
                );
            return { threadSettings: i, setThreadSettings: l, updateThreadSettings: s };
        })(t, i),
        { textAreaState: m, setTextAreaState: p } = (function (e, n) {
            let [t, i] = r.useState((0, rK.N3)());
            return (
                r.useEffect(() => {
                    function t(t) {
                        let l = iD.A.getDraft(e.id, iD.C.FirstThreadMessage);
                        ((0 === l.length || !0 === t) && i((0, rK.ur)(l)), n(iD.A.getThreadSettings(e.id) ?? {}));
                    }
                    return (
                        t(!0),
                        iD.A.addChangeListener(t),
                        () => {
                            iD.A.removeChangeListener(t);
                        }
                    );
                }, [e.id, n]),
                { textAreaState: t, setTextAreaState: i }
            );
        })(t, u),
        g = (0, st.EN)(t),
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
                h = (0, sa.b)(),
                A = r.useCallback(async () => {
                    if (h) {
                        d(!0);
                        try {
                            let e = null;
                            if (null != t) {
                                let i = r9.A.getMessage(n.id, t);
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
                                        let n = await sl.Bo.post({
                                            url: eo.Rsh.AI_TITLE,
                                            body: { content: e },
                                            oldFormErrors: !0,
                                            rejectWithError: (0, sl.fT)(),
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
                                icon: sr.MagicWandIcon,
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
                                  children: (0, l.jsx)(ss.K, {
                                      icon: sr.MagicWandIcon,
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
            submitting: j,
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
                p = (0, so.Ay)({
                    parentChannel: n,
                    parentMessageId: t,
                    threadSettings: i,
                    privateThreadMode: l,
                    location: a,
                    onThreadCreated: iL.GS,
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
                                (l = r2.A.getStickerPreview(n.id, su.drafts.type)?.map((e) => e.id)),
                            (null == r || 0 === r.length) && (r = r5.A.getUploads(n.id, iD.C.FirstThreadMessage)));
                        let a = (i.name ?? "").trim(),
                            d = (o || null == t) && 0 === a.length,
                            u = "" === e && (null == l || 0 === l.length) && 0 === r.length;
                        if (
                            (c(d ? se(0, z.intl.string(z.t.uXA573)) : null),
                            h(u ? se(0, z.intl.string(z.t.kesTVT)) : null),
                            d || u)
                        )
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        let { valid: g } = await (0, r7.i)({
                            content: e,
                            hasStickers: null != l && l.length > 0,
                            hasAttachments: r.length > 0,
                            type: su,
                            channel: null == t ? n : null,
                        });
                        if (!g) return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        try {
                            await p(e, l, r);
                        } catch (e) {
                            if (e.body?.code === eo.t02.AUTOMOD_TITLE_BLOCKED) {
                                var f;
                                c(((f = e.body), se(1, (0, r4.cw)(f, n?.id))));
                            } else
                                e.body?.code === eo.t02.INVALID_FORM_BODY &&
                                    e.body?.errors?.name != null &&
                                    c(se(2, z.intl.string(z.t.uXA573)));
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        }
                        return ((0, r3.x5)(n.id, su.drafts.type), m(!1), { shouldClear: !0, shouldRefocus: !1 });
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
        b = (0, st.Iy)(c, g) ? rH.ThreadLockIcon : rF.ThreadIcon;
    return (0, l.jsx)("div", {
        className: sd.TE,
        onMouseDown: d,
        onFocus: d,
        children: (0, l.jsx)("div", {
            className: a()(sd.Og, `group-spacing-${o}`),
            children: (0, l.jsxs)("form", {
                onSubmit: (e) => {
                    (e.preventDefault(), y());
                },
                className: sd.Zd,
                children: [
                    (0, l.jsx)(tz.Ip, {
                        className: sd.XG,
                        fade: !0,
                        children: (0, l.jsxs)("div", {
                            className: sd.bv,
                            children: [
                                (0, l.jsxs)(r0.Ay, {
                                    channelId: "create-thread-null",
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: a()(sc.P0, sd.P0),
                                            children: (0, l.jsx)(b, { className: sc.Kk }),
                                        }),
                                        (0, l.jsxs)(rV.n, {
                                            children: [
                                                (0, l.jsx)(sg, {
                                                    parentChannel: t,
                                                    parentMessageId: i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    error: E,
                                                    disabled: j,
                                                    isGeneratingAI: f,
                                                    enableAIFeatures: x,
                                                    getThreadNameInputAccessory: I,
                                                }),
                                                (0, l.jsx)(sp, {
                                                    startedFromMessage: null != i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    privateThreadMode: g,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(sx, { parentChannel: t, parentMessageId: i }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: sd.Eh,
                        children: [
                            (0, l.jsx)(sf, {
                                parentChannel: t,
                                textAreaState: m,
                                setTextAreaState: p,
                                submit: y,
                                error: C,
                            }),
                            (0, l.jsx)(r$.Ay, {
                                channel: t,
                                isThreadCreation: !0,
                                className: sd.RL,
                                isInTextChannel: !0,
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function sp(e) {
    let { startedFromMessage: n, threadSettings: t, updateThreadSettings: i, privateThreadMode: r } = e,
        s = (0, st.Iy)(t, r),
        a = (0, l.jsx)(rB.S, {
            disabled: r === st.jk.PrivateOnly,
            checked: s,
            onChange: (e) => i({ isPrivate: e }),
            label: z.intl.string(z.t.TRPp3g),
        });
    return n || r === st.jk.Disabled
        ? null
        : (0, l.jsx)(rW.D, {
              label: z.intl.string(z.t.F1zyvU),
              helperText: s ? z.intl.string(z.t.EWXycz) : void 0,
              children: a,
          });
}
function sg(e) {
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
        h = sn(s, { content: u }),
        A = (0, st.l1)(n, t),
        m = null != t && !d,
        p = (0, rJ.GV)(),
        g = d ? z.intl.string(z.t["Nb2/RE"]) : "" !== A ? A : z.intl.string(z.t["Nb2/RE"]);
    return (0, l.jsx)(rY.k, {
        label: z.intl.string(m ? z.t.JPvIiL : z.t.j3XWjD),
        trailing: c(a),
        value: u,
        id: p,
        placeholder: g,
        maxLength: 100,
        onChange: function (e) {
            (r({ name: (0, si.A)(e, !1) }), "" !== e ? L.A.startTyping(n.id) : L.A.stopTyping(n.id));
        },
        onBlur: function () {
            let e = (0, si.A)(u, !0);
            e !== u && r({ name: e });
        },
        error: h,
        disabled: a || o,
    });
}
function sf(e) {
    let { parentChannel: n, textAreaState: t, setTextAreaState: i, submit: s, error: o } = e,
        [d, c] = r.useState(!0),
        u = r.useRef(null),
        h = r.useCallback((e) => {
            (c(!0), e?.wasEnterPressed && (e?.event?.preventDefault(), u.current?.submit()));
        }, []),
        m = r.useCallback(() => c(!1), []),
        p = r.useCallback(
            (e, t, l) => {
                (rX.A.saveDraft(n.id, t, iD.C.FirstThreadMessage),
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
    let f = (0, A.bG)([lQ.A], () => lQ.A.can(eo.xBc.ATTACH_FILES, n)),
        x = sn(o, { content: t.textValue });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(rQ.A, { channelId: n.id, type: su, canAttachFiles: f }),
            (0, l.jsx)("div", { className: sd.xN, children: (0, l.jsx)(rz.U, { error: x }) }),
            (0, l.jsx)(rZ.Ay, {
                type: su,
                channel: n,
                placeholder: z.intl.string(z.t.taZfIC),
                textValue: t.textValue,
                richValue: t.richValue,
                focused: d,
                className: a()(sd.gM, sd.Yy),
                innerClassName: a()(sd.SL, { [sd.cr]: null != x }),
                onFocus: h,
                onBlur: m,
                onChange: p,
                onSubmit: g,
                promptToUpload: r8.R,
                setEditorRef: (e) => {
                    u.current = e;
                },
            }),
        ],
    });
}
function sx(e) {
    let { parentChannel: n, parentMessageId: t } = e,
        i = (0, A.bG)([r9.A], () => (null == t ? null : r9.A.getMessage(n.id, t))),
        r = r6.hH.useSetting();
    return null != i
        ? (0, l.jsx)(r1.A, {
              className: sd.IL,
              message: i,
              channel: n,
              compact: r,
              renderThreadAccessory: !1,
              trackAnnouncementViews: !0,
          })
        : null;
}
var sI = t(494208),
    sE = t(40389),
    sC = t(138399),
    sy = t(56562),
    sj = t(438653);
function sb(e) {
    let { channel: n } = e,
        [t, i] = r.useState(!1),
        s = r.useRef(null);
    function a() {
        i((e) => !e);
    }
    let o = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(nG.Y, {
        targetElementRef: s,
        shouldShow: t,
        animation: nG.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => i(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(s_, { ...e, channel: n });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, l.jsx)(nE.Ay.Icon, {
                ...e,
                ref: s,
                onClick: a,
                tooltip: t ? null : o,
                icon: nV.MoreHorizontalIcon,
                "aria-label": o,
                selected: t,
            });
        },
    });
}
function s_(e) {
    let { channel: n, closePopout: t, onSelect: i } = e,
        r = (0, t4.A)(n),
        s = (0, ir.A)(n),
        a = (0, id.A)(n.id),
        o = (0, io.A)(n),
        d = (0, iA.A)({ id: n.id, label: z.intl.string(z.t.DQ797g) }),
        c = (0, ie.A)(n),
        h = (0, it.A)(n),
        m = (0, ii.A)(n, "Toolbar Overflow"),
        p = (0, il.A)(n, "Toolbar Overflow"),
        g = (0, is.A)(n),
        f = (0, sE.A)(n),
        x = (0, ih.A)(n),
        I = (0, ia.A)(n),
        E = n.isThread()
            ? (0, l.jsx)(nP.Dr, {
                  id: "jump-to-top",
                  label: z.intl.string(z.t.nFP4oa),
                  action: function () {
                      sC.A.jumpToMessage({ channelId: n.id, messageId: "0", jumpType: sy.vx.INSTANT });
                  },
              })
            : null,
        C = (0, sj.z)(n),
        y = (0, sj.C)(n),
        j = r6.SY.useSetting(),
        b = (0, A.bG)([lP.A], () => !u().isEmpty(lP.A.getVoiceStatesForChannel(n.id))),
        _ = (0, A.bG)([ew.A], () => null != n.parent_id && ew.A.getChannel(n.parent_id)?.type === eo.rbe.GUILD_APP, [
            n.parent_id,
        ]);
    return (0, l.jsxs)(nF.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: t,
        "aria-label": z.intl.string(z.t["1NBjqb"]),
        onSelect: i,
        children: [
            (0, l.jsxs)(nP.rX, { children: [m, f] }),
            (0, l.jsxs)(nP.rX, {
                children: [
                    E,
                    o,
                    g,
                    a,
                    !j || b || _
                        ? null
                        : (0, l.jsx)(nP.Dr, {
                              id: "open",
                              label: z.intl.string(z.t.bX7EaG),
                              action: function () {
                                  (0, iL.JA)(n);
                              },
                          }),
                    I,
                ],
            }),
            (0, l.jsx)(nP.rX, { children: C }),
            (0, l.jsxs)(nP.rX, { children: [x, r, s, h] }),
            (0, l.jsxs)(nP.rX, { children: [p, y] }),
            (0, l.jsxs)(nP.rX, { children: [c, d] }),
        ],
    });
}
var sT = t(332456),
    sN = t(889812),
    sv = t(973854),
    sS = t(62502);
function sR(e) {
    var n;
    let i,
        { channelId: s, baseChannelId: a, channelViewSource: o = "Split View" } = e,
        d = (0, A.bG)([ew.A], () => ew.A.getChannel(s)),
        c = (0, A.bG)([tL.A], () => tL.A.getGuild(d?.getGuildId())),
        h = (0, t0.Ay)(d),
        m = (0, t3.Uf)(d);
    ((n = d),
        (i = (0, A.bG)([lP.A], () => null != n && !u().isEmpty(lP.A.getVoiceStatesForChannel(n.id)))),
        r.useEffect(() => {
            i &&
                null != n &&
                (eq.h.dispatch({ type: "SIDEBAR_CLOSE", baseChannelId: n.parent_id }),
                (0, im.N9)(n, { source: iS.H9.VOICE_AUTO_OPEN }));
        }, [i, n]));
    let p = r.useRef(!1);
    if (
        (r.useEffect(() => {
            if (null == d || p.current) return;
            p.current = !0;
            let e = (0, sT.C)(ew.A.getChannel(d.id), !0);
            ((0, eR.zV)(eo.HAw.CHANNEL_OPENED, { ...e, ...(0, sN.q)(d.id), channel_view: o }),
                (0, sv.A)({ channelId: d.id }));
        }, [d, o]),
        null == d || null == c)
    )
        return null;
    if (null != m) return (0, l.jsx)(t6.A, { guild: c, channelId: m });
    let g = (0, l.jsx)(iP, { channel: d, baseChannelId: a });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: d, draftType: iD.C.ChannelMessage }),
            (0, l.jsx)(nE.Ay, {
                toolbar: g,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, t2.zF)({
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
                        null != d && (0, im.iN)(d.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: sS.T,
                children: (0, l.jsx)(t1.A, { channel: d, guild: c, chatInputType: n4.oU.SIDEBAR }, s),
            }),
        ],
    });
}
var sL = t(210714),
    sO = t(51906),
    sM = t(707554),
    sP = t(140735),
    sD = t(590180),
    sk = t(287727),
    sw = t(562153),
    sU = t(215530),
    sG = t(365958),
    sF = t(736653),
    sH = t(311016),
    sV = t(971217),
    sB = t(713517),
    sW = t(397562),
    sY = t(183555),
    sz = t(718019),
    sX = t(56810),
    sq = t(915614),
    s$ = t(743987),
    sK = t(900179),
    sZ = t(946356),
    sQ = t(465829),
    sJ = t(35241),
    s0 = t(587168),
    s1 = t(442228),
    s2 = t(827428);
function s3(e) {
    let { context: n, analyticsLocations: t, handleOpenProfile: i } = e;
    return (0, l.jsx)("div", {
        className: s2.l,
        children: (0, l.jsx)(f.$, {
            variant: "secondary",
            size: "md",
            fullWidth: !0,
            text: z.intl.string(z.t["+Xp3hq"]),
            onClick: function () {
                (i(), (0, l1.Wn)({ action: "PRESS_VIEW_PROFILE", analyticsLocations: t, ...n }));
            },
        }),
    });
}
var s6 = t(518477),
    s9 = t(996988),
    s5 = t(207634),
    s7 = t(561419),
    s8 = t(396095);
function s4(e) {
    let { user: n, channel: t } = e,
        i = __OVERLAY__ || !(0, sH.A)(n.id),
        s = (0, l2.Ay)(n.id),
        o = (0, sF.Ay)(),
        d = r.useRef(Date.now()),
        { analyticsLocations: c } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        u = (0, sY.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, sW.A)(c, s, s6.R7.SIDEBAR);
    let h = r.useRef(null),
        { isHoveringOrFocusing: A, isHovering: m } = (0, sB.A)(h);
    function p() {
        (0, nq.openUserProfileModal)({ sourceAnalyticsLocations: c, hideRestrictedProfile: !0, ...u });
    }
    return (0, l.jsx)(P.f5, {
        value: c,
        children: (0, l.jsx)(sY.of, {
            value: u,
            openedAt: d.current,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsxs)(sZ.A, {
                ref: h,
                user: n,
                displayProfile: s,
                themeType: s9.d.SIDEBAR,
                themeOverride: o,
                className: a()(s7.BK, "user-profile-sidebar-redesign"),
                children: [
                    (0, l.jsxs)(tz.d_, {
                        className: s7.BE,
                        children: [
                            (0, l.jsx)(s0.A, { children: (0, l.jsx)(sJ.A, { user: n }) }),
                            (0, l.jsxs)("div", {
                                className: s7.wx,
                                children: [
                                    (0, l.jsx)(sq.A, {
                                        user: n,
                                        displayProfile: s,
                                        themeType: s9.d.SIDEBAR,
                                        specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                        animateOnHoverOrFocusOnly: !A,
                                    }),
                                    (0, l.jsx)(sz.A, {
                                        user: n,
                                        displayProfile: s,
                                        channelId: t.id,
                                        avatarSize: s5.T[s9.d.SIDEBAR].avatarSize,
                                        onOpenProfile: i ? void 0 : p,
                                    }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: s8.rf,
                                children: [
                                    (0, l.jsx)(sQ.Ay, {
                                        user: n,
                                        guildId: t.guild_id,
                                        displayName: sw.Ay.getName(null, t.id, n),
                                        onClickName: i ? void 0 : p,
                                        pronouns: s?.pronouns,
                                        trailing: (0, l.jsx)(sX.A, { displayProfile: s, themeType: s9.d.SIDEBAR }),
                                    }),
                                    (0, l.jsx)(s1.A, {
                                        userId: n.id,
                                        userBio: s?.bio,
                                        isHoveringOrFocusing: A,
                                        animateOnHoverOrFocusOnly: !0,
                                        hideRestrictedProfile: !0,
                                    }),
                                    (0, l.jsx)(sK.A, {
                                        heading: z.intl.string(z.t["A//N4k"]),
                                        headingColor: "text-strong",
                                        children: (0, l.jsx)(s$.A, { userId: n.id }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    !i && (0, l.jsx)(s3, { handleOpenProfile: p, analyticsLocations: c, context: u }),
                    s?.profileEffect != null && (0, l.jsx)(sV.A, { skuId: s?.profileEffect?.skuId, isHovering: m }),
                ],
            }),
        }),
    });
}
var ae = t(331322),
    an = t(249790),
    at = t(254828),
    ai = t(783123),
    al = t(966430);
function ar(e) {
    let { user: n, channel: t, onHide: i } = e,
        s = (0, l2.Ay)(n.id),
        a = (0, sF.Ay)(),
        o = (0, A.bG)([lM.A], () => lM.A.isBlocked(n.id)),
        { analyticsLocations: d } = (0, P.Ay)(o ? M.A.BLOCKED_PROFILE_PANEL : M.A.IGNORED_PROFILE_PANEL),
        c = (0, sY.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, sW.A)(d, s, s6.R7.SIDEBAR);
    let u = r.useRef(null);
    return (0, l.jsx)(P.f5, {
        value: d,
        children: (0, l.jsx)(sY.of, {
            value: c,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsx)(sZ.A, {
                ref: u,
                user: n,
                displayProfile: s,
                themeType: s9.d.SIDEBAR,
                themeOverride: a,
                className: "user-profile-sidebar-redesign",
                children: (0, l.jsx)(tz.d_, {
                    children: (0, l.jsxs)("div", {
                        className: al.kL,
                        children: [
                            (0, l.jsx)("img", {
                                alt: "",
                                src: "/assets/5682f76b7c3741bd.svg",
                                className: al.VH,
                                "aria-hidden": !0,
                            }),
                            (0, l.jsxs)("div", {
                                className: al.rf,
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: al.N1,
                                        children: [
                                            (0, l.jsx)(an.A, { user: n }),
                                            (0, l.jsx)(R.D, {
                                                variant: "heading-lg/semibold",
                                                children: z.intl.string(z.t.b33pLD),
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                children: z.intl.format(o ? z.t["8F+WNz"] : z.t["/cZp5s"], {
                                                    username: sw.Ay.getName(t.guild_id, t.id, n),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(ae.B, {
                                        align: "center",
                                        children: [
                                            (0, l.jsx)(ai.A, {
                                                isBlocked: o,
                                                onClick: () => {
                                                    (i(),
                                                        (0, l1.Wn)({
                                                            action: o ? "VIEW_BLOCKED_PROFILE" : "VIEW_IGNORED_PROFILE",
                                                            analyticsLocations: d,
                                                            ...c,
                                                        }));
                                                },
                                            }),
                                            (0, l.jsx)(at.A, {
                                                userId: n.id,
                                                onClick: () => {
                                                    (i(),
                                                        (0, l1.Wn)({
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
var as = t(156150),
    aa = t(717421),
    ao = t(31956),
    ad = t(744808),
    ac = t(679492),
    au = t(439053),
    ah = t(312381),
    aA = t(630891),
    am = t(193738),
    ap = t(666297),
    ag = t(804329),
    af = t(695366),
    ax = t(922590),
    aI = t(821269),
    aE = t(263775),
    aC = t(326084),
    ay = t(834708),
    aj = t(154486);
let ab = (0, ru.mj)({
    name: "2026-10-contextual-referrals-user-dm-sidebar",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var a_ = t(158390),
    aT = t(906573);
let aN = new a_.A(30 * rd.A.Millis.SECOND, 5 * rd.A.Millis.MINUTE, !0),
    av = 0;
var aS = t(504492);
function aR(e) {
    let { targetUserId: n } = e,
        { isInTreatment: t } = {
            isInTreatment: ab.useConfig({ location: "ContextualReferralUserDMSidebarEmbed" }).showEmbed,
        },
        i = (0, A.bG)([ee.default], () => ee.default.getUser(n) ?? null, [n]),
        s = (0, ay.d)(i),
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
            } = (0, A.cf)([aT.A], () => {
                let n = Number(aT.A.getVersion());
                return {
                    isDismissed: null != e && aT.A.isDismissedFor(e),
                    hasFetched: aT.A.hasFetched(),
                    version: Number.isFinite(n) ? n : 0,
                };
            });
            return (
                r.useEffect(() => {
                    null != e &&
                        (async function () {
                            if (aT.A.shouldFetch() && !(Date.now() < av)) {
                                eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_START" });
                                try {
                                    let e = await sl.Bo.get({
                                        url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                        oldFormErrors: !0,
                                        rejectWithError: !0,
                                    });
                                    (aN.succeed(),
                                        (av = 0),
                                        eq.h.dispatch({
                                            type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_SUCCESS",
                                            version: String(e.body?.version ?? "0"),
                                            targetIds: Array.isArray(e.body?.target_ids)
                                                ? e.body.target_ids.map((e) => String(e))
                                                : [],
                                        }));
                                } catch {
                                    ((av = Date.now() + aN.fail()),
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
                            (aT.A.isDismissedFor(e) ||
                                (eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISS", targetId: e }),
                                sl.Bo.post({
                                    url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                    body: { target_id: e },
                                    oldFormErrors: !0,
                                    rejectWithError: !1,
                                }).catch(() => {})));
                    }, [e]),
                }
            );
        })(a ? n : null);
    return a && d && !o && null != i ? (0, l.jsx)(aL, { targetUser: i, version: c, onDismiss: u }) : null;
}
function aL(e) {
    let { targetUser: n, version: i, onDismiss: s } = e,
        a = (0, aj.p)(n.id),
        [o, d] = (0, aE.RF)(a ? m.M.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED : null, i + 1, lk.m.SIDEBAR, !0),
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
                                (0, aC.xm)([n.id]),
                            ]),
                            r = i.get(n.id) ?? aC.o.FAIL;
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
    return (0, l.jsx)(ry, {
        className: aS.K,
        analyticsLocation: M.A.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR,
        markAsDismissed: c,
        title: z.intl.string(z.t.KXbhzo),
        body: z.intl.formatToPlainString(z.t.tJvaQ8, { recipientName: h }),
        ctaText: z.intl.string(z.t.JSSBzo),
        onPrimaryAction: u,
    });
}
var aO = t(433380),
    aM = t(673843),
    aP = t(634110),
    aD = t(351906),
    ak = t(851767),
    aw = t(612770),
    aU = t(559506),
    aG = t(361311),
    aF = t(477534),
    aH = t(791556),
    aV = t(501193),
    aB = t(383448),
    aW = t(646986),
    aY = t(494213),
    az = t(243166),
    aX = t(805251),
    aq = t(123292),
    a$ = t(698253),
    aK = t(174947),
    aZ = t(840411);
let aQ = (0, ru.mj)({
    name: "2026-07-smag-dm-sidebar-nitro-recommendation",
    kind: "user",
    defaultConfig: { isEnabled: !1 },
    variations: { 0: { isEnabled: !1 }, 1: { isEnabled: !0 } },
});
var aJ = t(387325),
    a0 = t(416415),
    a1 = t(88940),
    a2 = t(394300),
    a3 = t(575593),
    a6 = t(329921),
    a9 = t(44120),
    a5 = t(778705),
    a7 = t(317560),
    a8 = t(306984),
    a4 = t(661492),
    oe = t(146423),
    on = t(662349),
    ot = t(802290),
    oi = t(479026),
    ol = t(636374),
    or = t(699976),
    os = t(682901),
    oa = t(733484),
    oo = t(880465);
function od(e) {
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
        { trackUserProfileWishlistAction: x } = (0, sY.NJ)(),
        I = r.useId(),
        E = (0, a1.A)(f),
        C = or.y.SIZE_78,
        y = or.Z[C],
        j = r.useCallback(() => {
            (m?.(),
                x({
                    action: s6.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: s,
                    productLines: new Set([t.productLine]),
                }),
                h());
        }, [t, s, h, m, x]),
        b = r.useCallback(() => {
            (m?.(),
                x({
                    action: s6.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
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
        } = (0, ol.P)({ wishlistOwner: i, isOwned: !1, shortText: !0, onDetailsClick: j, onPurchaseClick: b }),
        [L, O] = r.useState(!1);
    return (0, l.jsx)("div", {
        className: oa.kL,
        children: (0, l.jsxs)(oe.A, {
            disableHoverOrFocus: !0,
            disableRiveHover: u,
            sku: t,
            user: i,
            spec: y,
            cardStyle: a()(oa.Nr, o),
            skuPreviewStyle: a()(oa.ho, d),
            skuAssetClassName: L ? c : void 0,
            onClick: _,
            "aria-label":
                ((n = v ? (0, a4.T)(t) : z.intl.formatToPlainString(z.t.ZBB4Ty, { productName: (0, a4.T)(t) })),
                !0 === g ? z.intl.formatToPlainString(z.t.s9RZ1r, { label: n }) : n),
            "aria-describedby": null != E ? I : void 0,
            topLeftContent: null != E ? (0, l.jsx)(ot.A, { id: I, countdown: E, variant: "sidebar" }) : void 0,
            onHoverOrFocusChange: O,
            children: [
                !0 === g && (0, l.jsx)(a6.N, { className: oa.Pf }),
                N &&
                    (0, l.jsx)(on.A, {
                        spec: y,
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
function oc(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        { analyticsLocations: a } = (0, P.Ay)(
            ...(i ?? []),
            M.A.SLAYER_STOREFRONT_BREADCRUMB_WISHLIST_ITEM_CARD_GIFT_BUTTON,
        ),
        o = r.useCallback(() => {
            (0, a8.a)(
                n,
                { isGift: !0, giftRecipient: t, giftingOrigin: os.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: a },
            );
        }, [n, t, a]),
        d = r.useCallback(() => {
            (0, a7.R)({
                skuId: n.id,
                applicationId: n.applicationId,
                isStorefront: !1,
                giftRecipient: t,
                giftingOrigin: os.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [n.id, n.applicationId, t, a]);
    return (0, l.jsx)(od, {
        sku: n,
        analyticsLocations: a,
        wishlistOwner: t,
        onDetailsClick: d,
        onPurchaseClick: o,
        ...s,
    });
}
function ou(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        o = r.useCallback(() => {
            (0, a9.A)({
                skuId: n.id,
                isGift: !0,
                giftingOrigin: os.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: i ?? [],
                giftRecipient: t,
            });
        }, [n.id, t, i]),
        d = (0, oi.e)({ sku: n, giftRecipient: t, giftingOrigin: os.vQ.USER_PROFILE_WISHLIST, analyticsLocations: i }),
        c = r.useMemo(
            () =>
                a()(oa.ML, {
                    [oa.M]: n?.tenantMetadata?.collectibles?.type === a3.R.AVATAR_DECORATION,
                    [oa.Hm]: n?.tenantMetadata?.collectibles?.type === a3.R.PROFILE_EFFECT,
                    [oa.hH]: n?.tenantMetadata?.collectibles?.type === a3.R.PROFILE_FRAME,
                    [oa.qF]: n?.tenantMetadata?.collectibles?.type === a3.R.NAMEPLATE,
                    [oa.l2]: n?.tenantMetadata?.collectibles?.type === a3.R.BUNDLE,
                }),
            [n?.tenantMetadata?.collectibles?.type],
        );
    return (0, l.jsx)(od, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        onDetailsClick: d,
        onPurchaseClick: o,
        skuPreviewStyle: c,
        ...s,
    });
}
function oh(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, source: s, style: o, ...d } = e,
        c = r.useCallback(() => {
            let e = n.id;
            (0, a5.A)({
                isGift: !0,
                giftRecipient: t,
                giftingOrigin: os.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: e,
                analyticsLocations: i ?? [],
            });
        }, [n.id, t, i]),
        u = s === aP.uS.POPULAR,
        h = z.intl.string(z.t.HbJ7eD);
    return (0, l.jsx)(od, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        source: s,
        onDetailsClick: c,
        onPurchaseClick: c,
        skuPreviewStyle: a()(oo.MO, { [oa.F5]: u }),
        style: o,
        disableRiveHover: !0,
        renderChildren: (e) =>
            u
                ? (0, l.jsx)("div", {
                      className: a()(oa.fi, { [oa.sp]: e }),
                      children: (0, l.jsx)(_.E, {
                          className: a()(oa.p7, { [oa.SW]: h.length >= 10, [oa.ot]: h.length >= 12 }),
                          variant: "body-xs/semibold",
                          lineClamp: 1,
                          children: h,
                      }),
                  })
                : null,
        ...d,
    });
}
function oA(e) {
    let { sku: n, ...t } = e;
    switch (n.productLine) {
        case eo.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, l.jsx)(oc, { sku: n, ...t });
        case eo.EZt.COLLECTIBLES:
            return (0, l.jsx)(ou, { sku: n, ...t });
        case eo.EZt.PREMIUM:
            return (0, l.jsx)(oh, { sku: n, ...t });
        default:
            return null;
    }
}
var om = t(448645),
    op = t(695904),
    og = t(573238),
    of = t(342442),
    ox = t(658946),
    oI = t(419731),
    oE = t(535089),
    oC = t(815637);
function oy(e) {
    let { unownedWishlistItems: n, profileOwner: t, onClick: i, wishlistId: s, isNitroRecEnabled: a } = e,
        { analyticsLocations: o } = (0, P.Ay)(),
        { labelsEnabled: d, reorderEnabled: c } = (0, aJ.Zf)("UserProfileSidebarWishlistBreadcrumb"),
        u = ee.default.getCurrentUser(),
        { trackUserProfileAction: h, trackUserProfileWishlistAction: m } = (0, sY.NJ)(),
        p = (0, r.useId)(),
        { hasNewWishlistItems: g, newWishlistItemCount: f, shouldLogExposure: x } = (0, og.A)(t),
        I = (0, r.useCallback)(() => {
            h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: s6.RP.WISHLIST });
        }, [h]),
        { isItemNew: E, onItemPress: C } = (function (e, n) {
            let t = (0, op.bq)(),
                i = (0, A.bG)(
                    [ak.A],
                    () => {
                        let n = ak.A.getProfileReadState(e);
                        return null == n ? void 0 : (n[of.o.WISHLIST] ?? null);
                    },
                    [e],
                ),
                [l, s] = r.useState(void 0);
            null == t || void 0 !== l || (t.enabled && void 0 === i) || s(t.enabled ? i : null);
            let [a, o] = r.useState(() => new Set()),
                d = r.useCallback(
                    (e) => t?.enabled === !0 && !a.has(e.skuId) && (0, oI.f3)(e.addedAt, l),
                    [t?.enabled, a, l],
                ),
                c = r.useCallback(
                    (i) => {
                        null != t && (o((e) => new Set(e).add(i.skuId)), d(i) && n(), (0, ox.U)(e));
                    },
                    [t, e, d, n],
                );
            return { isItemNew: d, onItemPress: c };
        })(t.id, I),
        y = (0, r.useCallback)(() => {
            (g && h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: s6.RP.WISHLIST }), i());
        }, [g, i, h]),
        j = (0, r.useMemo)(() => n ?? [], [n]),
        b = null != u && u.id !== t.id,
        _ = (0, a0.Ay)(j, b),
        T = c && b ? _ : j,
        N = b && (0, a0.Oh)(j, _, 3),
        v = (0, r.useCallback)(
            (e) => {
                let { wishlistId: n, action: t, productLines: i } = e;
                null != n && m({ wishlistId: n, action: t, productLines: i });
            },
            [m],
        ),
        S = (0, r.useMemo)(() => {
            let e = T.slice(0, 3).map((e) => ({ item: e, source: aP.uS.WISHLIST }));
            if (a && e.length < 3) {
                let n = T.some((e) => om.Ay.isPremiumSku(e.skuId));
                if (!om.Ay.isPremiumAtLeast(t.premiumType, os.PremiumTypes.TIER_2) && !n) {
                    let n = a2.A.fromSKU((0, aZ.rI)());
                    null != n && e.push({ item: n, source: aP.uS.POPULAR });
                }
            }
            return e;
        }, [T, a, t.premiumType]),
        L = (0, r.useMemo)(
            () =>
                j
                    .slice(0, 3)
                    .filter(aK.xZ)
                    .map((e) => e.shopUnpublishedAt),
            [j],
        ),
        O = (0, a1.N)(L),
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
        D = (0, oE.A)({ wishlistId: s ?? null, onAction: v, productLines: M }),
        k = (0, r.useMemo)(
            () =>
                S.map((e, n) => {
                    let { item: i, source: r } = e;
                    return null == i.sku
                        ? null
                        : (0, l.jsx)(
                              oA,
                              {
                                  sku: i.sku,
                                  index: n,
                                  wishlistOwner: t,
                                  wishlistId: s,
                                  analyticsLocations: o,
                                  onViewWishlist: y,
                                  source: r,
                                  onItemClick: r === aP.uS.WISHLIST ? () => C(i) : void 0,
                                  isNew: r === aP.uS.WISHLIST && E(i),
                                  shopUnpublishedAt: d && r === aP.uS.WISHLIST ? i.shopUnpublishedAt : void 0,
                              },
                              i.skuId,
                          );
                }).filter(rT.Vq),
            [o, y, t, S, s, E, C, d],
        ),
        w = g && k.length > 0,
        U = (0, r.useRef)(!1);
    (0, r.useEffect)(() => {
        w && !U.current && ((U.current = !0), h({ action: "VIEW_NEW_CONTENT_SIDEBAR" }));
    }, [w, h]);
    let G = N ? (0, l.jsx)(aJ.m4, { location: "UserProfileSidebarWishlistReorderOpportunity" }) : null;
    return 0 === k.length
        ? G
        : (0, l.jsxs)("section", {
              "aria-labelledby": p,
              children: [
                  O && (0, l.jsx)(aJ.m4, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                  G,
                  (0, l.jsxs)(sZ.A.Overlay, {
                      ref: D,
                      className: oC.kL,
                      children: [
                          x && (0, l.jsx)(op.kM, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                          (0, l.jsxs)("div", {
                              className: oC.wx,
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: oC.qd,
                                      children: [
                                          (0, l.jsx)(R.D, {
                                              variant: "body-sm/medium",
                                              id: p,
                                              children: z.intl.string(z.t["7lZ31J"]),
                                          }),
                                          g &&
                                              (0, l.jsx)(aX.E, {
                                                  type: { text: z.intl.formatToPlainString(z.t.akCCqu, { count: f }) },
                                                  variant: "primary",
                                              }),
                                      ],
                                  }),
                                  (T.length > 3 || g) &&
                                      (0, l.jsx)(aq.Q, {
                                          variant: "secondary",
                                          textVariant: "body-xs/normal",
                                          onClick: y,
                                          text: z.intl.string(z.t.y6PSA3),
                                      }),
                              ],
                          }),
                          (0, l.jsx)(sM.F, { children: (0, l.jsx)("div", { className: oC.vY, children: k }) }),
                      ],
                  }),
              ],
          });
}
function oj(e) {
    let { isLoading: n, unownedWishlistItems: t, canSeeWishlist: i = !1, ...r } = e,
        s = aQ.useConfig({ location: "UserProfileSidebarWishlistBreadcrumb" }).isEnabled && i;
    if (n || r.profileOwner.bot || ((null == t || 0 === t.length) && !s)) return null;
    let a = ee.default.getCurrentUser()?.id,
        o = null != a && a !== r.profileOwner.id;
    return (0, l.jsx)(a$.P, {
        isGifting: o,
        children: (0, l.jsx)(oy, { ...r, unownedWishlistItems: t, isNitroRecEnabled: s }, r.profileOwner.id),
    });
}
function ob(e) {
    let { user: n, currentUser: t, displayProfile: i, channel: s, isHoveringOrFocusing: a, onOpenProfile: o } = e,
        { relationshipType: d, originApplicationId: c } = (0, A.cf)([lM.A], () => ({
            relationshipType: lM.A.getRelationshipType(n.id),
            originApplicationId: lM.A.getOriginApplicationId(n.id),
        })),
        u = (0, ax.fi)(n.id),
        h = (0, aI.q)({ userId: n.id }),
        m = (0, A.bG)([aD.A], () => aD.A.hidePersonalInformation),
        p = (0, A.bG)([ak.A], () => ak.A.getUserProfile(n.id)?.application),
        g = i?.widgets != null && i.widgets.length > 0,
        { defaultWishlistId: f } = (0, A.cf)([ak.A], () => ({ defaultWishlistId: ak.A.getFirstWishlistId(n.id) })),
        { wishlist: x, isFetching: I } = (0, aP.fw)({ wishlistId: f, userId: n.id });
    (0, aM.A)(x);
    let E = r.useMemo(() => x?.items.filter((e) => !e.isOwned) ?? null, [x]);
    return (0, l.jsxs)("div", {
        className: s8.rf,
        children: [
            (0, l.jsx)(aU.A, { userId: n.id }),
            (0, l.jsxs)("div", {
                className: s8.pq,
                children: [
                    (0, l.jsx)(sQ.Ay, {
                        user: n,
                        guildId: s.guild_id,
                        displayName: sw.Ay.getName(null, s.id, n),
                        onClickName: o,
                        displayNameTrailing: m
                            ? null
                            : (0, l.jsx)(az.A, { userId: n.id, isVisible: a, onOpenProfile: o }),
                        pronouns: i?.pronouns,
                        trailing: (0, l.jsx)(sX.A, { displayProfile: i, themeType: s9.d.SIDEBAR }),
                    }),
                    (0, l.jsx)(aH.A, { user: n, onOpenProfile: (e) => o?.({ tabSection: e }) }),
                ],
            }),
            d === eo.eA$.PENDING_INCOMING &&
                (0, l.jsx)(sZ.A.Overlay, {
                    children: (0, l.jsx)(aF.A, { user: n, channelId: s.id, applicationId: c }),
                }),
            u.map((e) =>
                (0, l.jsx)(
                    sZ.A.Overlay,
                    {
                        children: (0, l.jsx)(aF.A, {
                            user: n,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: s.id,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, l.jsx)(aB.A, { user: n }),
            i?.private &&
                (0, l.jsx)(sZ.A.Overlay, { children: (0, l.jsx)(aV.A, { username: sw.Ay.getName(null, s.id, n) }) }),
            n.isProvisional &&
                (0, l.jsx)(sZ.A.Overlay, {
                    className: s8.Lw,
                    children: (0, l.jsx)(sK.A, {
                        heading: z.intl.string(z.t.Iyka0U),
                        headingIcon: af.CircleErrorIcon,
                        headingColor: "text-strong",
                        children: (0, l.jsx)(aO.T, { userId: n.id }),
                    }),
                }),
            (0, l.jsx)(s1.A, {
                userId: n.id,
                userBio: i?.bio,
                hidePersonalInformation: m,
                isHoveringOrFocusing: a,
                animateOnHoverOrFocusOnly: !0,
                hideRestrictedProfile: !0,
            }),
            (0, l.jsx)(sK.A, {
                heading: n.bot ? z.intl.string(z.t["A//N4k"]) : z.intl.string(z.t.a6XYD9),
                headingColor: "text-strong",
                children: (0, l.jsx)(s$.A, { userId: n.id }),
            }),
            (0, l.jsxs)("div", {
                className: s8.kR,
                children: [
                    g && (0, l.jsx)(aY.A, { user: n, widgets: i?.widgets, onOpenUserProfileModal: o }),
                    (0, l.jsx)(aW.A, { user: n, currentUser: t, onOpenUserProfileModal: o }),
                    p?.popularApplicationCommandIds != null &&
                        (0, l.jsx)(aw.A, {
                            applicationId: p.id,
                            commandIds: p.popularApplicationCommandIds,
                            channel: s,
                        }),
                    h.length > 0 &&
                        (0, l.jsx)(sK.A, {
                            heading: z.intl.string(z.t["Uv/eTx"]),
                            headingColor: "text-strong",
                            children: (0, l.jsx)(aG.A, { applicationIds: h }),
                        }),
                    (0, l.jsx)(oj, {
                        profileOwner: n,
                        unownedWishlistItems: E,
                        wishlistId: f,
                        isLoading: I,
                        onClick: () => {
                            o?.({ tabSection: s6.RP.WISHLIST });
                        },
                        canSeeWishlist: null != x,
                    }),
                    s.isDM() && (0, l.jsx)(aR, { targetUserId: n.id }),
                ],
            }),
        ],
    });
}
function o_(e) {
    let { user: n, currentUser: t, channel: i } = e,
        s = __OVERLAY__,
        o = (0, l2.Ay)(n.id),
        d = (0, sF.Ay)(),
        c = r.useRef(void 0),
        u = r.useRef(void 0);
    u.current !== n.id && ((u.current = n.id), (c.current = Date.now()));
    let { analyticsLocations: h } = (0, P.Ay)(M.A.USER_PROFILE_SIDEBAR),
        A = (0, sY.pb)({ layout: "SIDEBAR", userId: n.id, channelId: i.id });
    (0, sW.A)(h, o, s6.R7.SIDEBAR);
    let m = r.useRef(null),
        { isHoveringOrFocusing: p, isHovering: g } = (0, sB.A)(m),
        f = (0, ac.fC)(),
        x = (0, sk.A)(o?.profileFrame?.skuId);
    (0, ao.A)({ skuId: o?.profileFrame?.skuId, openedAt: c.current, context: A, analyticsLocations: h });
    let I = (0, aa.z)({ opacity: +(null != f.interactionType), config: { duration: 150 } });
    function E(e) {
        (0, nq.openUserProfileModal)({ sourceAnalyticsLocations: h, hideRestrictedProfile: !0, ...A, ...e });
    }
    return (0, l.jsx)(P.f5, {
        value: h,
        children: (0, l.jsx)(sY.of, {
            value: A,
            openedAt: c.current,
            fetchStartedAt: o?.fetchStartedAt,
            fetchEndedAt: o?.fetchEndedAt,
            isLoaded: o?.isLoaded,
            children: (0, l.jsx)(ac.Hl, {
                value: f,
                children: (0, l.jsxs)(sZ.A, {
                    ref: m,
                    user: n,
                    displayProfile: o,
                    themeType: s9.d.SIDEBAR,
                    themeOverride: d,
                    profileFrameSkuIdOverride: o?.profileFrame?.skuId,
                    className: a()(s7.BK, "user-profile-sidebar-redesign"),
                    isPrivate: o?.private === !0,
                    children: [
                        o?.private === !0 && (0, l.jsx)(ah.A, {}),
                        null != f.interactionType && (0, l.jsx)(as.animated.div, { style: I, className: s7.tB }),
                        (0, l.jsxs)(tz.d_, {
                            className: s7.BE,
                            children: [
                                (0, l.jsxs)(s0.A, {
                                    children: [
                                        (0, l.jsx)(am.A, { user: n, themeType: s9.d.SIDEBAR }),
                                        n.bot ? (0, l.jsx)(aA.A, { user: n }) : (0, l.jsx)(ap.yo, { user: n }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: s7.wx,
                                    children: [
                                        (0, l.jsx)(sq.A, {
                                            user: n,
                                            displayProfile: o,
                                            themeType: s9.d.SIDEBAR,
                                            specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                            animateOnHoverOrFocusOnly: !p,
                                            className: s7.vK,
                                        }),
                                        (0, l.jsx)(au.A, { className: s7.oR }),
                                        (0, l.jsx)(sz.A, {
                                            user: n,
                                            displayProfile: o,
                                            channelId: i.id,
                                            avatarSize: s5.T[s9.d.SIDEBAR].avatarSize,
                                            onOpenProfile: s ? void 0 : E,
                                        }),
                                        (0, l.jsx)(ag.A, {
                                            user: n,
                                            channelId: i.id,
                                            themeType: s9.d.SIDEBAR,
                                            disableToolbar: n.bot,
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(ob, {
                                    user: n,
                                    currentUser: t,
                                    displayProfile: o,
                                    channel: i,
                                    isHoveringOrFocusing: null == f.interactionType && p,
                                    onOpenProfile: s ? void 0 : E,
                                }),
                            ],
                        }),
                        !s && (0, l.jsx)(s3, { context: A, analyticsLocations: h, handleOpenProfile: E }),
                        o?.profileEffect != null && (0, l.jsx)(sV.A, { skuId: o?.profileEffect?.skuId, isHovering: g }),
                        null != x && (0, l.jsx)(ad.A, { frame: x, fadeIn: !1 }),
                    ],
                }),
            }),
        }),
    });
}
var oT = t(901600);
function oN(e) {
    let { channel: n } = e,
        [t] = n.recipients,
        i = (0, A.bG)([ee.default], () => ee.default.getUser(t)),
        s = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        a = l3(),
        [o, d] = (0, sU.A)(t),
        [c, u] = r.useState(!1),
        h = (0, l2.Ay)(t),
        m = h?.profileFrame?.skuId,
        p = (0, sk.A)(m),
        g = (0, A.bG)([sD.A], () => sD.A.getProductFetch(m));
    if (
        (r.useEffect(() => {
            let e = {
                type: "sidebar",
                withMutualFriendsCount: i?.bot !== !0,
                withMutualFriends: i?.bot !== !0,
                withMutualGuilds: !0,
                channelId: n.id,
            };
            null != i ? (0, sO.yO)((0, sG.A)(i, e)) : (0, sO.yO)((0, sG.A)(t, void 0, e));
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
        x = sw.Ay.getName(null, n.id, i);
    return (0, l.jsx)("aside", {
        "aria-labelledby": f,
        className: oT.H,
        children: (0, l.jsx)(sM.F, {
            component: (0, l.jsx)(sP.A, {
                children: (0, l.jsx)(sM.H, { id: f, children: z.intl.format(z.t.KRe1Fk, { name: x }) }),
            }),
            children:
                null == i || null == s
                    ? null
                    : o
                      ? (0, l.jsx)(ar, { user: i, currentUser: s, onHide: d, ...e })
                      : i.isNonUserBot()
                        ? (0, l.jsx)(s4, { user: i, currentUser: s, ...e })
                        : (0, l.jsx)(o_, { user: i, currentUser: s, ...e }),
        }),
    });
}
var ov = t(522556),
    oS = t(225315),
    oR = t(684407),
    oL = t(95701),
    oO = t(919638),
    oM = t(495867),
    oP = t(812771),
    oD = t(350835),
    ok = t(506309),
    ow = t(598748),
    oU = t(681154),
    oG = t(975460),
    oF = t(587895),
    oH = t(429913),
    oV = t(201718),
    oB = t(339580),
    oW = t(633075),
    oY = t(917445),
    oz = t(382483),
    oX = t(385113);
let oq = r.createContext({ markAsVisible: () => {}, useInjectEntriesWithPreviewData: (e) => e });
function o$(e) {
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
                                ((t = r6.Q_.useSetting()),
                                r.useEffect(() => {
                                    (0, oz.Wq)().catch(() => {});
                                }, []),
                                r.useEffect(() => {
                                    t && (0, oz.i$)().catch(() => {});
                                }, [t]),
                                (i = (0, A.bG)([oX.A], () => oX.A.getFeaturedFetchState())),
                                (l = (0, A.bG)([oX.A], () => oX.A.getDeveloperFetchState())),
                                (s = (0, A.yK)([oX.A], () => oX.A.getFeaturedApplicationIds())),
                                (a = (0, A.yK)([oX.A], () => oX.A.getDeveloperApplicationIds())),
                                {
                                    appsWithConfigs: r.useMemo(() => new Set([...s, ...a]), [s, a]),
                                    isLoadingConfigs:
                                        i === oX.e.NOT_FETCHED ||
                                        i === oX.e.FETCHING ||
                                        (t && (l === oX.e.NOT_FETCHED || l === oX.e.FETCHING)),
                                }),
                            {
                                widgetApps: y,
                                userIdsWhoMightHaveWidgetData: j,
                                isFetchingApplications: b,
                            } = ((o = r.useMemo(
                                () =>
                                    e
                                        ?.filter((e) => e.content_type === oU.ContentInventoryEntryType.PLAYED_GAME)
                                        .filter((e) => n.has(e.id)) ?? [],
                                [e, n],
                            )),
                            (d = r.useMemo(() => [...new Set(o.map((e) => e.extra.application_id))], [o])),
                            (c = (0, A.bG)(
                                [oF.A],
                                () =>
                                    d.length > 0 &&
                                    d.some(
                                        (e) =>
                                            oF.A.isFetchingApplication(e) ||
                                            (null == oF.A.getApplication(e) && !oF.A.didFetchingApplicationFail(e)),
                                    ),
                            )),
                            (u = (0, oH.A)(d)),
                            (h = r.useMemo(
                                () =>
                                    Object.fromEntries(
                                        u
                                            .filter(rT.Vq)
                                            .map((e) => [e.id, (0, oG.t)(e)])
                                            .filter(rT.QE)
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
                                ((p = (0, A.cf)([oB.A], () =>
                                    Object.fromEntries(j.map((e) => [e, oB.A.getUserIdentities(e)]).filter(rT.QE)),
                                )),
                                (g = (0, A.bG)([oB.A], () =>
                                    j.some((e) => oB.A.getFetchState(e) === oB.e.NOT_FETCHED || oB.A.isFetchingUser(e)),
                                )),
                                r.useEffect(() => {
                                    j.length > 0 && oV.P.fetchMany(...j.map((e) => [e]));
                                }, [j]),
                                { identitiesByUserId: p, isLoadingIdentities: g }),
                            { profilesByUserId: N, isLoadingProfiles: v } =
                                ((f = (0, A.cf)([ak.A], () =>
                                    Object.fromEntries(j.map((e) => [e, ak.A.getUserProfile(e) ?? null]).filter(rT.QE)),
                                )),
                                (x = (0, A.yK)([ak.A], () =>
                                    j.filter((e) => null == ak.A.getUserProfile(e) && !ak.A.isFetchingProfile(e)),
                                )),
                                (I = (0, A.bG)([ak.A], () => j.some((e) => ak.A.isFetchingProfile(e)))),
                                r.useEffect(() => {
                                    for (let e of x) (0, oY.A)(e);
                                }, [x]),
                                { profilesByUserId: f, isLoadingProfiles: x.length > 0 || I }),
                            S = (0, A.cf)(
                                [oX.A],
                                () => Object.fromEntries([...E].map((e) => [e, oX.A.getConfig(e)]).filter(rT.QE)),
                                [E],
                            ),
                            R = C || b || T || v,
                            L = r.useMemo(() => {
                                if (!R && void 0 !== e)
                                    return e.map((e) => {
                                        if (e.content_type !== oU.ContentInventoryEntryType.PLAYED_GAME) return e;
                                        let n = y[e.extra.application_id] ?? null;
                                        if (null == n) return e;
                                        let t = S[n.id] ?? null;
                                        if (null == t || null == t.surfaces[ow.m.ACTIVITY_ACCESSORY]) return e;
                                        let i = _[e.author_id]?.find((e) => e.application_id === n.id) ?? null;
                                        if (i?.profile == null) return e;
                                        let l = N[e.author_id]?.widgets?.some((e) => (0, oW.E)(e, n.id)) ?? !1;
                                        return {
                                            ...e,
                                            applicationWidgetPreview: { widgetApplicationId: n.id, hasWidget: l },
                                        };
                                    });
                            }, [R, e, y, S, _, N]),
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
    return (0, l.jsx)(oq.Provider, { value: s, children: e.children });
}
var oK = t(900797),
    oZ = t(847374),
    oQ = t(320448),
    oJ = t(890856),
    o0 = t(396696),
    o1 = t(435738),
    o2 = t(38055);
let o3 = "content-inventory-feed",
    o6 = `${o3}-settings`,
    o9 = `${o3}-toggle`;
var o5 = t(569709);
function o7(e) {
    return !e.currentTarget.contains(e.target);
}
let o8 = r.memo(function (e) {
        let n,
            { title: i, onToggleExpand: s, expanded: o, expandedCount: d } = e,
            u = (0, A.bG)([o1.A], () => o1.A.hidden),
            h = (0, c.omit)((0, y.rm)(o6), ["role", "tabIndex"]),
            m = (0, c.omit)((0, y.rm)(o9), ["role", "tabIndex"]),
            p = u || d > 3,
            g = r.useCallback((e) => {
                o7(e) ||
                    (0, C.L3)(e, async () => {
                        let { MemberListContentSettingsMenu: e } = await Promise.resolve().then(t.bind(t, 38055));
                        return () => (0, l.jsx)(e, { closePopout: C.Z_ });
                    });
            }, []),
            f = r.useCallback(
                (e) => {
                    if (!o7(e)) return u ? (0, o0.Il)() : s();
                },
                [u, s],
            ),
            x = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("span", { children: [i, " \u2014 ", d] }),
                    (0, l.jsx)(o2.A, { ...h }),
                    (0, l.jsx)("span", { className: o5.AN }),
                    p
                        ? ((n = u
                              ? (0, l.jsx)(oK.ChevronSmallUpIcon, { className: o5.wT })
                              : o
                                ? (0, l.jsx)(oZ.ChevronSmallDownIcon, { className: o5.wT })
                                : (0, l.jsx)(oQ.ChevronSmallRightIcon, { className: o5.wT })),
                          (0, l.jsx)("span", { className: o5.wT, children: n }))
                        : null,
                ],
            });
        return (0, l.jsx)(k.A, {
            className: ec.lL,
            children: p
                ? (0, l.jsx)(oJ.s, {
                      ...m,
                      className: a()(o5.N1, { [o5.jJ]: p }),
                      "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: i, count: d }),
                      "aria-expanded": !u && o,
                      onClick: f,
                      onContextMenu: g,
                      children: x,
                  })
                : (0, l.jsx)("div", { className: o5.N1, onContextMenu: g, children: x }),
        });
    }),
    o4 = function () {
        return null;
    };
var de = t(963307),
    dn = t(424994);
let dt = et.default.track;
function di(e, n) {
    dt(eo.HAw.RANKING_ITEM_INTERACTED_MUST_BE_SAMPLED, {
        request_id: n.requestId,
        item_id: n.entry.id,
        surface_type: dn.UG.GUILD_MEMBER_LIST,
        channel_id: n.channelId,
        guild_id: n.guildId,
        interaction_type: e,
        destination_channel_id: n.destinationChannelId,
        destination_guild_id: n.destinationGuildId,
        rich_presence_name: n.richPresenceName,
    });
}
var dl = t(468581),
    dr = t(808666),
    ds = t(414499),
    da = t(323384),
    dd = t(55730),
    dc = t(765379),
    du = t(359549),
    dh = t(284525),
    dA = t(212613),
    dm = t(583846),
    dp = t(506326);
t(333007);
var dg = t(646514),
    df = t(342952),
    dx = t(315710),
    dI = t(276293),
    dE = t(935063),
    dC = t(778712),
    dy = t(696986),
    dj = t(97808),
    db = t(738188),
    d_ = t(31300),
    dT = t(308528),
    dN = t(401843),
    dv = t(375499),
    dS = t(429433),
    dR = t(324688);
let dL = (0, oL.createChannelRecord)({ id: "1", type: eo.rbe.DM });
function dO(e) {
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
        [p, g] = r.useState((0, rK.x7)("")),
        f = n4.oU.ATOMIC_REACTOR_REPLY_INPUT,
        x = r.useRef(null);
    return (0, l.jsx)(rZ.Ay, {
        ref: x,
        placeholder: n,
        editorClassName: h,
        className: a()(dR.N8, h),
        showRemainingCharsAfterCount: -1,
        allowNewLines: !1,
        maxCharacterCount: 200,
        channel: u ?? dL,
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
                : (t(n), m(""), g((0, rK.x7)("")), Promise.resolve({ shouldClear: !0, shouldRefocus: !1 }));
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
function dM(e) {
    var n;
    let { onSelectEmoji: t, onClick: i } = e,
        s = (0, sF.Ay)(),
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
        (0, l.jsx)(nG.Y, {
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
                            children: (0, l.jsx)(dS.C, {
                                messageId: "",
                                channel: dL,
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
                        className: dR.mJ,
                        children: (0, l.jsx)(dv.A, {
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
var dP = t(402216),
    dD = t(822123),
    dk = t(409626),
    dw = t(692969),
    dU = t(711589),
    dG = t(607407),
    dF = t(832163),
    dH = t(533562),
    dV = t(805901),
    dB = t(565645);
t(201614);
var dW = t(7584);
(t(850992), t(690521));
var dY = t(806931),
    dz = t(307731),
    dX = t(866780);
function dq(e) {
    let { emoji: n, isDisabled: t = !1, onClick: i, className: s } = e,
        o = r.useRef(null),
        d = (0, sB.M)(o);
    return (0, l.jsx)("span", {
        ref: o,
        children: (0, l.jsx)(ty.D, {
            onClick: i,
            focusProps: { enabled: !t },
            children: (0, l.jsx)(dV.c, {
                config: dv.B,
                from: { value: 0 },
                to: { value: +!!d },
                children: (e) => {
                    let { value: i } = e;
                    return (0, l.jsx)(as.animated.div, {
                        style: { transform: i.to([0, 1], [1, 1.14]).to((e) => `scale(${e})`) },
                        children: (0, l.jsx)(dB.A, {
                            className: a()(dX.Zg, s, { [dX.c4]: t }),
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
(dz.EmojiIntention.CHAT,
    [
        dW.Ay.getByName("thumbsup"),
        dW.Ay.getByName("eyes"),
        dW.Ay.getByName("laughing"),
        dW.Ay.getByName("watermelon"),
        dW.Ay.getByName("fork_and_knife"),
        dW.Ay.getByName("yum"),
    ].filter(rT.Vq));
var d$ = t(636585),
    dK = t(543465),
    dZ = t(607567),
    dQ = t(325158),
    dJ = t(20805),
    d0 = t(22869),
    d1 = t(623671),
    d2 = t(428249),
    d3 = t(327098),
    d6 = t(576757),
    d9 = t(202195),
    d5 = t(823545),
    d7 = t(345394);
let d8 = function (e) {
    let { children: n } = e,
        [t, i] = (0, aE.kn)([m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP]),
        [s, a] = r.useState(!1),
        o = r.useRef(null);
    r.useEffect(() => {
        let e = setTimeout(() => {
            a(!0);
        }, 300);
        return () => clearTimeout(e);
    }, []);
    let d = r.useCallback(() => {
        i(lk.i.USER_DISMISS);
    }, [i]);
    return t !== m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP
        ? n
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { ref: o, children: n }),
                  (0, l.jsx)(lx.A, {
                      targetElementRef: o,
                      shouldShow: s,
                      onRequestClose: d,
                      position: "left",
                      title: z.intl.string(z.t.V5y3qZ),
                      body: z.intl.string(z.t.eSDHDk),
                      graphic: { type: "image", src: d7.A },
                  }),
              ],
          });
};
var d4 = t(315246),
    ce = t(866323),
    cn = t(994484);
let ct = (e) => {
    let { shown: n, sent: t, className: i } = e,
        r = (0, A.bG)([O.Ay], () => O.Ay.useReducedMotion),
        s = (0, ce.p)(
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
                (0, l.jsx)(as.animated.div, {
                    className: i,
                    style: e,
                    children: t
                        ? (0, l.jsx)(cn.y, { text: z.intl.string(z.t.fjcCk5), variant: "success" })
                        : (0, l.jsx)(cn.y, { text: z.intl.string(z.t["5z/hlE"]) }),
                }),
        ),
    });
};
var ci = t(381941),
    cl = t(231188);
let cr = (0, ta.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(419121),
                t.e(149697),
                t.e(60882),
                t.e(489020),
                t.e(919789),
                t.e(669130),
                t.e(735042),
                t.e(802890),
                t.e(377109),
                t.e(74886),
                t.e(143882),
                t.e(656997),
                t.e(412117),
                t.e(263406),
                t.e(1955),
                t.e(341161),
                t.e(410526),
                t.e(202985),
                t.e(603619),
                t.e(175927),
                t.e(470126),
                t.e(128804),
                t.e(71151),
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
                t.e(750955),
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
                t.e(747802),
                t.e(716541),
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
                t.e(750370),
                t.e(972281),
                t.e(307107),
                t.e(896622),
                t.e(466592),
                t.e(73946),
                t.e(228271),
                t.e(387970),
                t.e(847445),
                t.e(547510),
                t.e(966366),
                t.e(983513),
                t.e(76928),
                t.e(699250),
                t.e(528311),
                t.e(156422),
                t.e(324469),
                t.e(70379),
                t.e(417333),
                t.e(905581),
                t.e(863232),
                t.e(517888),
                t.e(332447),
                t.e(959880),
                t.e(951635),
                t.e(22921),
                t.e(910471),
                t.e(11301),
                t.e(430858),
                t.e(861060),
                t.e(364827),
                t.e(77333),
                t.e(626565),
                t.e(257980),
                t.e(960235),
                t.e(486137),
                t.e(80421),
                t.e(206027),
                t.e(393471),
                t.e(633983),
                t.e(198329),
                t.e(678157),
                t.e(942374),
                t.e(223219),
                t.e(130795),
                t.e(10866),
                t.e(313537),
                t.e(40291),
                t.e(733115),
                t.e(397270),
                t.e(406222),
                t.e(761597),
                t.e(373122),
                t.e(540126),
                t.e(221856),
                t.e(686367),
                t.e(971508),
                t.e(755936),
                t.e(316344),
                t.e(801012),
                t.e(274501),
                t.e(965152),
                t.e(692990),
                t.e(305834),
                t.e(745959),
                t.e(858529),
                t.e(481987),
                t.e(595653),
                t.e(958038),
                t.e(719466),
                t.e(352805),
                t.e(576909),
                t.e(27355),
                t.e(282833),
                t.e(393766),
                t.e(255580),
                t.e(299854),
                t.e(608557),
                t.e(770182),
                t.e(506620),
                t.e(318939),
                t.e(178048),
                t.e(556868),
                t.e(897461),
                t.e(186212),
                t.e(919726),
                t.e(359258),
                t.e(144179),
                t.e(437961),
                t.e(401980),
                t.e(946430),
                t.e(949013),
                t.e(820667),
            ]).then(t.bind(t, 128790)),
        webpackId: 128790,
    }),
    cs = r.createContext(void 0);
function ca(e) {
    let { children: n } = e,
        t = r.useRef(null),
        i = r.useId();
    return (
        (0, dx.tj)(t),
        (0, l.jsx)(cs.Provider, {
            value: i,
            children: (0, l.jsx)("div", {
                ref: t,
                className: cl.SW,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": i,
                tabIndex: -1,
                children: n,
            }),
        })
    );
}
function co(e) {
    let { children: n, backgroundImgSrc: t, className: i, style: r = {} } = e,
        { primaryColor: s, secondaryColor: o } = (0, d5.A)(t);
    return (
        null != t && (r.background = `linear-gradient(45deg, ${s}, ${o})`),
        (0, l.jsx)(x.N, {
            theme: eo.NJ8.DARK,
            disableAdaptiveTheme: !0,
            children: (e) => (0, l.jsx)("div", { className: a()(cl.ZK, e, i), style: r, children: n }),
        })
    );
}
function cd(e) {
    let { children: n } = e;
    return (0, l.jsx)("div", { className: cl.$m, children: n });
}
function cc(e) {
    var n;
    let t,
        i,
        s,
        a,
        { channel: o, user: c, onReaction: u, entry: h, buttons: p = [], header: g, onVoiceChannelPreview: x } = e,
        [E, C] = r.useState(!1),
        [y, j] = r.useState(null),
        b = (0, A.bG)(
            [lQ.A],
            () => null != o && eo.kvI.CONTENT_ENTRY_EMBEDS.has(o.type) && lQ.A.can(eo.xBc.SEND_MESSAGES, o),
        ),
        [T, N] = r.useState(!1),
        [v, S] = r.useState(!1),
        { voiceBar: R, joinVoiceButton: L } = (function (e) {
            let { channel: n, entry: t, onVoiceChannelPreview: i } = e,
                { streamPreviewUrl: s, channel: a } = (0, d9.A)(t),
                o = (0, t0.Ay)(a),
                { needSubscriptionToAccess: d } = (0, iX.A)(n?.id),
                c = (0, A.bG)([tL.A], () => (null != a ? tL.A.getGuild(a.guild_id) : void 0)),
                u = (0, A.yK)([dZ.Ay], () => (null != a ? dZ.Ay.getVoiceStatesForChannel(a) : []), [a]),
                h = (0, A.bG)([lP.A], () => lP.A.isInChannel(a?.id)),
                m = r.useMemo(() => {
                    for (let e of u) {
                        let n = ew.A.getDMFromUserId(e.user.id),
                            t = null != n && dK.Ay.isChannelMuted(null, n),
                            i = lM.A.isBlockedOrIgnored(e.user.id);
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
                                  (0, l.jsx)(db.WarningIcon, {
                                      size: "custom",
                                      width: 13,
                                      height: 13,
                                      className: cl.vb,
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
                            className: cl.kP,
                            children: [
                                (0, l.jsx)(g, {
                                    text: z.intl.string(z.t.WIVYqJ),
                                    hasRestrictedOrMutedVCParticipant: m,
                                    children: (0, l.jsxs)(ty.D, {
                                        "aria-label": z.intl.string(z.t.WIVYqJ),
                                        onClick: function () {
                                            null != a && (I.A.updateChatOpen(a.id, !0), (0, im.iN)(a.id), i?.(a));
                                        },
                                        className: cl.I3,
                                        children: [
                                            (0, l.jsx)(tN.Ay, {
                                                guild: c,
                                                size: tN.Ay.Sizes.SMOL,
                                                className: cl.O9,
                                                active: !0,
                                            }),
                                            (0, l.jsx)(oQ.ChevronSmallRightIcon, {
                                                size: "xxs",
                                                color: dg.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(nI.VoiceNormalIcon, {
                                                size: "xs",
                                                color: dg.A.colors.TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                color: "text-default",
                                                className: cl.NR,
                                                children: o,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, l.jsx)(d$.A, {
                                    guildId: c.id,
                                    users: u,
                                    max: 3,
                                    renderUser: (e, n) =>
                                        (0, l.jsx)(dj.eu, {
                                            src: e.user.getAvatarURL(c.id, 16),
                                            size: dC._3.SIZE_16,
                                            "aria-label": "avatar",
                                            className: n,
                                        }),
                                    renderMoreUsers: (e) =>
                                        (0, l.jsx)("div", {
                                            className: cl.V9,
                                            children: (0, l.jsx)(_.E, {
                                                variant: "footnote/semibold",
                                                color: "text-default",
                                                children: e,
                                            }),
                                        }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(dy.h, { size: 16 }),
                    ],
                }),
                joinVoiceButton: h
                    ? null
                    : (0, l.jsx)(g, {
                          hasRestrictedOrMutedVCParticipant: m,
                          children: (0, l.jsx)(f.$, {
                              onClick: function () {
                                  null != a &&
                                      lK.A.handleVoiceConnect({
                                          channel: a,
                                          connected: h,
                                          needSubscriptionToAccess: d,
                                          routeDirectlyToChannel: !0,
                                      });
                              },
                              fullWidth: !0,
                              text: p ? z.intl.string(z.t.I6JG46) : z.intl.string(z.t.VJlc0S),
                              icon: p ? d_.ScreenIcon : nI.VoiceNormalIcon,
                              variant: "active",
                              size: "md",
                          }),
                      }),
            };
        })({ channel: o, entry: h, onVoiceChannelPreview: x }),
        { embeddedActivity: O } = (0, d3.A)(h),
        M =
            ((n = O),
            (t = (0, A.bG)([tL.A], () => tL.A.getGuild((0, e_.D)(n?.location)))),
            (i = (0, A.bG)([ew.A], () => ew.A.getChannel((0, e_.H)(n?.location)))),
            (s = (0, A.yK)([ee.default], () => n?.participants?.map((e) => ee.default.getUser(e.userId)) ?? [])),
            (a = (0, t0.Ay)(i)),
            null != n && null != t && null != i && oL.k3.has(i.type)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: cl.kP,
                              children: [
                                  (0, l.jsxs)(ty.D, {
                                      "aria-label": z.intl.string(z.t["W/A4Qp"]),
                                      onClick: () => (0, im.iN)(i.id),
                                      className: cl.I3,
                                      children: [
                                          (0, l.jsx)(tN.Ay, {
                                              guild: t,
                                              size: tN.Ay.Sizes.SMOL,
                                              className: cl.O9,
                                              active: !0,
                                          }),
                                          (0, l.jsx)(oQ.ChevronSmallRightIcon, {
                                              size: "xxs",
                                              color: dg.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                          }),
                                          (0, l.jsx)(dI.TextIcon, { size: "xs", color: dg.A.colors.TEXT_DEFAULT }),
                                          (0, l.jsx)(_.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              className: cl.NR,
                                              children: a,
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(d$.A, {
                                      guildId: t.id,
                                      users: s,
                                      max: 3,
                                      renderUser: (e, n) =>
                                          (0, l.jsx)(dj.eu, {
                                              src: e.getAvatarURL(t.id, 16),
                                              size: dC._3.SIZE_16,
                                              "aria-label": "avatar",
                                              className: n,
                                          }),
                                      renderMoreUsers: (e) =>
                                          (0, l.jsx)("div", {
                                              className: cl.V9,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "footnote/semibold",
                                                  color: "text-default",
                                                  children: e,
                                              }),
                                          }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)(dy.h, { size: 16 }),
                      ],
                  })
                : null),
        P = null != L && 0 === p.length ? [L] : p,
        D = P.length > 0,
        k = P.length >= 2,
        [w, U] = r.useState(!D),
        G = sw.Ay.getName(o?.guild_id, o?.id, c),
        F = (0, t0.Ay)(o, !0),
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
                    surface_type: dn.UG.GUILD_MEMBER_LIST,
                    channel_id: o?.id,
                    guild_id: o?.guild_id,
                }),
                (0, tQ.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP),
                N(!0),
                S(!1),
                E)
            )
                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"), (n = o));
            else {
                let e = await dT.A.getOrEnsurePrivateChannel(c.id);
                n = ew.A.getChannel(e) ?? null;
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
                    interactionType: dn.PA.REACTION_EMOJI_REACT_SENT,
                    requiresChannelReadiness: !1,
                })
            );
        }
    }
    async function W(e) {
        let { reply: n, sendToChannel: t, onComplete: i, interactionType: l, requiresChannelReadiness: r } = e;
        (y?.focus(),
            await (0, d2.d)({
                channel: t,
                content: n,
                entry: h,
                whenReady: r,
                doNotNotifyOnError: !1,
                location: ci.Hx.CONTENT_INVENTORY_MEMBERLIST,
            }),
            i?.(l, t));
    }
    let Y = g ?? R ?? M;
    function X() {
        (C((e) => !e), w && y?.focus());
    }
    function q(e) {
        (U(e), e && y?.focus());
    }
    return (0, l.jsxs)("div", {
        style: { pointerEvents: T ? "none" : "all" },
        children: [
            (0, l.jsx)(ct, { sent: v, shown: T, className: cl.Jt }),
            Y ??
                (0, l.jsx)(d8, {
                    children: (0, l.jsxs)("div", {
                        className: cl.T7,
                        children: [
                            (0, l.jsx)(cu, { channel: o, onClickSuggestion: B }),
                            (0, l.jsx)(dM, { onSelectEmoji: B }),
                        ],
                    }),
                }),
            (0, l.jsxs)("div", {
                className: w ? cl.P2 : cl.VE,
                children: [
                    (0, l.jsx)(dO, {
                        placeholder: H,
                        onEnter: async function (e) {
                            let n;
                            if (((0, tQ.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP), E))
                                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"),
                                    (n = o));
                            else {
                                let e = await dT.A.openPrivateChannel({ recipientIds: c.id }),
                                    t = ew.A.getChannel(e);
                                (d()(null != t, "DM channel must be defined"), (n = t));
                            }
                            let t =
                                n.type === eo.rbe.DM
                                    ? dn.PA.DM_REACTION_MESSAGE_SENT
                                    : dn.PA.CHANNEL_REACTION_MESSAGE_SENT;
                            return W({
                                reply: e,
                                sendToChannel: n,
                                interactionType: t,
                                onComplete: u,
                                requiresChannelReadiness: !0,
                            });
                        },
                        setEditorRef: (e) => j(e),
                        channel: E ? o : void 0,
                        showEmojiButton: null != Y,
                        className: cl.N8,
                        autoFocus: !1,
                        renderAttachButton: b
                            ? () =>
                                  (0, l.jsx)(eN.m, {
                                      text: V,
                                      children: (0, l.jsx)(ty.D, {
                                          className: cl.wD,
                                          onClick: X,
                                          children: E
                                              ? (0, l.jsx)(dI.TextIcon, { size: "custom", width: 20, height: 20 })
                                              : (0, l.jsx)(dE.AtIcon, { size: "custom", width: 20, height: 20 }),
                                      }),
                                  })
                            : void 0,
                    }),
                    D &&
                        (0, l.jsx)(ty.D, {
                            onClick: () => q(!1),
                            className: cl.i3,
                            children: (0, l.jsx)(t7.XSmallIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: dg.A.colors.ICON_STRONG,
                            }),
                        }),
                ],
            }),
            !1 === w &&
                (0, l.jsxs)("div", {
                    className: cl.fh,
                    children: [
                        !k &&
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
let cu = (e) => {
    let { channel: n, onClickSuggestion: t } = e,
        [i, s] = r.useState(!1);
    r.useEffect(() => {
        s(!0);
    }, []);
    let a = !!O.Ay.keyboardModeEnabled && !i,
        o = (0, dD.Fj)(n?.guild_id)
            .slice(0, 5)
            .map((e) =>
                null == e.id
                    ? { emoji: e, url: e.url }
                    : { emoji: e, url: (0, tO._O)({ id: e.id, animated: e.animated, size: 58 }) },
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
                              children: (0, l.jsx)(dq, {
                                  emoji: n,
                                  isDisabled: !i,
                                  onClick: () => t({ emoji: n }),
                                  className: cl.Zg,
                              }),
                          }),
                      },
                      n.name,
                  )
                : null;
        }),
    });
};
function ch(e) {
    let { channel: n, userDescription: t, entry: i, disableGameProfileLinks: r, onUserPopoutClosed: s } = e,
        o = n?.guild_id,
        { displayParticipants: d, participant1: c, participant2: u, numOtherParticipants: h } = (0, d6.A)(i, 3),
        m = (0, A.bG)([ee.default], () => ee.default.getUser(i.author_id)),
        { streamPreviewUrl: p } = (0, d9.A)(i),
        g = [c, u];
    return (0, l.jsxs)("div", {
        className: cl.MH,
        children: [
            (0, l.jsxs)("div", {
                className: cl.WP,
                children: [
                    (0, l.jsx)(df.A, {
                        maxUsers: 3,
                        users: d,
                        guildId: o,
                        size: dC._3.SIZE_24,
                        hideOverflowCount: !0,
                        disableUsernameTooltip: !0,
                        onUserPopoutRequestClose: s,
                    }),
                    (0, l.jsx)(dy.h, { size: 8, horizontal: !0 }),
                    (0, l.jsx)(R.D, {
                        variant: "heading-xs/medium",
                        className: a()(cl.Xn, cl.zA),
                        children: z.intl.format(t, {
                            user0: sw.Ay.getName(o, n?.id, g[0]),
                            user1: sw.Ay.getName(o, n?.id, g[1]),
                            countOthers: h,
                            countOthersHook: (e, n) =>
                                (0, l.jsx)(
                                    _.E,
                                    { variant: "body-sm/medium", className: a()(cl.Mj, cl.nk), children: e },
                                    n,
                                ),
                            name0Hook: (e, t) =>
                                (0, l.jsx)(
                                    d0.A,
                                    {
                                        textClassName: a()(cl.Mj, cl.nk),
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
                                    d0.A,
                                    {
                                        textClassName: a()(cl.Mj, cl.nk),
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
            null != p && (0, l.jsx)(dP.Ay, { size: dP.Ay.Sizes.SMALL }),
            null != m && (0, l.jsx)(d4.A, { user: m, channel: n, guildId: o, entry: i, disableGameProfileLinks: r }),
        ],
    });
}
function cA(e) {
    let { children: n, onClick: t } = e;
    return null == t ? n : (0, l.jsx)(ty.D, { className: cl.Zw, onClick: t, children: n });
}
function cm(e) {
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
        I = (0, dJ.zD)(x),
        E = I ? x.extra?.application_id : void 0,
        C = (0, dH.W)();
    null != C && (E = C);
    let y = (0, dw.A)(
            {
                location: "ContentPopout",
                applicationId: h ? void 0 : E,
                source: dk.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: x.author_id,
            },
            { onOpened: () => g?.(dn.PA.OPENED_GAME_PROFILE) },
        ),
        { largeImage: j, smallImage: b } = (0, dQ.nO)({
            entry: x,
            showCoverImage: m,
            trackingSource: "memberlist_content_popout",
        }),
        T = (0, A.bG)([dF.A], () => dF.A.getDetectableIdsToApplicationIds()),
        N = I ? y : void 0,
        v = r.useContext(cs);
    return (0, l.jsxs)("div", {
        className: cl.au,
        children: [
            (0, l.jsx)(ch, { disableGameProfileLinks: h, ...f, onUserPopoutClosed: p }),
            (0, l.jsxs)(co, {
                backgroundImgSrc: j?.src,
                children: [
                    (0, l.jsxs)("div", {
                        className: cl.CG,
                        children: [
                            (0, l.jsx)("div", {
                                className: cl.Fb,
                                children: (0, l.jsx)(d1.d, {
                                    image: j,
                                    smallImage: b,
                                    aspectRatio: m ? "none" : void 0,
                                    onClick: o ?? N,
                                    size: d1.w.SIZE_72,
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: cl.iC,
                                children: [
                                    (0, l.jsx)(cA, {
                                        onClick: d ?? N,
                                        children: (0, l.jsx)(R.D, {
                                            id: v,
                                            variant: "heading-sm/medium",
                                            className: a()(cl.$2, { [cl.bC]: null != u }),
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cA, {
                                              onClick: c ?? N,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cl.LG,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(dy.h, { size: 8 }),
                                    i,
                                ],
                            }),
                            (0, l.jsx)("div", { className: cl.hO, children: u }),
                        ],
                    }),
                    s,
                ],
            }),
            null != E && null != T[E]
                ? (0, l.jsx)(cr, {
                      className: cl.zu,
                      applicationId: E,
                      userIds: [x.author_id],
                      location: "content_popout",
                      guildId: f.channel?.guild_id,
                      channelId: f.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: or.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
function cp(e) {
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
        { actionString: p, canWatch: g } = (0, dU.K)(a),
        { entry: f } = m,
        x = (0, dJ.zD)(f),
        I = x ? f.extra?.application_id : void 0,
        E = (0, dH.W)();
    null != E && (I = E);
    let C = (0, dw.A)(
            {
                location: "ContentPopout",
                applicationId: I,
                source: dk.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: f.author_id,
            },
            { onOpened: () => h?.(dn.PA.OPENED_GAME_PROFILE) },
        ),
        y = x ? C : void 0,
        { activity: j, activityApplication: b, fallbackApplication: T } = (0, d3.A)(f),
        { largeImage: N, smallImage: v } = (0, dQ.D8)(j, b ?? T),
        { largeImage: S } = (0, dQ.nO)({ entry: f, trackingSource: "memberlist_streaming_content_popout" }),
        L = (0, A.bG)([dF.A], () => dF.A.getDetectableIdsToApplicationIds()),
        O = r.useContext(cs);
    return (0, l.jsxs)("div", {
        className: cl.au,
        children: [
            (0, l.jsx)(ch, { ...m, onUserPopoutClosed: u }),
            (0, l.jsxs)(co, {
                backgroundImgSrc: S?.src,
                className: cl.uR,
                children: [
                    (0, l.jsx)(cA, {
                        onClick: g
                            ? () => {
                                  (ly.default.selectVoiceChannel(a.channelId), (0, dN.Nl)(a));
                              }
                            : void 0,
                        children: (0, l.jsxs)("div", {
                            className: cl.nh,
                            children: [
                                (0, l.jsx)(dG.A, { className: cl.j7, stream: a }),
                                g &&
                                    (0, l.jsx)("div", {
                                        className: cl.NE,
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
                        className: cl.$6,
                        children: [
                            null != N &&
                                (0, l.jsx)("div", {
                                    className: cl.Fb,
                                    children: (0, l.jsx)(d1.d, {
                                        image: N,
                                        smallImage: v,
                                        onClick: o ?? y,
                                        size: d1.w.SIZE_72,
                                    }),
                                }),
                            (0, l.jsxs)("div", {
                                className: cl.gv,
                                children: [
                                    (0, l.jsx)(cA, {
                                        onClick: d ?? y,
                                        children: (0, l.jsx)(R.D, {
                                            id: O,
                                            variant: "heading-sm/semibold",
                                            className: cl.nk,
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cA, {
                                              onClick: c ?? y,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cl.zA,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(dy.h, { size: 8 }),
                                    i,
                                ],
                            }),
                        ],
                    }),
                    s,
                ],
            }),
            null != I && null != L[I]
                ? (0, l.jsx)(cr, {
                      className: cl.zu,
                      applicationId: I,
                      userIds: [f.author_id],
                      location: "content_popout",
                      guildId: m.channel?.guild_id,
                      channelId: m.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: or.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
var cg = t(299846);
let cf = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r, disableActivityProfileLinks: s } = e,
        { user: a, details: o, activity: d, embeddedActivity: c } = (0, cg.u)(t);
    function u() {
        (0, dA.hg)(t.extra.application_id);
    }
    let { data: h } = (0, tt.YY)(t.extra.application_id),
        A = (0, du.Ay)({ application: h, analyticsLocations: [M.A.MEMBER_LIST_ACTIVITY_CONTENT_POPOUT] });
    if (null == a) return null;
    let m = (0, l.jsx)(dp.iT, { location: dp.N5.POPOUT, entry: t }),
        p = (0, l.jsx)(cm, {
            channel: n,
            userDescription: (0, dm.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
            title: t.extra.activity_name,
            subtitle: o,
            badges: m,
            entry: t,
            showCoverImage: !1,
            onClickTitle: s ? void 0 : u,
            onClickSubtitle: s ? void 0 : u,
            onClickThumbnail: s ? void 0 : u,
        }),
        g = (0, dd.A)(d, eo.jUm.JOIN) || (0, dc.A)(d),
        x = g
            ? (0, l.jsx)(dh.A, {
                  embeddedActivity: c,
                  activity: d,
                  user: a,
                  variant: "primary",
                  size: "md",
                  icon: dr.DoorEnterIcon,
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
                      icon: ds.CloudIcon,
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
                      icon: da.AppsIcon,
                  }),
        C = [I, g && !s ? x : E].filter(rT.Vq);
    return (0, l.jsxs)(ca, {
        children: [
            p,
            (0, l.jsx)(cd, {
                children: (0, l.jsx)(cc, {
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
var cx = t(322789),
    cI = t(808380),
    cE = t(687966),
    cC = t(39623),
    cy = t(960076),
    cj = t(73963),
    cb = t(613412),
    c_ = t(139286);
function cT(e) {
    let { application: n, analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(t),
        r = (0, du.Ay)({ application: n, analyticsLocations: i });
    return (
        (0, c_.A)({
            name: cb.ImpressionNames.CLOUD_PLAY_CTA,
            type: cb.ImpressionTypes.VIEW,
            properties: { location_stack: i },
        }),
        (0, l.jsx)(
            f.$,
            {
                variant: "primary",
                size: "md",
                icon: ds.CloudIcon,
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
var cN = t(607781),
    cv = t(648246),
    cS = t(308335),
    cR = t(790381),
    cL = t(266080),
    cO = t(522978),
    cM = t(417869);
function cP(e) {
    let n = (0, A.bG)([cM.A], () => cM.A.getAccounts().some((n) => n.type === e)),
        t = r.useCallback(() => {
            if (null == e) return null;
            (0, cO.A)({ platformType: e, location: "Member List Content Popout" });
        }, [e]);
    if (null != e) return n ? void 0 : t;
}
var cD = t(18282);
let ck = [...cx.n, dp.Yq],
    cw = {
        [cI.Y.DESKTOP]: null,
        [cI.Y.LINUX]: null,
        [cI.Y.MACOS]: null,
        [cI.Y.ROBLOX]: null,
        [cI.Y.NINTENDO]: null,
        [cI.Y.IOS]: null,
        [cI.Y.ANDROID]: null,
        [cI.Y.XBOX]: cL.A,
        [cI.Y.PLAYSTATION]: cR.A,
    },
    cU = function (e) {
        let {
                channel: n,
                entry: t,
                disableGameProfileLinks: i,
                onReaction: r,
                onVoiceChannelPreview: s,
                onUserPopoutClosed: a,
                trackRankingItemInteraction: o,
            } = e,
            { user: d, details: c, appName: u, activity: h, embeddedActivity: A } = (0, cg.u)(t),
            { streamPreviewUrl: m, stream: p } = (0, d9.A)(t),
            g = t.extra.platform,
            f = t.extra.application_id,
            x = null != g ? cw[g] : null,
            I = cP(g === cI.Y.XBOX ? eo.fg2.XBOX : g === cI.Y.PLAYSTATION ? eo.fg2.PLAYSTATION : void 0),
            { data: E } = (0, tt.YY)(f),
            C = (0, cj.A)(f),
            { analyticsLocations: y } = (0, P.Ay)(M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT),
            j = (0, du.JC)(E),
            b = (0, cS.o)(h?.application_id ?? A?.applicationId ?? E?.id);
        if (null == d) return null;
        let _ = (0, l.jsx)(dp.mG, {
                location: null == m ? dp.N5.POPOUT : dp.N5.STREAMING_POPOUT,
                children: ck.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
            }),
            T =
                null == p
                    ? (0, l.jsx)(cm, {
                          channel: n,
                          headerIcons:
                              null == x
                                  ? null
                                  : (0, l.jsx)(cD.A, { onClick: I, Icon: x, "aria-label": z.intl.string(z.t.YR4cHH) }),
                          userDescription: (0, dm.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
                          title: u,
                          subtitle: c,
                          badges: _,
                          entry: t,
                          disableGameProfileLinks: i,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(cN.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      })
                    : (0, l.jsx)(cp, {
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
                                  ? (0, l.jsx)(cN.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      }),
            N =
                !b && j
                    ? (0, l.jsx)(
                          cT,
                          { application: E, analyticsLocation: M.A.MEMBER_LIST_GAMING_CONTENT_POPOUT },
                          "cloud-play",
                      )
                    : null,
            v = [
                null == N && ((0, dd.A)(h, eo.jUm.JOIN) || (0, dc.A)(h))
                    ? (0, l.jsx)(
                          dh.A,
                          { activity: h, user: d, variant: "primary", size: "md", icon: cE.GameControllerIcon },
                          "join",
                      )
                    : null,
                (0, cy.A)(h)
                    ? (0, l.jsx)(cv.A, { activity: h, size: "md", variant: "primary", icon: cC.EyeIcon }, "watch")
                    : null,
                N,
            ].filter(rT.Vq);
        return (0, l.jsxs)(ca, {
            children: [
                T,
                (0, l.jsx)(cd, {
                    children: (0, l.jsx)(cc, {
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
    cG = (0, t(196765).v)((e) => ({ activeEntryId: null, setActiveEntryId: (n) => e({ activeEntryId: n }) }));
function cF(e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e,
        { data: s } = (0, tt.YY)(n.extra.application_id),
        { analyticsLocations: a } = (0, P.Ay)(M.A.CLOUD_PLAY_POPOVER),
        o = (0, du.Ay)({ application: s, analyticsLocations: a }),
        d = (0, tQ.HX)(m.M.CLOUD_PLAY_NEW_BADGE),
        c = null != o && !d && t,
        { activeEntryId: u, setActiveEntryId: h } = cG(),
        A = u === n.id,
        p = c && A ? [m.M.CLOUD_PLAY_POPOVER] : [],
        [g, f] = (0, aE.kn)(p),
        x = g === m.M.CLOUD_PLAY_POPOVER;
    (r.useEffect(() => {
        c && null === u && h(n.id);
    }, [u, c, n.id, h]),
        r.useEffect(
            () => () => {
                x && (f(lk.i.USER_DISMISS), h(null));
            },
            [x, f, h],
        ));
    let [I, E] = r.useState(!1);
    return (
        x && !I && E(!0),
        (0, c_.A)(
            {
                name: cb.ImpressionNames.CLOUD_PLAY_CTA,
                type: cb.ImpressionTypes.VIEW,
                properties: { location_stack: a },
            },
            { disableTrack: !I },
            [I],
        ),
        (0, l.jsx)(lx.A, {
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
                    icon: ds.CloudIcon,
                    text: z.intl.string(z.t["jaYS/h"]),
                    onClick: function () {
                        o?.();
                    },
                },
            ],
            onRequestClose: function () {
                (f(lk.i.USER_DISMISS), h(null));
            },
        })
    );
}
let cH = function (e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e;
    return (0, l.jsx)(cF, { entry: n, targetElementRef: i, isFirstApplicationOccurrence: t });
};
var cV = t(363670),
    cB = t(205327),
    cW = t(52133),
    cY = t(835723),
    cz = t(172710),
    cX = t(655116),
    cq = t(763758),
    c$ = t(286617),
    cK = t(533207),
    cZ = t(121090),
    cQ = t(693879),
    cJ = t(809854),
    c0 = t(272984),
    c1 = t(170699);
function c2(e) {
    let { activity: n } = e,
        t = n.timestamps,
        { now: i } = (0, cJ.e)(),
        { durationTimestamp: s, seekBarStyles: a } = r.useMemo(() => {
            let { start: e, end: t } = n.timestamps ?? {};
            if (null == e || null == t) return {};
            let l = Math.min(t, i),
                r = t - e,
                s = Math.floor((Math.max(l - e, 0) / r) * 100);
            return { seekBarStyles: { width: `${s}%` }, durationTimestamp: (0, dm.W6)({ start: 0 }, r) };
        }, [n, i]);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              className: c1.lu,
              children: [
                  (0, l.jsx)(cQ.z, { entry: t }),
                  (0, l.jsx)("div", { className: c1.Lt, children: (0, l.jsx)("div", { className: c1.Vp, style: a }) }),
                  (0, l.jsx)(_.E, {
                      className: c1.vE,
                      variant: "body-xs/normal",
                      tabularNumbers: !0,
                      color: void 0,
                      children: s,
                  }),
              ],
          });
}
function c3(e) {
    let n,
        t,
        i,
        { channel: r, entry: s, closePopout: a, onReaction: o, onVoiceChannelPreview: d } = e,
        { activity: c, currentEntry: u, artist: h, title: m, user: p } = (0, cV.u7)(s),
        g = cP(eo.fg2.SPOTIFY),
        x = (0, A.bG)(
            [cX.A, rA.default],
            () => (c?.type === oD.$.LISTENING && null != p ? (0, c$.A)(cX.A, rA.default, p, c) : void 0),
            [c, p],
            cW.A,
        );
    if (null == c || null == u) return null;
    let I = h,
        E = [];
    u.media.provider === cB.X.SPOTIFY &&
        ((t = () => {
            (0, cz.Mp)(c);
        }),
        (i = () => {
            (0, cz.QX)(c, p.id);
        }),
        (n = () => {
            null != g ? g() : (0, cz.Mp)(c);
        }),
        (I = (0, l.jsx)(cq.A, {
            artists: h,
            canOpen: null != c.sync_id,
            linkClassName: cl.zA,
            onOpenSpotifyArtist: function (e) {
                null != c && null != p && (0, cz.mN)(c, p.id, e);
            },
        })),
        x?.syncDisabled === !1 &&
            E.push(
                (0, l.jsx)(
                    f.$,
                    {
                        variant: "primary",
                        size: "md",
                        fullWidth: !0,
                        text: z.intl.string(z.t.eU3inB),
                        icon: cY.UserPlayIcon,
                        onClick: function () {
                            null != x && ((0, cK.A)(x, c0.Qp.USER_ACTIVITY_SYNC), a());
                        },
                    },
                    "listen-along",
                ),
            ));
    let C = (0, l.jsx)(cm, {
        onClickThumbnail: i,
        channel: r,
        entry: s,
        headerIcons:
            u.media.provider === cB.X.SPOTIFY
                ? (0, l.jsx)(cD.A, { onClick: n, "aria-label": z.intl.string(z.t.rRffNz), Icon: cZ.A })
                : null,
        userDescription: (0, dm.JM)(s) ? z.t.Tzx5D2 : z.t.CcVI1T,
        title: m,
        onClickTitle: t,
        subtitle: I,
        badges: null,
        children: c.timestamps?.start != null && (0, l.jsx)(c2, { activity: c }),
    });
    return (0, l.jsxs)(ca, {
        children: [
            C,
            (0, l.jsx)(cd, {
                children: (0, l.jsx)(cc, {
                    onReaction: o,
                    onVoiceChannelPreview: d,
                    user: p,
                    channel: r,
                    entry: s,
                    buttons: E,
                }),
            }),
        ],
    });
}
var c6 = t(903134),
    c9 = t(56121),
    c5 = t(263577),
    c7 = t(868065),
    c8 = t(804779);
let c4 = [dp.Y8],
    ue = [c9.j.WEEK],
    un = r.memo(function (e) {
        let { entry: n, channel: t, selected: i } = e,
            { largeImage: r } = (0, dQ.nO)({ entry: n, trackingSource: "memberlist_top_artist_content_row" }),
            s = (0, dm.TQ)(n);
        return null != s && (0, rT.S1)(s, ue)
            ? (0, l.jsxs)(c7.Zp, {
                  selected: i,
                  children: [
                      (0, l.jsxs)(c7.UA, {
                          children: [
                              (0, l.jsx)(c7.Hp, { entry: n, channelId: t.id, guildId: t.guild_id }),
                              (0, l.jsx)(c7.ZB, { children: n.extra.artist.name }),
                              (0, l.jsx)(dp.mG, {
                                  location: dp.N5.CARD,
                                  children: c4.map((e, t) => (0, l.jsx)(e, { entry: n }, t)),
                              }),
                          ],
                      }),
                      (0, l.jsx)(c5.V, { src: r?.src, size: 48, className: c8.xn }),
                  ],
              })
            : null;
    });
var ut = t(210528);
let ui = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        { parent_title: s, provider: a } = t.extra.media,
        o = t.extra.artist.name,
        d = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        c = (0, dm.TQ)(t),
        u = cP(eo.fg2.SPOTIFY);
    if (null == d || !(0, rT.S1)(c, ue)) return null;
    function h() {
        let e = c0.M0.ALBUM,
            n = ut.A.isProtocolRegistered()
                ? c0.RQ.PLAYER_OPEN(e, t.extra.media.external_parent_id)
                : c0.RQ.WEB_OPEN(e, t.extra.media.external_parent_id);
        window.open(n);
    }
    return (0, l.jsxs)(ca, {
        children: [
            (0, l.jsx)(cm, {
                onClickTitle: h,
                onClickSubtitle: function () {
                    let e = c0.M0.ARTIST,
                        n = ut.A.isProtocolRegistered()
                            ? c0.RQ.PLAYER_OPEN(e, t.extra.artist.external_id)
                            : c0.RQ.WEB_OPEN(e, t.extra.artist.external_id);
                    window.open(n);
                },
                onClickThumbnail: h,
                channel: n,
                entry: t,
                headerIcons:
                    a === cB.X.SPOTIFY
                        ? (0, l.jsx)(cD.A, { onClick: u, Icon: cZ.A, "aria-label": z.intl.string(z.t["0ZB/XE"]) })
                        : null,
                userDescription: z.t.CcVI1T,
                title: s,
                subtitle: o,
                badges: (0, l.jsx)(dp.mG, {
                    location: dp.N5.POPOUT,
                    children: c4.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
            }),
            (0, l.jsx)(cd, {
                children: (0, l.jsx)(cc, { onReaction: i, onVoiceChannelPreview: r, user: d, channel: n, entry: t }),
            }),
        ],
    });
};
var ul = t(977001);
let ur = function (e) {
    let { channel: n, entry: t, disableGameProfileLinks: i, onReaction: r, onVoiceChannelPreview: s } = e,
        { user: a, details: o, appName: d } = (0, cg.u)(t),
        c = (0, dm.ty)(t),
        u = (0, dm.TQ)(t);
    if (null == a || null == c || null == u || !(0, ul._E)(u)) return null;
    let h = null != t.extra.platform ? cw[t.extra.platform] : null;
    return (0, l.jsxs)(ca, {
        children: [
            (0, l.jsx)(cm, {
                channel: n,
                headerIcons: null == h ? null : (0, l.jsx)(cD.A, { Icon: h, "aria-label": z.intl.string(z.t.YR4cHH) }),
                entry: t,
                userDescription: z.t.rPqqts,
                title: d,
                subtitle: o,
                badges: (0, l.jsx)(dp.mG, {
                    location: dp.N5.POPOUT,
                    children: ul.ac.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
                disableGameProfileLinks: i,
            }),
            (0, l.jsx)(cd, {
                children: (0, l.jsx)(cc, { onReaction: r, onVoiceChannelPreview: s, user: a, channel: n, entry: t }),
            }),
        ],
    });
};
var us = t(514243),
    ua = t(347306),
    uo = t(889558),
    ud = t(998218);
let uc = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        s = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        a = cP(eo.fg2.CRUNCHYROLL);
    function o() {
        if (null == t.extra.url) return;
        let e = ud.A.safeParseWithQuery(t.extra.url);
        null != e && null != e.protocol && null != e.hostname && (0, uo.h)({ href: ud.A.format(e), trusted: !1 });
    }
    return null == s
        ? null
        : (0, l.jsxs)(ca, {
              children: [
                  (0, l.jsx)(cm, {
                      channel: n,
                      entry: t,
                      userDescription: (0, dm.JM)(t) ? z.t["LH+Z3y"] : z.t.YuKgml,
                      title: t.extra.media_title,
                      subtitle: t.extra.media_subtitle,
                      headerIcons: (0, l.jsx)(cD.A, {
                          onClick: a,
                          Icon: ua.CrunchyrollNeutralIcon,
                          "aria-label": z.intl.string(z.t.jdJYXw),
                      }),
                      badges: (0, l.jsx)(dp.mG, {
                          location: dp.N5.POPOUT,
                          children: us.R.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                      }),
                      onClickTitle: o,
                      onClickThumbnail: o,
                  }),
                  (0, l.jsx)(cd, {
                      children: (0, l.jsx)(cc, {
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
function uu(e) {
    return e?.type === de.S9.CONTENT_INVENTORY
        ? e.entry.content_type === oU.ContentInventoryEntryType.PLAYED_GAME && null != e.entry.applicationWidgetPreview
            ? 104
            : 72
        : 0;
}
function uh(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case oU.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(cx.A, { ...t, entry: n });
        case oU.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(us.A, { ...t, entry: n });
        case oU.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(ul.Ay, { ...t, entry: n });
        case oU.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(un, { ...t, entry: n });
        case oU.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(cV.Ay, { ...t, entry: n });
        case oU.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(dl.A, { ...t, entry: n });
        default:
            return null;
    }
}
function uA(e) {
    let { entry: n, targetElementRef: t, ...i } = e;
    return n.content_type === oU.ContentInventoryEntryType.PLAYED_GAME
        ? (0, l.jsx)(cH, {
              entry: n,
              targetElementRef: t,
              isFirstApplicationOccurrence: i.isFirstApplicationOccurrence ?? !1,
          })
        : null;
}
function um(e) {
    let { closePopout: n, ...t } = e;
    return (0, l.jsx)(up, {
        onReaction: (e, i) => {
            (t.trackRankingItemInteraction(e, { destinationChannelId: i.id, destinationGuildId: i.guild_id }), n());
        },
        closePopout: n,
        onVoiceChannelPreview: (e) => {
            t.trackRankingItemInteraction(dn.PA.VOICE_CHANNEL_PREVIEWED, {
                destinationChannelId: e.id,
                destinationGuildId: e.guild_id,
            });
        },
        ...t,
    });
}
function up(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case oU.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(cU, { ...t, entry: n });
        case oU.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uc, { ...t, entry: n });
        case oU.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(ur, { ...t, entry: n });
        case oU.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(ui, { ...t, entry: n });
        case oU.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(c3, { ...t, entry: n });
        case oU.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(cf, { ...t, entry: n });
        default:
            return null;
    }
}
let ug = r.memo(function (e) {
    let { index: n, ref: i, ...s } = e,
        a = r.useRef(null),
        [o, d] = r.useState("default"),
        [c, h] = r.useState(!1),
        m = (0, y.rm)(`${n}`),
        p = ee.default.getCurrentUser()?.isStaff(),
        { isRich: g, appName: f } = (0, cg.u)(s.entry);
    !(function (e) {
        let { markAsVisible: n } = r.useContext(oq);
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
        [E, j] = r.useState(!1),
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
                di(e, { ...x, ...n });
            },
            [x],
        ),
        R = r.useMemo(
            () =>
                u().throttle(
                    (e) => {
                        di(dn.PA.CARD_POPOUT_OPEN, e);
                    },
                    2e3,
                    { leading: !0, trailing: !1 },
                ),
            [],
        ),
        L = r.useCallback(() => {
            ((I.current = !1),
                setTimeout(() => {
                    I.current || (j(!1), _(T));
                }, 100));
        }, [T]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            c && (0, l.jsx)(uA, { ...s, targetElementRef: a }),
            (0, l.jsx)("div", {
                ref: i,
                onMouseEnter: () => {
                    ((I.current = !0),
                        setTimeout(() => {
                            (I.current && j(!0), R(x));
                        }, 100));
                },
                onMouseLeave: L,
                children: (0, l.jsx)(nG.Y, {
                    targetElementRef: a,
                    renderPopout: (e) => {
                        let { closePopout: n } = e;
                        return (0, l.jsx)(c6.J.Provider, {
                            value: L,
                            children: (0, l.jsx)(um, {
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
                        return (0, l.jsx)(ty.D, {
                            ...e,
                            ...m,
                            role: "button",
                            innerRef: a,
                            focusProps: { offset: { top: 4, bottom: 4, left: 4, right: 4 } },
                            onClick: () => {
                                E || j(!0);
                            },
                            onContextMenu: N,
                            children: (0, l.jsx)(uh, {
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
var uf = t(531685),
    ux = t(99066),
    uI = t(376261),
    uE = t(99753),
    uC = t(136722),
    uy = t(949744);
let uj = [],
    ub = new Set(),
    u_ = new Set();
var uT = t(214693);
let uN = new Set([
    oU.ContentInventoryEntryType.PLAYED_GAME,
    oU.ContentInventoryEntryType.WATCHED_MEDIA,
    oU.ContentInventoryEntryType.TOP_GAME,
    oU.ContentInventoryEntryType.TOP_ARTIST,
    oU.ContentInventoryEntryType.LISTENED_SESSION,
    oU.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var uv = t(498642);
let uS = (0, ru.mj)({
    name: "2026-10-contextual-referrals-server-channel-member-list",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var uR = t(293860);
let uL = { cooldownDurationMs: 60 * rd.A.Millis.DAY };
function uO(e) {
    let { guildId: n } = e,
        t = (function (e) {
            let { isInTreatment: n } = {
                    isInTreatment: uS.useConfig({ location: "ContextualReferralServerChannelMemberListEmbed" })
                        .showEmbed,
                },
                { isBaseEligible: t } = rg(),
                i = (0, A.bG)([uv.A], () => uv.A.getMemberCount(e), [e]);
            return null != e && !!t && !!n && null != i && !(i >= 200);
        })(n);
    return (0, l.jsx)(l_.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: uL,
        groupName: lk.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(ry, {
                      className: uR.K,
                      analyticsLocation: M.A.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST,
                      markAsDismissed: t,
                      title: z.intl.string(z.t.GCMMir),
                      body: z.intl.string(z.t["0gqEHu"]),
                  });
        },
    });
}
var uM = t(728321),
    uP = t(282006);
let uD = es.Ay.getEnableHardwareAcceleration(),
    uk = { origin: { x: 38, y: 11 }, targetWidth: 232, targetHeight: 40, offset: { x: 0, y: 0 } },
    uw = r.memo(function (e) {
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
                nameplate: y,
                ...j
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
                                t.e(576432),
                                t.e(797558),
                                t.e(451162),
                                t.e(576665),
                                t.e(624198),
                                t.e(245996),
                                t.e(700792),
                                t.e(144472),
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
                            n = lP.A.isInChannel(eU.Ay.getVoiceChannelId(), c.id);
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
                        (0, w.K4)({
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
                    shouldAnimateStatus: uD,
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
                    itemProps: j,
                    nameplate: y,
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
    uU = r.memo(function (e) {
        let { colorRoleId: n, ...t } = e,
            { channel: i, user: r, index: s } = e,
            a = (0, y.rm)(`${s}`),
            o = (0, A.bG)([J.A], () => J.A.isTyping(i.id, r.id)),
            d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            c = (0, A.bG)([B.A], () => (null != n ? B.A.getRole(i.guild_id, n)?.name : void 0), [i, n]),
            u = (0, D.r)({ user: r, guildId: i.guild_id });
        return (0, l.jsx)(uw, { ...t, ...a, isTyping: o, currentUser: d, colorRoleName: c, nameplate: u });
    });
function uG(e) {
    let { index: n } = e,
        t = (0, y.rm)(`${n}`);
    return (0, l.jsx)(ea.A, { itemProps: t });
}
class uF extends r.Component {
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
        if (s?.id === o3) return (0, r.createElement)(o8, { ...s, key: `section-${n}` });
        if (0 === n) {
            let { key: e } = s;
            return (0, l.jsx)(
                uM.A,
                {
                    tutorialId: "whos-online",
                    position: "left",
                    inlineSpecs: uk,
                    children: (0, r.createElement)(uP.Y, {
                        ...s,
                        key: `section-${e}`,
                        guildId: i.guild_id,
                        className: ec.lL,
                    }),
                },
                `section-${n}`,
            );
        }
        return (0, r.createElement)(uP.Y, { ...s, key: `section-${n}`, guildId: i.guild_id, className: ec.lL });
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
            if (null != n && n.type === de.S9.CONTENT_INVENTORY) {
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
            if (s.type === de.S9.MEMBER && "user" in s) {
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
                    uU,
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
            if (s.type === de.S9.CONTENT_INVENTORY) {
                let e = `content-inventory-${s.entry.id}`;
                null != s.entry.original_id && (e += `-${s.entry.original_id}`);
                let n = this.getFirstApplicationIdOccurrences().has(s.entry.id);
                return (0, l.jsx)(
                    ug,
                    { ...s, channel: this.props.channel, index: i, isFirstApplicationOccurrence: n },
                    e,
                );
            }
            if (s.type === de.S9.HIDDEN_CONTENT_INVENTORY) return (0, l.jsx)(o4, {}, "content-inventory-hidden-entry");
        }
        return (0, l.jsx)(uG, { index: i }, `placeholder-${n}:${t}`);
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
        if (e?.id === o3) return e;
    };
    hasContentFeed = () => null != this.getContentFeedGroup();
    getRowHeightComputer = () => {
        let e = this.getContentFeedGroup(),
            { rowHeight: n } = this.props;
        if (null != e) {
            let { rows: t } = this.props,
                i = e.index;
            return function (e, l) {
                return 0 === e ? uu(t[i + 1 + l]) : n;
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
            .filter(rT.Vq);
        if (0 === t.length) return;
        let i = t.reduce(
            (e, n) => (
                n.type !== de.S9.MEMBER ||
                    (e.num_users_visible++,
                    n.isMobileOnline && e.num_users_visible_with_mobile_indicator++,
                    null != n.activities &&
                        n.activities.length > 0 &&
                        (e.num_users_visible_with_activity++,
                        n.activities.some((e) => e.type === oD.$.PLAYING) && e.num_users_visible_with_game_activity++),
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
                (0, l.jsx)(rJ.V0, {
                    children: (s) =>
                        (0, l.jsx)("aside", {
                            className: a()(ec.yg, ec.ML),
                            "aria-labelledby": s,
                            children: (0, l.jsx)(sM.F, {
                                component: (0, l.jsx)(sP.A, {
                                    children: (0, l.jsx)(sM.H, {
                                        id: s,
                                        children: z.intl.format(z.t.JBQxV6, {
                                            channel: (0, t0.m1)(t, ee.default, lM.A),
                                        }),
                                    }),
                                }),
                                children: (0, l.jsx)(y.PR, {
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
function uH(e) {
    let { channel: n, className: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(M.A.MEMBER_LIST),
        s = (0, A.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        o = (0, A.cf)([de.Ay], () => de.Ay.getProps(n.guild_id, n.id)),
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
                        l = (0, uT.A)({ id: dn.X1.GLOBAL_FEED });
                    l = (function (e) {
                        let { entries: n, channelId: t } = e,
                            i = (0, A.bG)([ew.A], () => ew.A.getChannel(t)),
                            l = i?.guild_id,
                            s = r.useRef(new Set()),
                            a = r.useMemo(() => {
                                let e = new Set(n?.map((e) => e.author_id));
                                return ((0, cW.v)([...s.current], [...e]) || (s.current = e), s.current);
                            }, [n]);
                        r.useEffect(() => {
                            null != l &&
                                Array.from(a).forEach((e) => {
                                    uy.A.requestMember(l, e);
                                });
                        }, [a, l]);
                        let o = (0, A.yK)(
                                [K.Ay],
                                () => {
                                    if (null == l) return uj;
                                    let e = [];
                                    for (let n of a) K.Ay.isMember(l, n) && e.push(n);
                                    return e;
                                },
                                [a, l],
                            ),
                            d = r.useMemo(() => {
                                if (null == i || 0 === o.length) return ub;
                                let e = new Set();
                                for (let n of o) {
                                    let t = el.cc({ user: n, context: i });
                                    uC.zy(t, Y.xB.VIEW_CHANNEL) && e.add(n);
                                }
                                return e;
                            }, [o, i]);
                        return r.useMemo(() => n?.filter((e) => d.has(e.author_id)), [n, d]);
                    })({ entries: l, channelId: e });
                    let { entries: s, filteredIds: a } =
                        ((n = l = r.useMemo(() => l?.filter((e) => uN.has(e.content_type)), [l])),
                        (i = (0, A.bG)(
                            [o1.A, uE.A],
                            () => {
                                let e = uE.A.getDebugImpressionCappingDisabled();
                                return !(0, ux.sE)("useFilterImpressionCappedContent") || e
                                    ? u_
                                    : o1.A.getImpressionCappedItemIds();
                            },
                            [n],
                        )),
                        r.useMemo(() => {
                            if (null == n) return { entries: n, filteredIds: u_ };
                            let e = new Set();
                            return {
                                entries: n.filter((n) => !!(0, dm.JM)(n) || !i.has(n.id) || (e.add(n.id), !1)),
                                filteredIds: e,
                            };
                        }, [n, i]));
                    l = s;
                    let o = (0, A.bG)([uE.A], () => uE.A.getFeedRequestId(dn.X1.GLOBAL_FEED));
                    return (
                        (t = l),
                        {
                            requestId: o,
                            entries: (l = r.useContext(oq).useInjectEntriesWithPreviewData(t)),
                            impressionCappedEntryIds: a,
                        }
                    );
                })(l),
                h = (0, A.bG)([o1.A], () => o1.A.hidden),
                m = (0, A.bG)([uf.A], () => uf.A.isFocused()),
                p = (0, A.bG)([ew.A], () => ew.A.getChannel(l)),
                g = (0, A.bG)([tL.A], () => tL.A.getGuild(s), [s]),
                f = ((0, uI.T)(g) ?? !1) && p?.isForumChannel() === !1,
                [x, I, E, C] = r.useMemo(() => {
                    let e;
                    if (null == c || 0 === c.length || null == d || !f) return [n, t, i];
                    let r = a ? c.length : 3,
                        u = c.slice(0, r);
                    e = h
                        ? [{ type: de.S9.HIDDEN_CONTENT_INVENTORY }]
                        : u.map((e) => ({ type: de.S9.CONTENT_INVENTORY, entry: e, requestId: d }));
                    let A = {
                        id: o3,
                        type: de.S9.CONTENT_INVENTORY_GROUP,
                        key: o3,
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
                        feedHeight: e.map(uu).reduce((e, n) => e + n, 0),
                    };
                    return [[A, ...n], [...t, A, ...e], Math.random(), e];
                }, [l, c, a, n, s, d, t, i, h, f]),
                y = r.useRef(0),
                j = r.useRef(c),
                b = r.useRef(void 0),
                _ = r.useRef({ impressionCappedEntryIds: u }),
                T = r.useCallback(
                    (e) => {
                        let n = Math.floor(e / 72),
                            t = Math.min(C?.length ?? 0, n);
                        y.current = Math.max(y.current, t);
                    },
                    [C],
                );
            return (
                r.useEffect(() => {
                    j.current = c;
                }, [c]),
                r.useEffect(() => {
                    _.current = { impressionCappedEntryIds: u };
                }, [u]),
                r.useEffect(
                    () => (
                        (y.current = 0),
                        (b.current = Date.now()),
                        () => {
                            if (null == d || null == b.current || Date.now() - b.current < 3e3) return;
                            let e = j.current?.map((e) => e.id) ?? [],
                                n = e.slice(0, y.current);
                            !h &&
                                m &&
                                f &&
                                (dt(eo.HAw.RANKING_ITEMS_SEEN_MUST_BE_SAMPLED, {
                                    request_id: d,
                                    first_shown_at: b.current,
                                    item_ids: n,
                                    surface_type: dn.UG.GUILD_MEMBER_LIST,
                                    channel_id: l,
                                    guild_id: s,
                                    all_item_ids: e,
                                    impression_capped_item_ids: [..._.current.impressionCappedEntryIds],
                                }),
                                (0, ux.sE)("useInjectContentInventoryFeed") &&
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
    let g = (0, ok.W)("lg") + (0, ok.W)("xxs"),
        f = r.useCallback(
            (e, n) => {
                let t = m.current;
                if (null == t) return;
                let i = n === o6 || n === o9 ? 0 : parseInt(n, 10),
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
        E = (0, j.Ay)({ id: `members-${n.id}`, setFocus: f, isEnabled: s, scrollToStart: x, scrollToEnd: I });
    return (0, l.jsx)(P.f5, {
        value: i,
        children: (0, l.jsxs)("div", {
            ref: p,
            tabIndex: -1,
            className: a()(ec.kL, t),
            children: [
                (0, l.jsx)(uO, { guildId: n.guild_id }),
                (0, l.jsx)(y.hD, {
                    navigator: E,
                    children: (0, l.jsx)(uF, {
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
function uV(e) {
    let { channel: n, className: t } = e,
        i = r.useDeferredValue(n);
    return r.useMemo(() => (0, l.jsx)(o$, { children: (0, l.jsx)(uH, { channel: i, className: t }) }), [i, t]);
}
var uB = t(888904);
let uW = () => (
    r.useEffect(() => {
        eR.Ay.trackWithMetadata(eo.HAw.GUILD_OUTAGE_VIEWED, {});
    }, []),
    (0, l.jsxs)("div", {
        className: uB.kL,
        children: [
            (0, l.jsxs)(lf.A, {
                keepToastsBelow: !0,
                toolbar: (0, l.jsx)(r.Fragment, {}),
                children: [
                    (0, l.jsx)(lf.A.Icon, { icon: dI.TextIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(lf.A.Title, { children: z.intl.string(z.t["8LKchl"]) }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: uB.Qs,
                children: [
                    (0, l.jsx)(R.D, {
                        className: uB.Zd,
                        variant: "heading-lg/medium",
                        children: z.intl.string(z.t.m9gRVN),
                    }),
                    (0, l.jsx)(_.E, {
                        className: uB.fh,
                        variant: "body-md/normal",
                        children: z.intl.string(z.t.wC3j56),
                    }),
                ],
            }),
        ],
    })
);
var uY = t(909735),
    uz = t(205375),
    uX = t(108926),
    uq = t(746080),
    u$ = t(516607),
    uK = t(999900);
function uZ() {
    return (0, l.jsx)("div", { className: uK.wG, children: (0, l.jsx)(g.y, {}) });
}
let uQ = (0, ta.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(229511),
                t.e(599660),
                t.e(452880),
                t.e(726399),
                t.e(500194),
                t.e(207309),
                t.e(351598),
                t.e(302800),
                t.e(666140),
                t.e(583518),
                t.e(704374),
                t.e(777848),
                t.e(689160),
                t.e(623685),
                t.e(714573),
                t.e(218911),
                t.e(421225),
                t.e(943351),
            ]).then(t.bind(t, 745431)),
        webpackId: 745431,
        renderLoader: uZ,
        name: "ForumChannel",
    }),
    uJ = (0, ta.Fe)({
        createPromise: () =>
            Promise.all([t.e(770583), t.e(43853), t.e(87729), t.e(154168), t.e(979585), t.e(357718), t.e(415905)]).then(
                t.bind(t, 676792),
            ),
        webpackId: 676792,
        renderLoader: uZ,
        name: "AppChannel",
    });
function u0() {
    return Promise.all([
        t.e(991625),
        t.e(280574),
        t.e(401425),
        t.e(113561),
        t.e(368991),
        t.e(494925),
        t.e(269714),
        t.e(593779),
        t.e(918221),
        t.e(656997),
        t.e(828849),
        t.e(944121),
        t.e(655282),
        t.e(375971),
        t.e(792818),
        t.e(352694),
        t.e(460582),
        t.e(477751),
        t.e(245851),
        t.e(103377),
        t.e(655910),
        t.e(794188),
        t.e(188526),
        t.e(374962),
        t.e(770583),
        t.e(907467),
        t.e(43853),
        t.e(102170),
        t.e(28094),
        t.e(371547),
        t.e(503681),
        t.e(389684),
        t.e(45646),
        t.e(934081),
        t.e(880186),
        t.e(253768),
        t.e(971848),
        t.e(847810),
        t.e(249727),
        t.e(784573),
        t.e(918024),
        t.e(258398),
        t.e(700792),
        t.e(552172),
        t.e(838090),
        t.e(203930),
        t.e(903663),
        t.e(309291),
        t.e(144179),
        t.e(658216),
        t.e(437961),
        t.e(829260),
        t.e(555732),
        t.e(255895),
        t.e(746479),
        t.e(886913),
        t.e(79216),
        t.e(545006),
        t.e(419360),
        t.e(528384),
        t.e(949013),
        t.e(202669),
        t.e(256373),
        t.e(749736),
        t.e(119454),
        t.e(587732),
        t.e(420577),
        t.e(40811),
        t.e(349740),
        t.e(795752),
        t.e(87729),
        t.e(360536),
        t.e(704374),
        t.e(998882),
        t.e(300619),
        t.e(465694),
        t.e(874821),
        t.e(13107),
        t.e(932011),
        t.e(154168),
        t.e(769014),
        t.e(815057),
        t.e(654624),
        t.e(241411),
        t.e(830224),
        t.e(45916),
        t.e(979585),
        t.e(678827),
        t.e(606913),
        t.e(314117),
        t.e(291553),
        t.e(277749),
        t.e(61924),
        t.e(304110),
        t.e(215980),
        t.e(842492),
        t.e(230761),
        t.e(975076),
        t.e(736793),
        t.e(949486),
        t.e(357718),
        t.e(276293),
        t.e(676510),
        t.e(586546),
        t.e(431692),
        t.e(613637),
        t.e(792461),
    ]).then(t.bind(t, 540462));
}
let u1 = (0, ta.Fe)({ createPromise: u0, webpackId: 540462, name: "ChannelCall", renderLoader: uZ });
function u2() {
    return Promise.all([
        t.e(770583),
        t.e(103377),
        t.e(368991),
        t.e(280574),
        t.e(494925),
        t.e(269714),
        t.e(593779),
        t.e(918221),
        t.e(656997),
        t.e(828849),
        t.e(944121),
        t.e(655282),
        t.e(375971),
        t.e(792818),
        t.e(352694),
        t.e(45646),
        t.e(389684),
        t.e(655910),
        t.e(794188),
        t.e(460582),
        t.e(477751),
        t.e(188526),
        t.e(153965),
        t.e(258398),
        t.e(700792),
        t.e(552172),
        t.e(838090),
        t.e(203930),
        t.e(903663),
        t.e(309291),
        t.e(144179),
        t.e(437961),
        t.e(829260),
        t.e(555732),
        t.e(255895),
        t.e(746479),
        t.e(886913),
        t.e(79216),
        t.e(545006),
        t.e(419360),
        t.e(528384),
        t.e(949013),
        t.e(202669),
        t.e(256373),
        t.e(749736),
        t.e(587732),
        t.e(420577),
        t.e(40811),
        t.e(349740),
        t.e(360536),
        t.e(704374),
        t.e(300619),
        t.e(465694),
        t.e(874821),
        t.e(13107),
        t.e(769014),
        t.e(654624),
        t.e(241411),
        t.e(45916),
        t.e(979585),
        t.e(678827),
        t.e(606913),
        t.e(314117),
        t.e(291553),
        t.e(277749),
        t.e(61924),
        t.e(304110),
        t.e(215980),
        t.e(842492),
        t.e(230761),
        t.e(975076),
        t.e(564001),
        t.e(949239),
    ]).then(t.bind(t, 705258));
}
let u3 = (0, ta.Fe)({ createPromise: u2, webpackId: 705258, name: "StageChannelCall", renderLoader: uZ }),
    u6 = (0, ta.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(969016),
                t.e(597645),
                t.e(906355),
                t.e(769266),
                t.e(791679),
                t.e(855151),
                t.e(18420),
                t.e(527552),
                t.e(583518),
                t.e(428235),
                t.e(966016),
                t.e(671367),
                t.e(462984),
                t.e(369501),
                t.e(322274),
                t.e(220803),
                t.e(136515),
                t.e(79171),
                t.e(288507),
                t.e(85475),
                t.e(662368),
            ]).then(t.bind(t, 926916)),
        webpackId: 926916,
        name: "SearchResults",
        renderLoader: function () {
            return (0, l.jsx)(rD, {});
        },
    }),
    u9 = (0, ta.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(577154),
                t.e(424216),
                t.e(877730),
                t.e(611899),
                t.e(18420),
                t.e(527552),
                t.e(769266),
                t.e(487873),
                t.e(765626),
                t.e(683302),
                t.e(728136),
                t.e(507775),
                t.e(428235),
                t.e(636002),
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
    u5 = (0, ta.Fe)({
        createPromise: () =>
            Promise.all([t.e(276604), t.e(269178), t.e(51919), t.e(53923), t.e(90445)]).then(t.bind(t, 839964)),
        webpackId: 839964,
        name: "FriendsSidebar",
    });
function u7(e) {
    let { channel: n, guild: t, showTopic: i } = e,
        r = (0, rn.ZF)(n, "channel_header_label");
    return (0, l.jsxs)(l.Fragment, {
        children: [r ? (0, l.jsx)(rn.yw, { channel: n }) : null, i ? (0, t2.EP)(n, t, r ? "bar" : "dot") : null],
    });
}
class u8 extends r.PureComponent {
    state = { topicExpanded: !1, threadSidebarWidth: void 0, isThreadSidebarFloating: !1 };
    componentDidMount() {
        ((0, sL.d0)("guild_channel"), this.maybePreloadChannelCall());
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
        return null != e && ((0, oL.ZV)(e.type) || null != n);
    }
    maybePreloadChannelCall() {
        let e = this.props.channel?.type;
        e === eo.rbe.GUILD_VOICE || (e === eo.rbe.GUILD_STAGE_VOICE && this.props.isStageUnifiedCall)
            ? u0()
            : e === eo.rbe.GUILD_STAGE_VOICE && u2();
    }
    handleTitleParentClick = () => {
        let { parentChannel: e } = this.props;
        null != e && (0, im.iN)(e.id);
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
            (0, nq.openUserProfileModal)({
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
                    t.e(189673),
                    t.e(491001),
                    t.e(576432),
                    t.e(797558),
                    t.e(451162),
                    t.e(576665),
                    t.e(245996),
                    t.e(700792),
                    t.e(965789),
                    t.e(552172),
                    t.e(529422),
                    t.e(823427),
                    t.e(309291),
                    t.e(150773),
                    t.e(307059),
                    t.e(935483),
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
        return e?.hasFlag(uq.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)
            ? (0, l.jsx)(iY.A, { channelId: e.id, showTrailingDivider: !0 })
            : null;
    };
    renderClipsEnabledIndicatorToolbarItem = () => {
        let { inCall: e, voiceChannel: n } = this.props;
        return e ? (0, l.jsx)(te.A, { channelId: null != n ? n.id : null }) : null;
    };
    renderStreamQualityLiveIndicatorToolbarItem = () => {
        let { selectedParticipant: e, premiumIndicatorEnabled: n } = this.props;
        return e?.type !== dY.lp.STREAM
            ? null
            : (0, l.jsx)(
                  iB.A,
                  { size: dP.Ay.Sizes.LARGE, participant: e, showQuality: !0, premiumIndicator: n },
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
                    o.push((0, l.jsx)(lG, { channel: e }, "calls")),
                    o.push((0, l.jsx)(i4.A, { channel: e }, "pins")),
                    o.push((0, l.jsx)(lF.Ay, { channel: e, tooltip: z.intl.string(z.t["PWkO7+"]) }, "invite")),
                    null != a && o.push((0, l.jsx)(nN, { channelId: e.id }, "chat")),
                    o.push((0, l.jsx)(l6, { channel: e, showCallOrActivityPanel: i || r || s }, "profile")),
                    o.push((0, l.jsx)(l$, { channel: e }, "safety_tools")));
                break;
            case eo.rbe.GROUP_DM:
                (o.push(this.renderJoinRequestInterviewButtons()),
                    o.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    o.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    o.push((0, l.jsx)(lG, { channel: e }, "calls")),
                    o.push((0, l.jsx)(i4.A, { channel: e }, "pins")),
                    e.isManaged() ||
                        o.push((0, l.jsx)(lF.Ay, { channel: e, tooltip: z.intl.string(z.t.NB5DFD) }, "invite")),
                    o.push((0, l.jsx)(nR, { channelId: e.id }, "members")));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                (e.isModeratorReportChannel() && o.push((0, l.jsx)(ib, { channel: e })),
                    null == n || n.isForumLikeChannel() || o.push((0, l.jsx)(sI.A, { channel: n }, "browser")),
                    e.isVocalThread() && o.push((0, l.jsx)(lJ, { channel: e }, "thread-call")),
                    o.push((0, l.jsx)(iR, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(i4.A, { channel: e }, "pins")),
                    e.isArchivedThread() || o.push((0, l.jsx)(nR, { channelId: e.id }, "members")),
                    null != n && (0, eI.pk)(e) && o.push((0, l.jsx)(ll, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(sb, { channel: e }, "threads-overflow")));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
                (o.push((0, l.jsx)(sI.A, { channel: e }, "browser")),
                    t || o.push((0, l.jsx)(nL.A, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(i4.A, { channel: e }, "pins")),
                    (0, ts.PD)(e.guild_id, "channel_header") && o.push((0, l.jsx)(i8, {}, "conversations")),
                    o.push((0, l.jsx)(nR, { channelId: e.id }, "members")),
                    (0, eI.pk)(e) && o.push((0, l.jsx)(ll, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(tr, { channel: e }, "conjure-close")));
                break;
            case eo.rbe.GUILD_APP:
                if (this.props.isAppChannelChatExpanded) {
                    (o.push((0, l.jsx)(sI.A, { channel: e }, "browser")),
                        t || o.push((0, l.jsx)(nL.A, { channel: e }, "notifications")),
                        o.push((0, l.jsx)(i4.A, { channel: e }, "pins")),
                        o.push((0, l.jsx)(nR, { channelId: e.id }, "members")));
                    break;
                }
                o.push((0, l.jsx)(n3, { channel: e, isLurking: t }, "app-channel-actions"));
                break;
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
                (e.isGameInvitesChannel() && o.push((0, l.jsx)(lg, {}, "game-invite-channel-learn-more")),
                    t ||
                        (o.push((0, l.jsx)(lh, { channel: e }, "forum-onboarding")),
                        o.push((0, l.jsx)(nL.A, { channel: e }, "notifications"))),
                    __OVERLAY__ || o.push((0, l.jsx)(nR, { channelId: e.id }, "members")));
                break;
            case eo.rbe.GUILD_DIRECTORY:
                o.push((0, l.jsx)(nR, { channelId: e.id }, "members"));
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
                n.push((0, l.jsx)(nR, { channelId: e.id }, "members"));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                e.isArchivedThread() || n.push((0, l.jsx)(nR, { channelId: e.id }, "members"));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
            case eo.rbe.GUILD_DIRECTORY:
                n.push((0, l.jsx)(nR, { channelId: e.id }, "members"));
        }
        return n;
    };
    renderFollowButton = () => {
        let { showFollowButton: e, channel: n } = this.props;
        return e && null != n
            ? (0, l.jsx)("div", {
                  className: uK.u8,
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
            guildId: r,
            showActivityPanel: s,
            showFramePanel: o,
            hasVideo: c,
            showHeaderGuildBreadcrumb: u,
            isAppChannelChatExpanded: h,
        } = this.props;
        (d()(null != e, "Missing channel in Channel.renderHeaderBar"),
            d()(null != n, "Should not be null if channel is not null."));
        let A = e.isDM() && !e.isSystemDM() ? this.openUserProfile : u ? () => (0, im.iN)(e.id) : void 0,
            m = t?.guild_id != null && t?.id != null ? this.handleTitleParentClick : void 0,
            p = this.shouldRenderCall(),
            g = s || o,
            I = p || g;
        return (0, l.jsxs)("div", {
            className: uK.SC,
            children: [
                (0, l.jsx)(x.N, {
                    theme: c && p ? eo.NJ8.DARK : void 0,
                    children: (s) =>
                        (0, l.jsxs)(
                            lf.A,
                            {
                                guildId: r,
                                channelId: e.id,
                                channelType: e.type,
                                hideSearch: e.isDirectory(),
                                toolbar: this.renderHeaderToolbar(),
                                mobileToolbar: this.renderMobileToolbar(),
                                className: a()(uK.DD, s, { [uK.zh]: e.type === eo.rbe.GROUP_DM }),
                                transparent: I,
                                hidden: o,
                                keepToastsBelow: !0,
                                "aria-label": z.intl.string(z.t.BIYAqa),
                                children: [
                                    u && (0, l.jsx)(t2.i$, { channel: e, guild: i, caretPosition: "right" }),
                                    (0, t2.zF)({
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
                                    (0, l.jsx)(u7, { channel: e, guild: i, showTopic: !h && !u }),
                                    h
                                        ? (0, l.jsx)("div", {
                                              className: uK.u8,
                                              children: (0, l.jsx)(ns, { channel: e }),
                                          })
                                        : u
                                          ? (0, l.jsx)("div", {
                                                className: uK.u8,
                                                children: (0, l.jsx)(f.$, {
                                                    onClick: () => (0, nr.uh)(e.guild_id, e.id),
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
                (0, l.jsx)(rO.A, { channelId: e.id }),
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
                if (!n) return (0, l.jsx)(u3, { channel: e, popoutType: n8.N.NO_POPOUT }, e.id);
            case eo.rbe.GUILD_VOICE:
            case eo.rbe.DM:
            case eo.rbe.GROUP_DM:
            case eo.rbe.PUBLIC_THREAD:
            case eo.rbe.PRIVATE_THREAD:
                let t = this.props.height - 200;
                return (0, l.jsx)(
                    u1,
                    {
                        channel: e,
                        renderExternalHeader: this.renderHeaderBar,
                        maxHeight: t,
                        popoutType: n8.N.NO_POPOUT,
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
                ? (0, l.jsx)(iQ, { guildId: n.id })
                : (0, l.jsx)(iz.H, { guildId: n.id, children: (0, l.jsx)(i9, { channelId: e.id, guildId: n.id }) });
        if (i) return (0, l.jsx)(ov.A, { guild: n, channelId: e.id });
        if (null != r) return (0, l.jsx)(t6.A, { guild: n, channelId: r });
        if (e.isGuildVocal() || (e.isVocalThread() && s)) return null;
        if (e.isDirectory())
            return (
                d()(null != n, "directory channels must exist within a guild"), (0, l.jsx)(tZ, { channel: e, guild: n })
            );
        if (e.isForumLikeChannel()) {
            d()(null != n, "forum channels must exist within a guild");
            let t = {
                isThreadSidebarFloating: this.state.isThreadSidebarFloating,
                threadSidebarWidth: this.state.threadSidebarWidth,
            };
            return (0, l.jsx)(uQ, { channel: e, guild: n, sidebarState: t }, e.id);
        }
        return (e.type !== eo.rbe.GUILD_APP || this.props.isAppChannelChatExpanded) &&
            null == this.props.dmAppChannelApplicationId
            ? (0, l.jsx)(t1.A, { channel: e, guild: n, chatInputType: n4.oU.NORMAL }, null != n ? n.id : "home")
            : (0, l.jsx)(uJ, { channel: e }, e.id);
    }
    renderSidebar() {
        let {
            channel: e,
            parentChannel: n,
            guild: t,
            needSubscriptionToAccess: i,
            section: r,
            showCall: s,
            showActivityPanel: a,
            showFramePanel: o,
        } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderSidebar"), __OVERLAY__ || i));
        else if (r === eo.YvQ.PROFILE && e.isPrivate() && !s && !a && !o)
            return (0, l.jsx)(oN, { channel: e }, `private-channel-profile-${e.id}`);
        else if (r === eo.YvQ.MEMBERS)
            switch (e.type) {
                case eo.rbe.GROUP_DM:
                    return (0, l.jsx)(rL, { channel: e }, `private-channel-recipients-${e.id}`);
                case eo.rbe.GUILD_DIRECTORY:
                case eo.rbe.GUILD_FORUM:
                case eo.rbe.GUILD_MEDIA:
                case eo.rbe.GUILD_ANNOUNCEMENT:
                case eo.rbe.GUILD_TEXT:
                case eo.rbe.GUILD_APP:
                    let c = !0 === eo.kvI.GUILD_THREADS_ONLY.has(e.type) ? e.id : (e.guild_id ?? e.id);
                    return (0, l.jsx)(uV, { channel: e }, `channel-members-${c}`);
                case eo.rbe.ANNOUNCEMENT_THREAD:
                    if (null != n) return (0, l.jsx)(uV, { channel: n }, `channel-members-${n.id}`);
                    break;
                case eo.rbe.PUBLIC_THREAD:
                case eo.rbe.PRIVATE_THREAD:
                    if (!e.isArchivedThread() && null != t)
                        return (0, l.jsx)(ep, { channel: e, guild: t }, `channel-members-${e.id}`);
            }
        else if (r === eo.YvQ.SEARCH) return (0, l.jsx)(u6, { guildId: t?.id, channelId: e.id });
        return null;
    }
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
                        { onCloseCallback: () => iW(l8.REAL_NAME_PROMPT, n), modalKey: "Guild Hub Real Name Modal" },
                    ),
                r &&
                    (0, p.mM)(
                        async () => {
                            let { default: e } = await Promise.all([t.e(99643), t.e(217388)]).then(t.bind(t, 538471));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => (0, oS.ry)(n, s), modalKey: "Guild Welcome Screen Modal" },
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
                case rw.PE.CREATE_THREAD:
                    if (n?.isForumLikeChannel()) return null;
                    e = (0, l.jsx)(sh, {
                        parentChannelId: i.parentChannelId,
                        parentMessageId: i.parentMessageId,
                        location: i.location,
                    });
                    break;
                case rw.PE.VIEW_MOD_REPORT:
                    e = (0, l.jsx)(sR, { channelId: i.channelId, baseChannelId: i.baseChannelId });
                    break;
                case rw.PE.VIEW_CHANNEL: {
                    let t = ew.A.getChannel(i.channelId);
                    if (t?.isThread()) {
                        let t = n?.isForumLikeChannel() ? iU : sR;
                        e = (0, l.jsx)(t, { channelId: i.channelId });
                        break;
                    }
                    if (this.isChatInSidebar()) {
                        e = (0, l.jsx)(uX.A, { channelId: i.channelId, baseChannelId: i.channelId });
                        break;
                    }
                    return null;
                }
                case rw.PE.VIEW_MESSAGE_REQUEST:
                default:
                    return null;
            }
        }
        if (null != r && null == e)
            if (r.type !== rw.QV.GUILD_MEMBER_MOD_VIEW) return null;
            else {
                let { guildId: e, userId: n, moderatorReportId: t } = r.details;
                return (0, l.jsx)("div", {
                    style: { width: 480 },
                    className: uK.uC,
                    children: (0, l.jsx)(u9, {
                        guildId: e,
                        userId: n,
                        moderatorReportId: t,
                        onClose: () => rk.A.closeGuildSidebar(e),
                    }),
                });
            }
        if (null == e) return null;
        let d = s - 240 - (n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? 528 : 450);
        return (
            (d += 375),
            (0, l.jsx)(oP.A, {
                sidebarType:
                    n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? oP.X.PostSidebar : oP.X.ThreadSidebar,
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
        if (i) return (0, l.jsx)(uW, {});
        if (null == e) return (0, l.jsx)(uz.A, { channelId: this.props.channelId });
        let I = s === eo.YvQ.SIDEBAR_CHAT,
            E = (0, uY.UN)("Channel"),
            C = null != d && !I,
            y =
                ((0, oL.nO)(e.type) || this.props.isAppChannelChatExpanded) &&
                !o &&
                null == this.props.dmAppChannelApplicationId,
            j = n?.name,
            b = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("div", {
                        "data-has-border": e.type !== eo.rbe.GUILD_VOICE || !x,
                        className: a()(uK.TE, {
                            [uK.js]: (I && !E) || C,
                            [uK.Rs]: I ? !E || g : C || f,
                            [uK.jl]: I && g,
                        }),
                        children: [
                            y
                                ? (0, l.jsx)(ef.A, {
                                      style: { right: I ? p : void 0 },
                                      className: uK.x4,
                                      channel: e,
                                      draftType: iD.C.ChannelMessage,
                                  })
                                : null,
                            x || c ? null : this.renderHeaderBar(),
                            this.renderCall(),
                            this.renderEmbeddedActivityPanel(),
                            (0, l.jsxs)("div", {
                                className: a()(uK.Qs, { [uK.Oo]: r === eo.DUB.NO_CHAT }),
                                children: [this.renderChat(), this.renderSidebar()],
                            }),
                        ],
                    }),
                    this.renderThreadSidebar(),
                ],
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(to.HI, { location: j, subsection: t ?? void 0 }),
                u ? (0, l.jsx)("div", { className: uK.zP, children: b }) : b,
                f && (0, l.jsx)(u5, {}),
            ],
        });
    }
}
let u4 = (0, ex.A)(u8),
    he = r.memo(function (e) {
        var n, t, i;
        let s,
            { providedChannel: a } = e,
            [o, d] = r.useState(null),
            c = (0, A.bG)([eU.Ay], () => eU.Ay.getChannelId()),
            g = (0, A.bG)([eU.Ay], () => eU.Ay.getVoiceChannelId()),
            f = (0, A.bG)([ew.A], () => a ?? ew.A.getChannel(c), [c, a]),
            x = (0, tJ.DZ)(),
            C = (0, tJ.e4)(f),
            y = (0, A.bG)([ew.A], () => ew.A.getChannel(g), [g]),
            j = C?.parent_id,
            b = (0, A.bG)([ew.A], () => ew.A.getChannel(j), [j]),
            _ = (0, A.bG)([tL.A], () => tL.A.getGuild(C?.guild_id), [C]),
            { needSubscriptionToAccess: T } = (0, iX.A)(C?.id ?? void 0),
            N = (0, A.bG)(
                [n7.A],
                () => {
                    let e = null != c ? n7.A.getParticipants(c) : [],
                        n = null != c ? n7.A.getActivityParticipants(c) : [];
                    return e.length - n.length > 0;
                },
                [c],
            ),
            v = (0, iV.A)(),
            S = (0, A.bG)([eU.Ay], () => (v?.channelId ?? eU.Ay.getVoiceChannelId()) === C?.id),
            R = (0, A.bG)([eC.Ay], () => (null != C ? eC.Ay.getSelfEmbeddedActivityForChannel(C.id) : null), [C]),
            L = (0, A.bG)([oM.A], () => oM.A.isConnected()),
            O = (0, eE.Ay)(L),
            M = L && !1 === O;
        r.useEffect(() => {
            S &&
                M &&
                null != R &&
                null != C &&
                I.A.selectParticipant(
                    C.id,
                    (0, n5.Qt)({ applicationId: R.applicationId, instanceId: R.compositeInstanceId }),
                );
        }, [M, C, S, R]);
        let P = (0, A.bG)([eC.Ay], () => eC.Ay.getCurrentEmbeddedActivity()),
            D = (0, A.bG)([eC.Ay], () => eC.Ay.getActivityPanelMode()),
            k = null != P && !(0, eT.A)(C?.id) && D === eZ.Gd.PANEL,
            w = (0, h.zy)().state?.hideThreadCallUI === !0,
            { threadVoiceActive: U, isUserInThisVoice: G } = (0, A.cf)([lP.A], () =>
                null != C && C.isVocalThread()
                    ? {
                          threadVoiceActive: !u().isEmpty(lP.A.getVoiceStatesForChannel(C.id)),
                          isUserInThisVoice: lP.A.isInChannel(C.id),
                      }
                    : { threadVoiceActive: !1, isUserInThisVoice: !1 },
            ),
            F = null != C && C.isPrivate() && !k && N,
            H = C?.isGuildVocal() || F || (U && (G || !w)),
            V = (0, rG.e)(C, "channel"),
            B = (0, A.bG)([ti.A], () => {
                let e = (0, nZ.ny)(ti.A.getMainFrame());
                return e?.data.layoutMode === nZ.y0.FOCUSED && e.intent === nZ.sV.MAIN;
            }),
            { welcomeModalChannelId: W } = (0, h.zy)(),
            Y = (0, A.bG)([nu.A], () => null != C && nu.A.isLurking(C.guild_id), [C]),
            z = (0, A.bG)([oR.A], () => oR.A.hasSeen(C?.guild_id, Y), [C, Y]),
            X = (0, A.bG)(
                [n7.A, eC.Ay],
                () =>
                    null != eC.Ay.getConnectedActivityLocation() && eC.Ay.getActivityPanelMode() === eZ.Gd.PANEL
                        ? eC.Ay.getFocusedLayout() === eZ.E8.NO_CHAT
                            ? eo.DUB.NO_CHAT
                            : eo.DUB.NORMAL
                        : null != c
                          ? n7.A.getLayout(c)
                          : eo.DUB.NORMAL,
                [c],
            ),
            q =
                ((n = _?.id),
                (s = (0, A.bG)([tL.A, l7, ee.default, K.Ay], () => {
                    let e = tL.A.getGuild(n);
                    if (
                        e?.features.has(eo.GuildFeatures.HUB) !== !0 ||
                        !0 === l7.hasViewedPrompt(l8.REAL_NAME_PROMPT, e.id)
                    )
                        return null;
                    let t = ee.default.getCurrentUser();
                    if (null == t) return null;
                    let i = K.Ay.getMember(e.id, t?.id);
                    return i?.nick == null;
                })),
                r.useEffect(() => {
                    null != n && null != s && (s || iW(l8.REAL_NAME_PROMPT, n));
                }, [s, n]),
                !0 === s),
            $ =
                ((t = _?.id),
                (0, A.bG)([ew.A, tL.A, eU.Ay], () => {
                    let e = tL.A.getGuild(t);
                    if (
                        !(
                            e?.features.has(eo.GuildFeatures.WELCOME_SCREEN_ENABLED) === !0 &&
                            e.features.has(eo.GuildFeatures.COMMUNITY)
                        ) ||
                        e.features.has(eo.GuildFeatures.GUILD_SERVER_GUIDE)
                    )
                        return !1;
                    let n = ew.A.getChannel(W);
                    return W === eU.Ay.getChannelId(t) && null != n && n.getGuildId() === e.id && (0, oL.ke)(n.type);
                })),
            { section: Q, channelSidebarState: J } = (0, A.cf)(
                [nv.Ay],
                () => ({ section: nv.Ay.getSection(c, C?.isDM()), channelSidebarState: nv.Ay.getSidebarState(c) }),
                [c, C],
            ),
            en = _?.id,
            et = (0, A.bG)([nv.Ay], () => nv.Ay.getGuildSidebarState(en), [en]),
            el = (0, re.lI)(),
            er = (0, ni.qz)() && C?.type === eo.rbe.GUILD_APP;
        ((i = C?.id),
            r.useEffect(() => {
                if (er && null != i)
                    return n6.A.addRouteRewriter((e, n) => {
                        let { pathname: t, search: l, state: r } = e;
                        return "POP" === n || (0, ni.Dw)(l) || n9.exec(t)?.[1] !== i
                            ? null
                            : { path: (0, ni.gu)(t), state: r };
                    });
            }, [i, er]));
        let es = er && J?.type === rw.PE.VIEW_CHANNEL && J.channelId === C.id,
            ea = (0, t0.Ay)(C),
            ed = (0, t0.Ay)(C, !0),
            ec = (0, A.bG)([n7.A], () => (null != C ? n7.A.getSelectedParticipant(C.id) : null)),
            eu = (0, nt.vL)(C),
            eh = (0, t3.Uf)(C),
            eA = null != C && g === C.id,
            em = null != C && C.isGuildStageVoice(),
            { sidebarEnabled: ep, appBarToggleEnabled: eg } = iG.A.useConfig({ location: "Channel" }),
            ef = (0, iH.c)(),
            ex = (0, A.bG)(
                [oO.A, nS.A],
                () => {
                    let e = C?.guild_id ?? nS.A.getGuildId();
                    return null != e && oO.A.isUnavailable(e);
                },
                [C],
            ),
            ey = ep && (0, iF.A)() && null != C && !ex && !C.isGuildVocal();
        (r.useEffect(() => (E.A.setFriendsSidebarAvailable(ey), () => E.A.setFriendsSidebarAvailable(!1)), [ey]),
            (function (e) {
                let { onTransition: n } = e;
                r.useEffect(() => {
                    async function e(e) {
                        let { location: t } = e,
                            i = (0, e_.H)(t);
                        if (null == i || !(0, eT.A)(i)) return;
                        eU.Ay.getVoiceChannelId() !== i && (await (0, ne.A)({ channelId: i }));
                        let l = ew.A.getChannel(i),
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
                let e = (0, nr.JK)();
                if (e?.location?.state?.stageInviteKey === u$.J2) {
                    let { channelId: n } = (0, l4.vu)(e?.location?.pathname) ?? {};
                    null != n && d(n);
                }
            }, []));
        let ej = { channel: C, inCurrentVoiceChannel: eA },
            eb = r.useRef(ej);
        (r.useEffect(() => {
            eb.current = ej;
        }),
            r.useEffect(() => {
                let { channel: e, inCurrentVoiceChannel: n } = eb.current;
                null != o && null != e && em && e.id === o && !n && ((0, rU.av)(e), d(null));
            }, [o, em]));
        let eN = (0, eI.cI)(C),
            ev = null != C && C.isPrivate(),
            eS = (0, eE.Ay)(ev),
            eR = (0, eE.Ay)(C?.id);
        r.useEffect(() => {
            let e = eS && !ev,
                n = eS && ev && C?.id !== eR;
            (e || n) && (0, tQ.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: lk.i.AUTO });
        }, [C?.id, eR, ev, eS]);
        let eL = (0, p.Rv)(),
            eO = (0, tn.a)(C);
        return (0, l.jsx)(u4, {
            guildId: C?.guild_id,
            channelId: c,
            channel: C,
            channelName: ea,
            formattedChannelName: ed,
            parentChannel: b,
            voiceChannel: y,
            layout: X,
            needSubscriptionToAccess: T,
            isLurking: Y,
            hasModalOpen: eL,
            section: Q,
            channelSidebarState: es ? void 0 : J,
            guildSidebarState: et,
            guild: _,
            showCall: !T && H,
            isStageUnifiedCall: V,
            showActivityPanel: k,
            showFramePanel: B,
            channelIsContentGated: eu,
            spoilerGatingChannelId: eh,
            isMobile: (0, A.bG)([Z.A], () => C?.type === eo.rbe.DM && Z.A.isMobileOnline(C.getRecipientId()), [C]),
            isUnavailable: ex,
            showRealNameModal: q,
            showWelcomeModal: !z && $,
            showFollowButton: (C?.type === eo.rbe.GUILD_ANNOUNCEMENT && _?.features.has(eo.GuildFeatures.NEWS)) || !1,
            ...(0, A.cf)([lP.A], () => ({ hasVideo: null != C && lP.A.hasVideo(C.id) }), [C]),
            inCall: eA,
            selectedParticipant: ec,
            showChannelSummaries: eN,
            showHeaderGuildBreadcrumb: x || el,
            isAppChannelChatExpanded: er,
            premiumIndicatorEnabled: !1,
            hasTextActivityInPanelMode: k,
            embeddedActivity: P,
            friendsSidebarExperimentEnabled: ep,
            canShowFriendsSidebar: ey,
            friendsSidebarAppBarToggleEnabled: eg,
            friendsSidebarCollapsed: ef,
            dmAppChannelApplicationId: eO,
        });
    });
