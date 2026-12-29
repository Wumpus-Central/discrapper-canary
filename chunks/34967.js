(t.r(n), t.d(n, { Channel: () => hM, default: () => hP }), t(321073));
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
var y = t(837381),
    b = t(116903),
    j = t(607399),
    _ = t(834730),
    v = t(194261),
    S = t(312138),
    T = t(475825),
    N = t(177953),
    R = t(534514),
    L = t(414798),
    M = t(775602),
    O = t(793574),
    P = t(688810),
    D = t(449582),
    k = t(485947),
    w = t(371347),
    G = t(69282),
    U = t(657048),
    F = t(361610),
    H = t(964486),
    B = t(36124),
    V = t(317525),
    W = t(219065),
    Y = t(818348),
    z = t(146587);
let X = [];
var q = t(342296),
    K = t(616356),
    $ = t(696451),
    Q = t(290863),
    Z = t(894768),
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
            c = (0, A.bG)([$.Ay], () => $.Ay.getMember(n.guild_id, s)),
            u = (0, A.bG)(
                [V.A],
                () => (c?.colorRoleId != null ? V.A.getRole(n.guild_id, c.colorRoleId)?.name : void 0),
                [n.guild_id, c],
            ),
            h = (0, A.bG)([ee.default], () => ee.default.getUser(s)),
            m = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            p = h?.id === m?.id,
            g = (0, A.bG)([Q.A, Z.A], () => (p ? Z.A.getStatus() : Q.A.getStatus(s, n.guild_id))),
            f = (0, A.bG)([Q.A], () => Q.A.isMobileOnline(s)),
            x = (0, A.yK)([Q.A, Z.A], () => (p ? Z.A.getActivities() : Q.A.getActivities(s, n.guild_id))),
            I = (0, A.bG)([K.A], () => K.A.getAnyStreamForUser(s)),
            E = (0, y.rm)(s),
            b = (0, A.bG)([W.A], () => W.A.canUserViewChannel(n.id, i, s)),
            _ = h?.id != null && h.id === a,
            v = r.useCallback(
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
            S = r.useCallback(() => {
                if (null == h) return;
                let e = `@${er.Ay.getUserTag(h, { decoration: "never" })}`,
                    t = `<@${h.id}>`;
                (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: n.id }),
                    ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: t }),
                    L.A.startTyping(n.id));
            }, [h, n]),
            T = r.useCallback(
                (e) => {
                    (e.stopPropagation(),
                        (0, w.K4)({
                            guildId: n.guild_id,
                            location: { section: eo.JJy.THREAD_MEMBER_LIST, object: eo.ZSU.BOOST_GEM_ICON },
                        }));
                },
                [n.guild_id],
            ),
            N = (0, D.r)({ user: h, guildId: n.guild_id }),
            [R, M] = r.useState(!1);
        if (null == h) return null;
        let O = c?.premiumSince;
        return (0, l.jsx)(q.A, {
            targetElementRef: o,
            user: h,
            guildId: n.guild_id,
            channelId: n.id,
            position: j.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: S,
            shouldShow: R,
            onRequestClose: () => M(!1),
            children: (e) => {
                let { onClick: t, onMouseDown: i, ...r } = e;
                return (0, l.jsx)(ea.A, {
                    ref: o,
                    onContextMenu: v,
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
                    premiumSince: null == O ? null : new Date(O),
                    onClickPremiumGuildIcon: T,
                    itemProps: E,
                    lostPermissionTooltipText: b ? void 0 : z.intl.string(z.t["/QcoTz"]),
                    isOwner: _,
                    nameplate: N,
                    onClick: (e) => {
                        e.shiftKey ? S?.() : M((e) => !e);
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
            s = (0, G.Xx)({ roleId: n, guildId: r, size: 16 });
        return n === eo.clD.UNKNOWN
            ? (0, l.jsx)("div", { className: ec.lL, children: (0, l.jsx)("div", { className: ec.k1 }) })
            : (0, l.jsxs)(k.A, {
                  className: ec.lL,
                  "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: t, count: i }),
                  children: [
                      null != s ? (0, l.jsx)(U.A, { className: ec.UT, ...s }) : null,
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
                              (0, l.jsx)(v.LockIcon, { size: "xxs", color: "currentColor" }),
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
        { analyticsLocations: p } = (0, P.Ay)(O.A.MEMBER_LIST),
        g = (function (e, n) {
            (0, H.Ay)(() => {
                n?.id != null && (0, F.Ey)(n.id, e, B.L);
            });
            let t = (0, A.bG)([V.A], () => (null != n ? V.A.getSortedRoles(n.id) : [])),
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
            (t = (0, A.bG)([M.Ay], () => M.Ay.keyboardModeEnabled)),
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
                navigator: (0, b.Ay)({ id: n, setFocus: s, isEnabled: t, scrollToStart: o, scrollToEnd: d }),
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
        j = el.wT(h);
    return (0, l.jsx)(P.f5, {
        value: p,
        children: (0, l.jsx)(y.hD, {
            navigator: x,
            children: (0, l.jsx)(S.sk, {
                children: (e) =>
                    (0, l.jsx)("div", {
                        className: a()(ec.yg, ec.ML, ed.kL),
                        children: (0, l.jsx)(
                            T.OZ,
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
                                        { channel: c, sectionId: r, userId: i[t], guildOwnerId: j },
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
    ev = t(108959),
    eS = t(866665),
    eT = t(446576),
    eN = t(817281),
    eR = t(149468),
    eL = t(587837),
    eM = t(850891),
    eO = t(964404),
    eP = t(693409),
    eD = t(383831),
    ek = t(128286),
    ew = t(734057),
    eG = t(309010),
    eU = t(991898),
    eF = t(685399),
    eH = t(216418),
    eB = t(620148),
    eV = t(732637),
    eW = t(104171),
    eY = t(47294),
    ez = t(594007),
    eX = t(16961),
    eq = t(73153),
    eK = t(652934),
    e$ = t(735168),
    eQ = t(5867),
    eZ = t(138017),
    eJ = t(715482),
    e0 = t(315502),
    e1 = t(217366),
    e2 = t(234320),
    e3 = t(248310);
function e6(e) {
    let { channelId: n, className: t, ...i } = e,
        s = r.useRef(null),
        a = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout() === eQ.E8.RESIZABLE),
        o = r.useCallback(() => {
            let e = a ? eQ.E8.NO_CHAT : eQ.E8.RESIZABLE;
            (0, eU.i5)(e);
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
        s = (0, eB.A)(),
        o = (0, A.yK)([eC.Ay], () => eC.Ay.getEmbeddedActivitiesForLocationIncludingHidden(t), [t]),
        d = (0, e_.H)(t),
        c = (0, A.bG)([ew.A], () => ew.A.getChannel(d)),
        u = (0, eF.IQ)(o),
        h = (0, eF.Rz)(u),
        m = r.useCallback(() => {
            (0, eU.gk)(eQ.Gd.PIP);
        }, []),
        p = r.useRef(null),
        g = (0, A.bG)([eC.Ay], () => eC.Ay.getFocusedLayout()),
        f = g !== eQ.E8.NO_CHAT,
        [I, E] = r.useState(eO.Ay.activityPanelHeight ?? n ?? null),
        C = r.useCallback((e) => {
            eN.Ay.updatedUnsyncedSettings({ activityPanelHeight: e });
        }, []),
        y = r.useRef(null),
        [b, j] = r.useState({ width: 0, height: 0 });
    r.useLayoutEffect(() => {
        if (null == y.current) return;
        let e = new ResizeObserver(() => {
            j({ width: y.current?.clientWidth ?? 0, height: y.current?.clientHeight ?? 0 });
        });
        return (e.observe(y.current), () => e.disconnect());
    }, []);
    let v = b.width / Math.max(b.height, 1) < eQ.B5,
        S = 0,
        T = 0,
        N = (0, eH.A)(s?.id);
    if (!N) {
        let e = b.width,
            n = b.height;
        v
            ? ((n = b.width / eQ.B5) > b.height && (e = (n = b.height) * eQ.B5), (T = (b.height - n) / 2))
            : ((e = Math.min(b.height * eQ.B5)) > b.width && (n = (e = b.width) / eQ.B5), (S = (b.width - e) / 2));
    }
    let R = h.get(s?.id ?? ""),
        L = (0, A.bG)([eG.Ay], () => eG.Ay.getChannelId()),
        O = (0, A.yK)(
            [$.Ay],
            () =>
                null == c
                    ? []
                    : Array.from(R?.embeddedActivity.userIds ?? []).map((e) => $.Ay.getMember(c.guild_id, e)),
            [R, c],
        ),
        P = r.useMemo(() => {
            let e = new Map();
            return (
                O.forEach((n) => {
                    null != n && void 0 !== n && e.set(n.userId, n);
                }),
                e
            );
        }, [O]),
        D = (function (e, n, t) {
            let i = (0, eE.Ay)(e),
                l = e !== i,
                [s, a] = r.useState(!1);
            r.useEffect(() => {
                a(!0);
                let e = setTimeout(() => a(!1), 50);
                return () => clearTimeout(e);
            }, [e]);
            let o = !M.Ay.useReducedMotion && (l || s);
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
    function G(e) {
        if (null == e || void 0 === e || e === eW.mt) return null;
        let n = P.get(e.id),
            t = n?.nick ?? er.Ay.getName(e);
        return (0, l.jsx)(
            eS.m,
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
            (w = Array.from(R.embeddedActivity.userIds)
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
                        (0, l.jsx)(eM.A, { type: "embedded-activity", applicationId: s.id }),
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
                                              children: s?.name,
                                          }),
                                      }),
                                (0, l.jsx)("div", {
                                    className: a()(e7.ht, { [e7.kK]: N }),
                                    style: { paddingLeft: S, paddingRight: S, paddingTop: T, paddingBottom: T },
                                    ref: y,
                                    children: (0, l.jsx)(eV.A, { className: e7.pU, embedId: (0, ez.A)(t.id, s.id) }),
                                }),
                                null != L
                                    ? (0, l.jsxs)("div", {
                                          className: e7.qr,
                                          children: [
                                              (0, l.jsx)(eW.Ay, {
                                                  renderIcon: !1,
                                                  users: w,
                                                  size: e8,
                                                  max: 6,
                                                  renderUser: G,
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
                                                                  iconComponent: eT.MinimizeIcon,
                                                                  themeable: !0,
                                                              }),
                                                          ],
                                                      }),
                                                      (0, l.jsx)("div", {
                                                          className: e7.pt,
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
                                                                            (0, e$.A)({
                                                                                windowKey: eo.MLl.ACTIVITY_POPOUT,
                                                                                openWindow: () =>
                                                                                    eq.h.dispatch({
                                                                                        type: "ACTIVITY_POPOUT_WINDOW_OPEN",
                                                                                    }),
                                                                                onWindowOpened: () =>
                                                                                    (0, eU.gk)(
                                                                                        eQ.Gd.ACTIVITY_POPOUT_WINDOW,
                                                                                    ),
                                                                                refreshProxyTicket: () =>
                                                                                    null != n
                                                                                        ? (0, eU.od)(e, n)
                                                                                        : Promise.resolve(!0),
                                                                                onRefreshFailed: eK.G,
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
        a = (0, ey.bG)([eb.A], () => eb.A.getWindowOpen(eo.MLl.ACTIVITY_POPOUT));
    if (!(0, ej.Gp)(i)) return null;
    let o = r?.applicationId;
    return s !== eQ.Gd.PANEL || null == o || a || null == i || null == r || (0, ev.A)(i)
        ? null
        : (0, l.jsx)(e4, { maxHeight: n, connectedLocation: r.location, renderExternalHeader: t });
}
var ne = t(90804),
    nn = t(748975),
    nt = t(323073),
    ni = t(964167),
    nl = t(333007),
    nr = t(991690),
    ns = t(627363),
    na = t(74253),
    no = t(828936),
    nd = t(631828),
    nc = t(789645),
    nu = t(995102),
    nh = t(288104),
    nA = t(857071),
    nm = t(95264),
    np = t(914315),
    ng = t(215380);
function nf(e) {
    let { channel: n } = e,
        t = n.guild_id ?? null,
        i = (0, np.A)(n, "ConjureAppChannelRemixButton"),
        r = (0, A.bG)([nA.A], () => null != t && nA.A.isLurking(t), [t]);
    return null == i || null == t || r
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
var nb = t(246338),
    nj = t(672929),
    n_ = t(534890),
    nv = t(483510);
function nS(e) {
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
    let a = (0, nv.HP)(n),
        o = (0, A.bG)([ew.A], () => ew.A.getBasicChannel(n)?.guild_id, [n]);
    return (0, l.jsx)(nE.In, {
        ref: i,
        tooltip: a ? z.intl.string(z.t["5MstTl"]) : z.intl.string(z.t.kkKapG),
        icon: n_.ChatIcon,
        iconSize: 20,
        onClick: () => {
            a
                ? (0, nv.m)(n)
                : ((0, nv.ci)(o, n),
                  setTimeout(() => ei._.dispatch(eo.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: n }), 0));
        },
        selected: a,
        badge: t,
    });
}
var nT = t(799704),
    nN = t(621466),
    nR = t(453903),
    nL = t(477782),
    nM = t(12470),
    nO = t(811893),
    nP = t(782134),
    nD = t(663417),
    nk = t(29080),
    nw = t(268791),
    nG = t(729475),
    nU = t(954040),
    nF = t(165862),
    nH = t(885574),
    nB = t(346411),
    nV = t(365199),
    nW = t(586486),
    nY = t(130332),
    nz = t(625180),
    nX = t(284468),
    nq = t(156548),
    nK = t(646973),
    n$ = t(100663),
    nQ = t(253932),
    nZ = t(967198),
    nJ = t(475815),
    n0 = t(615606),
    n1 = t(41234),
    n2 = t(165610);
function n3(e) {
    let n,
        { channel: i, isConjured: s, notificationItems: a } = e,
        [o, d] = r.useState(!1),
        c = r.useRef(null),
        u = nQ.Q_.useSetting(),
        h = (0, nW.A)(i, "app_channel_header"),
        m = (0, n0.q)(i)?.bot,
        g = r.useMemo(
            () => ({ type: nr.U.APP_CHANNEL, channelId: i.id, guildId: i.guild_id ?? void 0 }),
            [i.id, i.guild_id],
        ),
        f = (0, nj.A)(i.application_id ?? null, g),
        x = null != i.application_id ? (0, n2.VA)(i.application_id, g) : null,
        I = (0, n1.Y6)(x),
        C = (0, n2.x1)(f) && f.data.proxyTicketRefreshing,
        y = (0, nY.A)(i, "AppChannelHeaderOverflowMenu", { includeSettings: !1 }),
        b = s ? y.edit : null,
        j = s ? y.devicePermissions : null,
        _ = s ? y.showOverlay : null,
        v = null != b || null != j,
        { canPopout: S, isPoppedOut: T, popOut: R, popIn: L } = (0, nK.A)(f),
        M = (0, A.bG)([nT.Ay], () => nT.Ay.getSection(i.id) === eo.YvQ.MEMBERS, [i.id]),
        O = (0, A.bG)([nZ.A], () => nZ.A.getGuildId()),
        P = r.useCallback(() => {
            (eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_TOGGLED, {
                channel_id: i.id,
                guild_id: O,
                member_list_open: !M,
            }),
                E.A.toggleMembersSection());
        }, [i.id, M, O]),
        D = r.useCallback(() => {
            null == f || C || nz.A.refreshProxyTicket(f.id, { refresh: !0 });
        }, [f, C]),
        k = z.intl.string(z.t["UKOtz+"]),
        w = (0, n2.x1)(f),
        G = w
            ? T
                ? (0, l.jsx)(nL.Dr, {
                      id: "pop-in-app",
                      label: z.intl.string(z.t["NKV/MO"]),
                      icon: nM.WindowReturnIcon,
                      leadingAccessory: { type: "icon", icon: nM.WindowReturnIcon },
                      action: L,
                  })
                : S
                  ? (0, l.jsx)(nL.Dr, {
                        id: "pop-out-app",
                        label: z.intl.string(z.t["3Zypbv"]),
                        icon: nO.WindowLaunchIcon,
                        leadingAccessory: { type: "icon", icon: nO.WindowLaunchIcon },
                        action: R,
                    })
                  : null
            : null,
        U =
            null != (n = (0, n2.x1)(f) && !T ? (0, nq.fl)(f.id) : null) && (0, nJ.Ub)(n)
                ? (0, l.jsx)(nL.Dr, {
                      id: "full-screen-app",
                      label: z.intl.string(z.t.OIDkcp),
                      icon: nG.FullscreenEnterIcon,
                      leadingAccessory: { type: "icon", icon: nG.FullscreenEnterIcon },
                      action: () => (0, nJ.tl)(n),
                  })
                : null,
        F =
            I && null == f && null != x
                ? (0, l.jsx)(nL.Dr, {
                      id: "launch-app",
                      label: z.intl.string(z.t.PPYvuv),
                      action: () => (0, n1.vk)(x),
                      icon: nP.PlayIcon,
                      leadingAccessory: { type: "icon", icon: nP.PlayIcon },
                  })
                : null,
        H = w
            ? (0, l.jsx)(nL.Dr, {
                  id: "reload-app",
                  label: z.intl.string(z.t.kHie4V),
                  action: D,
                  icon: nD.RefreshIcon,
                  leadingAccessory: { type: "icon", icon: nD.RefreshIcon },
                  disabled: C,
              })
            : null,
        B = w
            ? (0, l.jsx)(nL.Dr, {
                  id: "stop-app",
                  label: z.intl.string(z.t.wP5B4S),
                  action: () => (0, nX.A)(f.id),
                  icon: nk.StopIcon,
                  leadingAccessory: { type: "icon", icon: nk.StopIcon },
              })
            : null,
        V =
            u && w && null != f.data.iframeId
                ? (0, l.jsx)(nL.Dr, {
                      id: "view-app-launch-trace",
                      label: z.intl.string(z.t["9DOyj6"]),
                      icon: nw.SpeedometerIcon,
                      leadingAccessory: { type: "icon", icon: nw.SpeedometerIcon },
                      action: () =>
                          (0, p.mM)(async () => {
                              let { default: e } = await Promise.all([
                                  t.e(528932),
                                  t.e(677444),
                                  t.e(510016),
                                  t.e(439426),
                              ]).then(t.bind(t, 677969));
                              return (n) => (0, l.jsx)(e, { ...n, frameId: f.id, returnRef: c });
                          }),
                  })
                : null,
        W = null != F || null != H || null != B,
        Y = null != G || null != U || null != _,
        X = v || null != m;
    return (0, l.jsx)(nU.Y, {
        targetElementRef: c,
        shouldShow: o,
        animation: nU.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: (e, n) => {
            if ("user:escape" === n && (0, nN.vq)(document.activeElement, HTMLIFrameElement)) return nR.o;
            d(!1);
        },
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsxs)(nF.W, {
                "data-menu-migrated": !0,
                navId: "app-channel-header-overflow",
                onClose: n,
                onSelect: n,
                "aria-label": z.intl.string(z.t.Xm41aV),
                children: [
                    W ? (0, l.jsxs)(nL.rX, { children: [F, H, B] }) : null,
                    Y ? (0, l.jsxs)(nL.rX, { children: [G, U, _] }) : null,
                    X
                        ? (0, l.jsxs)(nL.rX, {
                              children: [
                                  b,
                                  j,
                                  null != m
                                      ? (0, l.jsx)(nL.Dr, {
                                            id: "app-info",
                                            label: z.intl.string(z.t.Sh2z9g),
                                            action: () =>
                                                (0, n$.openUserProfileModal)({
                                                    userId: m.id,
                                                    guildId: i.guild_id,
                                                    channelId: i.id,
                                                }),
                                            leadingAccessory: { type: "icon", icon: nH.CircleInformationIcon },
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    (0, l.jsxs)(nL.rX, {
                        children: [
                            (0, l.jsx)(nL.Dr, {
                                id: "toggle-member-list",
                                label: M ? z.intl.string(z.t.Axvx8c) : z.intl.string(z.t.gxChDx),
                                icon: N.GroupIcon,
                                leadingAccessory: { type: "icon", icon: N.GroupIcon },
                                action: P,
                            }),
                            a,
                        ],
                    }),
                    null != V || null != h
                        ? (0, l.jsxs)(nL.rX, {
                              children: [
                                  null != V
                                      ? (0, l.jsx)(nL.Dr, {
                                            id: "debug",
                                            label: z.intl.string(z.t.KBoWg9),
                                            iconLeft: nB.WrenchIcon,
                                            leadingAccessory: { type: "icon", icon: nB.WrenchIcon },
                                            children: V,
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
            return (0, l.jsx)(nE.Ay.Icon, {
                ...e,
                ref: c,
                onClick: () => d((e) => !e),
                tooltip: t ? null : k,
                icon: nV.MoreHorizontalIcon,
                "aria-label": k,
                selected: t,
            });
        },
    });
}
var n6 = t(723766);
function n7(e) {
    let { channel: n, isLurking: t } = e,
        i = (0, nb.w$)(n, "AppChannelHeaderActions"),
        s = r.useMemo(
            () => ({ type: nr.U.APP_CHANNEL, channelId: n.id, guildId: n.guild_id ?? void 0 }),
            [n.id, n.guild_id],
        ),
        a = (0, nj.A)(n.application_id ?? null, s),
        o = (0, nv.HP)(n.id),
        d = (0, A.bG)([nT.Ay], () => nT.Ay.getSection(n.id) === eo.YvQ.SEARCH, [n.id]),
        c = (0, nu.A)(n),
        u = (0, nh.A)(n),
        h = z.intl.string(z.t.VkMnR2);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            i ? (0, l.jsx)(nf, { channel: n }) : null,
            (0, l.jsx)(ny, { frame: a }),
            o || d ? null : (0, l.jsx)(nS, { channelId: n.id }),
            (0, l.jsx)(n3, {
                channel: n,
                isConjured: i,
                notificationItems: t ? null : (0, l.jsxs)(l.Fragment, { children: [c, u] }),
            }),
            (0, l.jsx)(nE.Ay.Icon, {
                icon: nc.XSmallIcon,
                tooltip: h,
                "aria-label": h,
                onClick: () => (0, n6.A)(n, { exit: !0 }),
            }),
        ],
    });
}
var n8 = t(671104),
    n9 = t(914667);
function n4(e) {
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
            (0, n8.Kz)(t, { height: r > 0 ? r : 48, top: 0, right: a, left: o });
        }, [t]);
    r.useLayoutEffect(() => {
        u();
        let e = d.current,
            n = c.current;
        if ("function" != typeof ResizeObserver || null == e || null == n)
            return () => {
                (0, n8.Kz)(t, { height: 0, top: 0, right: 0, left: 0 });
            };
        let i = new ResizeObserver(() => u());
        return (
            i.observe(e),
            i.observe(n),
            () => {
                (i.disconnect(), (0, n8.Kz)(t, { height: 0, top: 0, right: 0, left: 0 }));
            }
        );
    }, [t, i, u]);
    let h = (0, na.Fg)(o.backgroundColor, o.tone),
        A = "light" === h.theme ? eo.NJ8.LIGHT : "dark" === h.theme ? eo.NJ8.DARK : void 0,
        m = null != h.backgroundColor ? { "--custom-conjure-header-overlay-bg": h.backgroundColor } : void 0;
    return (0, l.jsx)("div", {
        ref: d,
        className: n9.M0,
        children: (0, l.jsx)(x.N, {
            theme: A,
            children: (e) =>
                (0, l.jsx)("div", {
                    ref: c,
                    role: "toolbar",
                    "aria-label": z.intl.string(z.t.BIYAqa),
                    className: a()(n9.ne, e, {
                        [n9.Io]: "pill" === h.surface,
                        [n9.Vx]: "tinted-glass" === h.surface,
                        [n9.JO]: "transparent" === h.surface,
                        [n9.QJ]: "solid" === h.surface,
                    }),
                    style: m,
                    children: (0, l.jsx)(n7, { channel: n, isLurking: s }),
                }),
        }),
    });
}
var n5 = t(966608),
    te = t(91242),
    tn = t(20465),
    tt = t(249288),
    ti = t(251363);
function tl(e, n) {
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
                })((0, ti.ow)(null, e));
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
var tr = t(717519);
function ts(e) {
    let { channelId: n, applicationId: t, surface: i, topOffset: s = 0, onOpenChat: a } = e,
        o = (0, nj.A)(t, i),
        d = o?.id ?? null,
        c = (0, A.bG)([te.A], () => null != d && te.A.isFrameVisible(d), [d]),
        u = (0, A.bG)([tt.A], () => tt.A.getToastsEnabled(n), [n]),
        h = c && u,
        m = (0, p.Rv)(),
        g = tl(d, h),
        f = r.useCallback(
            (e) => {
                (a(), n5.A.jumpToMessage({ channelId: e.channel_id, messageId: e.id, flash: !0 }));
            },
            [a],
        );
    return !h || null == g || m
        ? null
        : (0, nl.createPortal)(
              (0, l.jsx)("div", {
                  className: tr.T,
                  style: { top: g.top + s, left: g.left, width: g.width, height: Math.max(0, g.height / 2 - s) },
                  children: (0, l.jsx)("div", {
                      className: tr.f,
                      children: (0, l.jsx)(tn.A, { channelId: n, onToastClick: f }),
                  }),
              }),
              document.body,
          );
}
var ta = t(144399),
    to = t(771293),
    td = t(513845),
    tc = t(522265),
    tu = t(104299),
    th = t(343030),
    tA = t(150861),
    tm = t(11411),
    tp = t(378859),
    tg = t(206600),
    tf = t(130745),
    tx = t(486020),
    tI = t(728846);
function tE(e) {
    let { applicationId: n, frameId: t, topOffset: i } = e,
        s = tl(t, !0),
        a = (0, p.Rv)(),
        o = r.useCallback(() => (0, td.R2)(n, { refresh: !0 }), [n]);
    return null == s || a
        ? null
        : (0, nl.createPortal)(
              (0, l.jsx)("div", {
                  className: tI.DK,
                  style: { top: s.top + i, left: s.left, width: s.width },
                  children: (0, l.jsx)(ta.x, { onReload: o }),
              }),
              document.body,
          );
}
function tC(e) {
    let { applicationId: n, channel: t, showChatToasts: i, showHeaderOverlay: s, surface: a } = e,
        { frame: o, state: d } = (0, tg.A)({ applicationId: n, surface: a });
    ((0, to.A)(n, a), (0, tf.A)(t.id));
    let c = (0, no.l)(o?.id),
        u = (0, na.n8)(o?.id),
        h = (0, A.bG)([nA.A], () => nA.A.isLurking(t.guild_id), [t.guild_id]),
        m = d === tg.n.Launched ? o.id : null,
        p = d === tg.n.Launched ? o.data.iframeId : null;
    switch (
        (r.useEffect(() => {
            null != m && null != p && (0, n8.y8)(m);
        }, [m, p]),
        d)
    ) {
        case tg.n.Launched: {
            let e = s && null != u && (0, na.nj)(u.mode) ? u : null;
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(tm.A, {
                        frameId: o.id,
                        level: th.A.WithinAppContent,
                        className: tI.Z7,
                        overlay:
                            null != e
                                ? (0, l.jsx)(n4, {
                                      channel: t,
                                      frameId: o.id,
                                      iframeId: o.data.iframeId,
                                      isLurking: h,
                                      config: e,
                                  })
                                : void 0,
                    }),
                    c ? (0, l.jsx)(tE, { applicationId: n, frameId: o.id, topOffset: 48 * (null != e) }) : null,
                    i
                        ? (0, l.jsx)(ts, {
                              channelId: t.id,
                              applicationId: n,
                              surface: a,
                              topOffset: 48 * (null != e),
                              onOpenChat: () => (0, nv.ci)(t.getGuildId(), t.id),
                          })
                        : null,
                ],
            });
        }
        case tg.n.RenderingElsewhere:
            return (0, l.jsx)(tp.A, { className: tI.wk, description: z.intl.string(z.t["2KIDX+"]) });
        case tg.n.NoApplication:
            return (0, l.jsx)(tp.A, { className: tI.wk, description: z.intl.string(z.t.izggZO) });
        case tg.n.DoesNotSupportSurface:
            return (0, l.jsx)(tp.A, { className: tI.wk, description: z.intl.string(z.t["iUWcU/"]) });
        case tg.n.Error:
            return (0, l.jsx)(tp.A, {
                className: tI.wk,
                heading: z.intl.string(z.t.VquUff),
                error: z.intl.string(z.t["Sd9D/R"]),
            });
        case tg.n.AwaitingLaunch:
        case tg.n.Loading:
            return (0, l.jsx)(tp.j, { className: tI.wk });
    }
}
function ty(e) {
    let { applicationId: n, onLaunch: t } = e,
        { data: i } = (0, ns.YY)(n);
    return (0, l.jsx)(tp.A, {
        className: tI.wk,
        icon:
            i?.icon != null
                ? (0, l.jsx)("img", {
                      alt: "",
                      src: tx.Ay.getApplicationIconURL({ id: i.id, icon: i.icon, size: 64 }),
                      className: tI.Z2,
                  })
                : i?.conjureProjectId != null
                  ? (0, l.jsx)(tu.A, {
                        applicationId: i.id,
                        name: i.name,
                        glyphSize: (0, tc.w)(64).glyphSize,
                        className: tI.Z2,
                    })
                  : null,
        heading: i?.name,
        action: (0, l.jsx)(f.$, { text: z.intl.string(z.t.PPYvuv), onClick: t }),
    });
}
function tb(e) {
    let { applicationId: n, channel: t } = e,
        i = r.useMemo(() => ({ type: nr.U.APP_CHANNEL, channelId: t.id, guildId: t.guild_id }), [t.id, t.guild_id]),
        s = (0, h.zy)().state?.appChannelClosed ?? !1,
        { isClosed: a, launch: o } = (0, n1.Ay)({ applicationId: n, surface: i, shouldStartClosed: () => s });
    return a ? (0, l.jsx)(ty, { applicationId: n, onLaunch: o }) : (0, l.jsx)(tC, { ...e, surface: i });
}
function tj(e) {
    let n,
        t,
        i,
        s,
        { channel: a, showHeaderOverlay: o = !1 } = e,
        d = (0, nd.a)(a),
        c = a.application_id ?? d;
    (0, tA.A)(a);
    let u = (0, nb.w$)(a, "AppChannel"),
        h =
            ((n = a.id),
            (t = (0, nv.HP)(n)),
            (i = (0, A.bG)([e1.Ay], () => e1.Ay.hasUnread(n) || e1.Ay.wasUnreadOnSelect(n), [n])),
            (s = r.useRef(!0)),
            r.useEffect(() => {
                s.current = !0;
            }, [n]),
            r.useEffect(() => {
                u &&
                    i &&
                    s.current &&
                    ((s.current = !1), null == nT.Ay.getSidebarState(n) && (0, nv.ci)(a.getGuildId(), n));
            }, [u, i, a, n]),
            r.useEffect(() => {
                function e(e) {
                    e.channelId === n && (s.current = !1);
                }
                return (eq.h.subscribe("MESSAGE_CREATE", e), () => eq.h.unsubscribe("MESSAGE_CREATE", e));
            }, [n]),
            t);
    return null == c
        ? (0, l.jsx)(tp.A, {
              className: tI.wk,
              heading: z.intl.string(z.t.tU5fiM),
              description: z.intl.string(z.t.E94mJf),
          })
        : (0, l.jsx)(tb, { applicationId: c, channel: a, showChatToasts: u && !h, showHeaderOverlay: o });
}
var t_ = t(976860);
function tv(e) {
    let { channel: n } = e;
    return (0, l.jsx)(f.$, {
        onClick: function () {
            let e = n.getGuildId();
            (ei._.dispatch(eo.jej.SEARCH_RESULTS_CLOSE), (0, t_.pX)(eo.BVt.CHANNEL(e, n.id)), (0, nv.ci)(e, n.id));
        },
        variant: "secondary",
        size: "sm",
        text: z.intl.string(z.t.vLgj1J),
    });
}
var tS = t(128376);
let tT = /^\/channels\/[^/]+\/(\d+)\/\d+$/;
var tN = t(568598),
    tR = t(628983),
    tL = t(164617),
    tM = t(582242);
let tO = (0, t(833643).A)({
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
            t.e(422891),
            t.e(182408),
            t.e(958428),
            t.e(592731),
            t.e(763096),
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
            t.e(375441),
            t.e(9991),
            t.e(256001),
            t.e(693832),
            t.e(237834),
            t.e(538887),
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
            t.e(668802),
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
            t.e(288738),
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
            t.e(250478),
            t.e(547801),
            t.e(837687),
            t.e(896137),
            t.e(679211),
            t.e(366651),
            t.e(303730),
            t.e(28561),
            t.e(324622),
            t.e(981237),
            t.e(559669),
            t.e(957506),
            t.e(579245),
            t.e(795093),
            t.e(194667),
            t.e(947502),
            t.e(963584),
            t.e(446800),
            t.e(538513),
            t.e(677420),
            t.e(920481),
            t.e(692484),
            t.e(97210),
            t.e(186212),
            t.e(325047),
            t.e(993610),
            t.e(356821),
            t.e(332875),
            t.e(490010),
            t.e(329004),
            t.e(121570),
            t.e(906723),
            t.e(678050),
            t.e(531741),
            t.e(644816),
            t.e(636652),
            t.e(652212),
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
            t.e(698547),
            t.e(295175),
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
            t.e(411353),
            t.e(169103),
            t.e(901922),
            t.e(603303),
            t.e(902938),
            t.e(702813),
            t.e(241232),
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
            t.e(671367),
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
            t.e(86467),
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
            t.e(533391),
            t.e(774021),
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
            t.e(175644),
            t.e(749736),
            t.e(897073),
            t.e(382840),
            t.e(369501),
            t.e(292270),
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
            t.e(154791),
            t.e(10622),
            t.e(231140),
            t.e(911802),
            t.e(955861),
            t.e(660833),
            t.e(159617),
            t.e(700811),
            t.e(924530),
            t.e(283166),
            t.e(940199),
            t.e(697116),
            t.e(226968),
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
            t.e(830224),
            t.e(671250),
            t.e(848671),
            t.e(100284),
            t.e(150656),
            t.e(79171),
            t.e(449197),
            t.e(107970),
            t.e(240195),
            t.e(139809),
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
            t.e(906079),
            t.e(802304),
            t.e(5877),
            t.e(809145),
            t.e(157317),
            t.e(300674),
            t.e(878741),
            t.e(885977),
            t.e(791679),
            t.e(245553),
            t.e(855151),
            t.e(483432),
            t.e(836166),
            t.e(25159),
            t.e(172413),
            t.e(347754),
        ]).then(t.bind(t, 610683)),
    webpackId: 610683,
    name: "CapGuildThreadButton",
});
function tP(e) {
    let { channel: n } = e;
    return n.isThread() ? (0, l.jsx)(tO, { channel: n }) : null;
}
var tD = t(906137),
    tk = t(355622),
    tw = t(689874),
    tG = t(70688),
    tU = t(499466);
function tF(e) {
    let { channel: n } = e,
        t = (0, A.bG)([te.A], () => te.A.getFramesForChannel(n.id).find((e) => (0, n2.x1)(e)), [n.id]),
        i = (0, ns.YY)(t?.applicationId).data,
        r = (0, tU.m0)({ guildId: n.guild_id, location: "ConjureHostedAppCloseButton" });
    if (null == t || i?.conjureProjectId == null || !r) return null;
    let s = z.intl.string(ng.default["/TlGcK"]);
    return (0, l.jsx)(nE.Ay.Icon, {
        icon: tG.DoorExitIcon,
        tooltip: s,
        "aria-label": s,
        onClick: () => (0, nX.A)(t.id),
    });
}
var tH = t(828488),
    tB = t(268218),
    tV = t(726249),
    tW = t(334738),
    tY = t(208882),
    tz = t(938764),
    tX = t(519480),
    tq = t(352123),
    tK = t(302125),
    t$ = t(130696);
let tQ = function (e) {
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
        className: t$.h2,
        children: [
            (0, l.jsx)("img", { className: t$.hd, alt: "", src: t(668778) }),
            (0, l.jsx)(R.D, {
                className: t$._U,
                variant: "heading-xl/semibold",
                children: z.intl.format(z.t.vyvrpC, { guildName: n.name }),
            }),
            (0, l.jsx)(_.E, { variant: "body-md/normal", className: t$.YI, children: z.intl.string(z.t.WypE0i) }),
            null != i
                ? (0, l.jsx)(tK.E, {
                      className: t$.c5,
                      iconUrl: t(928202),
                      header: z.intl.string(z.t.hyK15i),
                      completed: !1,
                      onClick: i,
                  })
                : null,
            (0, l.jsx)(tK.E, {
                className: t$.c5,
                iconUrl: t(799258),
                header: z.intl.string(z.t.L4bwJ9),
                completed: !1,
                onClick: s,
            }),
        ],
    });
};
var tZ = t(683438),
    tJ = t(516521),
    t0 = t(761508),
    t1 = t(765671),
    t2 = t(23815),
    t3 = t(939249),
    t6 = t(22231),
    t7 = t(778858),
    t8 = t(573435),
    t9 = t(101555),
    t4 = t(682163),
    t5 = t(714991),
    ie = t(776231),
    it = t(345942),
    ii = t(71393),
    il = t(537975),
    ir = t(682557),
    is = t(524058);
let ia = r.memo(function (e) {
    let { onClick: n } = e;
    return (0, l.jsxs)(t3.D, {
        onClick: n,
        className: is.Eo,
        children: [
            (0, l.jsx)("img", { alt: "", src: "/assets/0b31557cff3db10f.svg" }),
            (0, l.jsx)(_.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                className: is.Kk,
                children: z.intl.string(z.t.H9jxS1),
            }),
        ],
    });
});
function io(e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        o = r.useRef(null),
        { canEdit: d } = (0, tq.A)(n);
    return (0, l.jsx)("div", {
        className: a()(is.fc, { [is.QX]: i }),
        children: (0, l.jsxs)(t9.Ay, {
            children: [
                d
                    ? (0, l.jsx)(eS.m, {
                          text: z.intl.string(z.t.XnuOvN),
                          children: (0, l.jsx)(t9.$n, {
                              onClick: () => {
                                  (0, p.mM)(async () => {
                                      let { default: e } = await Promise.all([t.e(533651), t.e(988869)]).then(
                                          t.bind(t, 201700),
                                      );
                                      return (t) => (0, l.jsx)(e, { ...t, entry: n });
                                  });
                              },
                              "aria-label": z.intl.string(z.t.XnuOvN),
                              children: (0, l.jsx)(t6.PencilIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: is.IQ,
                              }),
                          }),
                      })
                    : null,
                (0, l.jsx)(ir.A, {
                    targetElementRef: o,
                    onRequestOpen: () => s(!0),
                    onRequestClose: () => s(!1),
                    entry: n,
                    hideEditButton: !0,
                    children: (e) => {
                        let { onClick: n, ...t } = e;
                        return (0, l.jsx)(eS.m, {
                            text: z.intl.string(z.t["UKOtz+"]),
                            children: (0, l.jsx)(t9.$n, {
                                ...t,
                                onClick: (e) => {
                                    n(e);
                                },
                                ref: o,
                                "aria-label": z.intl.string(z.t["UKOtz+"]),
                                children: (0, l.jsx)(nV.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: is.IQ,
                                }),
                            }),
                        });
                    },
                }),
            ],
        }),
    });
}
let id = r.memo(function (e) {
    let { entry: n } = e,
        [i, s] = r.useState(!1),
        a = null != (0, A.bG)([ii.A], () => ii.A.getGuild(n.guildId)),
        o = tx.Ay.getGuildSplashURL({ id: n.guildId, splash: n.splash, size: 300 * (0, ie.mZ)() }),
        d = tx.Ay.getGuildIconURL({ id: n.guildId, icon: n.icon, size: 40 }) ?? void 0,
        c = z.intl.string(z.t.VJlc0S);
    return (
        a && (c = z.intl.string(z.t.cqWE2Z)),
        (0, l.jsxs)("div", {
            className: is.Nr,
            onContextMenu: function (e) {
                (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.resolve().then(t.bind(t, 283354));
                    return (t) => (0, l.jsx)(e, { ...t, entry: n });
                });
            },
            children: [
                (0, l.jsxs)("div", {
                    className: is.MY,
                    children: [
                        (0, l.jsx)("div", {
                            className: is.Yi,
                            children: null != o && (0, l.jsx)("img", { src: o, alt: "", className: is.j0 }),
                        }),
                        (0, l.jsx)("div", {
                            className: is.$f,
                            children: (0, l.jsx)(t8.Ay, {
                                mask: t8.Ay.Masks.SQUIRCLE,
                                width: 48,
                                height: 48,
                                children: (0, l.jsx)("div", {
                                    className: is.SA,
                                    children: (0, l.jsx)(t4.Ay, {
                                        className: is.rZ,
                                        iconSrc: d,
                                        guild: (0, il.xi)(n),
                                        size: t4.Ay.Sizes.MEDIUM,
                                        active: !0,
                                    }),
                                }),
                            }),
                        }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: is.OA,
                    children: [
                        (0, l.jsxs)("div", {
                            className: is.DD,
                            children: [
                                (0, l.jsx)(t5.A, { className: is.n2, guild: n }),
                                (0, l.jsx)(_.E, {
                                    className: is.J5,
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                        (0, l.jsx)(_.E, {
                            className: is.h_,
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: n.description,
                        }),
                        (0, l.jsxs)("div", {
                            className: is.Fj,
                            children: [
                                null != n.approximatePresenceCount &&
                                    (0, l.jsxs)("div", {
                                        className: is.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: is.JX }),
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
                                        className: is.Kl,
                                        children: [
                                            (0, l.jsx)("div", { className: is.Li }),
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
                            className: is.PD,
                            children: (0, l.jsx)(f.$, {
                                loading: i,
                                variant: a ? "secondary" : "active",
                                onClick: async function () {
                                    s(!0);
                                    try {
                                        a
                                            ? (0, it.u)(n.guildId)
                                            : await t7.A.joinGuild(n.guildId, { source: eo.Q4z.DIRECTORY_ENTRY });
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
                (0, l.jsx)(io, { entry: n }),
            ],
        })
    );
});
var ic = t(946116),
    iu = t(844086),
    ih = t(770679);
function iA(e) {
    let { searchQuery: n, setSearchQuery: t, handleClearSearch: i, handleSearchKeyPress: r } = e,
        { ref: s, width: o } = (0, t1.Ay)();
    return (0, l.jsxs)("div", {
        ref: s,
        className: ih.wx,
        children: [
            (0, l.jsx)("div", { className: ih.y2, children: (0, l.jsx)(t2.A, {}) }),
            (0, l.jsx)("div", {
                className: ih.AZ,
                children: (0, l.jsxs)("div", {
                    className: a()(ih.VW, { [ih.eO]: null != o && o <= 800 }),
                    children: [
                        (0, l.jsx)(R.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: z.intl.string(z.t.IT7qoC),
                        }),
                        (0, l.jsx)(_.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            className: ih.R_,
                            children: z.intl.string(z.t["5PoYts"]),
                        }),
                        (0, l.jsx)("div", {
                            className: ih.MT,
                            children: (0, l.jsx)(tZ.I, {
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
let im = function (e) {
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
        className: iu.$$,
        children: (0, l.jsxs)(tJ.Gt, {
            className: iu.XG,
            children: [
                (0, l.jsx)(iA, { searchQuery: s, setSearchQuery: a, handleClearSearch: o, handleSearchKeyPress: d }),
                (0, l.jsx)(tJ.Ch, {
                    orientation: "horizontal",
                    children: (0, l.jsxs)(t0.V, {
                        className: ih.$H,
                        type: "top",
                        look: "brand",
                        selectedItem: c,
                        onItemSelect: function (e) {
                            u(e);
                        },
                        children: [
                            (0, l.jsx)(
                                t0.V.Item,
                                { className: ih.YU, id: ic.mU.ALL, children: `${z.intl.string(z.t.hEAa2a)} (${A})` },
                                ic.mU.ALL,
                            ),
                            (0, ic.g2)(n.id).map((e) => {
                                let { value: n, label: t } = e;
                                return (0, l.jsx)(
                                    t0.V.Item,
                                    { className: ih.YU, id: n, children: `${t} ${null != h[n] ? `(${h[n]})` : ""}` },
                                    n,
                                );
                            }),
                        ],
                    }),
                }),
                m && null == t
                    ? (0, l.jsx)(g.y, { className: iu.u1 })
                    : t?.map((e, n) =>
                          (0, l.jsxs)(
                              r.Fragment,
                              {
                                  children: [
                                      void 0 !== e.header
                                          ? (0, l.jsx)(_.E, {
                                                variant: "body-md/semibold",
                                                className: ih.bV,
                                                children: e.header,
                                            })
                                          : null,
                                      (0, l.jsxs)("div", {
                                          className: iu.vY,
                                          children: [
                                              e.entries.map((e) => (0, l.jsx)(id, { entry: e }, e.guildId)),
                                              e.appendEndCard && null != i ? (0, l.jsx)(ia, { onClick: i }) : null,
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
var ip = t(370876),
    ig = t(28863),
    ix = t(95362),
    iI = t(792831),
    iE = t(211862);
let iC = function (e) {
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
    if (c) n = (0, l.jsx)("div", { className: iu.$$, children: (0, l.jsx)(g.y, { className: iu.u1 }) });
    else if (0 === d.length) {
        let e =
            null != o
                ? z.intl.format(z.t.qWFupn, {
                      addServerHook: function (e, n) {
                          return (0, l.jsx)(ig.Anchor, { onClick: o, children: e }, n);
                      },
                  })
                : z.intl.string(z.t.vYyEnv);
        n = (0, l.jsxs)("div", {
            className: iE.Je,
            children: [
                (0, l.jsx)(R.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: z.intl.string(z.t["6HXiuE"]),
                }),
                (0, l.jsx)(_.E, { variant: "body-md/normal", color: "text-default", className: iE.av, children: e }),
            ],
        });
    } else n = (0, l.jsx)("div", { className: iu.vY, children: d.map((e) => (0, l.jsx)(id, { entry: e }, e.guildId)) });
    return (0, l.jsx)("div", {
        className: iu.$$,
        children: (0, l.jsxs)(ix.Ar, {
            className: iu.XG,
            children: [
                (0, l.jsxs)("div", {
                    className: iE.wL,
                    children: [
                        (0, l.jsxs)("div", {
                            className: iE.Dr,
                            children: [
                                (0, l.jsx)(t3.D, {
                                    onClick: s,
                                    className: iE.UE,
                                    children: (0, l.jsx)(iI.A, { direction: iI.A.Directions.LEFT }),
                                }),
                                (0, l.jsx)(R.D, {
                                    variant: "heading-xl/semibold",
                                    className: iE.s7,
                                    children: z.intl.format(z.t.UkOHRd, { numResults: d.length, query: r }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(tZ.I, {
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
var iy = t(650583);
let ib = function (e) {
    let { channel: n, guild: i } = e,
        {
            currentCategoryId: s,
            directoryEntries: a,
            categoryCounts: o,
            allEntriesCount: d,
            isLoading: c,
        } = (0, A.cf)([tX.A], () => {
            let e = tX.A.getCurrentCategoryId(n.id),
                t = tX.A.getDirectoryEntries(n.id, e === ic.mU.ALL ? null : e),
                i = tX.A.getDirectoryCategoryCounts(n.id);
            return {
                currentCategoryId: e,
                directoryEntries: t,
                categoryCounts: i,
                allEntriesCount: tX.A.getDirectoryAllEntriesCount(n.id),
                isLoading: tX.A.isFetching(),
            };
        });
    r.useEffect(
        () => () => {
            let e = e1.Ay.lastMessageId(n.id);
            null != e &&
                (0, tW.I_)(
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
                          if (n !== ic.mU.ALL) return [{ entries: (0, ip._t)(e), appendEndCard: !0 }];
                          let t = [],
                              i = (0, ip.A3)(e),
                              l = new Set(i.map((e) => e.guildId));
                          i.length > 0 && t.push({ header: z.intl.string(z.t.CbaapP), entries: i, appendEndCard: !1 });
                          let r = e.filter((e) => !l.has(e.guildId));
                          return (
                              (r = (0, ip.DN)(r)).length > 0 &&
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
        } = (0, A.cf)([tz.A], () => {
            let { mostRecentQuery: e, fetching: t } = tz.A.getSearchState(n.id);
            return { mostRecentQuery: e, searchFetching: t, searchResults: tz.A.getSearchResults(n.id, e) };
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
            (tY.Yc(n.id), tY.YS(n.id), I(e));
        }, [n.id]),
        r.useEffect(() => {
            et.default.track(eo.HAw.GUILD_DIRECTORY_CHANNEL_VIEWED, {
                directory_channel_id: n.id,
                directory_guild_id: i.id,
                primary_category_id: s,
            });
        }, [n.id, i.id, s]));
    let b = (0, tq.b)(n),
        j = r.useMemo(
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
                                      currentCategoryId: s === ic.mU.ALL ? null : s,
                                  });
                          });
                      }
                    : void 0,
            [b, i.name, i.id, n.id, s],
        );
    function _(e) {
        0 !== x.trim().length &&
            e.key === iy.dh.ENTER &&
            (tY.Se(n.id, x),
            et.default.track(eo.HAw.GUILD_DIRECTORY_SEARCH, { directory_channel_id: n.id, directory_guild_id: i.id }));
    }
    function v() {
        (I(""), tY.BA(n.id));
    }
    return E
        ? (0, l.jsx)(iC, {
              searchQuery: x,
              setSearchQuery: I,
              mostRecentQuery: h,
              handleSearchKeyPress: _,
              handleClearSearch: v,
              handleCreateOrAddGuild: j,
              searchResults: f,
              searchFetching: m,
          })
        : null == u && null == s
          ? (0, l.jsx)("div", { className: iu.$$, children: (0, l.jsx)(g.y, { className: iu.u1 }) })
          : u?.length === 0 && null == s
            ? (0, l.jsx)("div", { className: iu.$$, children: (0, l.jsx)(tQ, { guild: i, onAddGuild: j }) })
            : (0, l.jsx)(im, {
                  channel: n,
                  searchQuery: x,
                  setSearchQuery: I,
                  handleSearchKeyPress: _,
                  handleClearSearch: v,
                  handleCreateOrAddGuild: j,
                  currentCategoryId: s,
                  handleSelectCategory: function (e) {
                      tY.uU(n.id, e);
                  },
                  directoryEntries: u,
                  categoryCounts: o,
                  allEntriesCount: d,
                  isLoading: c,
              });
};
var ij = t(826673),
    i_ = t(93055),
    iv = t(47167),
    iS = t(5206),
    iT = t(353428),
    iN = t(288254),
    iR = t(873614),
    iL = t(732787),
    iM = t.n(iL),
    iO = t(163126),
    iP = t(182061),
    iD = t(886393),
    ik = t(307623),
    iw = t(660273),
    iG = t(804006),
    iU = t(707792),
    iF = t(41402),
    iH = t(271456),
    iB = t(200273),
    iV = t(565846),
    iW = t(57907),
    iY = t(375500),
    iz = t(707653),
    iX = t(50268),
    iq = t(378570),
    iK = t(431725),
    i$ = t(713608),
    iQ = t(473503),
    iZ = t(474196),
    iJ = t(267102),
    i0 = t(474397),
    i1 = t(486974),
    i2 = t(177451);
function i3(e) {
    let { channel: n } = e,
        t = r.useContext(et.Ig),
        i = (0, iJ.aL)(),
        s = z.intl.string(i2.default["Beo/7v"]),
        { firstMessage: a } = (0, iQ.OA)(n),
        o = a?.messageSnapshots?.[0],
        d = o?.moderatorReport?.reported_user_id;
    return n.isModeratorReportChannel() && null != d
        ? (0, l.jsx)(nE.Ay.Icon, {
              onClick: function () {
                  null != d &&
                      ((0, iq.iN)(n.id),
                      (0, i0.A)(),
                      (0, iZ.z)(n.guild_id, d, n.id, {
                          modViewPanel: i1.g.INFO,
                          sourceLocation: location ?? t.location,
                      }),
                      i.dispatch(eo.jej.POPOUT_CLOSE));
              },
              tooltip: s,
              icon: i$.ModerationIcon,
              "aria-label": s,
          })
        : null;
}
var i6 = t(780338),
    i7 = t(782603),
    i8 = t(607508),
    i9 = t(914703),
    i4 = t(37411);
function i5(e) {
    let { channel: n } = e,
        t = (0, i8.X)(n),
        [i, s] = r.useState(!1),
        a = r.useRef(null),
        o = (0, A.bG)([nA.A], () => null != n.guild_id && nA.A.isLurking(n.guild_id));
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
    return (0, l.jsx)(nU.Y, {
        targetElementRef: a,
        shouldShow: i,
        animation: nU.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => s(!1),
        renderPopout: (e) =>
            (0, l.jsx)(i9.A, { ...e, channel: n, navId: "thread-context", label: z.intl.string(z.t["1NBjqb"]) }),
        children: (e, n) => {
            let { isShown: i } = n;
            return (0, l.jsx)(nE.Ay.Icon, {
                ...e,
                ref: a,
                onClick: () => s((e) => !e),
                tooltip: i ? null : d,
                icon: t === i4.CP.NO_MESSAGES ? i6.BellSlashIcon : i7.BellIcon,
                "aria-label": d,
                selected: i,
            });
        },
    });
}
var le = t(747926);
function ln(e) {
    let { channel: n } = e,
        [t, i] = r.useState(!1),
        s = r.useRef(null);
    function a() {
        i((e) => !e);
    }
    let o = z.intl.string(z.t["UKOtz+"]);
    return (0, l.jsx)(nU.Y, {
        targetElementRef: s,
        shouldShow: t,
        animation: nU.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => i(!1),
        renderPopout: function (e) {
            return (0, l.jsx)(lt, { ...e, channel: n });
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
function lt(e) {
    let { channel: n, closePopout: t, onSelect: i } = e,
        r = (0, iw.A)(n, "Sidebar Overflow"),
        s = (0, iG.A)(n, "Sidebar Overflow"),
        a = (0, iF.A)(n),
        o = (0, iW.A)(n),
        d = (0, iY.A)(n),
        c = (0, iP.A)(n),
        u = (0, iU.A)(n),
        h = (0, iV.A)(n.id),
        A = (0, iB.A)(n),
        m = (0, ik.A)(n),
        p = (0, iD.A)(n),
        g = (0, iX.A)({ id: n.id, label: z.intl.string(z.t.DQ797g) }),
        f = (0, iz.A)(n),
        x = (0, iH.A)(n),
        I = (0, iO.$)(1e3);
    function E() {
        (0, iq.iN)(n.id);
    }
    function C(e) {
        let t = iM()(() => {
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
            (0, l.jsxs)(nL.rX, {
                children: [r, (0, l.jsx)(nL.Dr, { id: "open", label: z.intl.string(z.t.IxVmZi), action: E })],
            }),
            (0, l.jsxs)(nL.rX, { children: [o, d] }),
            (0, l.jsxs)(nL.rX, { children: [A, a, h, x] }),
            (0, l.jsxs)(nL.rX, {
                children: [
                    (0, l.jsx)(nL.Dr, {
                        id: "search",
                        label: z.intl.string(z.t["5h0QOP"]),
                        icon: nO.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: nO.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.FOCUS_SEARCH, { prefillCurrentChannel: !1 });
                            }),
                                E());
                        },
                    }),
                    (0, l.jsx)(nL.Dr, {
                        id: "pins",
                        label: z.intl.string(z.t["2BSH7n"]),
                        icon: nO.WindowLaunchIcon,
                        trailingIndicator: { type: "icon", icon: nO.WindowLaunchIcon },
                        action: function () {
                            (C(() => {
                                ei._.dispatch(eo.jej.TOGGLE_CHANNEL_PINS);
                            }),
                                E());
                        },
                    }),
                ],
            }),
            (0, l.jsxs)(nL.rX, { children: [f, c, u, m] }),
            (0, l.jsx)(nL.rX, { children: s }),
            (0, l.jsxs)(nL.rX, { children: [p, g] }),
        ],
    });
}
function li(e) {
    let { channel: n, baseChannelId: t } = e,
        i = (0, l.jsx)(nE.Ay.Icon, {
            icon: nc.XSmallIcon,
            tooltip: z.intl.string(z.t.cpT0Cq),
            onClick: () => (0, le.xu)((0, iK.j0)(n), t ?? n.parent_id),
        });
    return n.isMediaThread()
        ? i
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  n.isForumPost() ? null : (0, l.jsx)(i5, { channel: n }),
                  n.isModeratorReportChannel() ? (0, l.jsx)(i3, { channel: n }) : null,
                  (0, l.jsx)(ln, { channel: n }),
                  i,
              ],
          });
}
var ll = t(31717),
    lr = t(853742),
    ls = t(85190);
function la(e) {
    let { channelId: n } = e,
        i = (0, A.bG)([ew.A], () => ew.A.getChannel(n)),
        s = (0, A.bG)([ew.A], () => ew.A.getChannel(i?.parent_id)),
        a = (0, A.bG)([ii.A], () => ii.A.getGuild(i?.getGuildId())),
        o = (0, iv.Ay)(i),
        d = (0, iN.Uf)(i),
        c = r.useRef(!1);
    if (
        (r.useEffect(() => {
            null == i || c.current || ((c.current = !0), (0, lr.rH)(i));
        }, [i]),
        null == i || null == a)
    )
        return null;
    if (null != d) return (0, l.jsx)(iR.A, { guild: a, channelId: d });
    let u = (0, l.jsx)(li, { channel: i });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: i, draftType: ll.C.ChannelMessage }),
            (0, l.jsx)(nE.Ay, {
                toolbar: u,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, iT.zF)({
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
                                t.e(231140),
                                t.e(771150),
                                t.e(420105),
                            ]).then(t.bind(t, 949488));
                            return (n) => (0, l.jsx)(e, { ...n, channel: i });
                        });
                    },
                    handleClick: function () {
                        null != i && (0, t_.uh)(i.guild_id, i.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: ls.T,
                children: (0, l.jsx)(iS.A, { channel: i, guild: a, chatInputType: tk.oU.SIDEBAR }, n),
            }),
        ],
    });
}
var lo = t(925166),
    ld = t(76268),
    lc = t(605117),
    lu = t(857253),
    lh = t(872363);
let lA = function (e, n) {
    eq.h.dispatch({ type: "GUILD_PROMPT_VIEWED", prompt: e, guildId: n });
};
var lm = t(561446),
    lp = t(300233),
    lg = t(499211),
    lf = t(727419),
    lx = t(529942),
    lI = t(739455),
    lE = t(709017);
function lC(e) {
    let { guildId: n } = e;
    return (0, l.jsx)("div", {
        className: lE.t7,
        children: (0, l.jsxs)("div", {
            className: lE.Zj,
            children: [
                (0, l.jsx)("img", { src: "/assets/ca761ca633a6781b.svg", alt: "" }),
                (0, l.jsxs)("div", {
                    className: lE.xw,
                    children: [
                        (0, l.jsx)(R.D, { variant: "heading-xl/semibold", children: z.intl.string(z.t["8gJGPs"]) }),
                        (0, l.jsx)(_.E, {
                            variant: "body-sm/normal",
                            className: lE.G3,
                            children: z.intl.string(z.t.GpOWIi),
                        }),
                        (0, l.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: lE.__invalid_button,
                            children: (0, l.jsx)(f.$, {
                                variant: "primary",
                                text: z.intl.string(z.t["I/XhUn"]),
                                onClick: function () {
                                    ((0, lx.rf)(n),
                                        lf.A.open(n, eo.BEX.ROLE_SUBSCRIPTIONS, void 0, eo.nd0.ROLE_SUBSCRIPTION_TIERS),
                                        (0, lI.Fx)(n));
                                },
                            }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
var ly = t(599941),
    lb = t(29385),
    lj = t(950344),
    l_ = t(316369),
    lv = t(31637),
    lS = t(325348);
function lT(e) {
    let { guildId: n, channelId: t } = e,
        i = (0, lb.e)({ guildId: n, channelId: t }),
        s = (0, ly.uk)(n),
        a = (0, ly.Tq)(n),
        o = (0, A.bG)([ii.A], () => ii.A.getGuild(n), [n]),
        d = o?.name,
        c = (0, A.bG)([ew.A], () => ew.A.getChannel(t)),
        u = (0, iv.Ay)(c),
        h = r.useMemo(() => {
            let e = {};
            for (let n of s) for (let t of n.subscription_listings_ids) e[t] = n.id;
            return e;
        }, [s]);
    return ((0, lj.A)({
        guildId: n,
        location: eo.ThZ.ROLE_SUBSCRIPTION_GATED_CHANNEL,
        relevantSubscriptionListingIds: i.map((e) => e.id),
    }),
    null == o)
        ? (0, l.jsx)("div", {
              className: lS.__invalid_spinnerContainer,
              children: (0, l.jsx)(g.y, { className: lS.__invalid_spinner }),
          })
        : (0, l.jsxs)(ix.Ar, {
              className: lS.$$,
              children: [
                  (0, l.jsx)(R.D, {
                      variant: "heading-xl/semibold",
                      className: lS.DX,
                      children: z.intl.format(z.t.xHMpym, { serverName: d, channelName: u }),
                  }),
                  (0, l.jsx)(_.E, {
                      className: lS.Lv,
                      variant: "body-md/normal",
                      color: "text-default",
                      children: a?.description,
                  }),
                  (0, l.jsx)(l_.A, {
                      children: i
                          .filter((e) => null != h[e.id])
                          .map((e) =>
                              (0, l.jsx)(
                                  lv.A,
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
var lN = t(256331),
    lR = t(856896);
function lL() {
    let e = (0, A.bG)([lN.A], () => lN.A.isHighlightingEnabled()),
        n = e ? "Hide Highlights" : "Highlight Conversations";
    return (0, l.jsx)(nE.In, {
        onClick: lR.Eg,
        tooltip: n,
        icon: n_.ChatIcon,
        iconSize: 20,
        "aria-label": n,
        role: "switch",
        "aria-checked": e,
        selected: e,
    });
}
function lM(e) {
    let { channelId: n } = e,
        t = (0, A.bG)([nT.Ay], () => nT.Ay.getSection(n)),
        i = (0, A.bG)([nZ.A], () => nZ.A.getGuildId()),
        r = t === eo.YvQ.MEMBERS;
    return (0, l.jsx)(nE.In, {
        tooltip: r ? z.intl.string(z.t.Axvx8c) : z.intl.string(z.t.gxChDx),
        icon: N.GroupIcon,
        onClick: function () {
            (eR.Ay.trackWithMetadata(eo.HAw.MEMBER_LIST_TOGGLED, { channel_id: n, guild_id: i, member_list_open: !r }),
                E.A.toggleMembersSection());
        },
        selected: r,
    });
}
var lO = t(187360),
    lP = t(287074),
    lD = t(306788),
    lk = t(863922),
    lw = t(391820),
    lG = t(521732);
function lU(e) {
    let { channel: n } = e,
        t = (0, nt.ni)(n),
        i = (0, A.bG)([lw.A], () => lw.A.shouldShowTopicsBar());
    return (0, l.jsx)(nE.Ay.Icon, {
        icon: lD.TopicsIcon,
        onClick: function () {
            (et.default.track(eo.HAw.SUMMARIES_SIDEBAR_TOGGLED, {
                summaries_sidebar_open: !i,
                source: lG.er.TOOLBAR_BUTTON,
                guild_id: n.guild_id,
                channel_id: n.id,
                channel_type: n.type,
            }),
                (0, lk.Oz)());
        },
        tooltip: i ? z.intl.string(z.t.nGs3kO) : z.intl.string(z.t.bIm2sF),
        selected: i,
        "aria-expanded": i,
        disabled: t,
    });
}
var lF = t(947094),
    lH = t(919577),
    lB = t(207777),
    lV = t(422844),
    lW = t(435470),
    lY = t(892110),
    lz = t(45494);
function lX(e) {
    let { channel: n } = e,
        t = (0, lW.S4)(n),
        i = (0, A.bG)([lF.A], () => lF.A.hasHidden(n.id)),
        r = (0, lY.l)(n.id),
        { sortOrder: s, tagFilter: a, tagSetting: o } = (0, lV.R)(n.id),
        d = (0, A.bG)(
            [lB.A, lz.A],
            () => !!(lB.A.getThreadIds(n.id, s, a, o).length > 0) || !!(lz.A.getThreads(n.id, s, a, o).length > 0),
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
            return lH.A.hideAdminOnboarding(n.id, !i);
        },
        selected: !i,
    });
}
var lq = t(290136),
    lK = t(975571),
    l$ = t(307687);
function lQ() {
    let e = z.intl.string(l$.default.pdipXI);
    return (0, l.jsx)(nE.In, {
        tooltip: e,
        icon: lq.CircleQuestionIcon,
        onClick: function () {
            window.open(lK.A.getArticleURL(eo.MVz.LFG_CHANNELS), "_blank");
        },
    });
}
var lZ = t(742589),
    lJ = t(43105),
    l0 = t(428689),
    l1 = t(978940),
    l2 = t(387755),
    l3 = t(597798),
    l6 = t(641703),
    l7 = t(384059),
    l8 = t(379848),
    l9 = t(753727),
    l4 = t(625075),
    l5 = t(222692),
    re = t(442353),
    rn = t(470710),
    rt = t(186111),
    ri = t(24898),
    rl = t(994500),
    rr = t(977997),
    rs = t(487887),
    ra = t(49999),
    ro = t(731854);
class rd extends r.PureComponent {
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
                : ri.Ay.supports(ro.O5.VIDEO)
                  ? r
                      ? ((c = z.intl.string(z.t.PHzjvX)), (u = !0))
                      : t && a === eo._Of.VIDEO
                        ? ((e = this.handleJoinVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.W68MhH)))
                        : ((e = this.handleStartVideoCall),
                          (c = d ? z.intl.string(z.t.S0W8Z5) : z.intl.string(z.t.oCqlGG)))
                  : l4.k.getConfig({ location: "PrivateChannelCallButton" }).videoEnabled
                    ? ((u = !0), (e = this.handleBrowserNotSupported), (c = z.intl.string(z.t.UVpg3U)))
                    : ((u = !0), (c = z.intl.string(z.t.UoW002))),
            (0, l.jsx)(nE.Ay.Icon, { icon: l0.VideoIcon, onClick: e, disabled: u || i, tooltip: c })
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
            icon: l1.PhoneCallIcon,
            onClick: this.handleVoiceClick,
            disabled: c,
            tooltip: e,
        });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                u,
                (0, l.jsx)(l8.Ay, {
                    contentTypes: a,
                    children: (e) => {
                        let { visibleContent: n, markAsDismissed: t } = e;
                        return n === m.M.ACTIVITY_GDM_CALL_TOOLTIP
                            ? (0, l.jsx)(lJ.A, {
                                  targetElementRef: this.iconRef,
                                  title: z.intl.string(z.t.HOPqzR),
                                  body: z.intl.format(z.t.xAW71b, { helpdeskUrl: rs.DY }),
                                  position: "bottom",
                                  align: "center",
                                  caretConfig: { align: "center" },
                                  onRequestClose: () => t(ra.i.USER_DISMISS),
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
                (0, l7.lO)(O.A.CHANNEL_HEADER, n ? l7.OP.START_VIDEO_CALL : l7.OP.START_CALL, t.id),
                l2.A.call(t.id, n, !i && !t.isManaged() && !e?.shiftKey, r)
            );
        }
        n ? (0, re.A)(s, l) : s();
    };
    handleJoinCall = (e) => {
        ((0, l7.lO)(O.A.CHANNEL_HEADER, e ? l7.OP.JOIN_VIDEO_CALL : l7.OP.JOIN_CALL, this.props.channel.id),
            l3.default.selectVoiceChannel(this.props.channel.id, e));
    };
    handleVoiceClick = (e) => {
        let { callUnavailable: n, callActive: t, dismissibleContentTypes: i } = this.props;
        if (
            (i.includes(m.M.ACTIVITY_GDM_CALL_TOOLTIP) &&
                (0, ij.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: ra.i.AUTO }),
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
        (0, re.A)(n, e);
    };
    handleBrowserNotSupported = () => {
        (0, l5.A)();
    };
}
function rc(e) {
    let { channel: n } = e,
        t = (0, l9.A)(),
        i = (0, A.bG)([tR.A], () => tR.A.getMode(n.id)),
        r = (0, A.bG)([rr.A], () => rr.A.isInChannel(n.id)),
        s = (0, A.bG)([M.Ay], () => M.Ay.useReducedMotion),
        { callActive: a, callUnavailable: o } = (0, A.cf)([rn.A], () => ({
            callActive: rn.A.isCallActive(n.id),
            callUnavailable: rn.A.isCallUnavailable(n.id),
        })),
        d = n.getRecipientId(),
        { notFriend: c, isBlocked: u } = (0, A.cf)([rl.A], () => ({
            notFriend: n.type === eo.rbe.DM && null != d && !rl.A.isFriend(d),
            isBlocked: n.type === eo.rbe.DM && null != d && rl.A.isBlocked(d),
        })),
        h = (0, A.bG)([ee.default], () => ee.default.getUser(d)),
        p = (0, iJ.Us)(),
        g = [],
        f = (0, l6.A)(n.id),
        x = (0, A.bG)([rt.A], () => rt.A.hasLayers());
    return (f && !x && g.push(m.M.ACTIVITY_GDM_CALL_TOOLTIP), t || h?.bot)
        ? null
        : (0, l.jsx)(rd, {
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
var ru = t(142920),
    rh = t(765178),
    rA = t(231483),
    rm = t(544231),
    rp = t(338510),
    rg = t(151119),
    rf = t(278941),
    rx = t(665909),
    rI = t(327337);
let rE = r.memo(function (e) {
    let { channel: n } = e,
        i = (0, rp.u)(n.id),
        s = (0, rg.S)(n.id),
        a = (0, rf.e)(n.id),
        o = (0, p.Rv)(),
        d = (0, A.bG)([rt.A], () => rt.A.hasLayers()),
        c = r.useCallback(
            () => (s ? z.intl.string(z.t["16QyDv"]) : null != a ? z.intl.string(z.t.kCN9i0) : null),
            [s, a],
        ),
        u = r.useMemo(() => (s || null != a) && !o && !d, [s, a, o, d]),
        [h, m] = r.useState(c());
    (r.useEffect(() => {
        (null != a &&
            null != i &&
            (rh.O.announce(z.intl.string(z.t.acsXuG)),
            setTimeout(() => {
                (0, rm.xi)(n.id, [a.id]);
            }, 5e3),
            (0, rx.QF)({
                channelId: n.id,
                senderId: n.getRecipientId(),
                warningId: a.id,
                warningType: a.type,
                isNudgeWarning: null != a,
                viewName: rx.gN.SAFETY_TOOLS_NUDGE_TOOLTIP,
            })),
            s &&
                (rh.O.announce(z.intl.string(z.t["1dxCqG"])),
                setTimeout(() => {
                    (0, rm.bg)(n.id);
                }, 5e3)));
    }, [n, a, i, s]),
        (0, H.Ay)(() => {
            null != i &&
                (0, rx.QF)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    isNudgeWarning: null != a,
                    viewName: rx.gN.SAFETY_TOOLS_BUTTON,
                });
        }),
        r.useEffect(() => {
            let e = c();
            null != e && m(e);
        }, [s, a, c]));
    let g = r.useCallback(() => {
        (null != a && (0, rm.xi)(n.id, [a.id]),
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
                    { modalKey: rI.V },
                ),
                (0, rx._$)({
                    channelId: n.id,
                    senderId: n.getRecipientId(),
                    warningId: i.id,
                    warningType: i.type,
                    cta: rx.Wm.USER_SAFETY_TOOLS_BUTTON_CLICK,
                    isNudgeWarning: null != a,
                })));
    }, [a, i, n]);
    return null == i
        ? null
        : (0, l.jsx)(eS.m, {
              forceOpen: u,
              text: h,
              position: "bottom",
              children: (0, l.jsx)(nE.Ay.Icon, {
                  icon: rA.ShieldIcon,
                  onClick: g,
                  tooltip: z.intl.string(z.t.rpc2qv),
                  tooltipDisabled: null != a,
              }),
          });
});
var rC = t(262763),
    ry = t(406704),
    rb = t(576705);
let rj = r.memo(function (e) {
    let { channel: n } = e,
        t = (0, l9.A)(),
        i = (0, A.bG)([rr.A], () => rr.A.isInChannel(n.id)),
        s = (0, A.bG)([rr.A], () => !u().isEmpty(rr.A.getVoiceStatesForChannel(n.id))),
        a = (0, A.bG)([rb.A], () => rb.A.can(eo.xBc.CONNECT, n)),
        { needSubscriptionToAccess: o } = (0, lg.A)(n.id),
        d = (0, ry.Id)(n),
        { enabled: c } = ry.io.useExperiment({ guildId: n.guild_id, location: "63250c_1" }, { autoTrackExposure: !1 }),
        h = r.useCallback(() => {
            rC.A.handleVoiceConnect({ channel: n, connected: i, needSubscriptionToAccess: o, locked: !1 });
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
              icon: l1.PhoneCallIcon,
              onClick: h,
              tooltip: s ? z.intl.string(z.t.fdEeb5) : z.intl.string(z.t.focH1t),
          })
        : null;
});
var r_ = t(812991),
    rv = t(741534),
    rS = t(527212);
function rT() {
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
function rN(e) {
    let { channel: n, showCallOrActivityPanel: t } = e,
        i = (0, A.bG)([nT.Ay], () => nT.Ay.getSection(n.id, n?.isDM())),
        r = (0, rS.Ay)(n.getRecipientId()),
        s = rT(),
        a = i === eo.YvQ.PROFILE && s;
    return (0, l.jsx)(nE.In, {
        disabled: !s || t,
        tooltip: !s || t ? z.intl.string(z.t.YneDgF) : a ? z.intl.string(z.t.niD64e) : z.intl.string(z.t["+FAsHq"]),
        icon: r_.UserCircleStatusIcon,
        onClick: function () {
            ((0, rv.am)({ displayProfile: r, isProfileOpen: !a }), E.A.toggleUserProfileSidebarSection());
        },
        selected: a && !t,
    });
}
let rR = {};
class rL extends A.Ay.PersistedStore {
    static displayName = "GuildPromptsStore";
    static persistKey = "GuildPromptsStore";
    initialize(e) {
        for (let n in e) {
            let t = e[n];
            rR[n] = new Set(t);
        }
    }
    hasViewedPrompt(e, n) {
        let t = rR[n];
        return null != t && !!t.has(e);
    }
    getState() {
        return rR;
    }
}
let rM = new rL(eq.h, {
    GUILD_PROMPT_VIEWED: function (e) {
        let { prompt: n, guildId: t } = e,
            i = rR[t];
        return null == i ? ((rR[t] = new Set()), rR[t].add(n), !0) : !i.has(n) && (i.add(n), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: n } = e;
        return null != rR[n.id] && !n.unavailable && (delete rR[n.id], !0);
    },
});
var rO = (((i = {}).REAL_NAME_PROMPT = "REAL_NAME_PROMPT"), i),
    rP = t(376943),
    rD = t(394953),
    rk = t(941504),
    rw = t(683063),
    rG = t(403581),
    rU = t(241541),
    rF = t(709066),
    rH = t(87664),
    rB = t(247676),
    rV = t(695526),
    rW = t(927813),
    rY = t(812020),
    rz = t(686124),
    rX = t(46653),
    rq = t(851746),
    rK = t(103411);
function r$() {
    let e = (0, rK.m)(),
        n = (0, A.bG)([rq.A], () => rq.A.getReferralsRemaining());
    return {
        isBaseEligible: e && null != n && n > 0,
        currentUserId: (0, A.bG)([rX.default], () => rX.default.getId()),
    };
}
var rQ = t(315629),
    rZ = t(610709),
    rJ = t(303682),
    r0 = t(224370),
    r1 = t(544879);
function r2(e) {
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
    return (0, l.jsxs)(rQ.h, {
        color: "nitro-pink",
        className: a()(r0.kL, i),
        "data-testid": "contextual-referral-embed-card",
        children: [
            (0, l.jsxs)("div", {
                className: r0.lj,
                children: [
                    (0, l.jsx)("img", { className: r0.Dp, src: r1.A, alt: "", role: "presentation" }),
                    (0, l.jsxs)("div", {
                        className: r0.Qq,
                        children: [
                            (0, l.jsx)(R.D, {
                                variant: "heading-xs/semibold",
                                color: "text-default",
                                className: r0.DD,
                                children: r,
                            }),
                            (0, l.jsx)(_.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                className: r0.rf,
                                children: s,
                            }),
                        ],
                    }),
                    (0, l.jsx)(t3.D, {
                        className: r0.VN,
                        "aria-label": z.intl.string(z.t.H2NPrR),
                        onClick: function () {
                            t(ra.i.USER_DISMISS);
                        },
                        children: (0, l.jsx)(nc.XSmallIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: r0.v0,
                children: (0, l.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: o,
                    onClick: function () {
                        (t(ra.i.TAKE_ACTION), null != d)
                            ? d(c)
                            : (0, rZ.jM)({
                                  startingScreen: rJ.SelectFriendsModalScreens.SELECT_FRIENDS,
                                  analyticsLocations: c,
                              });
                    },
                }),
            }),
        ],
    });
}
var r3 = t(349420);
let r6 = { cooldownDurationMs: 60 * rW.A.Millis.DAY };
function r7(e) {
    let { channel: n } = e,
        t = (function (e) {
            let { isBaseEligible: n, currentUserId: t } = r$(),
                i = (0, A.yK)(
                    [rl.A, ee.default, rY.A],
                    () =>
                        n
                            ? e.recipients.filter((e) => {
                                  if (e === t || null == ee.default.getUser(e) || rl.A.isBlockedOrIgnored(e)) return !1;
                                  let n = rY.A.getUserAffinity(e);
                                  return null != n && null != n.communicationRank && n.communicationRank <= 20;
                              })
                            : [],
                    [e.recipients, t, n],
                );
            return (0, rz.A)(i);
        })(n);
    return (0, l.jsx)(l8.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: r6,
        groupName: ra.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(r2, {
                      className: r3.K,
                      analyticsLocation: O.A.CONTEXTUAL_REFERRAL_GDM_MEMBER_LIST,
                      markAsDismissed: t,
                  });
        },
    });
}
t(667532);
var r8 = t(403362);
t(696101);
let r9 = [],
    r4 = es.Ay.getEnableHardwareAcceleration();
function r5(e) {
    let { user: n, channel: i, status: s, activities: a } = e,
        o = (0, A.bG)([J.A], () => null != J.A.getTypingUsers(i.id)[n.id]),
        d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        c = (0, A.bG)([Q.A], () => Q.A.isMobileOnline(n.id)),
        u = (0, A.bG)([rl.A], () => rl.A.getNickname(n.id)),
        h = (0, rH.A)(n.id),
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
        position: j.Fr ? "window_center" : "left",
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
                    shouldAnimateStatus: r4,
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
function se(e, n) {
    if (e.listItems.length !== n.listItems.length) return !1;
    for (let t = 0; t < e.listItems.length; t++) {
        let i = e.listItems[t],
            l = n.listItems[t];
        if (i.user !== l.user || i.status !== l.status || i.activities !== l.activities) return !1;
    }
    return !0;
}
function sn(e) {
    let { channel: n } = e,
        t = ee.default.getCurrentUser(),
        i = t?.isStaff(),
        { analyticsLocations: s } = (0, P.Ay)(O.A.MEMBER_LIST),
        { listItems: a } = (0, A.bG)(
            [rl.A, ee.default, Q.A],
            () => {
                var e, t;
                let i =
                        ((e = n.recipients),
                        (t = ee.default),
                        u()(e)
                            .map(t.getUser)
                            .unshift(t.getCurrentUser())
                            .filter(r8.Vq)
                            .sortBy((e) => e.username.toLowerCase())
                            .value()),
                    l = {};
                for (let e of i)
                    rl.A.isFriend(e.id) || e.id === ee.default.getCurrentUser()?.id
                        ? (l[e.id] = {
                              status: Q.A.getStatus(e.id) ?? eo.clD.OFFLINE,
                              activities: Q.A.getActivities(e.id) ?? r9,
                          })
                        : (l[e.id] = { status: eo.clD.OFFLINE, activities: r9 });
                let r = [];
                for (let e of i) {
                    let n = { user: e, status: l[e.id].status, activities: l[e.id].activities };
                    r.push(n);
                }
                return { listItems: r };
            },
            [n],
            se,
        );
    r.useEffect(() => {
        et.default.track(eo.HAw.MEMBER_LIST_VIEWED, { channel_id: n.id, channel_type: n.type, guild_id: n.guild_id });
    }, [n.guild_id, n.id, n.type]);
    let o = i && a.every((e) => e.user.isStaff()),
        d = (0, p.Rv)(),
        c = (0, rB.A)(),
        h = (0, rV.qH)(),
        m = n.isMultiUserDM() && "entitled" === h && c > 10;
    return (0, l.jsx)(P.f5, {
        value: s,
        children: (0, l.jsx)("div", {
            className: ec.kL,
            children: (0, l.jsx)("aside", {
                className: ec.yg,
                children: (0, l.jsxs)(ix.Ip, {
                    className: ec.ol,
                    fade: !0,
                    children: [
                        (0, l.jsx)(r7, { channel: n }),
                        (0, l.jsxs)(k.A, {
                            className: ec.nN,
                            children: [
                                m
                                    ? (0, l.jsx)(rw.u, {
                                          title: z.intl.string(z.t.u1ilug),
                                          body: z.intl.format(z.t["mr27w/"], { number: 25 }),
                                          position: "left",
                                          align: "center",
                                          spacing: 16,
                                          children: (0, l.jsxs)("span", {
                                              className: ec.BY,
                                              children: [
                                                  (0, l.jsx)(rG.NitroWheelIcon, {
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
                                o && (0, l.jsx)(rF.A, { type: rF.A.Types.STAFF_ONLY_DM }),
                            ],
                        }),
                        a.map((e) =>
                            (0, l.jsx)(
                                r5,
                                { user: e.user, status: e.status, activities: e.activities, channel: n },
                                e.user.id,
                            ),
                        ),
                        a.length < c
                            ? (0, l.jsx)("div", {
                                  className: ec.Uf,
                                  children: (0, l.jsx)(ru.NE, {
                                      channel: n,
                                      text: z.intl.string(z.t.NB5DFD),
                                      icon: rU.GroupPlusIcon,
                                      variant: "secondary",
                                      fullWidth: !0,
                                      allowFrictionlessGDMUpsell: !d,
                                      entryPointType: ru.YW.MEMBER_LIST,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        }),
    });
}
var st = t(351894),
    si = t(425887),
    sl = t(456206),
    sr = t(138298),
    ss = t(940382),
    sa = t(129095),
    so = t(718734),
    sd = t(163328),
    sc = t(425557),
    su = t(270003),
    sh = t(150934),
    sA = t(452027),
    sm = t(95477),
    sp = t(281595),
    sg = t(465532),
    sf = t(579872),
    sx = t(654006),
    sI = t(408018),
    sE = t(979456),
    sC = t(102077),
    sy = t(915089),
    sb = t(314307),
    sj = t(636922),
    s_ = t(931664),
    sv = t(631576),
    sS = t(596344),
    sT = t(522602),
    sN = t(710272),
    sR = t(518960),
    sL = t(753738);
function sM(e, n) {
    return { type: e, message: n ?? null };
}
function sO(e, n) {
    return null == e || (0 === e.type && null != n.content && n.content.trim().length > 0) ? null : (e.message ?? null);
}
var sP = t(971389),
    sD = t(474078),
    sk = t(620632),
    sw = t(152367),
    sG = t(408278),
    sU = t(147087),
    sF = t(998218);
function sH(e) {
    return null != e && "" !== e.trim();
}
function sB(e) {
    for (let n of e) {
        let e = (function (e) {
            if (sH(e.rawTitle)) return e.rawTitle;
            if (sH(e.rawDescription)) return e.rawDescription;
            let n = e.fields?.find((e) => {
                let { rawName: n, rawValue: t } = e;
                return sH(n) || sH(t);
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
var sV = t(55294),
    sW = t(143161),
    sY = t(909833);
let sz = tk.oU.THREAD_CREATION;
function sX(e) {
    let { parentChannelId: n, parentMessageId: t, location: i } = e,
        r = (0, A.bG)([ew.A], () => ew.A.getChannel(n)),
        { analyticsLocations: s } = (0, P.Ay)(O.A.CREATE_THREAD);
    return null == r
        ? null
        : (0, l.jsx)(P.f5, {
              value: s,
              children: (0, l.jsx)(e2.Ah, {
                  children: (0, l.jsxs)("section", {
                      "aria-label": z.intl.string(z.t.rBIGBL),
                      className: sW.kL,
                      children: [
                          (0, l.jsx)(ef.A, { channel: r, draftType: ll.C.FirstThreadMessage }),
                          (0, l.jsx)(sq, { parentChannelId: n }),
                          (0, l.jsx)(sK, { parentChannel: r, parentMessageId: t, location: i }),
                      ],
                  }),
              }),
          });
}
function sq(e) {
    let { parentChannelId: n } = e,
        t = r.useCallback(() => {
            let e = ll.A.getThreadSettings(n),
                t = ll.A.getDraft(n, ll.C.FirstThreadMessage).trim(),
                i = sT.A.getUploads(n, ll.C.FirstThreadMessage);
            (e?.name != null && e?.name !== "") || 0 !== t.length || 0 !== i.length
                ? sf.A.show({
                      title: z.intl.string(z.t["6kDZh1"]),
                      body: z.intl.string(z.t.NgS9jX),
                      confirmText: z.intl.string(z.t["7WGI4H"]),
                      confirmVariant: "critical-primary",
                      cancelText: z.intl.string(z.t["olcKd/"]),
                      onConfirm: () => {
                          (0, le.bA)(n);
                      },
                  })
                : (0, le.bA)(n);
        }, [n]);
    return (0, l.jsxs)(nE.Ay, {
        toolbar: (0, l.jsx)(nE.Ay.Icon, { icon: nc.XSmallIcon, tooltip: z.intl.string(z.t.cpT0Cq), onClick: t }),
        children: [
            (0, l.jsx)(nE.Ay.Icon, { icon: sd.ThreadIcon, disabled: !0, "aria-label": z.intl.string(z.t["7Xm5QI"]) }),
            (0, l.jsx)(nE.Ay.Title, { children: z.intl.string(z.t["4WNcpu"]) }),
        ],
    });
}
function sK(e) {
    let n,
        { parentChannel: t, parentMessageId: i, location: s } = e,
        o = (0, A.bG)([M.Ay], () => M.Ay.messageGroupSpacing),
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
            let t = (0, A.bG)([ll.A], () => ll.A.getThreadSettings(e.id) ?? {}, [e.id]),
                [i, l] = r.useState(t),
                s = r.useCallback(
                    (t) => {
                        (l((e) => ({ ...e, ...t })), sg.A.changeThreadSettings(e.id, { ...t, parentMessageId: n }));
                    },
                    [e.id, n],
                );
            return { threadSettings: i, setThreadSettings: l, updateThreadSettings: s };
        })(t, i),
        { textAreaState: m, setTextAreaState: p } = (function (e, n) {
            let [t, i] = r.useState((0, sI.N3)());
            return (
                r.useEffect(() => {
                    function t(t) {
                        let l = ll.A.getDraft(e.id, ll.C.FirstThreadMessage);
                        ((0 === l.length || !0 === t) && i((0, sI.ur)(l)), n(ll.A.getThreadSettings(e.id) ?? {}));
                    }
                    return (
                        t(!0),
                        ll.A.addChangeListener(t),
                        () => {
                            ll.A.removeChangeListener(t);
                        }
                    );
                }, [e.id, n]),
                { textAreaState: t, setTextAreaState: i }
            );
        })(t, u),
        g = (0, sP.EN)(t),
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
                h = (0, sU.b)(),
                A = r.useCallback(async () => {
                    if (h) {
                        d(!0);
                        try {
                            let e = null;
                            if (null != t) {
                                let i = sS.A.getMessage(n.id, t);
                                e = (function (e) {
                                    if (null == e) return null;
                                    if (sH(e.content)) {
                                        if ("" === e.content.replace(sF.A.URL_REGEX, "").trim()) {
                                            let n = sB(e.embeds);
                                            if (null != n) return n.slice(0, 2e3);
                                        }
                                        return e.content.slice(0, 2e3);
                                    }
                                    let n = sB(e.embeds);
                                    if (null != n) return n.slice(0, 2e3);
                                    let t = e.poll?.question?.text;
                                    return sH(t) ? t.slice(0, 2e3) : null;
                                })(i?.getContentMessage());
                            } else a.textValue.trim().length >= 10 && (e = a.textValue);
                            if (null != e) {
                                let n = await (async function (e) {
                                    try {
                                        let n = await sk.Bo.post({
                                            url: eo.Rsh.AI_TITLE,
                                            body: { content: e },
                                            oldFormErrors: !0,
                                            rejectWithError: (0, sk.fT)(),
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
                                icon: sw.MagicWandIcon,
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
                            ? (0, l.jsx)(eS.m, {
                                  text: z.intl.string(z.t.ZF2oBs),
                                  children: (0, l.jsx)(sG.K, {
                                      icon: sw.MagicWandIcon,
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
                    textAreaState: s,
                    location: a,
                    enableAIFeatures: o,
                } = e,
                [d, c] = r.useState(null),
                [u, h] = r.useState(null),
                [A, m] = r.useState(!1),
                p = (0, sV.Ay)({
                    parentChannel: n,
                    parentMessageId: t,
                    threadSettings: i,
                    privateThreadMode: l,
                    location: a,
                    onThreadCreated: le.GS,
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
                                (l = s_.A.getStickerPreview(n.id, sz.drafts.type)?.map((e) => e.id)),
                            (null == r || 0 === r.length) && (r = sT.A.getUploads(n.id, ll.C.FirstThreadMessage)));
                        let a = (i.name ?? "").trim(),
                            d = (o || null == t) && 0 === a.length,
                            u = "" === e && (null == l || 0 === l.length) && 0 === r.length;
                        if (
                            (c(d ? sM(0, z.intl.string(z.t.uXA573)) : null),
                            h(u ? sM(0, z.intl.string(z.t.kesTVT)) : null),
                            d || u)
                        )
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        let { valid: g } = await (0, sN.i)({
                            content: e,
                            hasStickers: null != l && l.length > 0,
                            hasAttachments: r.length > 0,
                            type: sz,
                            channel: null == t ? n : null,
                        });
                        if (!g) return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        try {
                            await p(e, l, r);
                        } catch (e) {
                            if (e.body?.code === eo.t02.AUTOMOD_TITLE_BLOCKED) {
                                var f;
                                c(((f = e.body), sM(1, (0, sL.cw)(f, n?.id))));
                            } else
                                e.body?.code === eo.t02.INVALID_FORM_BODY &&
                                    e.body?.errors?.name != null &&
                                    c(sM(2, z.intl.string(z.t.uXA573)));
                            return (m(!1), { shouldClear: !1, shouldRefocus: !0 });
                        }
                        return ((0, sv.x5)(n.id, sz.drafts.type), m(!1), { shouldClear: !0, shouldRefocus: !1 });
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
        j = (0, sP.Iy)(c, g) ? sc.ThreadLockIcon : sd.ThreadIcon;
    return (0, l.jsx)("div", {
        className: sW.TE,
        onMouseDown: d,
        onFocus: d,
        children: (0, l.jsx)("div", {
            className: a()(sW.Og, `group-spacing-${o}`),
            children: (0, l.jsxs)("form", {
                onSubmit: (e) => {
                    (e.preventDefault(), y());
                },
                className: sW.Zd,
                children: [
                    (0, l.jsx)(ix.Ip, {
                        className: sW.XG,
                        fade: !0,
                        children: (0, l.jsxs)("div", {
                            className: sW.bv,
                            children: [
                                (0, l.jsxs)(sb.Ay, {
                                    channelId: "create-thread-null",
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: a()(sY.P0, sW.P0),
                                            children: (0, l.jsx)(j, { className: sY.Kk }),
                                        }),
                                        (0, l.jsxs)(su.n, {
                                            children: [
                                                (0, l.jsx)(sQ, {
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
                                                (0, l.jsx)(s$, {
                                                    startedFromMessage: null != i,
                                                    threadSettings: c,
                                                    updateThreadSettings: h,
                                                    privateThreadMode: g,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(sJ, { parentChannel: t, parentMessageId: i }),
                            ],
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: sW.Eh,
                        children: [
                            (0, l.jsx)(sZ, {
                                parentChannel: t,
                                textAreaState: m,
                                setTextAreaState: p,
                                submit: y,
                                error: C,
                            }),
                            (0, l.jsx)(sx.Ay, {
                                channel: t,
                                isThreadCreation: !0,
                                className: sW.RL,
                                isInTextChannel: !0,
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function s$(e) {
    let { startedFromMessage: n, threadSettings: t, updateThreadSettings: i, privateThreadMode: r } = e,
        s = (0, sP.Iy)(t, r),
        a = (0, l.jsx)(sh.S, {
            disabled: r === sP.jk.PrivateOnly,
            checked: s,
            onChange: (e) => i({ isPrivate: e }),
            label: z.intl.string(z.t.TRPp3g),
        });
    return n || r === sP.jk.Disabled
        ? null
        : (0, l.jsx)(sA.D, {
              label: z.intl.string(z.t.F1zyvU),
              helperText: s ? z.intl.string(z.t.EWXycz) : void 0,
              children: a,
          });
}
function sQ(e) {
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
        h = sO(s, { content: u }),
        A = (0, sP.l1)(n, t),
        m = null != t && !d,
        p = (0, sy.GV)(),
        g = d ? z.intl.string(z.t["Nb2/RE"]) : "" !== A ? A : z.intl.string(z.t["Nb2/RE"]);
    return (0, l.jsx)(sm.k, {
        label: z.intl.string(m ? z.t.JPvIiL : z.t.j3XWjD),
        trailing: c(a),
        value: u,
        id: p,
        placeholder: g,
        maxLength: 100,
        onChange: function (e) {
            (r({ name: (0, sD.A)(e, !1) }), "" !== e ? L.A.startTyping(n.id) : L.A.stopTyping(n.id));
        },
        onBlur: function () {
            let e = (0, sD.A)(u, !0);
            e !== u && r({ name: e });
        },
        error: h,
        disabled: a || o,
    });
}
function sZ(e) {
    let { parentChannel: n, textAreaState: t, setTextAreaState: i, submit: s, error: o } = e,
        [d, c] = r.useState(!0),
        u = r.useRef(null),
        h = r.useCallback((e) => {
            (c(!0), e?.wasEnterPressed && (e?.event?.preventDefault(), u.current?.submit()));
        }, []),
        m = r.useCallback(() => c(!1), []),
        p = r.useCallback(
            (e, t, l) => {
                (sg.A.saveDraft(n.id, t, ll.C.FirstThreadMessage),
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
    let f = (0, A.bG)([rb.A], () => rb.A.can(eo.xBc.ATTACH_FILES, n)),
        x = sO(o, { content: t.textValue });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(sC.A, { channelId: n.id, type: sz, canAttachFiles: f }),
            (0, l.jsx)("div", { className: sW.xN, children: (0, l.jsx)(sp.U, { error: x }) }),
            (0, l.jsx)(sE.Ay, {
                type: sz,
                channel: n,
                placeholder: z.intl.string(z.t.taZfIC),
                textValue: t.textValue,
                richValue: t.richValue,
                focused: d,
                className: a()(sW.gM, sW.Yy),
                innerClassName: a()(sW.SL, { [sW.cr]: null != x }),
                onFocus: h,
                onBlur: m,
                onChange: p,
                onSubmit: g,
                promptToUpload: sR.R,
                setEditorRef: (e) => {
                    u.current = e;
                },
            }),
        ],
    });
}
function sJ(e) {
    let { parentChannel: n, parentMessageId: t } = e,
        i = (0, A.bG)([sS.A], () => (null == t ? null : sS.A.getMessage(n.id, t))),
        r = nQ.hH.useSetting();
    return null != i
        ? (0, l.jsx)(sj.A, {
              className: sW.IL,
              message: i,
              channel: n,
              compact: r,
              renderThreadAccessory: !1,
              trackAnnouncementViews: !0,
          })
        : null;
}
var s0 = t(494208),
    s1 = t(101304),
    s2 = t(332456),
    s3 = t(889812),
    s6 = t(973854),
    s7 = t(62502);
function s8(e) {
    var n;
    let i,
        { channelId: s, baseChannelId: a, channelViewSource: o = "Split View" } = e,
        d = (0, A.bG)([ew.A], () => ew.A.getChannel(s)),
        c = (0, A.bG)([ii.A], () => ii.A.getGuild(d?.getGuildId())),
        h = (0, iv.Ay)(d),
        m = (0, iN.Uf)(d);
    ((n = d),
        (i = (0, A.bG)([rr.A], () => null != n && !u().isEmpty(rr.A.getVoiceStatesForChannel(n.id)))),
        r.useEffect(() => {
            i &&
                null != n &&
                (eq.h.dispatch({ type: "SIDEBAR_CLOSE", baseChannelId: n.parent_id }),
                (0, iq.N9)(n, { source: i4.H9.VOICE_AUTO_OPEN }));
        }, [i, n]));
    let p = r.useRef(!1);
    if (
        (r.useEffect(() => {
            if (null == d || p.current) return;
            p.current = !0;
            let e = (0, s2.C)(ew.A.getChannel(d.id), !0);
            ((0, eR.zV)(eo.HAw.CHANNEL_OPENED, { ...e, ...(0, s3.q)(d.id), channel_view: o }),
                (0, s6.A)({ channelId: d.id }));
        }, [d, o]),
        null == d || null == c)
    )
        return null;
    if (null != m) return (0, l.jsx)(iR.A, { guild: c, channelId: m });
    let g = (0, l.jsx)(li, { channel: d, baseChannelId: a });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ef.A, { channel: d, draftType: ll.C.ChannelMessage }),
            (0, l.jsx)(nE.Ay, {
                toolbar: g,
                "aria-label": z.intl.string(z.t.Pwe8tN),
                children: (0, iT.zF)({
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
                        null != d && (0, iq.iN)(d.id);
                    },
                }),
            }),
            (0, l.jsx)("div", {
                className: s7.T,
                children: (0, l.jsx)(iS.A, { channel: d, guild: c, chatInputType: tk.oU.SIDEBAR }, s),
            }),
        ],
    });
}
var s9 = t(210714),
    s4 = t(51906),
    s5 = t(707554),
    ae = t(140735),
    an = t(590180),
    at = t(287727),
    ai = t(562153),
    al = t(215530),
    ar = t(365958),
    as = t(736653),
    aa = t(311016),
    ao = t(971217),
    ad = t(713517),
    ac = t(397562),
    au = t(183555),
    ah = t(718019),
    aA = t(522411),
    am = t(915614),
    ap = t(743987),
    ag = t(900179),
    af = t(946356),
    ax = t(465829),
    aI = t(603131),
    aE = t(587168),
    aC = t(442228),
    ay = t(827428);
function ab(e) {
    let { context: n, analyticsLocations: t, handleOpenProfile: i } = e;
    return (0, l.jsx)("div", {
        className: ay.l,
        children: (0, l.jsx)(f.$, {
            variant: "secondary",
            size: "md",
            fullWidth: !0,
            text: z.intl.string(z.t["+Xp3hq"]),
            onClick: function () {
                (i(), (0, rv.Wn)({ action: "PRESS_VIEW_PROFILE", analyticsLocations: t, ...n }));
            },
        }),
    });
}
var aj = t(518477),
    a_ = t(996988),
    av = t(207634),
    aS = t(561419),
    aT = t(396095);
function aN(e) {
    let { user: n, channel: t } = e,
        i = __OVERLAY__ || !(0, aa.A)(n.id),
        s = (0, rS.Ay)(n.id),
        o = (0, as.Ay)(),
        d = r.useRef(Date.now()),
        { analyticsLocations: c } = (0, P.Ay)(O.A.USER_PROFILE_SIDEBAR),
        u = (0, au.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, ac.A)(c, s, aj.R7.SIDEBAR);
    let h = r.useRef(null),
        { isHoveringOrFocusing: A, isHovering: m } = (0, ad.A)(h);
    function p() {
        (0, n$.openUserProfileModal)({ sourceAnalyticsLocations: c, hideRestrictedProfile: !0, ...u });
    }
    return (0, l.jsx)(P.f5, {
        value: c,
        children: (0, l.jsx)(au.of, {
            value: u,
            openedAt: d.current,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsxs)(af.A, {
                ref: h,
                user: n,
                displayProfile: s,
                themeType: a_.d.SIDEBAR,
                themeOverride: o,
                className: a()(aS.BK, "user-profile-sidebar-redesign"),
                children: [
                    (0, l.jsxs)(ix.d_, {
                        className: aS.BE,
                        children: [
                            (0, l.jsx)(aE.A, { children: (0, l.jsx)(aI.C, { user: n }) }),
                            (0, l.jsxs)("div", {
                                className: aS.wx,
                                children: [
                                    (0, l.jsx)(am.A, {
                                        user: n,
                                        displayProfile: s,
                                        themeType: a_.d.SIDEBAR,
                                        specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                        animateOnHoverOrFocusOnly: !A,
                                    }),
                                    (0, l.jsx)(ah.A, {
                                        user: n,
                                        displayProfile: s,
                                        channelId: t.id,
                                        avatarSize: av.T[a_.d.SIDEBAR].avatarSize,
                                        onOpenProfile: i ? void 0 : p,
                                    }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: aT.rf,
                                children: [
                                    (0, l.jsx)(ax.Ay, {
                                        user: n,
                                        guildId: t.guild_id,
                                        displayName: ai.Ay.getName(null, t.id, n),
                                        onClickName: i ? void 0 : p,
                                        pronouns: s?.pronouns,
                                        trailing: (0, l.jsx)(aA.A, { displayProfile: s, themeType: a_.d.SIDEBAR }),
                                    }),
                                    (0, l.jsx)(aC.A, {
                                        userId: n.id,
                                        userBio: s?.bio,
                                        isHoveringOrFocusing: A,
                                        animateOnHoverOrFocusOnly: !0,
                                        hideRestrictedProfile: !0,
                                    }),
                                    (0, l.jsx)(ag.A, {
                                        heading: z.intl.string(z.t["A//N4k"]),
                                        headingColor: "text-strong",
                                        children: (0, l.jsx)(ap.A, { userId: n.id }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    !i && (0, l.jsx)(ab, { handleOpenProfile: p, analyticsLocations: c, context: u }),
                    s?.profileEffect != null && (0, l.jsx)(ao.A, { skuId: s?.profileEffect?.skuId, isHovering: m }),
                ],
            }),
        }),
    });
}
var aR = t(331322),
    aL = t(249790),
    aM = t(254828),
    aO = t(783123),
    aP = t(966430);
function aD(e) {
    let { user: n, channel: t, onHide: i } = e,
        s = (0, rS.Ay)(n.id),
        a = (0, as.Ay)(),
        o = (0, A.bG)([rl.A], () => rl.A.isBlocked(n.id)),
        { analyticsLocations: d } = (0, P.Ay)(o ? O.A.BLOCKED_PROFILE_PANEL : O.A.IGNORED_PROFILE_PANEL),
        c = (0, au.pb)({ layout: "SIDEBAR", userId: n.id, channelId: t.id });
    (0, ac.A)(d, s, aj.R7.SIDEBAR);
    let u = r.useRef(null);
    return (0, l.jsx)(P.f5, {
        value: d,
        children: (0, l.jsx)(au.of, {
            value: c,
            fetchStartedAt: s?.fetchStartedAt,
            fetchEndedAt: s?.fetchEndedAt,
            isLoaded: s?.isLoaded,
            children: (0, l.jsx)(af.A, {
                ref: u,
                user: n,
                displayProfile: s,
                themeType: a_.d.SIDEBAR,
                themeOverride: a,
                className: "user-profile-sidebar-redesign",
                children: (0, l.jsx)(ix.d_, {
                    children: (0, l.jsxs)("div", {
                        className: aP.kL,
                        children: [
                            (0, l.jsx)("img", {
                                alt: "",
                                src: "/assets/5682f76b7c3741bd.svg",
                                className: aP.VH,
                                "aria-hidden": !0,
                            }),
                            (0, l.jsxs)("div", {
                                className: aP.rf,
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: aP.N1,
                                        children: [
                                            (0, l.jsx)(aL.A, { user: n }),
                                            (0, l.jsx)(R.D, {
                                                variant: "heading-lg/semibold",
                                                children: z.intl.string(z.t.b33pLD),
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                children: z.intl.format(o ? z.t["8F+WNz"] : z.t["/cZp5s"], {
                                                    username: ai.Ay.getName(t.guild_id, t.id, n),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(aR.B, {
                                        align: "center",
                                        children: [
                                            (0, l.jsx)(aO.A, {
                                                isBlocked: o,
                                                onClick: () => {
                                                    (i(),
                                                        (0, rv.Wn)({
                                                            action: o ? "VIEW_BLOCKED_PROFILE" : "VIEW_IGNORED_PROFILE",
                                                            analyticsLocations: d,
                                                            ...c,
                                                        }));
                                                },
                                            }),
                                            (0, l.jsx)(aM.A, {
                                                userId: n.id,
                                                onClick: () => {
                                                    (i(),
                                                        (0, rv.Wn)({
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
var ak = t(575675),
    aw = t(717421),
    aG = t(31956),
    aU = t(744808),
    aF = t(679492),
    aH = t(439053),
    aB = t(312381),
    aV = t(200035),
    aW = t(193738),
    aY = t(706482),
    az = t(804329),
    aX = t(695366),
    aq = t(922590),
    aK = t(821269),
    a$ = t(263775),
    aQ = t(326084),
    aZ = t(834708),
    aJ = t(945810);
let a0 = (0, aJ.mj)({
    name: "2026-10-contextual-referrals-user-dm-sidebar",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var a1 = t(158390),
    a2 = t(906573);
let a3 = new a1.A(30 * rW.A.Millis.SECOND, 5 * rW.A.Millis.MINUTE, !0),
    a6 = 0;
var a7 = t(504492);
function a8(e) {
    let { targetUserId: n } = e,
        { isInTreatment: t } = {
            isInTreatment: a0.useConfig({ location: "ContextualReferralUserDMSidebarEmbed" }).showEmbed,
        },
        i = (0, A.bG)([ee.default], () => ee.default.getUser(n) ?? null, [n]),
        s = (0, aZ.d)(i),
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
            } = (0, A.cf)([a2.A], () => {
                let n = Number(a2.A.getVersion());
                return {
                    isDismissed: null != e && a2.A.isDismissedFor(e),
                    hasFetched: a2.A.hasFetched(),
                    version: Number.isFinite(n) ? n : 0,
                };
            });
            return (
                r.useEffect(() => {
                    null != e &&
                        (async function () {
                            if (a2.A.shouldFetch() && !(Date.now() < a6)) {
                                eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_START" });
                                try {
                                    let e = await sk.Bo.get({
                                        url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                        oldFormErrors: !0,
                                        rejectWithError: !0,
                                    });
                                    (a3.succeed(),
                                        (a6 = 0),
                                        eq.h.dispatch({
                                            type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS_FETCH_SUCCESS",
                                            version: String(e.body?.version ?? "0"),
                                            targetIds: Array.isArray(e.body?.target_ids)
                                                ? e.body.target_ids.map((e) => String(e))
                                                : [],
                                        }));
                                } catch {
                                    ((a6 = Date.now() + a3.fail()),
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
                            (a2.A.isDismissedFor(e) ||
                                (eq.h.dispatch({ type: "CONTEXTUAL_REFERRAL_UPSELL_DISMISS", targetId: e }),
                                sk.Bo.post({
                                    url: eo.Rsh.CONTEXTUAL_REFERRAL_UPSELL_DISMISSALS,
                                    body: { target_id: e },
                                    oldFormErrors: !0,
                                    rejectWithError: !1,
                                }).catch(() => {})));
                    }, [e]),
                }
            );
        })(a ? n : null);
    return a && d && !o && null != i ? (0, l.jsx)(a9, { targetUser: i, version: c, onDismiss: u }) : null;
}
function a9(e) {
    let { targetUser: n, version: i, onDismiss: s } = e,
        a = (0, rz.A)([n.id]),
        [o, d] = (0, a$.RF)(a ? m.M.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED : null, i + 1, ra.m.SIDEBAR, !0),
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
                                (0, aQ.xm)([n.id]),
                            ]),
                            r = i.get(n.id) ?? aQ.o.FAIL;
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
    return (0, l.jsx)(r2, {
        className: a7.K,
        analyticsLocation: O.A.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR,
        markAsDismissed: c,
        title: z.intl.string(z.t.KXbhzo),
        body: z.intl.formatToPlainString(z.t.tJvaQ8, { recipientName: h }),
        ctaText: z.intl.string(z.t.JSSBzo),
        onPrimaryAction: u,
    });
}
var a4 = t(433380),
    a5 = t(673843),
    oe = t(634110),
    on = t(351906),
    ot = t(851767),
    oi = t(987112),
    ol = t(559506),
    or = t(361311),
    os = t(477534),
    oa = t(791556),
    oo = t(501193),
    od = t(383448),
    oc = t(646986),
    ou = t(494213),
    oh = t(243166),
    oA = t(828150),
    om = t(805251),
    op = t(123292),
    og = t(698253),
    of = t(174947),
    ox = t(840411);
let oI = (0, aJ.mj)({
    name: "2026-07-smag-dm-sidebar-nitro-recommendation",
    kind: "user",
    defaultConfig: { isEnabled: !1 },
    variations: { 0: { isEnabled: !1 }, 1: { isEnabled: !0 } },
});
var oE = t(387325),
    oC = t(416415),
    oy = t(88940),
    ob = t(394300),
    oj = t(575593),
    o_ = t(329921),
    ov = t(44120),
    oS = t(778705),
    oT = t(317560),
    oN = t(306984),
    oR = t(661492),
    oL = t(146423),
    oM = t(662349),
    oO = t(802290),
    oP = t(479026),
    oD = t(636374),
    ok = t(699976),
    ow = t(682901),
    oG = t(733484),
    oU = t(880465);
function oF(e) {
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
        { trackUserProfileWishlistAction: x } = (0, au.NJ)(),
        I = r.useId(),
        E = (0, oy.A)(f),
        C = ok.y.SIZE_78,
        y = ok.Z[C],
        b = r.useCallback(() => {
            (m?.(),
                x({
                    action: aj.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: s,
                    productLines: new Set([t.productLine]),
                }),
                h());
        }, [t, s, h, m, x]),
        j = r.useCallback(() => {
            (m?.(),
                x({
                    action: aj.Mq.PRESS_WISHLIST_BREADCRUMB_CARD,
                    skuId: t.id,
                    wishlistId: s,
                    productLines: new Set([t.productLine]),
                }),
                A());
        }, [A, m, t.id, s, t.productLine, x]),
        {
            onBodyClick: _,
            onOverlayClick: v,
            showOverlayButton: S,
            routesToGift: T,
            label: N,
            icon: R,
        } = (0, oD.P)({ wishlistOwner: i, isOwned: !1, shortText: !0, onDetailsClick: b, onPurchaseClick: j }),
        [L, M] = r.useState(!1);
    return (0, l.jsx)("div", {
        className: oG.kL,
        children: (0, l.jsxs)(oL.A, {
            disableHoverOrFocus: !0,
            disableRiveHover: u,
            sku: t,
            user: i,
            spec: y,
            cardStyle: a()(oG.Nr, o),
            skuPreviewStyle: a()(oG.ho, d),
            skuAssetClassName: L ? c : void 0,
            onClick: _,
            "aria-label":
                ((n = T ? (0, oR.T)(t) : z.intl.formatToPlainString(z.t.ZBB4Ty, { productName: (0, oR.T)(t) })),
                !0 === g ? z.intl.formatToPlainString(z.t.s9RZ1r, { label: n }) : n),
            "aria-describedby": null != E ? I : void 0,
            topLeftContent: null != E ? (0, l.jsx)(oO.A, { id: I, countdown: E, variant: "sidebar" }) : void 0,
            onHoverOrFocusChange: M,
            children: [
                !0 === g && (0, l.jsx)(o_.N, { className: oG.Pf }),
                S &&
                    (0, l.jsx)(oM.A, {
                        spec: y,
                        onClick: v,
                        isHoveringOrFocusing: L,
                        label: N,
                        icon: N.length < 6 ? R : void 0,
                    }),
                p?.(S && L),
            ],
        }),
    });
}
function oH(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        { analyticsLocations: a } = (0, P.Ay)(
            ...(i ?? []),
            O.A.SLAYER_STOREFRONT_BREADCRUMB_WISHLIST_ITEM_CARD_GIFT_BUTTON,
        ),
        o = r.useCallback(() => {
            (0, oN.a)(
                n,
                { isGift: !0, giftRecipient: t, giftingOrigin: ow.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: a },
            );
        }, [n, t, a]),
        d = r.useCallback(() => {
            (0, oT.R)({
                skuId: n.id,
                applicationId: n.applicationId,
                isStorefront: !1,
                giftRecipient: t,
                giftingOrigin: ow.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [n.id, n.applicationId, t, a]);
    return (0, l.jsx)(oF, {
        sku: n,
        analyticsLocations: a,
        wishlistOwner: t,
        onDetailsClick: d,
        onPurchaseClick: o,
        ...s,
    });
}
function oB(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, ...s } = e,
        o = r.useCallback(() => {
            (0, ov.A)({
                skuId: n.id,
                isGift: !0,
                giftingOrigin: ow.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: i ?? [],
                giftRecipient: t,
            });
        }, [n.id, t, i]),
        d = (0, oP.e)({ sku: n, giftRecipient: t, giftingOrigin: ow.vQ.USER_PROFILE_WISHLIST, analyticsLocations: i }),
        c = r.useMemo(
            () =>
                a()(oG.ML, {
                    [oG.M]: n?.tenantMetadata?.collectibles?.type === oj.R.AVATAR_DECORATION,
                    [oG.Hm]: n?.tenantMetadata?.collectibles?.type === oj.R.PROFILE_EFFECT,
                    [oG.hH]: n?.tenantMetadata?.collectibles?.type === oj.R.PROFILE_FRAME,
                    [oG.qF]: n?.tenantMetadata?.collectibles?.type === oj.R.NAMEPLATE,
                    [oG.l2]: n?.tenantMetadata?.collectibles?.type === oj.R.BUNDLE,
                }),
            [n?.tenantMetadata?.collectibles?.type],
        );
    return (0, l.jsx)(oF, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        onDetailsClick: d,
        onPurchaseClick: o,
        skuPreviewStyle: c,
        ...s,
    });
}
function oV(e) {
    let { sku: n, wishlistOwner: t, analyticsLocations: i, source: s, style: o, ...d } = e,
        c = r.useCallback(() => {
            let e = n.id;
            (0, oS.A)({
                isGift: !0,
                giftRecipient: t,
                giftingOrigin: ow.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: e,
                analyticsLocations: i ?? [],
            });
        }, [n.id, t, i]),
        u = s === oe.uS.POPULAR,
        h = z.intl.string(z.t.HbJ7eD);
    return (0, l.jsx)(oF, {
        sku: n,
        wishlistOwner: t,
        analyticsLocations: i,
        source: s,
        onDetailsClick: c,
        onPurchaseClick: c,
        skuPreviewStyle: a()(oU.MO, { [oG.F5]: u }),
        style: o,
        disableRiveHover: !0,
        renderChildren: (e) =>
            u
                ? (0, l.jsx)("div", {
                      className: a()(oG.fi, { [oG.sp]: e }),
                      children: (0, l.jsx)(_.E, {
                          className: a()(oG.p7, { [oG.SW]: h.length >= 10, [oG.ot]: h.length >= 12 }),
                          variant: "body-xs/semibold",
                          lineClamp: 1,
                          children: h,
                      }),
                  })
                : null,
        ...d,
    });
}
function oW(e) {
    let { sku: n, ...t } = e;
    switch (n.productLine) {
        case eo.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, l.jsx)(oH, { sku: n, ...t });
        case eo.EZt.COLLECTIBLES:
            return (0, l.jsx)(oB, { sku: n, ...t });
        case eo.EZt.PREMIUM:
            return (0, l.jsx)(oV, { sku: n, ...t });
        default:
            return null;
    }
}
var oY = t(927578),
    oz = t(573238),
    oX = t(342442),
    oq = t(658946),
    oK = t(419731),
    o$ = t(535089),
    oQ = t(815637);
function oZ(e) {
    let { unownedWishlistItems: n, profileOwner: t, onClick: i, wishlistId: s, isNitroRecEnabled: a } = e,
        { analyticsLocations: o } = (0, P.Ay)(),
        { labelsEnabled: d, reorderEnabled: c } = (0, oE.Zf)("UserProfileSidebarWishlistBreadcrumb"),
        u = ee.default.getCurrentUser(),
        { trackUserProfileAction: h, trackUserProfileWishlistAction: m } = (0, au.NJ)(),
        p = (0, r.useId)(),
        { hasNewWishlistItems: g, newWishlistItemCount: f } = (0, oz.A)(t),
        x = (0, r.useCallback)(() => {
            h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: aj.RP.WISHLIST });
        }, [h]),
        { isItemNew: I, onItemPress: E } = (function (e, n) {
            let t = (0, A.bG)(
                    [ot.A],
                    () => {
                        let n = ot.A.getProfileReadState(e);
                        return null == n ? void 0 : (n[oX.o.WISHLIST] ?? null);
                    },
                    [e],
                ),
                [i, l] = r.useState(void 0);
            void 0 === i && void 0 !== t && l(t);
            let [s, a] = r.useState(() => new Set()),
                o = r.useCallback((e) => !s.has(e.skuId) && (0, oK.f3)(e.addedAt, i), [s, i]),
                d = r.useCallback(
                    (t) => {
                        (a((e) => new Set(e).add(t.skuId)), o(t) && n(), (0, oq.UR)(e));
                    },
                    [e, o, n],
                );
            return { isItemNew: o, onItemPress: d };
        })(t.id, x),
        C = (0, r.useCallback)(() => {
            (g && h({ action: "PRESS_NEW_CONTENT_WISHLIST", section: aj.RP.WISHLIST }), i());
        }, [g, i, h]),
        y = (0, r.useMemo)(() => n ?? [], [n]),
        b = null != u && u.id !== t.id,
        j = (0, oC.Ay)(y, b),
        _ = c && b ? j : y,
        v = b && (0, oC.Oh)(y, j, 3),
        S = (0, r.useCallback)(
            (e) => {
                let { wishlistId: n, action: t, productLines: i } = e;
                null != n && m({ wishlistId: n, action: t, productLines: i });
            },
            [m],
        ),
        T = (0, r.useMemo)(() => {
            let e = _.slice(0, 3).map((e) => ({ item: e, source: oe.uS.WISHLIST }));
            if (a && e.length < 3) {
                let n = _.some((e) => oY.Ay.isPremiumSku(e.skuId));
                if (!oY.Ay.isPremiumAtLeast(t.premiumType, ow.PremiumTypes.TIER_2) && !n) {
                    let n = ob.A.fromSKU((0, ox.rI)());
                    null != n && e.push({ item: n, source: oe.uS.POPULAR });
                }
            }
            return e;
        }, [_, a, t.premiumType]),
        N = (0, r.useMemo)(
            () =>
                y
                    .slice(0, 3)
                    .filter(of.xZ)
                    .map((e) => e.shopUnpublishedAt),
            [y],
        ),
        L = (0, oy.N)(N),
        M = (0, r.useMemo)(
            () =>
                new Set(
                    T.map((e) => {
                        let { item: n } = e;
                        return n.skuProductLine;
                    }),
                ),
            [T],
        ),
        O = (0, o$.A)({ wishlistId: s ?? null, onAction: S, productLines: M }),
        D = (0, r.useMemo)(
            () =>
                T.map((e, n) => {
                    let { item: i, source: r } = e;
                    return null == i.sku
                        ? null
                        : (0, l.jsx)(
                              oW,
                              {
                                  sku: i.sku,
                                  index: n,
                                  wishlistOwner: t,
                                  wishlistId: s,
                                  analyticsLocations: o,
                                  onViewWishlist: C,
                                  source: r,
                                  onItemClick: r === oe.uS.WISHLIST ? () => E(i) : void 0,
                                  isNew: r === oe.uS.WISHLIST && I(i),
                                  shopUnpublishedAt: d && r === oe.uS.WISHLIST ? i.shopUnpublishedAt : void 0,
                              },
                              i.skuId,
                          );
                }).filter(r8.Vq),
            [o, C, t, T, s, I, E, d],
        ),
        k = g && D.length > 0,
        w = (0, r.useRef)(!1);
    (0, r.useEffect)(() => {
        k && !w.current && ((w.current = !0), h({ action: "VIEW_NEW_CONTENT_SIDEBAR" }));
    }, [k, h]);
    let G = v ? (0, l.jsx)(oE.m4, { location: "UserProfileSidebarWishlistReorderOpportunity" }) : null;
    return 0 === D.length
        ? G
        : (0, l.jsxs)("section", {
              "aria-labelledby": p,
              children: [
                  L && (0, l.jsx)(oE.m4, { location: "UserProfileSidebarWishlistBreadcrumb" }),
                  G,
                  (0, l.jsxs)(af.A.Overlay, {
                      ref: O,
                      className: oQ.kL,
                      children: [
                          (0, l.jsxs)("div", {
                              className: oQ.wx,
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: oQ.qd,
                                      children: [
                                          (0, l.jsx)(R.D, {
                                              variant: "body-sm/medium",
                                              id: p,
                                              children: z.intl.string(z.t["7lZ31J"]),
                                          }),
                                          g &&
                                              (0, l.jsx)(om.E, {
                                                  type: { text: z.intl.formatToPlainString(z.t.akCCqu, { count: f }) },
                                                  variant: "primary",
                                              }),
                                      ],
                                  }),
                                  (_.length > 3 || g) &&
                                      (0, l.jsx)(op.Q, {
                                          variant: "secondary",
                                          textVariant: "body-xs/normal",
                                          onClick: C,
                                          text: z.intl.string(z.t.y6PSA3),
                                      }),
                              ],
                          }),
                          (0, l.jsx)(s5.F, { children: (0, l.jsx)("div", { className: oQ.vY, children: D }) }),
                      ],
                  }),
              ],
          });
}
function oJ(e) {
    let { isLoading: n, unownedWishlistItems: t, canSeeWishlist: i = !1, ...r } = e,
        s = oI.useConfig({ location: "UserProfileSidebarWishlistBreadcrumb" }).isEnabled && i;
    if (n || r.profileOwner.bot || ((null == t || 0 === t.length) && !s)) return null;
    let a = ee.default.getCurrentUser()?.id,
        o = null != a && a !== r.profileOwner.id;
    return (0, l.jsx)(og.P, {
        isGifting: o,
        children: (0, l.jsx)(oZ, { ...r, unownedWishlistItems: t, isNitroRecEnabled: s }, r.profileOwner.id),
    });
}
function o0(e) {
    let { user: n, currentUser: t, displayProfile: i, channel: s, isHoveringOrFocusing: a, onOpenProfile: o } = e,
        { relationshipType: d, originApplicationId: c } = (0, A.cf)([rl.A], () => ({
            relationshipType: rl.A.getRelationshipType(n.id),
            originApplicationId: rl.A.getOriginApplicationId(n.id),
        })),
        u = (0, aq.fi)(n.id),
        h = (0, aK.q)({ userId: n.id }),
        m = (0, A.bG)([on.A], () => on.A.hidePersonalInformation),
        p = (0, A.bG)([ot.A], () => ot.A.getUserProfile(n.id)?.application),
        g = i?.widgets != null && i.widgets.length > 0,
        { defaultWishlistId: f } = (0, A.cf)([ot.A], () => ({ defaultWishlistId: ot.A.getFirstWishlistId(n.id) })),
        { wishlist: x, isFetching: I } = (0, oe.fw)({ wishlistId: f, userId: n.id });
    (0, a5.A)(x);
    let E = r.useMemo(() => x?.items.filter((e) => !e.isOwned) ?? null, [x]);
    return (0, l.jsxs)("div", {
        className: aT.rf,
        children: [
            (0, l.jsx)(ol.A, { userId: n.id }),
            (0, l.jsxs)("div", {
                className: aT.pq,
                children: [
                    (0, l.jsx)(ax.Ay, {
                        user: n,
                        guildId: s.guild_id,
                        displayName: ai.Ay.getName(null, s.id, n),
                        onClickName: o,
                        displayNameTrailing: m
                            ? null
                            : (0, l.jsx)(oh.A, { userId: n.id, isVisible: a, onOpenProfile: o }),
                        pronouns: i?.pronouns,
                        trailing: (0, l.jsx)(aA.A, { displayProfile: i, themeType: a_.d.SIDEBAR }),
                    }),
                    (0, l.jsx)(oa.A, { user: n, onOpenProfile: (e) => o?.({ tabSection: e }) }),
                ],
            }),
            d === eo.eA$.PENDING_INCOMING &&
                (0, l.jsx)(af.A.Overlay, {
                    children: (0, l.jsx)(os.A, { user: n, channelId: s.id, applicationId: c }),
                }),
            u.map((e) =>
                (0, l.jsx)(
                    af.A.Overlay,
                    {
                        children: (0, l.jsx)(os.A, {
                            user: n,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: s.id,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, l.jsx)(od.A, { user: n }),
            i?.private &&
                (0, l.jsx)(af.A.Overlay, { children: (0, l.jsx)(oo.A, { username: ai.Ay.getName(null, s.id, n) }) }),
            n.isProvisional &&
                (0, l.jsx)(af.A.Overlay, {
                    className: aT.Lw,
                    children: (0, l.jsx)(ag.A, {
                        heading: z.intl.string(z.t.Iyka0U),
                        headingIcon: aX.CircleErrorIcon,
                        headingColor: "text-strong",
                        children: (0, l.jsx)(a4.T, { userId: n.id }),
                    }),
                }),
            (0, l.jsx)(aC.A, {
                userId: n.id,
                userBio: i?.bio,
                hidePersonalInformation: m,
                isHoveringOrFocusing: a,
                animateOnHoverOrFocusOnly: !0,
                hideRestrictedProfile: !0,
            }),
            (0, l.jsx)(ag.A, {
                heading: n.bot ? z.intl.string(z.t["A//N4k"]) : z.intl.string(z.t.a6XYD9),
                headingColor: "text-strong",
                children: (0, l.jsx)(ap.A, { userId: n.id }),
            }),
            (0, l.jsxs)("div", {
                className: aT.kR,
                children: [
                    (0, l.jsx)(oA.A, {
                        user: n,
                        onOpenProfile: o,
                        includeWishlist: !1,
                        exposureLocation: "UserProfileSidebar",
                    }),
                    g && (0, l.jsx)(ou.A, { user: n, widgets: i?.widgets, onOpenUserProfileModal: o }),
                    (0, l.jsx)(oc.A, { user: n, currentUser: t, onOpenUserProfileModal: o }),
                    p?.popularApplicationCommandIds != null &&
                        (0, l.jsx)(oi.A, {
                            applicationId: p.id,
                            commandIds: p.popularApplicationCommandIds,
                            channel: s,
                        }),
                    h.length > 0 &&
                        (0, l.jsx)(ag.A, {
                            heading: z.intl.string(z.t["Uv/eTx"]),
                            headingColor: "text-strong",
                            children: (0, l.jsx)(or.A, { applicationIds: h }),
                        }),
                    (0, l.jsx)(oJ, {
                        profileOwner: n,
                        unownedWishlistItems: E,
                        wishlistId: f,
                        isLoading: I,
                        onClick: () => {
                            o?.({ tabSection: aj.RP.WISHLIST });
                        },
                        canSeeWishlist: null != x,
                    }),
                    s.isDM() && (0, l.jsx)(a8, { targetUserId: n.id }),
                ],
            }),
        ],
    });
}
function o1(e) {
    let { user: n, currentUser: t, channel: i } = e,
        s = __OVERLAY__,
        o = (0, rS.Ay)(n.id),
        d = (0, as.Ay)(),
        c = r.useRef(void 0),
        u = r.useRef(void 0);
    u.current !== n.id && ((u.current = n.id), (c.current = Date.now()));
    let { analyticsLocations: h } = (0, P.Ay)(O.A.USER_PROFILE_SIDEBAR),
        A = (0, au.pb)({ layout: "SIDEBAR", userId: n.id, channelId: i.id });
    (0, ac.A)(h, o, aj.R7.SIDEBAR);
    let m = r.useRef(null),
        { isHoveringOrFocusing: p, isHovering: g } = (0, ad.A)(m),
        f = (0, aF.fC)(),
        x = (0, at.A)(o?.profileFrame?.skuId);
    (0, aG.A)({ skuId: o?.profileFrame?.skuId, openedAt: c.current, context: A, analyticsLocations: h });
    let I = (0, aw.z)({ opacity: +(null != f.interactionType), config: { duration: 150 } });
    function E(e) {
        (0, n$.openUserProfileModal)({ sourceAnalyticsLocations: h, hideRestrictedProfile: !0, ...A, ...e });
    }
    return (0, l.jsx)(P.f5, {
        value: h,
        children: (0, l.jsx)(au.of, {
            value: A,
            openedAt: c.current,
            fetchStartedAt: o?.fetchStartedAt,
            fetchEndedAt: o?.fetchEndedAt,
            isLoaded: o?.isLoaded,
            children: (0, l.jsx)(aF.Hl, {
                value: f,
                children: (0, l.jsxs)(af.A, {
                    ref: m,
                    user: n,
                    displayProfile: o,
                    themeType: a_.d.SIDEBAR,
                    themeOverride: d,
                    profileFrameSkuIdOverride: o?.profileFrame?.skuId,
                    className: a()(aS.BK, "user-profile-sidebar-redesign"),
                    isPrivate: o?.private === !0,
                    children: [
                        o?.private === !0 && (0, l.jsx)(aB.A, {}),
                        null != f.interactionType && (0, l.jsx)(ak.animated.div, { style: I, className: aS.tB }),
                        (0, l.jsxs)(ix.d_, {
                            className: aS.BE,
                            children: [
                                (0, l.jsxs)(aE.A, {
                                    children: [
                                        (0, l.jsx)(aW.A, { user: n }),
                                        n.bot ? (0, l.jsx)(aV.$, { user: n }) : (0, l.jsx)(aY.yo, { user: n }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: aS.wx,
                                    children: [
                                        (0, l.jsx)(am.A, {
                                            user: n,
                                            displayProfile: o,
                                            themeType: a_.d.SIDEBAR,
                                            specOverrides: { bannerWidth: 300, bannerHeight: 105, themePadding: 2 },
                                            animateOnHoverOrFocusOnly: !p,
                                            className: aS.vK,
                                        }),
                                        (0, l.jsx)(aH.A, { className: aS.oR }),
                                        (0, l.jsx)(ah.A, {
                                            user: n,
                                            displayProfile: o,
                                            channelId: i.id,
                                            avatarSize: av.T[a_.d.SIDEBAR].avatarSize,
                                            onOpenProfile: s ? void 0 : E,
                                        }),
                                        (0, l.jsx)(az.A, {
                                            user: n,
                                            channelId: i.id,
                                            themeType: a_.d.SIDEBAR,
                                            disableToolbar: n.bot,
                                        }),
                                    ],
                                }),
                                (0, l.jsx)(o0, {
                                    user: n,
                                    currentUser: t,
                                    displayProfile: o,
                                    channel: i,
                                    isHoveringOrFocusing: null == f.interactionType && p,
                                    onOpenProfile: s ? void 0 : E,
                                }),
                            ],
                        }),
                        !s && (0, l.jsx)(ab, { context: A, analyticsLocations: h, handleOpenProfile: E }),
                        o?.profileEffect != null && (0, l.jsx)(ao.A, { skuId: o?.profileEffect?.skuId, isHovering: g }),
                        null != x && (0, l.jsx)(aU.A, { frame: x, fadeIn: !1 }),
                    ],
                }),
            }),
        }),
    });
}
var o2 = t(901600);
function o3(e) {
    let { channel: n } = e,
        [t] = n.recipients,
        i = (0, A.bG)([ee.default], () => ee.default.getUser(t)),
        s = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
        a = rT(),
        [o, d] = (0, al.A)(t),
        [c, u] = r.useState(!1),
        h = (0, rS.Ay)(t),
        m = h?.profileFrame?.skuId,
        p = (0, at.A)(m),
        g = (0, A.bG)([an.A], () => an.A.getProductFetch(m));
    if (
        (r.useEffect(() => {
            let e = {
                type: "sidebar",
                withMutualFriendsCount: i?.bot !== !0,
                withMutualFriends: i?.bot !== !0,
                withMutualGuilds: !0,
                channelId: n.id,
            };
            null != i ? (0, s4.yO)((0, ar.A)(i, e)) : (0, s4.yO)((0, ar.A)(t, void 0, e));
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
        x = ai.Ay.getName(null, n.id, i);
    return (0, l.jsx)("aside", {
        "aria-labelledby": f,
        className: o2.H,
        children: (0, l.jsx)(s5.F, {
            component: (0, l.jsx)(ae.A, {
                children: (0, l.jsx)(s5.H, { id: f, children: z.intl.format(z.t.KRe1Fk, { name: x }) }),
            }),
            children:
                null == i || null == s
                    ? null
                    : o
                      ? (0, l.jsx)(aD, { user: i, currentUser: s, onHide: d, ...e })
                      : i.isNonUserBot()
                        ? (0, l.jsx)(aN, { user: i, currentUser: s, ...e })
                        : (0, l.jsx)(o1, { user: i, currentUser: s, ...e }),
        }),
    });
}
var o6 = t(235761),
    o7 = t(926995),
    o8 = t(506164),
    o9 = t(522556);
function o4(e) {
    let { guild: n, channel: t, className: i } = e,
        r = (0, o6.af)(n, (0, o7.Mn)(t));
    return null == r
        ? (0, l.jsx)(o9.A, { guild: n, channelId: t.id, className: i })
        : (0, l.jsx)(o9.k, {
              className: i,
              children: (0, l.jsx)(o8.A, {
                  ...r,
                  guildId: n?.id,
                  channelId: t.id,
                  "data-testid": `age-gate-${r.modalType}`,
              }),
          });
}
var o5 = t(225315),
    de = t(684407),
    dn = t(95701),
    dt = t(919638),
    di = t(495867),
    dl = t(812771),
    dr = t(350835),
    ds = t(506309),
    da = t(598748),
    dd = t(681154),
    dc = t(975460),
    du = t(587895),
    dh = t(429913),
    dA = t(201718),
    dm = t(339580),
    dp = t(633075),
    dg = t(917445),
    df = t(382483),
    dx = t(385113);
let dI = r.createContext({ markAsVisible: () => {}, useInjectEntriesWithPreviewData: (e) => e });
function dE(e) {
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
                                ((t = nQ.Q_.useSetting()),
                                r.useEffect(() => {
                                    (0, df.Wq)().catch(() => {});
                                }, []),
                                r.useEffect(() => {
                                    t && (0, df.i$)().catch(() => {});
                                }, [t]),
                                (i = (0, A.bG)([dx.A], () => dx.A.getFeaturedFetchState())),
                                (l = (0, A.bG)([dx.A], () => dx.A.getDeveloperFetchState())),
                                (s = (0, A.yK)([dx.A], () => dx.A.getFeaturedApplicationIds())),
                                (a = (0, A.yK)([dx.A], () => dx.A.getDeveloperApplicationIds())),
                                {
                                    appsWithConfigs: r.useMemo(() => new Set([...s, ...a]), [s, a]),
                                    isLoadingConfigs:
                                        i === dx.e.NOT_FETCHED ||
                                        i === dx.e.FETCHING ||
                                        (t && (l === dx.e.NOT_FETCHED || l === dx.e.FETCHING)),
                                }),
                            {
                                widgetApps: y,
                                userIdsWhoMightHaveWidgetData: b,
                                isFetchingApplications: j,
                            } = ((o = r.useMemo(
                                () =>
                                    e
                                        ?.filter((e) => e.content_type === dd.ContentInventoryEntryType.PLAYED_GAME)
                                        .filter((e) => n.has(e.id)) ?? [],
                                [e, n],
                            )),
                            (d = r.useMemo(() => [...new Set(o.map((e) => e.extra.application_id))], [o])),
                            (c = (0, A.bG)(
                                [du.A],
                                () =>
                                    d.length > 0 &&
                                    d.some(
                                        (e) =>
                                            du.A.isFetchingApplication(e) ||
                                            (null == du.A.getApplication(e) && !du.A.didFetchingApplicationFail(e)),
                                    ),
                            )),
                            (u = (0, dh.A)(d)),
                            (h = r.useMemo(
                                () =>
                                    Object.fromEntries(
                                        u
                                            .filter(r8.Vq)
                                            .map((e) => [e.id, (0, dc.t)(e)])
                                            .filter(r8.QE)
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
                            { identitiesByUserId: _, isLoadingIdentities: v } =
                                ((p = (0, A.cf)([dm.A], () =>
                                    Object.fromEntries(b.map((e) => [e, dm.A.getUserIdentities(e)]).filter(r8.QE)),
                                )),
                                (g = (0, A.bG)([dm.A], () =>
                                    b.some((e) => dm.A.getFetchState(e) === dm.e.NOT_FETCHED || dm.A.isFetchingUser(e)),
                                )),
                                r.useEffect(() => {
                                    b.length > 0 && dA.P.fetchMany(...b.map((e) => [e]));
                                }, [b]),
                                { identitiesByUserId: p, isLoadingIdentities: g }),
                            { profilesByUserId: S, isLoadingProfiles: T } =
                                ((f = (0, A.cf)([ot.A], () =>
                                    Object.fromEntries(b.map((e) => [e, ot.A.getUserProfile(e) ?? null]).filter(r8.QE)),
                                )),
                                (x = (0, A.yK)([ot.A], () =>
                                    b.filter((e) => null == ot.A.getUserProfile(e) && !ot.A.isFetchingProfile(e)),
                                )),
                                (I = (0, A.bG)([ot.A], () => b.some((e) => ot.A.isFetchingProfile(e)))),
                                r.useEffect(() => {
                                    for (let e of x) (0, dg.A)(e);
                                }, [x]),
                                { profilesByUserId: f, isLoadingProfiles: x.length > 0 || I }),
                            N = (0, A.cf)(
                                [dx.A],
                                () => Object.fromEntries([...E].map((e) => [e, dx.A.getConfig(e)]).filter(r8.QE)),
                                [E],
                            ),
                            R = C || j || v || T,
                            L = r.useMemo(() => {
                                if (!R && void 0 !== e)
                                    return e.map((e) => {
                                        if (e.content_type !== dd.ContentInventoryEntryType.PLAYED_GAME) return e;
                                        let n = y[e.extra.application_id] ?? null;
                                        if (null == n) return e;
                                        let t = N[n.id] ?? null;
                                        if (null == t || null == t.surfaces[da.m.ACTIVITY_ACCESSORY]) return e;
                                        let i = _[e.author_id]?.find((e) => e.application_id === n.id) ?? null;
                                        if (i?.profile == null) return e;
                                        let l = S[e.author_id]?.widgets?.some((e) => (0, dp.E)(e, n.id)) ?? !1;
                                        return {
                                            ...e,
                                            applicationWidgetPreview: { widgetApplicationId: n.id, hasWidget: l },
                                        };
                                    });
                            }, [R, e, y, N, _, S]),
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
    return (0, l.jsx)(dI.Provider, { value: s, children: e.children });
}
var dC = t(900797),
    dy = t(847374),
    db = t(320448),
    dj = t(890856),
    d_ = t(396696),
    dv = t(435738),
    dS = t(38055);
let dT = "content-inventory-feed",
    dN = `${dT}-settings`,
    dR = `${dT}-toggle`;
var dL = t(569709);
function dM(e) {
    return !e.currentTarget.contains(e.target);
}
let dO = r.memo(function (e) {
        let n,
            { title: i, onToggleExpand: s, expanded: o, expandedCount: d } = e,
            u = (0, A.bG)([dv.A], () => dv.A.hidden),
            h = (0, c.omit)((0, y.rm)(dN), ["role", "tabIndex"]),
            m = (0, c.omit)((0, y.rm)(dR), ["role", "tabIndex"]),
            p = u || d > 3,
            g = r.useCallback((e) => {
                dM(e) ||
                    (0, C.L3)(e, async () => {
                        let { MemberListContentSettingsMenu: e } = await Promise.resolve().then(t.bind(t, 38055));
                        return () => (0, l.jsx)(e, { closePopout: C.Z_ });
                    });
            }, []),
            f = r.useCallback(
                (e) => {
                    if (!dM(e)) return u ? (0, d_.Il)() : s();
                },
                [u, s],
            ),
            x = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("span", { children: [i, " \u2014 ", d] }),
                    (0, l.jsx)(dS.A, { ...h }),
                    (0, l.jsx)("span", { className: dL.AN }),
                    p
                        ? ((n = u
                              ? (0, l.jsx)(dC.ChevronSmallUpIcon, { className: dL.wT })
                              : o
                                ? (0, l.jsx)(dy.ChevronSmallDownIcon, { className: dL.wT })
                                : (0, l.jsx)(db.ChevronSmallRightIcon, { className: dL.wT })),
                          (0, l.jsx)("span", { className: dL.wT, children: n }))
                        : null,
                ],
            });
        return (0, l.jsx)(k.A, {
            className: ec.lL,
            children: p
                ? (0, l.jsx)(dj.s, {
                      ...m,
                      className: a()(dL.N1, { [dL.jJ]: p }),
                      "aria-label": z.intl.formatToPlainString(z.t.Uaqbke, { title: i, count: d }),
                      "aria-expanded": !u && o,
                      onClick: f,
                      onContextMenu: g,
                      children: x,
                  })
                : (0, l.jsx)("div", { className: dL.N1, onContextMenu: g, children: x }),
        });
    }),
    dP = function () {
        return null;
    };
var dD = t(963307),
    dk = t(424994);
let dw = et.default.track;
function dG(e, n) {
    dw(eo.HAw.RANKING_ITEM_INTERACTED_MUST_BE_SAMPLED, {
        request_id: n.requestId,
        item_id: n.entry.id,
        surface_type: dk.UG.GUILD_MEMBER_LIST,
        channel_id: n.channelId,
        guild_id: n.guildId,
        interaction_type: e,
        destination_channel_id: n.destinationChannelId,
        destination_guild_id: n.destinationGuildId,
        rich_presence_name: n.richPresenceName,
    });
}
var dU = t(468581),
    dF = t(808666),
    dH = t(414499),
    dB = t(323384),
    dV = t(55730),
    dW = t(765379),
    dY = t(359549),
    dz = t(284525),
    dX = t(212613),
    dq = t(583846),
    dK = t(506326),
    d$ = t(646514),
    dQ = t(342952),
    dZ = t(315710),
    dJ = t(276293),
    d0 = t(935063),
    d1 = t(778712),
    d2 = t(696986),
    d3 = t(97808),
    d6 = t(738188),
    d7 = t(31300),
    d8 = t(308528),
    d9 = t(401843),
    d4 = t(375499),
    d5 = t(429433),
    ce = t(324688);
let cn = (0, dn.createChannelRecord)({ id: "1", type: eo.rbe.DM });
function ct(e) {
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
        [p, g] = r.useState((0, sI.x7)("")),
        f = tk.oU.ATOMIC_REACTOR_REPLY_INPUT,
        x = r.useRef(null);
    return (0, l.jsx)(sE.Ay, {
        ref: x,
        placeholder: n,
        editorClassName: h,
        className: a()(ce.N8, h),
        showRemainingCharsAfterCount: -1,
        allowNewLines: !1,
        maxCharacterCount: 200,
        channel: u ?? cn,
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
                : (t(n), m(""), g((0, sI.x7)("")), Promise.resolve({ shouldClear: !0, shouldRefocus: !1 }));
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
function ci(e) {
    var n;
    let { onSelectEmoji: t, onClick: i } = e,
        s = (0, as.Ay)(),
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
        (0, l.jsx)(nU.Y, {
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
                            children: (0, l.jsx)(d5.C, {
                                messageId: "",
                                channel: cn,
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
                (0, l.jsx)(eS.m, {
                    text: z.intl.string(z.t.lfIHs4),
                    children: (0, l.jsx)("div", {
                        ref: c,
                        className: ce.mJ,
                        children: (0, l.jsx)(d4.A, {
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
var cl = t(402216),
    cr = t(822123),
    cs = t(409626),
    ca = t(692969),
    co = t(711589),
    cd = t(59127),
    cc = t(832163),
    cu = t(533562),
    ch = t(805901),
    cA = t(565645);
t(577383);
var cm = t(7584);
(t(850992), t(690521));
var cp = t(806931),
    cg = t(307731),
    cf = t(866780);
function cx(e) {
    let { emoji: n, isDisabled: t = !1, onClick: i, className: s } = e,
        o = r.useRef(null),
        d = (0, ad.M)(o);
    return (0, l.jsx)("span", {
        ref: o,
        children: (0, l.jsx)(t3.D, {
            onClick: i,
            focusProps: { enabled: !t },
            children: (0, l.jsx)(ch.c, {
                config: d4.B,
                from: { value: 0 },
                to: { value: +!!d },
                children: (e) => {
                    let { value: i } = e;
                    return (0, l.jsx)(ak.animated.div, {
                        style: { transform: i.to([0, 1], [1, 1.14]).to((e) => `scale(${e})`) },
                        children: (0, l.jsx)(cA.A, {
                            className: a()(cf.Zg, s, { [cf.c4]: t }),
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
(cg.EmojiIntention.CHAT,
    [
        cm.Ay.getByName("thumbsup"),
        cm.Ay.getByName("eyes"),
        cm.Ay.getByName("laughing"),
        cm.Ay.getByName("watermelon"),
        cm.Ay.getByName("fork_and_knife"),
        cm.Ay.getByName("yum"),
    ].filter(r8.Vq));
var cI = t(636585),
    cE = t(543465),
    cC = t(607567),
    cy = t(325158),
    cb = t(20805),
    cj = t(22869),
    c_ = t(623671),
    cv = t(428249),
    cS = t(327098),
    cT = t(576757),
    cN = t(202195),
    cR = t(823545),
    cL = t(345394);
let cM = function (e) {
    let { children: n } = e,
        [t, i] = (0, a$.kn)([m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP]),
        [s, a] = r.useState(!1),
        o = r.useRef(null);
    r.useEffect(() => {
        let e = setTimeout(() => {
            a(!0);
        }, 300);
        return () => clearTimeout(e);
    }, []);
    let d = r.useCallback(() => {
        i(ra.i.USER_DISMISS);
    }, [i]);
    return t !== m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP
        ? n
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { ref: o, children: n }),
                  (0, l.jsx)(lJ.A, {
                      targetElementRef: o,
                      shouldShow: s,
                      onRequestClose: d,
                      position: "left",
                      title: z.intl.string(z.t.V5y3qZ),
                      body: z.intl.string(z.t.eSDHDk),
                      graphic: { type: "image", src: cL.A },
                  }),
              ],
          });
};
var cO = t(315246),
    cP = t(866323),
    cD = t(994484);
let ck = (e) => {
    let { shown: n, sent: t, className: i } = e,
        r = (0, A.bG)([M.Ay], () => M.Ay.useReducedMotion),
        s = (0, cP.p)(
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
                (0, l.jsx)(ak.animated.div, {
                    className: i,
                    style: e,
                    children: t
                        ? (0, l.jsx)(cD.y, { text: z.intl.string(z.t.fjcCk5), variant: "success" })
                        : (0, l.jsx)(cD.y, { text: z.intl.string(z.t["5z/hlE"]) }),
                }),
        ),
    });
};
var cw = t(381941),
    cG = t(231188);
let cU = (0, tB.Fe)({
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
    cF = r.createContext(void 0);
function cH(e) {
    let { children: n } = e,
        t = r.useRef(null),
        i = r.useId();
    return (
        (0, dZ.tj)(t),
        (0, l.jsx)(cF.Provider, {
            value: i,
            children: (0, l.jsx)("div", {
                ref: t,
                className: cG.SW,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": i,
                tabIndex: -1,
                children: n,
            }),
        })
    );
}
function cB(e) {
    let { children: n, backgroundImgSrc: t, className: i, style: r = {} } = e,
        { primaryColor: s, secondaryColor: o } = (0, cR.A)(t);
    return (
        null != t && (r.background = `linear-gradient(45deg, ${s}, ${o})`),
        (0, l.jsx)(x.N, {
            theme: eo.NJ8.DARK,
            disableAdaptiveTheme: !0,
            children: (e) => (0, l.jsx)("div", { className: a()(cG.ZK, e, i), style: r, children: n }),
        })
    );
}
function cV(e) {
    let { children: n } = e;
    return (0, l.jsx)("div", { className: cG.$m, children: n });
}
function cW(e) {
    var n;
    let t,
        i,
        s,
        a,
        { channel: o, user: c, onReaction: u, entry: h, buttons: p = [], header: g, onVoiceChannelPreview: x } = e,
        [E, C] = r.useState(!1),
        [y, b] = r.useState(null),
        j = (0, A.bG)(
            [rb.A],
            () => null != o && eo.kvI.CONTENT_ENTRY_EMBEDS.has(o.type) && rb.A.can(eo.xBc.SEND_MESSAGES, o),
        ),
        [v, S] = r.useState(!1),
        [T, N] = r.useState(!1),
        { voiceBar: R, joinVoiceButton: L } = (function (e) {
            let { channel: n, entry: t, onVoiceChannelPreview: i } = e,
                { streamPreviewUrl: s, channel: a } = (0, cN.A)(t),
                o = (0, iv.Ay)(a),
                { needSubscriptionToAccess: d } = (0, lg.A)(n?.id),
                c = (0, A.bG)([ii.A], () => (null != a ? ii.A.getGuild(a.guild_id) : void 0)),
                u = (0, A.yK)([cC.Ay], () => (null != a ? cC.Ay.getVoiceStatesForChannel(a) : []), [a]),
                h = (0, A.bG)([rr.A], () => rr.A.isInChannel(a?.id)),
                m = r.useMemo(() => {
                    for (let e of u) {
                        let n = ew.A.getDMFromUserId(e.user.id),
                            t = null != n && cE.Ay.isChannelMuted(null, n),
                            i = rl.A.isBlockedOrIgnored(e.user.id);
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
                                  (0, l.jsx)(d6.WarningIcon, {
                                      size: "custom",
                                      width: 13,
                                      height: 13,
                                      className: cG.vb,
                                  }),
                                  z.intl.string(z.t.d6DpXI),
                              ],
                          })
                        : t;
                return (0, l.jsx)(
                    eS.m,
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
                            className: cG.kP,
                            children: [
                                (0, l.jsx)(g, {
                                    text: z.intl.string(z.t.WIVYqJ),
                                    hasRestrictedOrMutedVCParticipant: m,
                                    children: (0, l.jsxs)(t3.D, {
                                        "aria-label": z.intl.string(z.t.WIVYqJ),
                                        onClick: function () {
                                            null != a && (I.A.updateChatOpen(a.id, !0), (0, iq.iN)(a.id), i?.(a));
                                        },
                                        className: cG.I3,
                                        children: [
                                            (0, l.jsx)(t4.Ay, {
                                                guild: c,
                                                size: t4.Ay.Sizes.SMOL,
                                                className: cG.O9,
                                                active: !0,
                                            }),
                                            (0, l.jsx)(db.ChevronSmallRightIcon, {
                                                size: "xxs",
                                                color: d$.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(nI.VoiceNormalIcon, {
                                                size: "xs",
                                                color: d$.A.colors.TEXT_DEFAULT,
                                            }),
                                            (0, l.jsx)(_.E, {
                                                variant: "body-sm/medium",
                                                color: "text-default",
                                                className: cG.NR,
                                                children: o,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, l.jsx)(cI.A, {
                                    guildId: c.id,
                                    users: u,
                                    max: 3,
                                    renderUser: (e, n) =>
                                        (0, l.jsx)(d3.eu, {
                                            src: e.user.getAvatarURL(c.id, 16),
                                            size: d1._3.SIZE_16,
                                            "aria-label": "avatar",
                                            className: n,
                                        }),
                                    renderMoreUsers: (e) =>
                                        (0, l.jsx)("div", {
                                            className: cG.V9,
                                            children: (0, l.jsx)(_.E, {
                                                variant: "footnote/semibold",
                                                color: "text-default",
                                                children: e,
                                            }),
                                        }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(d2.h, { size: 16 }),
                    ],
                }),
                joinVoiceButton: h
                    ? null
                    : (0, l.jsx)(g, {
                          hasRestrictedOrMutedVCParticipant: m,
                          children: (0, l.jsx)(f.$, {
                              onClick: function () {
                                  null != a &&
                                      rC.A.handleVoiceConnect({
                                          channel: a,
                                          connected: h,
                                          needSubscriptionToAccess: d,
                                          routeDirectlyToChannel: !0,
                                      });
                              },
                              fullWidth: !0,
                              text: p ? z.intl.string(z.t.I6JG46) : z.intl.string(z.t.VJlc0S),
                              icon: p ? d7.ScreenIcon : nI.VoiceNormalIcon,
                              variant: "active",
                              size: "md",
                          }),
                      }),
            };
        })({ channel: o, entry: h, onVoiceChannelPreview: x }),
        { embeddedActivity: M } = (0, cS.A)(h),
        O =
            ((n = M),
            (t = (0, A.bG)([ii.A], () => ii.A.getGuild((0, e_.D)(n?.location)))),
            (i = (0, A.bG)([ew.A], () => ew.A.getChannel((0, e_.H)(n?.location)))),
            (s = (0, A.yK)([ee.default], () => n?.participants?.map((e) => ee.default.getUser(e.userId)) ?? [])),
            (a = (0, iv.Ay)(i)),
            null != n && null != t && null != i && dn.k3.has(i.type)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: cG.kP,
                              children: [
                                  (0, l.jsxs)(t3.D, {
                                      "aria-label": z.intl.string(z.t["W/A4Qp"]),
                                      onClick: () => (0, iq.iN)(i.id),
                                      className: cG.I3,
                                      children: [
                                          (0, l.jsx)(t4.Ay, {
                                              guild: t,
                                              size: t4.Ay.Sizes.SMOL,
                                              className: cG.O9,
                                              active: !0,
                                          }),
                                          (0, l.jsx)(db.ChevronSmallRightIcon, {
                                              size: "xxs",
                                              color: d$.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                          }),
                                          (0, l.jsx)(dJ.TextIcon, { size: "xs", color: d$.A.colors.TEXT_DEFAULT }),
                                          (0, l.jsx)(_.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              className: cG.NR,
                                              children: a,
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(cI.A, {
                                      guildId: t.id,
                                      users: s,
                                      max: 3,
                                      renderUser: (e, n) =>
                                          (0, l.jsx)(d3.eu, {
                                              src: e.getAvatarURL(t.id, 16),
                                              size: d1._3.SIZE_16,
                                              "aria-label": "avatar",
                                              className: n,
                                          }),
                                      renderMoreUsers: (e) =>
                                          (0, l.jsx)("div", {
                                              className: cG.V9,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "footnote/semibold",
                                                  color: "text-default",
                                                  children: e,
                                              }),
                                          }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)(d2.h, { size: 16 }),
                      ],
                  })
                : null),
        P = null != L && 0 === p.length ? [L] : p,
        D = P.length > 0,
        k = P.length >= 2,
        [w, G] = r.useState(!D),
        U = ai.Ay.getName(o?.guild_id, o?.id, c),
        F = (0, iv.Ay)(o, !0),
        H =
            null != o && E
                ? z.intl.formatToPlainString(z.t["8lzR/R"], { channel: F })
                : z.intl.formatToPlainString(z.t["4c+CAx"], { channel: `@${U}` }),
        B = E ? z.intl.string(z.t.Z2CUgn) : z.intl.string(z.t.XLGiTG);
    async function V(e) {
        let n,
            { emoji: t } = e;
        if (null != t) {
            if (
                (et.default.track(eo.HAw.CONTENT_POPOUT_EMOJI_CLICKED, {
                    surface_type: dk.UG.GUILD_MEMBER_LIST,
                    channel_id: o?.id,
                    guild_id: o?.guild_id,
                }),
                (0, ij.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP),
                S(!0),
                N(!1),
                E)
            )
                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"), (n = o));
            else {
                let e = await d8.default.getOrEnsurePrivateChannel(c.id);
                n = ew.A.getChannel(e) ?? null;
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
                    interactionType: dk.PA.REACTION_EMOJI_REACT_SENT,
                    requiresChannelReadiness: !1,
                })
            );
        }
    }
    async function W(e) {
        let { reply: n, sendToChannel: t, onComplete: i, interactionType: l, requiresChannelReadiness: r } = e;
        (y?.focus(),
            await (0, cv.d)({
                channel: t,
                content: n,
                entry: h,
                whenReady: r,
                doNotNotifyOnError: !1,
                location: cw.Hx.CONTENT_INVENTORY_MEMBERLIST,
            }),
            i?.(l, t));
    }
    let Y = g ?? R ?? O;
    function X() {
        (C((e) => !e), w && y?.focus());
    }
    function q(e) {
        (G(e), e && y?.focus());
    }
    return (0, l.jsxs)("div", {
        style: { pointerEvents: v ? "none" : "all" },
        children: [
            (0, l.jsx)(ck, { sent: T, shown: v, className: cG.Jt }),
            Y ??
                (0, l.jsx)(cM, {
                    children: (0, l.jsxs)("div", {
                        className: cG.T7,
                        children: [
                            (0, l.jsx)(cY, { channel: o, onClickSuggestion: V }),
                            (0, l.jsx)(ci, { onSelectEmoji: V }),
                        ],
                    }),
                }),
            (0, l.jsxs)("div", {
                className: w ? cG.P2 : cG.VE,
                children: [
                    (0, l.jsx)(ct, {
                        placeholder: H,
                        onEnter: async function (e) {
                            let n;
                            if (((0, ij.Dr)(m.M.CONTENT_INVENTORY_ONE_CLICK_REPLY_COACHTIP), E))
                                (d()(null != o, "shareToChannelMode should only be true if a valid channel is passed"),
                                    (n = o));
                            else {
                                let e = await d8.default.openPrivateChannel({ recipientIds: c.id }),
                                    t = ew.A.getChannel(e);
                                (d()(null != t, "DM channel must be defined"), (n = t));
                            }
                            let t =
                                n.type === eo.rbe.DM
                                    ? dk.PA.DM_REACTION_MESSAGE_SENT
                                    : dk.PA.CHANNEL_REACTION_MESSAGE_SENT;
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
                        className: cG.N8,
                        autoFocus: !1,
                        renderAttachButton: j
                            ? () =>
                                  (0, l.jsx)(eS.m, {
                                      text: B,
                                      children: (0, l.jsx)(t3.D, {
                                          className: cG.wD,
                                          onClick: X,
                                          children: E
                                              ? (0, l.jsx)(dJ.TextIcon, { size: "custom", width: 20, height: 20 })
                                              : (0, l.jsx)(d0.AtIcon, { size: "custom", width: 20, height: 20 }),
                                      }),
                                  })
                            : void 0,
                    }),
                    D &&
                        (0, l.jsx)(t3.D, {
                            onClick: () => q(!1),
                            className: cG.i3,
                            children: (0, l.jsx)(nc.XSmallIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: d$.A.colors.ICON_STRONG,
                            }),
                        }),
                ],
            }),
            !1 === w &&
                (0, l.jsxs)("div", {
                    className: cG.fh,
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
let cY = (e) => {
    let { channel: n, onClickSuggestion: t } = e,
        [i, s] = r.useState(!1);
    r.useEffect(() => {
        s(!0);
    }, []);
    let a = !!M.Ay.keyboardModeEnabled && !i,
        o = (0, cr.Fj)(n?.guild_id)
            .slice(0, 5)
            .map((e) =>
                null == e.id
                    ? { emoji: e, url: e.url }
                    : { emoji: e, url: (0, tx._O)({ id: e.id, animated: e.animated, size: 58 }) },
            );
    return (0, l.jsx)(l.Fragment, {
        children: o.map((e) => {
            let { emoji: n, url: r } = e;
            return null != r
                ? (0, l.jsx)(
                      "div",
                      {
                          children: (0, l.jsx)(eS.m, {
                              asContainer: !0,
                              text: z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              position: "top",
                              "aria-label": z.intl.formatToPlainString(z.t.kilW3l, { emojiName: n.name }),
                              shouldShow: !a && void 0,
                              children: (0, l.jsx)(cx, {
                                  emoji: n,
                                  isDisabled: !i,
                                  onClick: () => t({ emoji: n }),
                                  className: cG.Zg,
                              }),
                          }),
                      },
                      n.name,
                  )
                : null;
        }),
    });
};
function cz(e) {
    let { channel: n, userDescription: t, entry: i, disableGameProfileLinks: r, onUserPopoutClosed: s } = e,
        o = n?.guild_id,
        { displayParticipants: d, participant1: c, participant2: u, numOtherParticipants: h } = (0, cT.A)(i, 3),
        m = (0, A.bG)([ee.default], () => ee.default.getUser(i.author_id)),
        { streamPreviewUrl: p } = (0, cN.A)(i),
        g = [c, u];
    return (0, l.jsxs)("div", {
        className: cG.MH,
        children: [
            (0, l.jsxs)("div", {
                className: cG.WP,
                children: [
                    (0, l.jsx)(dQ.A, {
                        maxUsers: 3,
                        users: d,
                        guildId: o,
                        size: d1._3.SIZE_24,
                        hideOverflowCount: !0,
                        disableUsernameTooltip: !0,
                        onUserPopoutRequestClose: s,
                    }),
                    (0, l.jsx)(d2.h, { size: 8, horizontal: !0 }),
                    (0, l.jsx)(R.D, {
                        variant: "heading-xs/medium",
                        className: a()(cG.Xn, cG.zA),
                        children: z.intl.format(t, {
                            user0: ai.Ay.getName(o, n?.id, g[0]),
                            user1: ai.Ay.getName(o, n?.id, g[1]),
                            countOthers: h,
                            countOthersHook: (e, n) =>
                                (0, l.jsx)(
                                    _.E,
                                    { variant: "body-sm/medium", className: a()(cG.Mj, cG.nk), children: e },
                                    n,
                                ),
                            name0Hook: (e, t) =>
                                (0, l.jsx)(
                                    cj.A,
                                    {
                                        textClassName: a()(cG.Mj, cG.nk),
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
                                    cj.A,
                                    {
                                        textClassName: a()(cG.Mj, cG.nk),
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
            null != p && (0, l.jsx)(cl.Ay, { size: cl.Ay.Sizes.SMALL }),
            null != m && (0, l.jsx)(cO.A, { user: m, channel: n, guildId: o, entry: i, disableGameProfileLinks: r }),
        ],
    });
}
function cX(e) {
    let { children: n, onClick: t } = e;
    return null == t ? n : (0, l.jsx)(t3.D, { className: cG.Zw, onClick: t, children: n });
}
function cq(e) {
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
        I = (0, cb.zD)(x),
        E = I ? x.extra?.application_id : void 0,
        C = (0, cu.W)();
    null != C && (E = C);
    let y = (0, ca.A)(
            {
                location: "ContentPopout",
                applicationId: h ? void 0 : E,
                source: cs.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: x.author_id,
            },
            { onOpened: () => g?.(dk.PA.OPENED_GAME_PROFILE) },
        ),
        { largeImage: b, smallImage: j } = (0, cy.nO)({
            entry: x,
            showCoverImage: m,
            trackingSource: "memberlist_content_popout",
        }),
        v = (0, A.bG)([cc.A], () => cc.A.getDetectableIdsToApplicationIds()),
        S = I ? y : void 0,
        T = r.useContext(cF);
    return (0, l.jsxs)("div", {
        className: cG.au,
        children: [
            (0, l.jsx)(cz, { disableGameProfileLinks: h, ...f, onUserPopoutClosed: p }),
            (0, l.jsxs)(cB, {
                backgroundImgSrc: b?.src,
                children: [
                    (0, l.jsxs)("div", {
                        className: cG.CG,
                        children: [
                            (0, l.jsx)("div", {
                                className: cG.Fb,
                                children: (0, l.jsx)(c_.d, {
                                    image: b,
                                    smallImage: j,
                                    aspectRatio: m ? "none" : void 0,
                                    onClick: o ?? S,
                                    size: c_.w.SIZE_72,
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: cG.iC,
                                children: [
                                    (0, l.jsx)(cX, {
                                        onClick: d ?? S,
                                        children: (0, l.jsx)(R.D, {
                                            id: T,
                                            variant: "heading-sm/medium",
                                            className: a()(cG.$2, { [cG.bC]: null != u }),
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cX, {
                                              onClick: c ?? S,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cG.LG,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(d2.h, { size: 8 }),
                                    i,
                                ],
                            }),
                            (0, l.jsx)("div", { className: cG.hO, children: u }),
                        ],
                    }),
                    s,
                ],
            }),
            null != E && null != v[E]
                ? (0, l.jsx)(cU, {
                      className: cG.zu,
                      applicationId: E,
                      userIds: [x.author_id],
                      location: "content_popout",
                      guildId: f.channel?.guild_id,
                      channelId: f.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: ok.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
function cK(e) {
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
        { actionString: p, canWatch: g } = (0, co.K)(a),
        { entry: f } = m,
        x = (0, cb.zD)(f),
        I = x ? f.extra?.application_id : void 0,
        E = (0, cu.W)();
    null != E && (I = E);
    let C = (0, ca.A)(
            {
                location: "ContentPopout",
                applicationId: I,
                source: cs.GameProfileSources.ActivityCard,
                trackEntryPointImpression: !0,
                sourceUserId: f.author_id,
            },
            { onOpened: () => h?.(dk.PA.OPENED_GAME_PROFILE) },
        ),
        y = x ? C : void 0,
        { activity: b, activityApplication: j, fallbackApplication: v } = (0, cS.A)(f),
        { largeImage: S, smallImage: T } = (0, cy.D8)(b, j ?? v),
        { largeImage: N } = (0, cy.nO)({ entry: f, trackingSource: "memberlist_streaming_content_popout" }),
        L = (0, A.bG)([cc.A], () => cc.A.getDetectableIdsToApplicationIds()),
        M = r.useContext(cF);
    return (0, l.jsxs)("div", {
        className: cG.au,
        children: [
            (0, l.jsx)(cz, { ...m, onUserPopoutClosed: u }),
            (0, l.jsxs)(cB, {
                backgroundImgSrc: N?.src,
                className: cG.uR,
                children: [
                    (0, l.jsx)(cX, {
                        onClick: g
                            ? () => {
                                  (l3.default.selectVoiceChannel(a.channelId), (0, d9.Nl)(a));
                              }
                            : void 0,
                        children: (0, l.jsxs)("div", {
                            className: cG.nh,
                            children: [
                                (0, l.jsx)(cd.A, { className: cG.j7, stream: a }),
                                g &&
                                    (0, l.jsx)("div", {
                                        className: cG.NE,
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
                        className: cG.$6,
                        children: [
                            null != S &&
                                (0, l.jsx)("div", {
                                    className: cG.Fb,
                                    children: (0, l.jsx)(c_.d, {
                                        image: S,
                                        smallImage: T,
                                        onClick: o ?? y,
                                        size: c_.w.SIZE_72,
                                    }),
                                }),
                            (0, l.jsxs)("div", {
                                className: cG.gv,
                                children: [
                                    (0, l.jsx)(cX, {
                                        onClick: d ?? y,
                                        children: (0, l.jsx)(R.D, {
                                            id: M,
                                            variant: "heading-sm/semibold",
                                            className: cG.nk,
                                            lineClamp: 3,
                                            children: n,
                                        }),
                                    }),
                                    null != t
                                        ? (0, l.jsx)(cX, {
                                              onClick: c ?? y,
                                              children: (0, l.jsx)(_.E, {
                                                  variant: "body-sm/normal",
                                                  className: cG.zA,
                                                  children: t,
                                              }),
                                          })
                                        : null,
                                    (0, l.jsx)(d2.h, { size: 8 }),
                                    i,
                                ],
                            }),
                        ],
                    }),
                    s,
                ],
            }),
            null != I && null != L[I]
                ? (0, l.jsx)(cU, {
                      className: cG.zu,
                      applicationId: I,
                      userIds: [f.author_id],
                      location: "content_popout",
                      guildId: m.channel?.guild_id,
                      channelId: m.channel?.id,
                      numWishlistItems: 3,
                      cardSpec: ok.Z.SIZE_90,
                  })
                : null,
        ],
    });
}
var c$ = t(299846);
let cQ = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r, disableActivityProfileLinks: s } = e,
        { user: a, details: o, activity: d, embeddedActivity: c } = (0, c$.u)(t);
    function u() {
        (0, dX.hg)(t.extra.application_id);
    }
    let { data: h } = (0, ns.YY)(t.extra.application_id),
        A = (0, dY.Ay)({ application: h, analyticsLocations: [O.A.MEMBER_LIST_ACTIVITY_CONTENT_POPOUT] });
    if (null == a) return null;
    let m = (0, l.jsx)(dK.iT, { location: dK.N5.POPOUT, entry: t }),
        p = (0, l.jsx)(cq, {
            channel: n,
            userDescription: (0, dq.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
            title: t.extra.activity_name,
            subtitle: o,
            badges: m,
            entry: t,
            showCoverImage: !1,
            onClickTitle: s ? void 0 : u,
            onClickSubtitle: s ? void 0 : u,
            onClickThumbnail: s ? void 0 : u,
        }),
        g = (0, dV.A)(d, eo.jUm.JOIN) || (0, dW.A)(d),
        x = g
            ? (0, l.jsx)(dz.A, {
                  embeddedActivity: c,
                  activity: d,
                  user: a,
                  variant: "primary",
                  size: "md",
                  icon: dF.DoorEnterIcon,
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
                      icon: dH.CloudIcon,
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
                      icon: dB.AppsIcon,
                  }),
        C = [I, g && !s ? x : E].filter(r8.Vq);
    return (0, l.jsxs)(cH, {
        children: [
            p,
            (0, l.jsx)(cV, {
                children: (0, l.jsx)(cW, {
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
var cZ = t(322789),
    cJ = t(808380),
    c0 = t(687966),
    c1 = t(39623),
    c2 = t(960076),
    c3 = t(73963),
    c6 = t(404598),
    c7 = t(139286);
function c8(e) {
    let { application: n, analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(t),
        r = (0, dY.Ay)({ application: n, analyticsLocations: i });
    return (
        (0, c7.A)({
            name: c6.ImpressionNames.CLOUD_PLAY_CTA,
            type: c6.ImpressionTypes.VIEW,
            properties: { location_stack: i },
        }),
        (0, l.jsx)(
            f.$,
            {
                variant: "primary",
                size: "md",
                icon: dH.CloudIcon,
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
var c9 = t(607781),
    c4 = t(648246),
    c5 = t(308335),
    ue = t(790381),
    un = t(266080),
    ut = t(522978),
    ui = t(417869);
function ul(e) {
    let n = (0, A.bG)([ui.A], () => ui.A.getAccounts().some((n) => n.type === e)),
        t = r.useCallback(() => {
            if (null == e) return null;
            (0, ut.A)({ platformType: e, location: "Member List Content Popout" });
        }, [e]);
    if (null != e) return n ? void 0 : t;
}
var ur = t(18282);
let us = [...cZ.n, dK.Yq],
    ua = {
        [cJ.Y.DESKTOP]: null,
        [cJ.Y.LINUX]: null,
        [cJ.Y.MACOS]: null,
        [cJ.Y.ROBLOX]: null,
        [cJ.Y.NINTENDO]: null,
        [cJ.Y.IOS]: null,
        [cJ.Y.ANDROID]: null,
        [cJ.Y.XBOX]: un.A,
        [cJ.Y.PLAYSTATION]: ue.A,
    },
    uo = function (e) {
        let {
                channel: n,
                entry: t,
                disableGameProfileLinks: i,
                onReaction: r,
                onVoiceChannelPreview: s,
                onUserPopoutClosed: a,
                trackRankingItemInteraction: o,
            } = e,
            { user: d, details: c, appName: u, activity: h, embeddedActivity: A } = (0, c$.u)(t),
            { streamPreviewUrl: m, stream: p } = (0, cN.A)(t),
            g = t.extra.platform,
            f = t.extra.application_id,
            x = null != g ? ua[g] : null,
            I = ul(g === cJ.Y.XBOX ? eo.fg2.XBOX : g === cJ.Y.PLAYSTATION ? eo.fg2.PLAYSTATION : void 0),
            { data: E } = (0, ns.YY)(f),
            C = (0, c3.A)(f),
            { analyticsLocations: y } = (0, P.Ay)(O.A.MEMBER_LIST_GAMING_CONTENT_POPOUT),
            b = (0, dY.JC)(E),
            j = (0, c5.o)(h?.application_id ?? A?.applicationId ?? E?.id);
        if (null == d) return null;
        let _ = (0, l.jsx)(dK.mG, {
                location: null == m ? dK.N5.POPOUT : dK.N5.STREAMING_POPOUT,
                children: us.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
            }),
            v =
                null == p
                    ? (0, l.jsx)(cq, {
                          channel: n,
                          headerIcons:
                              null == x
                                  ? null
                                  : (0, l.jsx)(ur.A, { onClick: I, Icon: x, "aria-label": z.intl.string(z.t.YR4cHH) }),
                          userDescription: (0, dq.JM)(t) ? z.t.vPg1JT : z.t.rPqqts,
                          title: u,
                          subtitle: c,
                          badges: _,
                          entry: t,
                          disableGameProfileLinks: i,
                          onUserPopoutClosed: a,
                          trackRankingItemInteraction: o,
                          children:
                              C.length > 0
                                  ? (0, l.jsx)(c9.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      })
                    : (0, l.jsx)(cK, {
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
                                  ? (0, l.jsx)(c9.A, {
                                        distributorCTAConfigs: C,
                                        applicationId: f,
                                        analyticsLocations: y,
                                        buttonVariant: "overlay-primary",
                                    })
                                  : null,
                      }),
            S =
                !j && b
                    ? (0, l.jsx)(
                          c8,
                          { application: E, analyticsLocation: O.A.MEMBER_LIST_GAMING_CONTENT_POPOUT },
                          "cloud-play",
                      )
                    : null,
            T = [
                null == S && ((0, dV.A)(h, eo.jUm.JOIN) || (0, dW.A)(h))
                    ? (0, l.jsx)(
                          dz.A,
                          { activity: h, user: d, variant: "primary", size: "md", icon: c0.GameControllerIcon },
                          "join",
                      )
                    : null,
                (0, c2.A)(h)
                    ? (0, l.jsx)(c4.A, { activity: h, size: "md", variant: "primary", icon: c1.EyeIcon }, "watch")
                    : null,
                S,
            ].filter(r8.Vq);
        return (0, l.jsxs)(cH, {
            children: [
                v,
                (0, l.jsx)(cV, {
                    children: (0, l.jsx)(cW, {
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
    ud = (0, t(196765).v)((e) => ({ activeEntryId: null, setActiveEntryId: (n) => e({ activeEntryId: n }) }));
function uc(e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e,
        { data: s } = (0, ns.YY)(n.extra.application_id),
        { analyticsLocations: a } = (0, P.Ay)(O.A.CLOUD_PLAY_POPOVER),
        o = (0, dY.Ay)({ application: s, analyticsLocations: a }),
        d = (0, ij.HX)(m.M.CLOUD_PLAY_NEW_BADGE),
        c = null != o && !d && t,
        { activeEntryId: u, setActiveEntryId: h } = ud(),
        A = u === n.id,
        p = c && A ? [m.M.CLOUD_PLAY_POPOVER] : [],
        [g, f] = (0, a$.kn)(p),
        x = g === m.M.CLOUD_PLAY_POPOVER;
    (r.useEffect(() => {
        c && null === u && h(n.id);
    }, [u, c, n.id, h]),
        r.useEffect(
            () => () => {
                x && (f(ra.i.USER_DISMISS), h(null));
            },
            [x, f, h],
        ));
    let [I, E] = r.useState(!1);
    return (
        x && !I && E(!0),
        (0, c7.A)(
            {
                name: c6.ImpressionNames.CLOUD_PLAY_CTA,
                type: c6.ImpressionTypes.VIEW,
                properties: { location_stack: a },
            },
            { disableTrack: !I },
            [I],
        ),
        (0, l.jsx)(lJ.A, {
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
                    icon: dH.CloudIcon,
                    text: z.intl.string(z.t["jaYS/h"]),
                    onClick: function () {
                        o?.();
                    },
                },
            ],
            onRequestClose: function () {
                (f(ra.i.USER_DISMISS), h(null));
            },
        })
    );
}
let uu = function (e) {
    let { entry: n, isFirstApplicationOccurrence: t, targetElementRef: i } = e;
    return (0, l.jsx)(uc, { entry: n, targetElementRef: i, isFirstApplicationOccurrence: t });
};
var uh = t(363670),
    uA = t(205327),
    um = t(52133),
    up = t(835723),
    ug = t(172710),
    uf = t(655116),
    ux = t(763758),
    uI = t(286617),
    uE = t(533207),
    uC = t(121090),
    uy = t(261020),
    ub = t(693879),
    uj = t(809854),
    u_ = t(272984),
    uv = t(170699);
function uS(e) {
    let { activity: n } = e,
        t = n.timestamps,
        { now: i } = (0, uj.e)(),
        { durationTimestamp: s, seekBarStyles: a } = r.useMemo(() => {
            let { start: e, end: t } = n.timestamps ?? {};
            if (null == e || null == t) return {};
            let l = Math.min(t, i),
                r = t - e,
                s = Math.floor((Math.max(l - e, 0) / r) * 100);
            return { seekBarStyles: { width: `${s}%` }, durationTimestamp: (0, dq.W6)({ start: 0 }, r) };
        }, [n, i]);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              className: uv.lu,
              children: [
                  (0, l.jsx)(ub.z, { entry: t }),
                  (0, l.jsx)("div", { className: uv.Lt, children: (0, l.jsx)("div", { className: uv.Vp, style: a }) }),
                  (0, l.jsx)(_.E, {
                      className: uv.vE,
                      variant: "body-xs/normal",
                      tabularNumbers: !0,
                      color: void 0,
                      children: s,
                  }),
              ],
          });
}
function uT(e) {
    let n,
        t,
        i,
        r,
        { channel: s, entry: a, closePopout: o, onReaction: d, onVoiceChannelPreview: c } = e,
        { activity: u, currentEntry: h, artist: m, title: p, user: g, isPodcast: x } = (0, uh.u7)(a),
        I = ul(eo.fg2.SPOTIFY),
        E = (0, A.bG)(
            [uf.A, rX.default],
            () => (u?.type === dr.$.LISTENING && null != g ? (0, uI.A)(uf.A, rX.default, g, u) : void 0),
            [u, g],
            um.A,
        );
    if (null == u || null == h) return null;
    let C = m,
        y = [];
    if (h.media.provider === uA.X.SPOTIFY) {
        let { external_id: e, external_parent_id: s } = h.media;
        ((t = x ? () => (0, uy.n)(u_.M0.EPISODE, e) : () => (0, ug.Mp)(u)),
            x ? "" !== s && (i = r = () => (0, uy.n)(u_.M0.SHOW, s)) : (r = () => (0, ug.QX)(u, g.id)),
            (n = () => {
                null != I ? I() : t?.();
            }),
            x ||
                (C = (0, l.jsx)(ux.A, {
                    artists: m,
                    canOpen: null != u.sync_id,
                    linkClassName: cG.zA,
                    onOpenSpotifyArtist: function (e) {
                        null != u && null != g && (0, ug.mN)(u, g.id, e);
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
                            icon: up.UserPlayIcon,
                            onClick: function () {
                                null != E && ((0, uE.A)(E, u_.Qp.USER_ACTIVITY_SYNC), o());
                            },
                        },
                        "listen-along",
                    ),
                ));
    }
    let b = (0, l.jsx)(cq, {
        onClickThumbnail: r,
        channel: s,
        entry: a,
        headerIcons:
            h.media.provider === uA.X.SPOTIFY
                ? (0, l.jsx)(ur.A, { onClick: n, "aria-label": z.intl.string(z.t.rRffNz), Icon: uC.A })
                : null,
        userDescription: (0, dq.JM)(a) ? z.t.Tzx5D2 : z.t.CcVI1T,
        title: p,
        onClickTitle: t,
        subtitle: C,
        onClickSubtitle: i,
        badges: null,
        children: u.timestamps?.start != null && (0, l.jsx)(uS, { activity: u }),
    });
    return (0, l.jsxs)(cH, {
        children: [
            b,
            (0, l.jsx)(cV, {
                children: (0, l.jsx)(cW, {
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
var uN = t(903134),
    uR = t(56121),
    uL = t(263577),
    uM = t(868065),
    uO = t(804779);
let uP = [dK.Y8],
    uD = [uR.j.WEEK],
    uk = r.memo(function (e) {
        let { entry: n, channel: t, selected: i } = e,
            { largeImage: r } = (0, cy.nO)({ entry: n, trackingSource: "memberlist_top_artist_content_row" }),
            s = (0, dq.TQ)(n);
        return null != s && (0, r8.S1)(s, uD)
            ? (0, l.jsxs)(uM.Zp, {
                  selected: i,
                  children: [
                      (0, l.jsxs)(uM.UA, {
                          children: [
                              (0, l.jsx)(uM.Hp, { entry: n, channelId: t.id, guildId: t.guild_id }),
                              (0, l.jsx)(uM.ZB, { children: n.extra.artist.name }),
                              (0, l.jsx)(dK.mG, {
                                  location: dK.N5.CARD,
                                  children: uP.map((e, t) => (0, l.jsx)(e, { entry: n }, t)),
                              }),
                          ],
                      }),
                      (0, l.jsx)(uL.V, { src: r?.src, size: 48, className: uO.xn }),
                  ],
              })
            : null;
    });
var uw = t(210528);
let uG = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        { parent_title: s, provider: a } = t.extra.media,
        o = t.extra.artist.name,
        d = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        c = (0, dq.TQ)(t),
        u = ul(eo.fg2.SPOTIFY);
    if (null == d || !(0, r8.S1)(c, uD)) return null;
    function h() {
        let e = u_.M0.ALBUM,
            n = uw.A.isProtocolRegistered()
                ? u_.RQ.PLAYER_OPEN(e, t.extra.media.external_parent_id)
                : u_.RQ.WEB_OPEN(e, t.extra.media.external_parent_id);
        window.open(n);
    }
    return (0, l.jsxs)(cH, {
        children: [
            (0, l.jsx)(cq, {
                onClickTitle: h,
                onClickSubtitle: function () {
                    let e = u_.M0.ARTIST,
                        n = uw.A.isProtocolRegistered()
                            ? u_.RQ.PLAYER_OPEN(e, t.extra.artist.external_id)
                            : u_.RQ.WEB_OPEN(e, t.extra.artist.external_id);
                    window.open(n);
                },
                onClickThumbnail: h,
                channel: n,
                entry: t,
                headerIcons:
                    a === uA.X.SPOTIFY
                        ? (0, l.jsx)(ur.A, { onClick: u, Icon: uC.A, "aria-label": z.intl.string(z.t["0ZB/XE"]) })
                        : null,
                userDescription: z.t.CcVI1T,
                title: s,
                subtitle: o,
                badges: (0, l.jsx)(dK.mG, {
                    location: dK.N5.POPOUT,
                    children: uP.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
            }),
            (0, l.jsx)(cV, {
                children: (0, l.jsx)(cW, { onReaction: i, onVoiceChannelPreview: r, user: d, channel: n, entry: t }),
            }),
        ],
    });
};
var uU = t(977001);
let uF = function (e) {
    let { channel: n, entry: t, disableGameProfileLinks: i, onReaction: r, onVoiceChannelPreview: s } = e,
        { user: a, details: o, appName: d } = (0, c$.u)(t),
        c = (0, dq.ty)(t),
        u = (0, dq.TQ)(t);
    if (null == a || null == c || null == u || !(0, uU._E)(u)) return null;
    let h = null != t.extra.platform ? ua[t.extra.platform] : null;
    return (0, l.jsxs)(cH, {
        children: [
            (0, l.jsx)(cq, {
                channel: n,
                headerIcons: null == h ? null : (0, l.jsx)(ur.A, { Icon: h, "aria-label": z.intl.string(z.t.YR4cHH) }),
                entry: t,
                userDescription: z.t.rPqqts,
                title: d,
                subtitle: o,
                badges: (0, l.jsx)(dK.mG, {
                    location: dK.N5.POPOUT,
                    children: uU.ac.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                }),
                disableGameProfileLinks: i,
            }),
            (0, l.jsx)(cV, {
                children: (0, l.jsx)(cW, { onReaction: r, onVoiceChannelPreview: s, user: a, channel: n, entry: t }),
            }),
        ],
    });
};
var uH = t(514243),
    uB = t(347306),
    uV = t(421682);
let uW = function (e) {
    let { channel: n, entry: t, onReaction: i, onVoiceChannelPreview: r } = e,
        s = (0, A.bG)([ee.default], () => ee.default.getUser(t.author_id)),
        a = ul(eo.fg2.CRUNCHYROLL);
    function o() {
        if (null == t.extra.url) return;
        let e = sF.A.safeParseWithQuery(t.extra.url);
        null != e && null != e.protocol && null != e.hostname && (0, uV.h)({ href: sF.A.format(e), trusted: !1 });
    }
    return null == s
        ? null
        : (0, l.jsxs)(cH, {
              children: [
                  (0, l.jsx)(cq, {
                      channel: n,
                      entry: t,
                      userDescription: (0, dq.JM)(t) ? z.t["LH+Z3y"] : z.t.YuKgml,
                      title: t.extra.media_title,
                      subtitle: t.extra.media_subtitle,
                      headerIcons: (0, l.jsx)(ur.A, {
                          onClick: a,
                          Icon: uB.CrunchyrollNeutralIcon,
                          "aria-label": z.intl.string(z.t.jdJYXw),
                      }),
                      badges: (0, l.jsx)(dK.mG, {
                          location: dK.N5.POPOUT,
                          children: uH.R.map((e, n) => (0, l.jsx)(e, { entry: t }, n)),
                      }),
                      onClickTitle: o,
                      onClickThumbnail: o,
                  }),
                  (0, l.jsx)(cV, {
                      children: (0, l.jsx)(cW, {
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
function uY(e) {
    return e?.type === dD.S9.CONTENT_INVENTORY
        ? e.entry.content_type === dd.ContentInventoryEntryType.PLAYED_GAME && null != e.entry.applicationWidgetPreview
            ? 104
            : 72
        : 0;
}
function uz(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case dd.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(cZ.A, { ...t, entry: n });
        case dd.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uH.A, { ...t, entry: n });
        case dd.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uU.Ay, { ...t, entry: n });
        case dd.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uk, { ...t, entry: n });
        case dd.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(uh.Ay, { ...t, entry: n });
        case dd.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(dU.A, { ...t, entry: n });
        default:
            return null;
    }
}
function uX(e) {
    let { entry: n, targetElementRef: t, ...i } = e;
    return n.content_type === dd.ContentInventoryEntryType.PLAYED_GAME
        ? (0, l.jsx)(uu, {
              entry: n,
              targetElementRef: t,
              isFirstApplicationOccurrence: i.isFirstApplicationOccurrence ?? !1,
          })
        : null;
}
function uq(e) {
    let { closePopout: n, ...t } = e;
    return (0, l.jsx)(uK, {
        onReaction: (e, i) => {
            (t.trackRankingItemInteraction(e, { destinationChannelId: i.id, destinationGuildId: i.guild_id }), n());
        },
        closePopout: n,
        onVoiceChannelPreview: (e) => {
            t.trackRankingItemInteraction(dk.PA.VOICE_CHANNEL_PREVIEWED, {
                destinationChannelId: e.id,
                destinationGuildId: e.guild_id,
            });
        },
        ...t,
    });
}
function uK(e) {
    let { entry: n, ...t } = e;
    switch (n.content_type) {
        case dd.ContentInventoryEntryType.PLAYED_GAME:
            return (0, l.jsx)(uo, { ...t, entry: n });
        case dd.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, l.jsx)(uW, { ...t, entry: n });
        case dd.ContentInventoryEntryType.TOP_GAME:
            return (0, l.jsx)(uF, { ...t, entry: n });
        case dd.ContentInventoryEntryType.TOP_ARTIST:
            return (0, l.jsx)(uG, { ...t, entry: n });
        case dd.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, l.jsx)(uT, { ...t, entry: n });
        case dd.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, l.jsx)(cQ, { ...t, entry: n });
        default:
            return null;
    }
}
let u$ = r.memo(function (e) {
    let { index: n, ref: i, ...s } = e,
        a = r.useRef(null),
        [o, d] = r.useState("default"),
        [c, h] = r.useState(!1),
        m = (0, y.rm)(`${n}`),
        p = ee.default.getCurrentUser()?.isStaff(),
        { isRich: g, appName: f } = (0, c$.u)(s.entry);
    !(function (e) {
        let { markAsVisible: n } = r.useContext(dI);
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
        [E, b] = r.useState(!1),
        [j, _] = r.useState(!1),
        v = (0, A.bG)([M.Ay], () => M.Ay.keyboardModeEnabled);
    (r.useEffect(() => {
        E && v && _(!0);
    }, [E, v]),
        r.useLayoutEffect(() => {
            null != a.current && h(!0);
        }, []));
    let S = r.useCallback(
            (e) => {
                p &&
                    (0, C.L3)(e, async () => {
                        let { default: e } = await t.e(789346).then(t.bind(t, 949881));
                        return () => (0, l.jsx)(e, { entry: s.entry, requestId: s.requestId });
                    });
            },
            [s, p],
        ),
        T = r.useCallback(() => {
            d(String(Date.now()));
        }, []),
        N = r.useCallback(
            function (e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                dG(e, { ...x, ...n });
            },
            [x],
        ),
        R = r.useMemo(
            () =>
                u().throttle(
                    (e) => {
                        dG(dk.PA.CARD_POPOUT_OPEN, e);
                    },
                    2e3,
                    { leading: !0, trailing: !1 },
                ),
            [],
        ),
        L = r.useCallback(() => {
            ((I.current = !1),
                setTimeout(() => {
                    I.current || (b(!1), _(v));
                }, 100));
        }, [v]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            c && (0, l.jsx)(uX, { ...s, targetElementRef: a }),
            (0, l.jsx)("div", {
                ref: i,
                onMouseEnter: () => {
                    ((I.current = !0),
                        setTimeout(() => {
                            (I.current && b(!0), R(x));
                        }, 100));
                },
                onMouseLeave: L,
                children: (0, l.jsx)(nU.Y, {
                    targetElementRef: a,
                    renderPopout: (e) => {
                        let { closePopout: n } = e;
                        return (0, l.jsx)(uN.J.Provider, {
                            value: L,
                            children: (0, l.jsx)(uq, {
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
                    onRequestOpen: () => R(x),
                    onRequestClose: () => {
                        j && L();
                    },
                    spacing: 8,
                    children: (e, n) => {
                        let { isShown: t } = n;
                        return (0, l.jsx)(t3.D, {
                            ...e,
                            ...m,
                            role: "button",
                            innerRef: a,
                            focusProps: { offset: { top: 4, bottom: 4, left: 4, right: 4 } },
                            onClick: () => {
                                E || b(!0);
                            },
                            onContextMenu: S,
                            children: (0, l.jsx)(uz, {
                                ...s,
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
var uQ = t(531685),
    uZ = t(99066),
    uJ = t(376261),
    u0 = t(574520),
    u1 = t(99753),
    u2 = t(136722),
    u3 = t(949744);
let u6 = [],
    u7 = new Set(),
    u8 = new Set();
var u9 = t(214693);
let u4 = new Set([
    dd.ContentInventoryEntryType.PLAYED_GAME,
    dd.ContentInventoryEntryType.WATCHED_MEDIA,
    dd.ContentInventoryEntryType.TOP_GAME,
    dd.ContentInventoryEntryType.TOP_ARTIST,
    dd.ContentInventoryEntryType.LISTENED_SESSION,
    dd.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var u5 = t(498642);
let he = (0, aJ.mj)({
    name: "2026-10-contextual-referrals-server-channel-member-list",
    kind: "user",
    defaultConfig: { showEmbed: !1 },
    variations: { 0: { showEmbed: !1 }, 1: { showEmbed: !0 } },
});
var hn = t(293860);
let ht = { cooldownDurationMs: 60 * rW.A.Millis.DAY };
function hi(e) {
    let { guildId: n } = e,
        t = (function (e) {
            let { isInTreatment: n } = {
                    isInTreatment: he.useConfig({ location: "ContextualReferralServerChannelMemberListEmbed" })
                        .showEmbed,
                },
                { isBaseEligible: t } = r$(),
                i = (0, A.bG)([u5.A], () => u5.A.getMemberCount(e), [e]);
            return null != e && !!t && !!n && null != i && !(i >= 200);
        })(n);
    return (0, l.jsx)(l8.zJ, {
        contentType: t ? m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED : null,
        timeRecurringConfig: ht,
        groupName: ra.m.MEMBER_LIST_HEADER,
        bypassAutoDismiss: !0,
        children: (e) => {
            let { visibleContent: n, markAsDismissed: t } = e;
            return n !== m.M.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST_EMBED
                ? null
                : (0, l.jsx)(r2, {
                      className: hn.K,
                      analyticsLocation: O.A.CONTEXTUAL_REFERRAL_SERVER_CHANNEL_MEMBER_LIST,
                      markAsDismissed: t,
                      title: z.intl.string(z.t.GCMMir),
                      body: z.intl.string(z.t["0gqEHu"]),
                  });
        },
    });
}
var hl = t(728321),
    hr = t(282006);
let hs = es.Ay.getEnableHardwareAcceleration(),
    ha = { origin: { x: 38, y: 11 }, targetWidth: 232, targetHeight: 40, offset: { x: 0, y: 0 } },
    ho = r.memo(function (e) {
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
                ...b
            } = e,
            _ = r.useRef(null),
            [v, S] = r.useState(!1),
            T = null != E ? new Date(E) : null,
            { analyticsLocations: N } = (0, P.Ay)(),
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
                            n = rr.A.isInChannel(eG.Ay.getVoiceChannelId(), c.id);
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
            M = r.useCallback(() => {
                let e = `@${er.Ay.getUserTag(c, { decoration: "never" })}`,
                    n = `<@${c.id}>`;
                (ei._.dispatch(eo.jej.TEXTAREA_FOCUS, { channelId: p.id }),
                    ei._.dispatchToLastSubscribed(eo.jej.INSERT_TEXT, { plainText: e, rawText: n }),
                    L.A.startTyping(p.id));
            }, [c, p.id]),
            O = r.useCallback(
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
            position: j.Fr ? "window_center" : "left",
            spacing: 16,
            onShiftClick: M,
            shouldShow: v,
            onRequestClose: () => {
                S(!1);
            },
            children: (e) => {
                let { onClick: t, onMouseDown: r, ...a } = e;
                return (0, l.jsx)(ea.A, {
                    ref: _,
                    className: ec.Dc,
                    onContextMenu: R,
                    shouldAnimateStatus: hs,
                    user: c,
                    currentUser: u,
                    nick: d,
                    status: m,
                    activities: h,
                    applicationStream: A,
                    isOwner: o,
                    premiumSince: T,
                    colorString: n,
                    colorStrings: i,
                    colorRoleName: s,
                    isTyping: f,
                    channel: p,
                    guildId: g,
                    isMobile: x,
                    isVR: I,
                    onClickPremiumGuildIcon: O,
                    selected: v,
                    itemProps: b,
                    nameplate: y,
                    onClick: (e) => {
                        e.shiftKey ? M?.() : S((e) => !e);
                    },
                    onMouseDown: (e) => {
                        v ? e.stopPropagation() : r?.(e);
                    },
                    ...a,
                });
            },
        });
    }),
    hd = r.memo(function (e) {
        let { colorRoleId: n, ...t } = e,
            { channel: i, user: r, index: s } = e,
            a = (0, y.rm)(`${s}`),
            o = (0, A.bG)([J.A], () => J.A.isTyping(i.id, r.id)),
            d = (0, A.bG)([ee.default], () => ee.default.getCurrentUser()),
            c = (0, A.bG)([V.A], () => (null != n ? V.A.getRole(i.guild_id, n)?.name : void 0), [i, n]),
            u = (0, D.r)({ user: r, guildId: i.guild_id });
        return (0, l.jsx)(ho, { ...t, ...a, isTyping: o, currentUser: d, colorRoleName: c, nameplate: u });
    });
function hc(e) {
    let { index: n } = e,
        t = (0, y.rm)(`${n}`);
    return (0, l.jsx)(ea.A, { itemProps: t });
}
class hu extends r.Component {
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
        if (s?.id === dT) return (0, r.createElement)(dO, { ...s, key: `section-${n}` });
        if (0 === n) {
            let { key: e } = s;
            return (0, l.jsx)(
                hl.A,
                {
                    tutorialId: "whos-online",
                    position: "left",
                    inlineSpecs: ha,
                    children: (0, r.createElement)(hr.Y, {
                        ...s,
                        key: `section-${e}`,
                        guildId: i.guild_id,
                        className: ec.lL,
                    }),
                },
                `section-${n}`,
            );
        }
        return (0, r.createElement)(hr.Y, { ...s, key: `section-${n}`, guildId: i.guild_id, className: ec.lL });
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
            if (null != n && n.type === dD.S9.CONTENT_INVENTORY) {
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
            if (s.type === dD.S9.MEMBER && "user" in s) {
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
                    hd,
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
            if (s.type === dD.S9.CONTENT_INVENTORY) {
                let e = `content-inventory-${s.entry.id}`;
                null != s.entry.original_id && (e += `-${s.entry.original_id}`);
                let n = this.getFirstApplicationIdOccurrences().has(s.entry.id);
                return (0, l.jsx)(
                    u$,
                    { ...s, channel: this.props.channel, index: i, isFirstApplicationOccurrence: n },
                    e,
                );
            }
            if (s.type === dD.S9.HIDDEN_CONTENT_INVENTORY) return (0, l.jsx)(dP, {}, "content-inventory-hidden-entry");
        }
        return (0, l.jsx)(hc, { index: i }, `placeholder-${n}:${t}`);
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
        if (e?.id === dT) return e;
    };
    hasContentFeed = () => null != this.getContentFeedGroup();
    getRowHeightComputer = () => {
        let e = this.getContentFeedGroup(),
            { rowHeight: n } = this.props;
        if (null != e) {
            let { rows: t } = this.props,
                i = e.index;
            return function (e, l) {
                return 0 === e ? uY(t[i + 1 + l]) : n;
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
            .filter(r8.Vq);
        if (0 === t.length) return;
        let i = t.reduce(
            (e, n) => (
                n.type !== dD.S9.MEMBER ||
                    (e.num_users_visible++,
                    n.isMobileOnline && e.num_users_visible_with_mobile_indicator++,
                    null != n.activities &&
                        n.activities.length > 0 &&
                        (e.num_users_visible_with_activity++,
                        n.activities.some((e) => e.type === dr.$.PLAYING) && e.num_users_visible_with_game_activity++),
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
        return (0, l.jsx)(S.sk, {
            children: (r) =>
                (0, l.jsx)(sy.V0, {
                    children: (s) =>
                        (0, l.jsx)("aside", {
                            className: a()(ec.yg, ec.ML),
                            "aria-labelledby": s,
                            children: (0, l.jsx)(s5.F, {
                                component: (0, l.jsx)(ae.A, {
                                    children: (0, l.jsx)(s5.H, {
                                        id: s,
                                        children: z.intl.format(z.t.JBQxV6, {
                                            channel: (0, iv.m1)(t, ee.default, rl.A),
                                        }),
                                    }),
                                }),
                                children: (0, l.jsx)(y.PR, {
                                    children: (t) => {
                                        let { ref: s, role: o, ...d } = t;
                                        return (0, l.jsx)(
                                            T.OZ,
                                            {
                                                role: o,
                                                "aria-label": z.intl.string(z.t["9Oq93m"]),
                                                ref: (e) => {
                                                    ((this._list = e),
                                                        (this.props.listRef.current = e),
                                                        (s.current = e?.getScrollerNode() ?? null));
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
function hh(e) {
    let { channel: n, className: t } = e,
        { analyticsLocations: i } = (0, P.Ay)(O.A.MEMBER_LIST),
        s = (0, A.bG)([M.Ay], () => M.Ay.keyboardModeEnabled),
        o = (0, A.cf)([dD.Ay], () => dD.Ay.getProps(n.guild_id, n.id)),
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
                                i = (0, A.bG)([ew.A], () => ew.A.getChannel(t)),
                                l = i?.guild_id,
                                s = r.useRef(new Set()),
                                a = r.useMemo(() => {
                                    let e = new Set(n?.map((e) => e.author_id));
                                    return ((0, um.v)([...s.current], [...e]) || (s.current = e), s.current);
                                }, [n]);
                            r.useEffect(() => {
                                null != l &&
                                    Array.from(a).forEach((e) => {
                                        u3.A.requestMember(l, e);
                                    });
                            }, [a, l]);
                            let o = (0, A.yK)(
                                    [$.Ay],
                                    () => {
                                        if (null == l) return u6;
                                        let e = [];
                                        for (let n of a) $.Ay.isMember(l, n) && e.push(n);
                                        return e;
                                    },
                                    [a, l],
                                ),
                                d = r.useMemo(() => {
                                    if (null == i || 0 === o.length) return u7;
                                    let e = new Set();
                                    for (let n of o) {
                                        let t = el.cc({ user: n, context: i });
                                        u2.zy(t, Y.xB.VIEW_CHANNEL) && e.add(n);
                                    }
                                    return e;
                                }, [o, i]);
                            return r.useMemo(() => n?.filter((e) => d.has(e.author_id)), [n, d]);
                        })({
                            entries:
                                ((n = (0, u9.A)({ id: dk.X1.GLOBAL_FEED })),
                                (i = (0, A.yK)([u0.A], () => n?.filter((e) => !u0.A.isAuthorLeftVoice(e)) ?? [], [n])),
                                null == n ? void 0 : i),
                            channelId: e,
                        }),
                        { entries: a, filteredIds: o } =
                            ((t = r.useMemo(() => s?.filter((e) => u4.has(e.content_type)), [s])),
                            (l = (0, A.bG)(
                                [dv.A, u1.A],
                                () => {
                                    let e = u1.A.getDebugImpressionCappingDisabled();
                                    return !(0, uZ.sE)("useFilterImpressionCappedContent") || e
                                        ? u8
                                        : dv.A.getImpressionCappedItemIds();
                                },
                                [t],
                            )),
                            r.useMemo(() => {
                                if (null == t) return { entries: t, filteredIds: u8 };
                                let e = new Set();
                                return {
                                    entries: t.filter((n) => !!(0, dq.JM)(n) || !l.has(n.id) || (e.add(n.id), !1)),
                                    filteredIds: e,
                                };
                            }, [t, l])),
                        d = (0, A.bG)([u1.A], () => u1.A.getFeedRequestId(dk.X1.GLOBAL_FEED)),
                        c = r.useContext(dI).useInjectEntriesWithPreviewData(a),
                        u = r.useMemo(() => new Set(a?.map(u0.$)), [a]);
                    return {
                        requestId: d,
                        entries: r.useMemo(
                            () =>
                                c?.filter(
                                    (e) =>
                                        e.content_type !== dd.ContentInventoryEntryType.LAUNCHED_ACTIVITY ||
                                        u.has((0, u0.$)(e)),
                                ),
                            [c, u],
                        ),
                        impressionCappedEntryIds: o,
                    };
                })(l),
                h = (0, A.bG)([dv.A], () => dv.A.hidden),
                m = (0, A.bG)([uQ.A], () => uQ.A.isFocused()),
                p = (0, A.bG)([ew.A], () => ew.A.getChannel(l)),
                g = (0, A.bG)([ii.A], () => ii.A.getGuild(s), [s]),
                f = ((0, uJ.T)(g) ?? !1) && p?.isForumChannel() === !1,
                [x, I, E, C] = r.useMemo(() => {
                    let e;
                    if (null == c || 0 === c.length || null == d || !f) return [n, t, i];
                    let r = a ? c.length : 3,
                        u = c.slice(0, r);
                    e = h
                        ? [{ type: dD.S9.HIDDEN_CONTENT_INVENTORY }]
                        : u.map((e) => ({ type: dD.S9.CONTENT_INVENTORY, entry: e, requestId: d }));
                    let A = {
                        id: dT,
                        type: dD.S9.CONTENT_INVENTORY_GROUP,
                        key: dT,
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
                        feedHeight: e.map(uY).reduce((e, n) => e + n, 0),
                    };
                    return [[A, ...n], [...t, A, ...e], Math.random(), e];
                }, [l, c, a, n, s, d, t, i, h, f]),
                y = r.useRef(0),
                b = r.useRef(c),
                j = r.useRef(void 0),
                _ = r.useRef({ impressionCappedEntryIds: u }),
                v = r.useCallback(
                    (e) => {
                        let n = Math.floor(e / 72),
                            t = Math.min(C?.length ?? 0, n);
                        y.current = Math.max(y.current, t);
                    },
                    [C],
                );
            return (
                r.useEffect(() => {
                    b.current = c;
                }, [c]),
                r.useEffect(() => {
                    _.current = { impressionCappedEntryIds: u };
                }, [u]),
                r.useEffect(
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
                                (dw(eo.HAw.RANKING_ITEMS_SEEN_MUST_BE_SAMPLED, {
                                    request_id: d,
                                    first_shown_at: j.current,
                                    item_ids: n,
                                    surface_type: dk.UG.GUILD_MEMBER_LIST,
                                    channel_id: l,
                                    guild_id: s,
                                    all_item_ids: e,
                                    impression_capped_item_ids: [..._.current.impressionCappedEntryIds],
                                }),
                                (0, uZ.sE)("useInjectContentInventoryFeed") &&
                                    eq.h.dispatch({ type: "CONTENT_INVENTORY_TRACK_ITEM_IMPRESSIONS", itemIds: n }));
                        }
                    ),
                    [d, l, s, h, m, f],
                ),
                { groups: x, rows: I, version: E, updateMaxRowSeen: v }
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
    let g = (0, ds.W)("lg") + (0, ds.W)("xxs"),
        f = r.useCallback(
            (e, n) => {
                let t = m.current;
                if (null == t) return;
                let i = n === dN || n === dR ? 0 : parseInt(n, 10),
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
        E = (0, b.Ay)({ id: `members-${n.id}`, setFocus: f, isEnabled: s, scrollToStart: x, scrollToEnd: I });
    return (0, l.jsx)(P.f5, {
        value: i,
        children: (0, l.jsxs)("div", {
            ref: p,
            tabIndex: -1,
            className: a()(ec.kL, t),
            children: [
                (0, l.jsx)(hi, { guildId: n.guild_id }),
                (0, l.jsx)(y.hD, {
                    navigator: E,
                    children: (0, l.jsx)(hu, {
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
function hA(e) {
    let { channel: n, className: t } = e,
        i = r.useDeferredValue(n);
    return r.useMemo(() => (0, l.jsx)(dE, { children: (0, l.jsx)(hh, { channel: i, className: t }) }), [i, t]);
}
var hm = t(888904);
let hp = () => (
    r.useEffect(() => {
        eR.Ay.trackWithMetadata(eo.HAw.GUILD_OUTAGE_VIEWED, {});
    }, []),
    (0, l.jsxs)("div", {
        className: hm.kL,
        children: [
            (0, l.jsxs)(lZ.A, {
                keepToastsBelow: !0,
                toolbar: (0, l.jsx)(r.Fragment, {}),
                children: [
                    (0, l.jsx)(lZ.A.Icon, { icon: dJ.TextIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(lZ.A.Title, { children: z.intl.string(z.t["8LKchl"]) }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: hm.Qs,
                children: [
                    (0, l.jsx)(R.D, {
                        className: hm.Zd,
                        variant: "heading-lg/medium",
                        children: z.intl.string(z.t.m9gRVN),
                    }),
                    (0, l.jsx)(_.E, {
                        className: hm.fh,
                        variant: "body-md/normal",
                        children: z.intl.string(z.t.wC3j56),
                    }),
                ],
            }),
        ],
    })
);
var hg = t(909735),
    hf = t(377045),
    hx = t(108926),
    hI = t(746080);
t(886707);
var hE = t(516607),
    hC = t(999900);
function hy() {
    return (0, l.jsx)("div", { className: hC.wG, children: (0, l.jsx)(g.y, {}) });
}
let hb = (0, tB.Fe)({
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
    renderLoader: hy,
    name: "ForumChannel",
});
function hj() {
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
let h_ = (0, tB.Fe)({ createPromise: hj, webpackId: 540462, name: "ChannelCall", renderLoader: hy });
function hv() {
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
        t.e(786382),
        t.e(206328),
    ]).then(t.bind(t, 293785));
}
let hS = (0, tB.Fe)({ createPromise: hv, webpackId: 293785, name: "StageChannelCall", renderLoader: hy }),
    hT = (0, tB.Fe)({
        createPromise: () =>
            Promise.all([
                t.e(969016),
                t.e(382516),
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
                t.e(955741),
                t.e(886191),
                t.e(662368),
            ]).then(t.bind(t, 869084)),
        webpackId: 869084,
        name: "SearchResults",
        renderLoader: function () {
            return (0, l.jsx)(sl.A, {});
        },
    }),
    hN = (0, tB.Fe)({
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
    hR = (0, tB.Fe)({
        createPromise: () =>
            Promise.all([t.e(276604), t.e(269178), t.e(51919), t.e(53923), t.e(90445)]).then(t.bind(t, 839964)),
        webpackId: 839964,
        name: "FriendsSidebar",
    });
function hL(e) {
    let { channel: n, guild: t, showTopic: i } = e,
        r = (0, rk.ZF)(n, "channel_header_label");
    return (0, l.jsxs)(l.Fragment, {
        children: [r ? (0, l.jsx)(rk.yw, { channel: n }) : null, i ? (0, iT.EP)(n, t, r ? "bar" : "dot") : null],
    });
}
class hM extends r.PureComponent {
    state = { topicExpanded: !1, threadSidebarWidth: void 0, isThreadSidebarFloating: !1 };
    componentDidMount() {
        ((0, s9.d0)("guild_channel"), this.maybePreloadChannelCall());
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
        return null != e && ((0, dn.ZV)(e.type) || null != n);
    }
    isAppChannelSearchInSidebar() {
        return this.props.channel?.type === eo.rbe.GUILD_APP && !this.props.isAppChannelChatExpanded;
    }
    maybePreloadChannelCall() {
        let e = this.props.channel?.type;
        e === eo.rbe.GUILD_VOICE || (e === eo.rbe.GUILD_STAGE_VOICE && this.props.isStageUnifiedCall)
            ? hj()
            : e === eo.rbe.GUILD_STAGE_VOICE && hv();
    }
    handleTitleParentClick = () => {
        let { parentChannel: e } = this.props;
        null != e && (0, iq.iN)(e.id);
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
            (0, n$.openUserProfileModal)({
                userId: e.getRecipientId(),
                guildId: e.guild_id,
                channelId: e.id,
                sourceAnalyticsLocations: [O.A.CHANNEL_HEADER],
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
        return e?.hasFlag(hI.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)
            ? (0, l.jsx)(lm.A, { channelId: e.id, showTrailingDivider: !0 })
            : null;
    };
    renderClipsEnabledIndicatorToolbarItem = () => {
        let { inCall: e, voiceChannel: n } = this.props;
        return e ? (0, l.jsx)(tw.A, { channelId: null != n ? n.id : null }) : null;
    };
    renderStreamQualityLiveIndicatorToolbarItem = () => {
        let { selectedParticipant: e, premiumIndicatorEnabled: n } = this.props;
        return e?.type !== cp.lp.STREAM
            ? null
            : (0, l.jsx)(
                  lh.A,
                  { size: cl.Ay.Sizes.LARGE, participant: e, showQuality: !0, premiumIndicator: n },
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
                    o.push((0, l.jsx)(rc, { channel: e }, "calls")),
                    o.push((0, l.jsx)(lP.A, { channel: e }, "pins")),
                    o.push((0, l.jsx)(ru.Ay, { channel: e, tooltip: z.intl.string(z.t["PWkO7+"]) }, "invite")),
                    null != a && o.push((0, l.jsx)(nS, { channelId: e.id }, "chat")),
                    o.push((0, l.jsx)(rN, { channel: e, showCallOrActivityPanel: i || r || s }, "profile")),
                    o.push((0, l.jsx)(rE, { channel: e }, "safety_tools")));
                break;
            case eo.rbe.GROUP_DM:
                (o.push(this.renderJoinRequestInterviewButtons()),
                    o.push(this.renderClipsEnabledIndicatorToolbarItem()),
                    o.push(this.renderStreamQualityLiveIndicatorToolbarItem()),
                    o.push((0, l.jsx)(rc, { channel: e }, "calls")),
                    o.push((0, l.jsx)(lP.A, { channel: e }, "pins")),
                    e.isManaged() ||
                        o.push((0, l.jsx)(ru.Ay, { channel: e, tooltip: z.intl.string(z.t.NB5DFD) }, "invite")),
                    o.push((0, l.jsx)(lM, { channelId: e.id }, "members")));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                (o.push((0, l.jsx)(tP, { channel: e }, "cap")),
                    e.isModeratorReportChannel() && o.push((0, l.jsx)(i3, { channel: e })),
                    null == n || n.isForumLikeChannel() || o.push((0, l.jsx)(s0.A, { channel: n }, "browser")),
                    e.isVocalThread() && o.push((0, l.jsx)(rj, { channel: e }, "thread-call")),
                    o.push((0, l.jsx)(i5, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(lP.A, { channel: e }, "pins")),
                    e.isArchivedThread() || o.push((0, l.jsx)(lM, { channelId: e.id }, "members")),
                    null != n && (0, eI.pk)(e) && o.push((0, l.jsx)(lU, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(s1.A, { channel: e }, "threads-overflow")));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
                (o.push((0, l.jsx)(s0.A, { channel: e }, "browser")),
                    t || o.push((0, l.jsx)(lO.A, { channel: e }, "notifications")),
                    o.push((0, l.jsx)(lP.A, { channel: e }, "pins")),
                    (0, tH.PD)(e.guild_id, "channel_header") && o.push((0, l.jsx)(lL, {}, "conversations")),
                    o.push((0, l.jsx)(lM, { channelId: e.id }, "members")),
                    (0, eI.pk)(e) && o.push((0, l.jsx)(lU, { channel: e }, "summaries")),
                    o.push((0, l.jsx)(tF, { channel: e }, "conjure-close")));
                break;
            case eo.rbe.GUILD_APP:
                if (this.props.isAppChannelChatExpanded) {
                    (o.push((0, l.jsx)(s0.A, { channel: e }, "browser")),
                        t || o.push((0, l.jsx)(lO.A, { channel: e }, "notifications")),
                        o.push((0, l.jsx)(lP.A, { channel: e }, "pins")),
                        o.push((0, l.jsx)(lM, { channelId: e.id }, "members")));
                    break;
                }
                o.push((0, l.jsx)(n7, { channel: e, isLurking: t }, "app-channel-actions"));
                break;
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
                (e.isGameInvitesChannel() && o.push((0, l.jsx)(lQ, {}, "game-invite-channel-learn-more")),
                    t ||
                        (o.push((0, l.jsx)(lX, { channel: e }, "forum-onboarding")),
                        o.push((0, l.jsx)(lO.A, { channel: e }, "notifications"))),
                    __OVERLAY__ || o.push((0, l.jsx)(lM, { channelId: e.id }, "members")));
                break;
            case eo.rbe.GUILD_DIRECTORY:
                o.push((0, l.jsx)(lM, { channelId: e.id }, "members"));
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
                n.push((0, l.jsx)(lM, { channelId: e.id }, "members"));
                break;
            case eo.rbe.ANNOUNCEMENT_THREAD:
            case eo.rbe.PRIVATE_THREAD:
            case eo.rbe.PUBLIC_THREAD:
                e.isArchivedThread() || n.push((0, l.jsx)(lM, { channelId: e.id }, "members"));
                break;
            case eo.rbe.GUILD_ANNOUNCEMENT:
            case eo.rbe.GUILD_TEXT:
            case eo.rbe.GUILD_FORUM:
            case eo.rbe.GUILD_MEDIA:
            case eo.rbe.GUILD_DIRECTORY:
                n.push((0, l.jsx)(lM, { channelId: e.id }, "members"));
        }
        return n;
    };
    renderFollowButton = () => {
        let { showFollowButton: e, channel: n } = this.props;
        return e && null != n
            ? (0, l.jsx)("div", {
                  className: hC.u8,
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
            className: hC.SC,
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
        let m = e.isDM() && !e.isSystemDM() ? this.openUserProfile : u ? () => (0, iq.iN)(e.id) : void 0,
            p = t?.guild_id != null && t?.id != null ? this.handleTitleParentClick : void 0,
            g = this.shouldRenderCall(),
            I = s || o,
            E =
                h ||
                g ||
                I ||
                e.type !== eo.rbe.GUILD_APP ||
                A?.mode !== "default" ||
                null == A.backgroundColor ||
                "transparent" === A.backgroundColor
                    ? null
                    : (0, na.Fg)(A.backgroundColor, A.tone),
            C = g || I || E?.backgroundColor != null,
            y = c && g ? eo.NJ8.DARK : E?.theme === "light" ? eo.NJ8.LIGHT : E?.theme === "dark" ? eo.NJ8.DARK : void 0,
            b = (0, l.jsx)(x.N, {
                theme: y,
                children: (s) =>
                    (0, l.jsxs)(
                        lZ.A,
                        {
                            guildId: r,
                            channelId: e.id,
                            channelType: e.type,
                            hideSearch: e.isDirectory() || this.isAppChannelSearchInSidebar(),
                            toolbar: this.renderHeaderToolbar(),
                            mobileToolbar: this.renderMobileToolbar(),
                            className: a()(hC.DD, s, { [hC.zh]: e.type === eo.rbe.GROUP_DM }),
                            transparent: C,
                            hidden: o,
                            keepToastsBelow: !0,
                            "aria-label": z.intl.string(z.t.BIYAqa),
                            children: [
                                u && (0, l.jsx)(iT.i$, { channel: e, guild: i, caretPosition: "right" }),
                                (0, iT.zF)({
                                    channel: e,
                                    channelName: n,
                                    parentChannel: t,
                                    guild: i,
                                    hasVideo: c,
                                    isAppChannelChatExpanded: h,
                                    handleContextMenu: this.handleContextMenu,
                                    handleParentContextMenu: this.handleParentContextMenu,
                                    handleClick: m,
                                    handleParentClick: p,
                                    renderFollowButton: this.renderFollowButton,
                                }),
                                (0, l.jsx)(hL, { channel: e, guild: i, showTopic: !h && !u }),
                                h
                                    ? (0, l.jsx)("div", { className: hC.u8, children: (0, l.jsx)(tv, { channel: e }) })
                                    : u
                                      ? (0, l.jsx)("div", {
                                            className: hC.u8,
                                            children: (0, l.jsx)(f.$, {
                                                onClick: () => (0, t_.uh)(e.guild_id, e.id),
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
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                E?.backgroundColor != null
                    ? (0, l.jsx)("div", { style: { background: E.backgroundColor }, children: b })
                    : b,
                (0, l.jsx)(si.A, { channelId: e.id }),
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
                if (!n) return (0, l.jsx)(hS, { channel: e, popoutType: tL.N.NO_POPOUT }, e.id);
            case eo.rbe.GUILD_VOICE:
            case eo.rbe.DM:
            case eo.rbe.GROUP_DM:
            case eo.rbe.PUBLIC_THREAD:
            case eo.rbe.PRIVATE_THREAD:
                let t = this.props.height - 200;
                return (0, l.jsx)(
                    h_,
                    {
                        channel: e,
                        renderExternalHeader: this.renderHeaderBar,
                        maxHeight: t,
                        popoutType: tL.N.NO_POPOUT,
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
            spoilerGatingChannelId: r,
            showCall: s,
        } = this.props;
        if ((d()(null != e, "Missing channel in Channel.renderChat"), t))
            return (d()(null != n, "premium channels must exist within a guild"),
            e?.isRoleSubscriptionTemplatePreviewChannel())
                ? (0, l.jsx)(lC, { guildId: n.id })
                : (0, l.jsx)(lp.H, { guildId: n.id, children: (0, l.jsx)(lT, { channelId: e.id, guildId: n.id }) });
        if (i) return (0, l.jsx)(o4, { guild: n, channel: e });
        if (null != r) return (0, l.jsx)(iR.A, { guild: n, channelId: r });
        if (e.isGuildVocal() || (e.isVocalThread() && s)) return null;
        if (e.isDirectory())
            return (
                d()(null != n, "directory channels must exist within a guild"), (0, l.jsx)(ib, { channel: e, guild: n })
            );
        if (e.isForumLikeChannel()) {
            d()(null != n, "forum channels must exist within a guild");
            let t = {
                isThreadSidebarFloating: this.state.isThreadSidebarFloating,
                threadSidebarWidth: this.state.threadSidebarWidth,
            };
            return (0, l.jsx)(hb, { channel: e, guild: n, sidebarState: t }, e.id);
        }
        return e.type !== eo.rbe.GUILD_APP || this.props.isAppChannelChatExpanded
            ? null != this.props.dmAppChannelApplicationId
                ? (0, l.jsx)(tj, { channel: e }, e.id)
                : (0, l.jsx)(iS.A, { channel: e, guild: n, chatInputType: tk.oU.NORMAL }, null != n ? n.id : "home")
            : (0, l.jsx)(tj, { channel: e, showHeaderOverlay: this.props.hideAppChannelHeader }, e.id);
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
            return (0, l.jsx)(o3, { channel: e }, `private-channel-profile-${e.id}`);
        if (i === eo.YvQ.MEMBERS)
            switch (e.type) {
                case eo.rbe.GROUP_DM:
                    return (0, l.jsx)(sn, { channel: e }, `private-channel-recipients-${e.id}`);
                case eo.rbe.GUILD_DIRECTORY:
                case eo.rbe.GUILD_FORUM:
                case eo.rbe.GUILD_MEDIA:
                case eo.rbe.GUILD_ANNOUNCEMENT:
                case eo.rbe.GUILD_TEXT:
                case eo.rbe.GUILD_APP:
                    let o = !0 === eo.kvI.GUILD_THREADS_ONLY.has(e.type) ? e.id : (e.guild_id ?? e.id);
                    return (0, l.jsx)(hA, { channel: e }, `channel-members-${o}`);
                case eo.rbe.ANNOUNCEMENT_THREAD:
                    if (null != n) return (0, l.jsx)(hA, { channel: n }, `channel-members-${n.id}`);
                    break;
                case eo.rbe.PUBLIC_THREAD:
                case eo.rbe.PRIVATE_THREAD:
                    if (!e.isArchivedThread() && null != t)
                        return (0, l.jsx)(ep, { channel: e, guild: t }, `channel-members-${e.id}`);
            }
        else if (i === eo.YvQ.SEARCH && !this.isAppChannelSearchInSidebar())
            return (0, l.jsx)(hT, { guildId: t?.id, channelId: e.id });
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
                        { onCloseCallback: () => lA(rO.REAL_NAME_PROMPT, n), modalKey: "Guild Hub Real Name Modal" },
                    ),
                r &&
                    (0, p.mM)(
                        async () => {
                            let { default: e } = await Promise.all([t.e(99643), t.e(217388)]).then(t.bind(t, 538471));
                            return (t) => (0, l.jsx)(e, { ...t, guildId: n });
                        },
                        { onCloseCallback: () => (0, o5.ry)(n, s), modalKey: "Guild Welcome Screen Modal" },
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
            } = this.props,
            d = this.isAppChannelSearchInSidebar() && t === eo.YvQ.SEARCH;
        if (null == r && null == i && !d) return null;
        if (d && null != n) {
            if (a || null != o) return null;
            e = (0, l.jsx)(hx.A, { channelId: n.id, baseChannelId: n.id });
        } else if (t === eo.YvQ.SIDEBAR_CHAT && null != i) {
            if (a || null != o) return null;
            switch (i.type) {
                case ss.PE.CREATE_THREAD:
                    if (n?.isForumLikeChannel()) return null;
                    e = (0, l.jsx)(sX, {
                        parentChannelId: i.parentChannelId,
                        parentMessageId: i.parentMessageId,
                        location: i.location,
                    });
                    break;
                case ss.PE.VIEW_MOD_REPORT:
                    e = (0, l.jsx)(s8, { channelId: i.channelId, baseChannelId: i.baseChannelId });
                    break;
                case ss.PE.VIEW_CHANNEL: {
                    let t = ew.A.getChannel(i.channelId);
                    if (t?.isThread()) {
                        let t = n?.isForumLikeChannel() ? la : s8;
                        e = (0, l.jsx)(t, { channelId: i.channelId });
                        break;
                    }
                    if (this.isChatInSidebar()) {
                        e = (0, l.jsx)(hx.A, { channelId: i.channelId, baseChannelId: i.channelId });
                        break;
                    }
                    return null;
                }
                case ss.PE.VIEW_MESSAGE_REQUEST:
                default:
                    return null;
            }
        }
        if (null != r && null == e)
            if (r.type !== ss.QV.GUILD_MEMBER_MOD_VIEW) return null;
            else {
                let { guildId: e, userId: n, moderatorReportId: t } = r.details;
                return (0, l.jsx)("div", {
                    style: { width: 480 },
                    className: hC.uC,
                    children: (0, l.jsx)(hN, {
                        guildId: e,
                        userId: n,
                        moderatorReportId: t,
                        onClose: () => sr.A.closeGuildSidebar(e),
                    }),
                });
            }
        if (null == e) return null;
        let c = s - 240 - (n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? 528 : 450);
        return (
            (c += 375),
            (0, l.jsx)(dl.A, {
                sidebarType:
                    n?.type != null && eo.kvI.GUILD_THREADS_ONLY.has(n.type) ? dl.X.PostSidebar : dl.X.ThreadSidebar,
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
        if (i) return (0, l.jsx)(hp, {});
        if (null == e) return (0, l.jsx)(hf.A, { channelId: this.props.channelId });
        let I = s === eo.YvQ.SIDEBAR_CHAT || (this.isAppChannelSearchInSidebar() && s === eo.YvQ.SEARCH),
            E = (0, hg.UN)("Channel"),
            C = null != d && !I,
            y =
                ((0, dn.nO)(e.type) || this.props.isAppChannelChatExpanded) &&
                !o &&
                null == this.props.dmAppChannelApplicationId,
            b = n?.name,
            j = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("div", {
                        "data-has-border": e.type !== eo.rbe.GUILD_VOICE || !x,
                        className: a()(hC.TE, {
                            [hC.js]: (I && !E) || C,
                            [hC.Rs]: I ? !E || g : C || f,
                            [hC.jl]: I && g,
                        }),
                        children: [
                            y
                                ? (0, l.jsx)(ef.A, {
                                      style: { right: I ? p : void 0 },
                                      className: hC.x4,
                                      channel: e,
                                      draftType: ll.C.ChannelMessage,
                                  })
                                : null,
                            x || c || this.props.hideAppChannelHeader ? null : this.renderHeaderBar(),
                            this.renderCall(),
                            this.renderEmbeddedActivityPanel(),
                            (0, l.jsxs)("div", {
                                className: a()(hC.Qs, { [hC.Oo]: r === eo.DUB.NO_CHAT }),
                                children: [this.renderChat(), this.renderSidebar()],
                            }),
                        ],
                    }),
                    this.renderThreadSidebar(),
                ],
            });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tV.HI, { location: b, subsection: t ?? void 0 }),
                u ? (0, l.jsx)("div", { className: hC.zP, children: j }) : j,
                f && (0, l.jsx)(hR, {}),
            ],
        });
    }
}
let hO = (0, ex.A)(hM),
    hP = r.memo(function (e) {
        var n, t, i;
        let s,
            { providedChannel: a } = e,
            [o, d] = r.useState(null),
            c = (0, A.bG)([eG.Ay], () => eG.Ay.getChannelId()),
            g = (0, A.bG)([eG.Ay], () => eG.Ay.getVoiceChannelId()),
            f = (0, A.bG)([ew.A], () => a ?? ew.A.getChannel(c), [c, a]),
            x = (0, i_.DZ)(),
            C = (0, i_.e4)(f),
            y = (0, A.bG)([nZ.A], () => nZ.A.getGuildId()),
            b = (0, st.X)(y)?.content,
            j = (0, tM.A)(),
            _ = (0, A.bG)([ew.A], () => ew.A.getChannel(g), [g]),
            v = C?.parent_id,
            S = (0, A.bG)([ew.A], () => ew.A.getChannel(v), [v]),
            T = (0, A.bG)([ii.A], () => ii.A.getGuild(C?.guild_id), [C]),
            { needSubscriptionToAccess: N } = (0, lg.A)(C?.id ?? void 0),
            R = (0, A.bG)(
                [tR.A],
                () => {
                    let e = null != c ? tR.A.getParticipants(c) : [],
                        n = null != c ? tR.A.getActivityParticipants(c) : [];
                    return e.length - n.length > 0;
                },
                [c],
            ),
            L = (0, lu.A)(),
            M = (0, A.bG)([eG.Ay], () => (L?.channelId ?? eG.Ay.getVoiceChannelId()) === C?.id),
            O = (0, A.bG)([eC.Ay], () => (null != C ? eC.Ay.getSelfEmbeddedActivityForChannel(C.id) : null), [C]),
            P = (0, A.bG)([di.A], () => di.A.isConnected()),
            D = (0, eE.Ay)(P),
            k = P && !1 === D;
        r.useEffect(() => {
            M &&
                k &&
                null != O &&
                null != C &&
                I.A.selectParticipant(
                    C.id,
                    (0, tN.Qt)({ applicationId: O.applicationId, instanceId: O.compositeInstanceId }),
                );
        }, [k, C, M, O]);
        let w = (0, A.bG)([eC.Ay], () => eC.Ay.getCurrentEmbeddedActivity()),
            G = (0, A.bG)([eC.Ay], () => eC.Ay.getActivityPanelMode()),
            U = null != w && !(0, ev.A)(C?.id) && G === eQ.Gd.PANEL,
            F = (0, h.zy)().state?.hideThreadCallUI === !0,
            { threadVoiceActive: H, isUserInThisVoice: B } = (0, A.cf)([rr.A], () =>
                null != C && C.isVocalThread()
                    ? {
                          threadVoiceActive: !u().isEmpty(rr.A.getVoiceStatesForChannel(C.id)),
                          isUserInThisVoice: rr.A.isInChannel(C.id),
                      }
                    : { threadVoiceActive: !1, isUserInThisVoice: !1 },
            ),
            V = null != C && C.isPrivate() && !U && R,
            W = C?.isGuildVocal() || V || (H && (B || !F)),
            Y = (0, so.e)(C, "channel"),
            z = (0, A.bG)([te.A], () => {
                let e = (0, n2.ny)(te.A.getMainFrame());
                return e?.data.layoutMode === n2.y0.FOCUSED && e.intent === n2.sV.MAIN;
            }),
            { welcomeModalChannelId: X } = (0, h.zy)(),
            q = (0, A.bG)([nA.A], () => null != C && nA.A.isLurking(C.guild_id), [C]),
            K = (0, A.bG)([de.A], () => de.A.hasSeen(C?.guild_id, q), [C, q]),
            Z = (0, A.bG)(
                [tR.A, eC.Ay],
                () =>
                    null != eC.Ay.getConnectedActivityLocation() && eC.Ay.getActivityPanelMode() === eQ.Gd.PANEL
                        ? eC.Ay.getFocusedLayout() === eQ.E8.NO_CHAT
                            ? eo.DUB.NO_CHAT
                            : eo.DUB.NORMAL
                        : null != c
                          ? tR.A.getLayout(c)
                          : eo.DUB.NORMAL,
                [c],
            ),
            J =
                ((n = T?.id),
                (s = (0, A.bG)([ii.A, rM, ee.default, $.Ay], () => {
                    let e = ii.A.getGuild(n);
                    if (
                        e?.features.has(eo.GuildFeatures.HUB) !== !0 ||
                        !0 === rM.hasViewedPrompt(rO.REAL_NAME_PROMPT, e.id)
                    )
                        return null;
                    let t = ee.default.getCurrentUser();
                    if (null == t) return null;
                    let i = $.Ay.getMember(e.id, t?.id);
                    return i?.nick == null;
                })),
                r.useEffect(() => {
                    null != n && null != s && (s || lA(rO.REAL_NAME_PROMPT, n));
                }, [s, n]),
                !0 === s),
            en =
                ((t = T?.id),
                (0, A.bG)([ew.A, ii.A, eG.Ay], () => {
                    let e = ii.A.getGuild(t);
                    if (
                        !(
                            e?.features.has(eo.GuildFeatures.WELCOME_SCREEN_ENABLED) === !0 &&
                            e.features.has(eo.GuildFeatures.COMMUNITY)
                        ) ||
                        e.features.has(eo.GuildFeatures.GUILD_SERVER_GUIDE)
                    )
                        return !1;
                    let n = ew.A.getChannel(X);
                    return X === eG.Ay.getChannelId(t) && null != n && n.getGuildId() === e.id && (0, dn.ke)(n.type);
                })),
            { section: et, channelSidebarState: el } = (0, A.cf)(
                [nT.Ay],
                () => ({ section: nT.Ay.getSection(c, C?.isDM()), channelSidebarState: nT.Ay.getSidebarState(c) }),
                [c, C],
            ),
            er = T?.id,
            es = (0, A.bG)([nT.Ay], () => nT.Ay.getGuildSidebarState(er), [er]),
            ea = (0, rD.lI)(),
            ed = (0, ni.qz)() && C?.type === eo.rbe.GUILD_APP;
        ((i = C?.id),
            r.useEffect(() => {
                if (ed && null != i)
                    return tS.A.addRouteRewriter((e, n) => {
                        let { pathname: t, search: l, state: r } = e;
                        return "POP" === n || (0, ni.Dw)(l) || tT.exec(t)?.[1] !== i
                            ? null
                            : { path: (0, ni.gu)(t), state: r };
                    });
            }, [i, ed]));
        let ec = ed && el?.type === ss.PE.VIEW_CHANNEL && el.channelId === C.id,
            eu = (0, iv.Ay)(C),
            eh = (0, iv.Ay)(C, !0),
            eA = (0, A.bG)([tR.A], () => (null != C ? tR.A.getSelectedParticipant(C.id) : null)),
            em = (0, nt.vL)(C),
            ep = (0, iN.Uf)(C),
            eg = null != C && g === C.id,
            ef = null != C && C.isGuildStageVoice(),
            { sidebarEnabled: ex, appBarToggleEnabled: ey } = lo.A.useConfig({ location: "Channel" }),
            eb = (0, lc.c)(),
            ej = (0, A.bG)(
                [dt.A, nZ.A],
                () => {
                    let e = C?.guild_id ?? nZ.A.getGuildId();
                    return null != e && dt.A.isUnavailable(e);
                },
                [C],
            ),
            eS = ex && (0, ld.A)() && null != C && !ej && !C.isGuildVocal();
        (r.useEffect(() => (E.A.setFriendsSidebarAvailable(eS), () => E.A.setFriendsSidebarAvailable(!1)), [eS]),
            (function (e) {
                let { onTransition: n } = e;
                r.useEffect(() => {
                    async function e(e) {
                        let { location: t } = e,
                            i = (0, e_.H)(t);
                        if (null == i || !(0, ev.A)(i)) return;
                        eG.Ay.getVoiceChannelId() !== i && (await (0, ne.A)({ channelId: i }));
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
                let e = (0, t_.JK)();
                if (e?.location?.state?.stageInviteKey === hE.J2) {
                    let { channelId: n } = (0, rP.vu)(e?.location?.pathname) ?? {};
                    null != n && d(n);
                }
            }, []));
        let eT = { channel: C, inCurrentVoiceChannel: eg },
            eN = r.useRef(eT);
        (r.useEffect(() => {
            eN.current = eT;
        }),
            r.useEffect(() => {
                let { channel: e, inCurrentVoiceChannel: n } = eN.current;
                null != o && null != e && ef && e.id === o && !n && ((0, sa.av)(e), d(null));
            }, [o, ef]));
        let eR = (0, eI.cI)(C),
            eL = null != C && C.isPrivate(),
            eM = (0, eE.Ay)(eL),
            eO = (0, eE.Ay)(C?.id);
        r.useEffect(() => {
            let e = eM && !eL,
                n = eM && eL && C?.id !== eO;
            (e || n) && (0, ij.Dr)(m.M.ACTIVITY_GDM_CALL_TOOLTIP, { dismissAction: ra.i.AUTO });
        }, [C?.id, eO, eL, eM]);
        let eP = (0, p.Rv)(),
            eD = (0, nd.a)(C),
            ek = x || ea,
            eU = (function (e, n) {
                let t = e?.type !== eo.rbe.GUILD_APP || n ? null : (e.application_id ?? null),
                    i = e?.id,
                    l = e?.guild_id,
                    s = r.useMemo(() => ({ type: nr.U.APP_CHANNEL, channelId: i ?? "", guildId: l ?? void 0 }), [i, l]),
                    a = (0, nj.A)(t, s),
                    o = (0, n2.x1)(a) ? a : null,
                    d = (0, n1.Y6)(o?.id ?? null),
                    { isPoppedOut: c } = (0, nK.A)(o),
                    u = (0, na.n8)(o?.id ?? null);
                return { active: null != o && !d && !c && (0, na.nj)(u?.mode), config: u, frame: o };
            })(C, ed),
            eF = eU.active && !ek && !W && !U && !z && !em && null == ep,
            eH = (0, l.jsx)(hO, {
                guildId: C?.guild_id,
                channelId: c,
                channel: C,
                channelName: eu,
                formattedChannelName: eh,
                parentChannel: S,
                voiceChannel: _,
                layout: Z,
                needSubscriptionToAccess: N,
                isLurking: q,
                hasModalOpen: eP,
                section: et,
                channelSidebarState: ec ? void 0 : el,
                guildSidebarState: es,
                guild: T,
                showCall: !N && W,
                isStageUnifiedCall: Y,
                showActivityPanel: U,
                showFramePanel: z,
                channelIsContentGated: em,
                spoilerGatingChannelId: ep,
                isMobile: (0, A.bG)([Q.A], () => C?.type === eo.rbe.DM && Q.A.isMobileOnline(C.getRecipientId()), [C]),
                isUnavailable: ej,
                showRealNameModal: J,
                showWelcomeModal: !K && en,
                showFollowButton:
                    (C?.type === eo.rbe.GUILD_ANNOUNCEMENT && T?.features.has(eo.GuildFeatures.NEWS)) || !1,
                ...(0, A.cf)([rr.A], () => ({ hasVideo: null != C && rr.A.hasVideo(C.id) }), [C]),
                inCall: eg,
                selectedParticipant: eA,
                showChannelSummaries: eR,
                showHeaderGuildBreadcrumb: ek,
                isAppChannelChatExpanded: ed,
                hideAppChannelHeader: eF,
                appChannelHeaderConfig: eU.config,
                premiumIndicatorEnabled: !1,
                hasTextActivityInPanelMode: U,
                embeddedActivity: w,
                friendsSidebarExperimentEnabled: ex,
                canShowFriendsSidebar: eS,
                friendsSidebarAppBarToggleEnabled: ey,
                friendsSidebarCollapsed: eb,
                dmAppChannelApplicationId: eD,
                pseudoGuildContent: b,
            });
        return "@cap" === y && j ? (0, l.jsx)(tD.C9, { children: eH }) : eH;
    });
