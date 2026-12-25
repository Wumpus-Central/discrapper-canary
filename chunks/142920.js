(n.d(t, { YW: () => e6, NE: () => tg, Ay: () => th, Jz: () => tc }), n(321073));
var i = n(477900),
    l = n(582128),
    r = n(435558),
    s = n(536637),
    a = n.n(s),
    o = n(855986),
    u = n(554146),
    d = n(404938),
    c = n(862482),
    h = n(858899),
    g = n(939249),
    f = n(97808),
    A = n(778712),
    I = n(834730),
    m = n(765178),
    p = n(43990),
    E = n(95477),
    S = n(559106),
    C = n(289873),
    _ = n(320448),
    N = n(847374),
    T = n(534514),
    y = n(452027),
    v = n(109802),
    M = n(231723),
    R = n(192308);
if (221552 == n.j) var D = n(888366);
if (221552 == n.j) var O = n(241541);
var x = n(387755),
    L = n(308528),
    U = n(711950),
    w = n(287912),
    P = n(73153);
let b = {
    search(e, t) {
        P.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_QUERY", query: e, channelId: t });
    },
    clear(e) {
        P.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_QUERY", query: "", channelId: e });
    },
    select(e) {
        P.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_SELECT", row: e });
    },
    addUser(e) {
        P.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_ADD_USER", userId: e });
    },
    removeUser(e) {
        P.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_REMOVE_USER", userId: e });
    },
    open: (e) => P.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_OPEN", channelId: e }),
    close() {
        P.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_CLOSE" });
    },
};
var G = n(492366),
    F = n(684136),
    j = n(964486),
    k = n(775602),
    V = n(793574),
    H = n(149468),
    B = n(688810),
    W = n(571694),
    Y = n(47167),
    z = n(915089),
    K = n(263775),
    $ = n(400845);
let J = (0, $.Ay)({
    kind: "user",
    name: "2026-06-nitro-gdm-cap-increase",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var q = n(247676),
    Z = n(66442);
if (221552 == n.j) var X = n(43105);
var Q = n(799704),
    ee = n(695526);
n(696101);
var et = n(49999),
    en = n(146587);
function ei(e) {
    let { targetElementRef: t, channelId: n, location: r, onAddToGroup: s } = e,
        a = (0, ee.qH)(),
        d = (0, o.bG)([Q.Ay], () => Q.Ay.getSection(n)),
        { enabled: c } = J.useConfig({ location: r }),
        [h, g] = (0, K.kn)(c && "entitled" === a ? [u.M.NITRO_GDM_CAP_COACHMARK] : []),
        f = h === u.M.NITRO_GDM_CAP_COACHMARK,
        A = l.useCallback(() => {
            (s(), g(et.i.TAKE_ACTION));
        }, [s, g]);
    return f
        ? (0, i.jsx)(
              X.A,
              {
                  targetElementRef: t,
                  position: "bottom",
                  alignmentStrategy: "trigger-center",
                  gradientColor: "nitro-pink",
                  title: en.intl.string(en.t.d8Spvj),
                  body: en.intl.formatToPlainString(en.t.U3CkDg, { number: 25 }),
                  actions: [
                      { text: en.intl.string(en.t.yZOtoD), variant: "primary", icon: O.GroupPlusIcon, onClick: A },
                  ],
                  onRequestClose: () => g(et.i.USER_DISMISS),
              },
              d,
          )
        : null;
}
var el = n(403581),
    er = n(87719),
    es = n(783420),
    ea = n(129230),
    eo = n(652215),
    eu = n(682901);
function ed(e) {
    let { location: t, nitroAudience: n, transitionState: r, onClose: s } = e,
        a = l.useCallback(async () => {
            (ea.default.track(eo.HAw.PREMIUM_PROMOTION_OPENED, { location: t, location_object: eo.ZSU.BUTTON_CTA }),
                await s(),
                (0, er.e)());
        }, [t, s]);
    return (0, i.jsx)(es.A, {
        subscriptionTier: eu.pe.TIER_2,
        children: (e) => {
            let { onClick: t } = e;
            return (0, i.jsx)(d.a, {
                transitionState: r ?? M.ip.ENTERED,
                onClose: async () => await s(),
                title: en.intl.formatToPlainString(en.t.IyBYPN, { number: 10 }),
                subtitle: en.intl.formatToPlainString(en.t["Ae97n/"], { number: 25 }),
                actions: [
                    { text: en.intl.string(en.t.PUZmk4), variant: "secondary", onClick: a },
                    {
                        text: en.intl.string((0, ee.o9)(n)),
                        variant: "expressive",
                        icon: el.NitroWheelIcon,
                        onClick: async (e) => {
                            (t(e), await s());
                        },
                    },
                ],
            });
        },
    });
}
var ec = n(503698),
    eh = n.n(ec),
    eg = n(575675),
    ef = n(866323),
    eA = n(568602);
n(46121);
var eI = n(222358);
let em = { mass: 1, tension: 320, friction: 30, clamp: !0 },
    ep = function (e) {
        let { location: t, memberCount: n, recipientLimit: r, ref: s } = e,
            a = (0, ee.qH)(),
            { enabled: u } = J.useConfig({ location: t }),
            d = (0, o.bG)([k.Ay], () => k.Ay.useReducedMotion),
            [c, h] = l.useState(!1),
            [g, f] = l.useState(!1),
            [A, m] = l.useState(1.4),
            E = l.useRef(1.4),
            S = l.useRef(null),
            C = l.useRef(null),
            _ = (0, ee.yh)(a) && n >= r && u,
            N = l.useCallback(() => {
                (m(E.current),
                    (E.current = Math.min(E.current + 2, 15)),
                    h(!0),
                    f(!0),
                    null != S.current && clearTimeout(S.current),
                    (S.current = setTimeout(() => {
                        (h(!1), (S.current = null));
                    }, 300)),
                    null != C.current && clearTimeout(C.current),
                    (C.current = setTimeout(() => {
                        (f(!1), (C.current = null));
                    }, 1e3)));
            }, []);
        (l.useImperativeHandle(s, () => ({ shake: N }), [N]),
            l.useEffect(() => {
                _ || (E.current = 1.4);
            }, [_]),
            l.useEffect(
                () => () => {
                    (null != S.current && clearTimeout(S.current), null != C.current && clearTimeout(C.current));
                },
                [],
            ));
        let T = l.useCallback(() => {
            ea.default.track(eo.HAw.PREMIUM_PROMOTION_OPENED, { location: t });
        }, [t]);
        return (0, ef.p)(_, {
            from: { transform: "translateY(16px)", opacity: 0.4 },
            enter: { transform: "translateY(0)", opacity: 1 },
            leave: { transform: "translateY(16px)", opacity: 0 },
            config: em,
        })(
            (e, t) =>
                t &&
                (0, i.jsx)(eg.animated.div, {
                    className: eI.kY,
                    style: e,
                    children: (0, i.jsxs)(eA.b, {
                        isShaking: c,
                        intensity: A,
                        className: eh()(eI.vK, { [eI.hO]: g && d }),
                        children: [
                            (0, i.jsxs)("div", {
                                className: eI.Qs,
                                children: [
                                    (0, i.jsx)(I.E, {
                                        variant: "body-md/medium",
                                        color: "text-strong",
                                        children: en.intl.string(en.t.KCD0Hp),
                                    }),
                                    (0, i.jsx)(I.E, {
                                        variant: "body-xs/normal",
                                        color: "text-default",
                                        children: en.intl.formatToPlainString(en.t["8o8Zk5"], { number: 25 }),
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: eI.XI,
                                children: (0, i.jsx)(es.A, {
                                    subscriptionTier: eu.pe.TIER_2,
                                    children: (e) => {
                                        let { onClick: t } = e;
                                        return (0, i.jsx)(p.$, {
                                            variant: "expressive",
                                            size: "sm",
                                            text: en.intl.string((0, ee.o9)(a)),
                                            icon: el.NitroWheelIcon,
                                            onClick: (e) => {
                                                (T(), t(e));
                                            },
                                        });
                                    },
                                }),
                            }),
                        ],
                    }),
                }),
        );
    };
var eE = n(683063),
    eS = n(84327);
function eC(e) {
    let { memberCount: t, recipientLimit: n } = e,
        l = (0, ee.qH)(),
        r = (0, o.bG)([k.Ay], () => k.Ay.useReducedMotion),
        s = "entitled" === l && n > 10,
        a = t > 10,
        u = en.intl.formatToPlainString(en.t["9EQix0"], { numMembers: t, maxMemberLimit: n }),
        d = (0, i.jsx)("span", {
            className: eh()(eS.hJ, { [eS.VN]: r }),
            children: s
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(el.NitroWheelIcon, {
                              size: "xxs",
                              color: "currentColor",
                              className: eh()(eS.cn, { [eS.fw]: a }),
                              "aria-hidden": !0,
                          }),
                          (0, i.jsx)(I.E, {
                              variant: "body-md/normal",
                              className: eh()(eS.qz, { [eS.fw]: a }),
                              children: u,
                          }),
                      ],
                  })
                : (0, i.jsx)(I.E, {
                      variant: "body-md/normal",
                      color: !s && t >= n ? "text-feedback-critical" : "text-subtle",
                      children: u,
                  }),
        });
    return (0, i.jsx)("div", {
        className: eS.VA,
        children: s
            ? (0, i.jsx)(eE.u, {
                  title: en.intl.string(en.t.u1ilug),
                  body: en.intl.format(en.t["mr27w/"], { number: 25 }),
                  position: "bottom",
                  align: "center",
                  children: d,
              })
            : d,
    });
}
var e_ = n(774300);
let eN = (0, $.Ay)({
    kind: "user",
    name: "2026-02-longer-group-dm-invites",
    defaultConfig: { inviteMaxAgeSeconds: 86400 },
    variations: { 0: { inviteMaxAgeSeconds: 86400 }, 1: { inviteMaxAgeSeconds: 2419200 } },
});
var eT = n(287809),
    ey = n(427262);
async function ev(e, t) {
    if (0 === t.length) return;
    let n = [];
    for (let e of t) {
        let t = eT.default.getUser(e);
        null == t || t.bot || n.push(t);
    }
    if (0 !== n.length)
        try {
            let t = await w.Ay.createInvite(
                    e,
                    {
                        max_age: (function (e) {
                            let { location: t } = e,
                                { inviteMaxAgeSeconds: n } = eN.getConfig({ location: t });
                            return n;
                        })({ location: "5326c5_1" }),
                    },
                    eo.PE1.GROUP_DM,
                ),
                i = await Promise.all(
                    n.map(async (e) => {
                        var n;
                        return {
                            user: e,
                            success: await ((n = t.code),
                            new Promise((t) => {
                                e_.A.enqueue(
                                    {
                                        inviteKey: n,
                                        type: e_.F.USER,
                                        user: e,
                                        location: eo.PE1.GROUP_DM,
                                        inviteAnalyticsMetadata: { source: eo.PE1.GROUP_DM },
                                    },
                                    (e) => {
                                        t(e);
                                    },
                                );
                            })),
                        };
                    }),
                ),
                l = [],
                r = [];
            for (let { user: e, success: t } of i) t ? l.push(e) : r.push(e);
            if (r.length > 0) {
                let e, t;
                ((t =
                    (e = r.map((e) => ey.Ay.getName(e))).length > 0
                        ? en.intl.formatToPlainString(en.t["wWp/+6"], {
                              inviteCount: e.length,
                              username1: e[0],
                              username2: e[1] ?? "",
                              remaining: Math.max(0, e.length - 2),
                          })
                        : en.intl.string(en.t.iRntUl)),
                    (0, h.P0)({ text: t, variant: "critical" }));
            } else
                l.length > 0 &&
                    (function (e) {
                        let t = e.map((e) => ey.Ay.getName(e));
                        if (0 === t.length) return;
                        let n = en.intl.formatToPlainString(en.t.gztrTs, {
                            inviteCount: t.length,
                            username1: t[0],
                            username2: t[1] ?? "",
                            remaining: Math.max(0, t.length - 2),
                        });
                        (0, h.P0)({ text: n, variant: "success" });
                    })(l);
        } catch {
            (0, h.P0)({ text: en.intl.string(en.t.iRntUl), variant: "critical" });
        }
}
var eM = n(279208),
    eR = n(267102),
    eD = n(976860),
    eO = n(404885),
    ex = n(812020),
    eL = n(95701),
    eU = n(734057),
    ew = n(71393),
    eP = n(958590),
    eb = n(584777),
    eG = n(495867),
    eF = n(217366),
    ej = n(994500),
    ek = n(351906),
    eV = n(957565),
    eH = n(203982),
    eB = n(927813),
    eW = n(403362),
    eY = n(661191),
    ez = n(58736),
    eK = n(837381),
    e$ = n(692617),
    eJ = n(658675),
    eq = n(297413),
    eZ = n(966327),
    eX = n(235986),
    eQ = n(682163),
    e0 = n(640708),
    e1 = n(290863),
    e9 = n(294910);
function e2(e) {
    let {
            user: t,
            row: n,
            ariaRowIndex: r,
            hideDiscriminator: s,
            comparator: a,
            mutualGuilds: u,
            selected: d,
            activeCellRef: c,
            checked: h,
            disabled: f = !1,
            onClick: A,
            onMouseEnter: m,
        } = e,
        p = (0, o.bG)([e1.A], () => e1.A.getStatus(t.id)),
        E = (0, eK.rm)(String(t.id)),
        S = l.useId();
    return (0, i.jsx)("div", {
        role: "row",
        "aria-rowindex": r,
        children: (0, i.jsx)("div", {
            role: "gridcell",
            id: S,
            ref: d ? c : void 0,
            "aria-selected": !0 === h,
            children: (0, i.jsx)(g.D, {
                className: eh()(e9.Se, { [e9.r9]: f }),
                onClick: function () {
                    A?.(t.id, n);
                },
                onMouseEnter: function () {
                    m?.(n);
                },
                ...E,
                role: "checkbox",
                "aria-checked": !0 === h,
                "aria-disabled": f,
                children: (0, i.jsxs)(eX.A, {
                    align: eX.A.Align.CENTER,
                    className: eh()(e9.Bc, { [e9.oz]: d }),
                    children: [
                        (0, i.jsx)(eZ.A, { user: t, status: p, className: e9.my }),
                        (0, i.jsxs)("div", {
                            className: e9.YW,
                            children: [
                                (0, i.jsx)(I.E, {
                                    tag: "strong",
                                    className: e9.$R,
                                    "aria-hidden": !0,
                                    variant: "body-md/medium",
                                    children:
                                        null != a && a === t.tag
                                            ? ey.Ay.getName(t)
                                            : null != a && "" !== a
                                              ? a
                                              : ey.Ay.getName(t),
                                }),
                                (0, i.jsxs)(I.E, {
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    className: null != u && u.length > 0 ? e9.dj : void 0,
                                    children: [
                                        (0, i.jsx)(eq.A, {
                                            user: t,
                                            hideDiscriminator: s,
                                            className: e9.xK,
                                            forceUsername: !0,
                                        }),
                                        null != u && u.length > 0
                                            ? (0, i.jsxs)(i.Fragment, {
                                                  children: [
                                                      (0, i.jsx)(e0.A, {
                                                          height: 2,
                                                          width: 2,
                                                          "aria-hidden": "true",
                                                          className: e9.a6,
                                                      }),
                                                      (0, i.jsx)(e$.A, {
                                                          className: e9.gP,
                                                          guilds: u,
                                                          maxGuilds: 3,
                                                          size: eQ.Ay.Sizes.SMOL,
                                                      }),
                                                      (0, i.jsx)("span", {
                                                          className: e9.tz,
                                                          children:
                                                              1 === u.length
                                                                  ? u[0].name
                                                                  : en.intl.format(en.t.E215W7, { count: u.length }),
                                                      }),
                                                  ],
                                              })
                                            : null,
                                    ],
                                }),
                            ],
                        }),
                        (0, i.jsx)(eJ.P, { checked: h, disabled: f }),
                    ],
                }),
            }),
        }),
    });
}
if (221552 != n.j) var X = n(43105);
function e5(e) {
    let { targetElementRef: t, markAsDismissed: n } = e,
        r = l.useCallback(() => {
            n(et.i.USER_DISMISS);
        }, [n]);
    return (0, i.jsx)(X.A, {
        targetElementRef: t,
        position: "left",
        alignmentStrategy: "edge",
        align: "center",
        badge: "new",
        title: en.intl.string(en.t["Ur/4dI"]),
        body: en.intl.string(en.t.AVPtNF),
        actions: [{ text: en.intl.string(en.t["NX+WJN"]), onClick: r }],
        onRequestClose: r,
    });
}
var e7 = n(650583),
    e8 = n(872330);
let e3 = (0, z.Ld)(),
    e4 = "PrivateChannelRecipientsInvite",
    e6 = { ADD_FRIENDS_TO_DM: "Add Friends to DM", NEW_GROUP_DM: "New Group DM", MEMBER_LIST: "Member List" };
function te(e) {
    if (ej.A.isFriend(e)) return !0;
    let t = eT.default.getCurrentUser(),
        n = eT.default.getUser(e);
    return !!(t?.isStaff() && n?.isStaff());
}
function tt(e) {
    let t = [],
        n = [];
    for (let i of e) te(i) ? t.push(i) : n.push(i);
    return { channelRecipientIds: t, inviteLinkOnlyUserIds: n };
}
function tn(e) {
    let { recipientIds: t, location: n, useGroupDmShell: i = !1 } = e;
    return i && 1 === t.length
        ? L.default.createGroupDmShell({ recipientId: t[0], location: n })
        : L.default.openPrivateChannel({ recipientIds: t, location: n });
}
function ti() {
    (0, h.P0)({ text: en.intl.string(en.t.fEptJP), variant: "critical" });
}
function tl(e) {
    let { channel: t, onClose: n } = e,
        l = (0, Y.Ay)(t) ?? "",
        r = (0, o.bG)([eF.Ay], () => eF.Ay.lastMessageId(t.id) ?? t.id);
    return (0, i.jsx)(g.D, {
        onClick: () => {
            ((0, eD.uh)(eo.ME, t.id), n());
        },
        children: (0, i.jsxs)("div", {
            className: e8.us,
            children: [
                (0, i.jsx)(f.eu, { src: (0, W.Y)(t), size: A._3.SIZE_24, "aria-label": l }),
                (0, i.jsx)(I.E, {
                    variant: "body-sm/medium",
                    color: "text-strong",
                    tag: "span",
                    className: e8.J2,
                    children: l,
                }),
                (0, i.jsx)("span", { className: e8.Pd, children: a()(eY.default.extractTimestamp(r)).fromNow() }),
            ],
        }),
    });
}
function tr(e) {
    let { onConfirm: t, channelIds: n, ...l } = e,
        r = (0, o.yK)([eU.A], () => Array.from(n).map(eU.A.getChannel), [n]);
    return (0, i.jsx)(d.a, {
        title: en.intl.string(en.t.uFHxNd),
        subtitle: en.intl.string(en.t.rIsSqE),
        actions: [
            { variant: "secondary", text: en.intl.string(en.t["ETE/oC"]), onClick: l.onClose },
            {
                variant: "primary",
                text: en.intl.string(en.t.KCNNJu),
                onClick: () => {
                    (t(), l.onClose());
                },
            },
        ],
        input: (0, i.jsx)(I.E, { variant: "body-md/normal", className: e8.Jv, children: en.intl.string(en.t.cjE7wH) }),
        ...l,
        children: r
            .filter(eW.Vq)
            .sort((e, t) => {
                let n = e.lastMessageId ?? e.id,
                    i = t.lastMessageId ?? t.id;
                return eY.default.compare(i, n);
            })
            .map((e) => (0, i.jsx)(tl, { onClose: l.onClose, channel: e }, e.id)),
    });
}
function ts(e) {
    let { targetElementRef: t } = e,
        [n, l] = (0, K.kn)([u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK]);
    return n !== u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK
        ? null
        : (0, i.jsx)(e5, { targetElementRef: t, markAsDismissed: l });
}
class ta extends l.PureComponent {
    state = { separator: !1, copied: !1, newChannelName: "", previewIcon: void 0, collapsedSections: new Set() };
    static contextType = eR.Ay;
    copyTimeout;
    nitroUpsellBannerRef = l.createRef();
    scrollerRef = l.createRef();
    hasAnnouncedNoResults = !1;
    searchBarRef = l.createRef();
    _mobileCloseRef = l.createRef();
    _searchCounter = 0;
    _existingTimeout = null;
    _getAnalyticsEntryPoint() {
        let { channel: e, entryPointType: t } = this.props,
            n = "",
            i = "";
        return (
            null != e
                ? ((n = t ?? e6.ADD_FRIENDS_TO_DM), (i = e.isDM() ? "DM" : "Group DM"))
                : ((n = e6.NEW_GROUP_DM), (i = "Friends List")),
            { entryPointType: n, entryPointSource: i }
        );
    }
    componentDidMount() {
        let { channel: e } = this.props;
        b.open(e?.id).then(() => {
            this.trackModalOpened();
        });
        let t = (0, H.dI)(e);
        (ea.default.track(eo.HAw.OPEN_POPOUT, {
            ...t,
            type: this._getAnalyticsEntryPoint().entryPointType,
            source: this._getAnalyticsEntryPoint().entryPointSource,
            is_friend: !this.isNotFriends(),
        }),
            eH._.subscribe(eo.jej.SCROLL_PAGE_UP, this.scrollPageUp),
            eH._.subscribe(eo.jej.SCROLL_PAGE_DOWN, this.scrollPageDown),
            this.createInvite(),
            this.forceFocus(),
            this.syncGridRowCount());
    }
    componentDidUpdate(e) {
        this.syncGridRowCount();
        let { query: t, results: n, isLoading: i, isUserSearchPending: l } = this.props;
        ((e.query !== t || n.length > 0) && (this.hasAnnouncedNoResults = !1),
            i || l || n.length > 0 || "" === t.trim()
                ? this.announceNoResults.cancel()
                : this.hasAnnouncedNoResults || this.announceNoResults());
    }
    announceNoResults = (0, r.debounce)(() => {
        ((this.hasAnnouncedNoResults = !0), m.O.announce(en.intl.string(en.t.z3yXsY), "polite"));
    }, 350);
    syncGridRowCount() {
        let e = this.scrollerRef.current?.getScrollerNode()?.querySelector('[role="grid"]');
        if (null == e) return;
        let t = this.getGridRowCount();
        0 === t ? e.removeAttribute("aria-rowcount") : e.setAttribute("aria-rowcount", String(t));
    }
    trackModalOpened = () => {
        let { channel: e } = this.props,
            t = eb.A.getResults(),
            { friendCount: n, nonFriendCount: i } = (0, H.g4)(t.map((e) => e.user.id)),
            l = this._getAnalyticsEntryPoint();
        ea.default.track(eo.HAw.PRIVATE_CHANNEL_INVITE_MODAL_OPENED, {
            ...(0, H.dI)(e),
            default_results_count: t.length,
            default_results_friend_count: n,
            default_results_non_friend_count: i,
            entry_point_type: l.entryPointType,
            entry_point_source: l.entryPointSource,
        });
    };
    componentWillUnmount() {
        (this.announceNoResults.cancel(),
            eH._.unsubscribe(eo.jej.SCROLL_PAGE_UP, this.scrollPageUp),
            eH._.unsubscribe(eo.jej.SCROLL_PAGE_DOWN, this.scrollPageDown),
            null != this.copyTimeout && clearTimeout(this.copyTimeout),
            b.close());
    }
    scrollPageUp = () => {
        this.scrollerRef.current?.scrollPageUp({ animate: !k.Ay.useReducedMotion });
    };
    scrollPageDown = () => {
        this.scrollerRef.current?.scrollPageDown({ animate: !k.Ay.useReducedMotion });
    };
    isNotFriends() {
        let { channel: e, isStaffOnlyDM: t } = this.props;
        if (null == e || !e.isDM()) return !1;
        let n = e.getRecipientId();
        if (null == n) throw Error("no recipient in DM");
        return !ej.A.isFriend(n) && !t;
    }
    allowNonFriendRecipientPicker() {
        return this.props.hasGuilds;
    }
    getResultsSections() {
        let { results: e, query: t, isLoading: n } = this.props;
        if (!this.allowNonFriendRecipientPicker() || "" === t) return null;
        let i = [],
            l = [];
        for (let t of e) ej.A.isFriend(t.user.id) ? i.push(t) : l.push(t);
        let r = [];
        return (
            i.length > 0 && r.push({ type: "friends", results: i, showSpinner: !1 }),
            (l.length > 0 || n) && r.push({ type: "serverMembers", results: l, showSpinner: n }),
            r
        );
    }
    getSectionRowLayout(e) {
        let { collapsedSections: t } = this.state,
            n = [],
            i = 0;
        for (let l of e) ((i += 1), n.push(i), t.has(l.type) || (i += l.results.length + +!!l.showSpinner));
        return { headerRowIndices: n, rowCount: i };
    }
    getGridRowCount() {
        let e = this.getResultsSections();
        return null == e ? this.props.results.length : this.getSectionRowLayout(e).rowCount;
    }
    getDisplayedResults() {
        let e = this.getResultsSections();
        if (null == e) return this.props.results;
        let { collapsedSections: t } = this.state,
            n = [];
        for (let i of e) t.has(i.type) || n.push(...i.results);
        return n;
    }
    createInvite() {
        let { channel: e } = this.props;
        null == e ||
            !e.isMultiUserDM() ||
            this.isPartyFull() ||
            w.Ay.createInvite(e.id, { max_age: this.props.inviteMaxAgeSeconds }, eo.PE1.GROUP_DM);
    }
    isPartyFull() {
        let { channel: e } = this.props;
        return null != e && e.recipients.length + 1 >= (0, q.A)();
    }
    getRemaining() {
        let { channel: e, selectedUsers: t } = this.props,
            n = (null == e ? 0 : e.recipients.length) + 1;
        return (0, q.A)() - t.size - n;
    }
    getTotalSelectedMemberCount() {
        let { channel: e, selectedUsers: t } = this.props;
        return new Set([...(e?.recipients ?? []), ...t]).size + 1;
    }
    shouldShowNitroCapRoadblock() {
        return this.props.isInNitroCapTreatment && (0, ee.yh)(this.props.nitroAudience);
    }
    getListBottomPadding() {
        return this.shouldShowNitroCapRoadblock() && this.getTotalSelectedMemberCount() >= (0, q.A)() ? 104 : 14;
    }
    shouldShowPersonLimitCounter() {
        let { hasFriends: e } = this.props;
        return !(
            !this.props.isInNitroCapTreatment ||
            ((!e || this.isNotFriends()) && !this.allowNonFriendRecipientPicker())
        );
    }
    getCreateGroupButtonAction() {
        let { channel: e, selectedUsers: t } = this.props,
            n = this.getRemaining(),
            i = (null != e && 0 === t.size) || n < 0,
            l = t.size > 1 || null != e ? en.intl.string(en.t["h1/FMu"]) : en.intl.string(en.t.bA875g);
        return { variant: "primary", autoFocus: !1, disabled: i, onClick: this.handleInviteUsers, text: l };
    }
    renderAddUsersButton() {
        let { channel: e, selectedUsers: t } = this.props;
        if (null == e || e.isDM()) return;
        let n = this.getRemaining(),
            l = 0 === t.size || n < 0;
        return (0, i.jsx)(p.$, {
            variant: "primary",
            text: en.intl.string(en.t.OYkgVk),
            disabled: l,
            onClick: this.handleInviteUsers,
        });
    }
    getTitle() {
        if (this.isNotFriends() && !this.allowNonFriendRecipientPicker()) return en.intl.string(en.t.Xjlbvs);
        if (this.isPartyFull()) return en.intl.string(en.t.OtTQDz);
        let { channel: e } = this.props;
        return null == e
            ? en.intl.string(en.t.jD1qzM)
            : e.isMultiUserDM()
              ? en.intl.string(en.t.NB5DFD)
              : en.intl.string(en.t["PWkO7+"]);
    }
    getSubtitle() {
        let { channel: e, hasFriends: t } = this.props;
        if (!t && !this.allowNonFriendRecipientPicker()) {
            if (null != e && e.isDM()) {
                let t = e.getRecipientId();
                if (null != t) {
                    let e = eT.default.getUser(t),
                        n = null != e ? e.username : "";
                    return en.intl.format(en.t["eg+R9x"], { username: n });
                }
            }
            return en.intl.string(en.t["1x/UBX"]);
        }
        if (this.isPartyFull()) return;
        if (this.isNotFriends() && !this.allowNonFriendRecipientPicker()) {
            let t = null != e ? e.getRecipientId() : null;
            if (null == t) throw Error("no recipient in DM");
            let n = eT.default.getUser(t),
                i = null != n ? n.username : "";
            return en.intl.format(en.t["eg+R9x"], { username: i });
        }
        if (null == e) return en.intl.format(en.t.t9mhPt, { number: (0, q.A)() });
        let n = this.getRemaining();
        return n <= 0
            ? en.intl.formatToPlainString(en.t.xYr004, { number: (0, q.A)() })
            : en.intl.formatToPlainString(en.t.barkEr, { number: n });
    }
    handleKeyDown(e) {
        let { selectedRow: t, selectedUsers: n, query: i } = this.props,
            { current: l } = this.searchBarRef;
        if (null == l) return;
        let r = this.getDisplayedResults(),
            s = t;
        switch (e.key) {
            case e7.dh.BACKSPACE:
                (null == i || 0 === i.length) &&
                    n.size > 0 &&
                    (e.preventDefault(), e.stopPropagation(), this.handleRemoveTag(n.size - 1));
                break;
            case e7.dh.ARROW_DOWN:
                (e.preventDefault(), e.stopPropagation(), ++s >= r.length && (s = 0), this.handleSelectionChange(s));
                break;
            case e7.dh.ARROW_UP:
                (e.preventDefault(), e.stopPropagation(), --s < 0 && (s = r.length - 1), this.handleSelectionChange(s));
                break;
            case e7.dh.ENTER:
                (e.preventDefault(), e.stopPropagation(), r.length > s && this.handleSelect(s));
        }
    }
    handleActiveCell = (e) => {
        null == e
            ? this.searchBarRef.current?.removeAttribute("aria-activedescendant")
            : this.searchBarRef.current?.setAttribute("aria-activedescendant", e.id);
    };
    renderSearchBar() {
        let { query: e, selectedUsers: t } = this.props,
            n = [];
        t.forEach((e) => {
            let t = eT.default.getUser(e);
            null != t &&
                n.push({ id: e, label: ey.Ay.getName(t), icon: { type: "avatar", src: t.getAvatarURL(void 0, 32) } });
        });
        let l = !1;
        for (let e of t) {
            if (ej.A.isFriend(e)) continue;
            let t = eT.default.getUser(e);
            if (null != t && !t.bot) {
                l = !0;
                break;
            }
        }
        return (0, i.jsxs)("div", {
            className: e8.ON,
            children: [
                (0, i.jsx)(E.k, {
                    inputRef: this.searchBarRef,
                    fullWidth: !0,
                    helperText: en.intl.string(l ? en.t.xHuK72 : en.t.FIHggl),
                    placeholder: 0 === t.size ? en.intl.string(en.t["5h0QOP"]) : "",
                    "aria-label": en.intl.string(en.t["5h0QOP"]),
                    disabled: this.isPartyFull(),
                    value: e,
                    leading: {
                        type: "tags",
                        label: en.intl.string(en.t.kHyiXs),
                        items: n,
                        onRemove: this.handleRemoveUser,
                    },
                    onChange: this.handleQueryChange,
                    onKeyDown: this.handleKeyDown.bind(this),
                    role: "combobox",
                    "aria-autocomplete": "list",
                    "aria-haspopup": "grid",
                    "aria-controls": e3,
                    "aria-expanded": !0,
                }),
                this.renderAddUsersButton(),
                (0, i.jsx)(ts, { targetElementRef: this.searchBarRef }),
            ],
        });
    }
    renderNitroUpsellBannerOverlay() {
        let { isInNitroCapTreatment: e, nitroAudience: t } = this.props;
        return e && (0, ee.yh)(t)
            ? (0, i.jsx)("div", {
                  className: e8.qu,
                  children: (0, i.jsx)(ep, {
                      ref: this.nitroUpsellBannerRef,
                      location: e4,
                      memberCount: this.getTotalSelectedMemberCount(),
                      recipientLimit: (0, q.A)(),
                  }),
              })
            : null;
    }
    renderModalInput(e) {
        let t = this.shouldShowPersonLimitCounter(),
            n = e ? this.renderSearchBar() : null;
        if (t || null != n)
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    t &&
                        (0, i.jsx)(eC, { memberCount: this.getTotalSelectedMemberCount(), recipientLimit: (0, q.A)() }),
                    n,
                ],
            });
    }
    renderMobileCloseButton = () =>
        (0, i.jsx)("div", {
            className: e8.Lh,
            ref: this._mobileCloseRef,
            children: (0, i.jsx)(S.xp, {
                containerRef: this._mobileCloseRef,
                children: (0, i.jsx)("div", {
                    children: (0, i.jsx)(F.A, { className: e8.RR, closeAction: this.props.onClose, keybind: "ESC" }),
                }),
            }),
        });
    renderBody() {
        let { hasFriends: e } = this.props;
        return (!e || this.isNotFriends()) && !this.allowNonFriendRecipientPicker()
            ? null
            : this.isPartyFull()
              ? (0, i.jsx)("div", { children: en.intl.format(en.t.xYr004, { number: (0, q.A)() }) })
              : null;
    }
    getGridProps() {
        return {
            ref: this.scrollerRef,
            role: void 0,
            innerRole: "grid",
            innerId: e3,
            innerAriaLabel: en.intl.string(en.t.sRobK0),
        };
    }
    getListProps() {
        let { hasFriends: e, results: t } = this.props;
        if (((!e || this.isNotFriends()) && !this.allowNonFriendRecipientPicker()) || this.isPartyFull()) return;
        let n = this.getResultsSections();
        return null != n
            ? 0 === n.length
                ? this.getEmptyStateListProps()
                : this.getSectionedListProps(n)
            : 0 === t.length
              ? this.getEmptyStateListProps()
              : {
                    ...this.getGridProps(),
                    sections: [t.length],
                    className: e8.XG,
                    innerClassName: e8.bv,
                    renderRow: this.renderFlatRow,
                    rowHeight: this.getFlatRowHeight,
                    renderSection: this.renderEmptySection,
                    sectionHeight: 0,
                    onScroll: this.handleScroll,
                    paddingTop: 0,
                    paddingBottom: this.getListBottomPadding(),
                    fade: !0,
                    innerAriaMultiselectable: !0,
                };
    }
    getEmptyStateListProps() {
        let { channel: e } = this.props;
        return {
            ...this.getGridProps(),
            sections: [1],
            sectionHeight: 0,
            rowHeight: 32,
            paddingBottom: this.getListBottomPadding(),
            renderRow: () => {
                let t = null != e && e.isMultiUserDM();
                return (0, i.jsx)(
                    "div",
                    {
                        role: "row",
                        children: (0, i.jsxs)("div", {
                            role: "gridcell",
                            className: e8.wV,
                            children: [
                                (0, i.jsx)(I.E, {
                                    variant: "body-md/normal",
                                    color: "text-default",
                                    children: en.intl.string(en.t.z3yXsY),
                                }),
                                (0, i.jsx)(I.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: en.intl.string(t ? en.t["l6Rj+t"] : en.t["7w2iq7"]),
                                }),
                            ],
                        }),
                    },
                    "empty-state",
                );
            },
        };
    }
    getSectionedListProps(e) {
        let { collapsedSections: t } = this.state,
            n = Array(e.length).fill(-1),
            l = 0;
        for (let i = 0; i < e.length; i++) t.has(e[i].type) || ((n[i] = l), (l += e[i].results.length));
        let { headerRowIndices: r } = this.getSectionRowLayout(e);
        return {
            ...this.getGridProps(),
            sections: e.map((e) => e.results.length + +!!e.showSpinner),
            className: e8.XG,
            innerClassName: e8.bv,
            renderRow: (l) => {
                let { section: s, row: a } = l,
                    o = e[s];
                if (null == o || t.has(o.type)) return null;
                if (a >= o.results.length)
                    return (0, i.jsx)(
                        "div",
                        {
                            role: "row",
                            "aria-rowindex": r[s] + 1 + o.results.length,
                            children: (0, i.jsx)("div", {
                                role: "gridcell",
                                className: e8.Q_,
                                children: (0, i.jsx)(C.y, { type: C.t.SPINNING_CIRCLE, className: e8.u1 }),
                            }),
                        },
                        `spinner-${o.type}`,
                    );
                let u = o.results[a];
                if (null == u) return null;
                let d = n[s] + a;
                return this.renderUserRow(u, d, r[s] + 1 + a);
            },
            rowHeight: (n, i) => {
                let l = e[n];
                return null == l || t.has(l.type) ? 0 : i >= l.results.length ? 40 : 48 * (null != l.results[i]);
            },
            renderSection: (n) => {
                let { section: l } = n,
                    s = e[l];
                if (null == s) return null;
                let a = t.has(s.type),
                    o = "friends" === s.type ? en.intl.string(en.t.TdEu5X) : en.intl.string(en.t.y29JXs),
                    u = a ? _.ChevronSmallRightIcon : N.ChevronSmallDownIcon;
                return (0, i.jsx)(
                    "div",
                    {
                        role: "row",
                        "aria-rowindex": r[l],
                        children: (0, i.jsx)("div", {
                            role: "gridcell",
                            children: (0, i.jsxs)(g.D, {
                                className: e8.bV,
                                onClick: () => this.handleSectionToggle(s.type),
                                "aria-expanded": !a,
                                "aria-label": o,
                                children: [
                                    (0, i.jsx)(T.D, {
                                        variant: "heading-xs/semibold",
                                        color: "text-muted",
                                        children: o,
                                    }),
                                    (0, i.jsx)(u, { size: "xxs" }),
                                ],
                            }),
                        }),
                    },
                    `section-${s.type}`,
                );
            },
            sectionHeight: 32,
            onScroll: this.handleScroll,
            paddingTop: 0,
            paddingBottom: this.getListBottomPadding(),
            fade: !0,
            innerAriaMultiselectable: !0,
        };
    }
    handleSectionToggle = (e) => {
        this.setState(
            (t) => {
                let { collapsedSections: n } = t,
                    i = new Set(n);
                return (i.has(e) ? i.delete(e) : i.add(e), { collapsedSections: i });
            },
            () => {
                let e = this.getDisplayedResults();
                this.props.selectedRow >= e.length && b.select(Math.max(0, e.length - 1));
            },
        );
    };
    renderUserRow(e, t, n) {
        let { selectedUsers: l, selectedRow: r, hideDiscriminator: s, channel: a } = this.props,
            { user: o, comparator: u, mutualGuilds: d } = e,
            c = l.has(o.id) || a?.recipients.includes(o.id),
            h = (!c && 0 >= this.getRemaining() && !this.shouldShowNitroCapRoadblock()) || a?.recipients.includes(o.id);
        return (0, i.jsx)(
            e2,
            {
                row: t,
                ariaRowIndex: n,
                user: o,
                hideDiscriminator: s,
                comparator: u,
                mutualGuilds: d,
                checked: c,
                disabled: h,
                selected: t === r,
                activeCellRef: this.handleActiveCell,
                onClick: this.handleClick,
                onMouseEnter: this.focusResult,
            },
            o.id,
        );
    }
    getFlatRowHeight = (e, t) => {
        if (e > 0) return 0;
        let { results: n } = this.props;
        return 48 * (null != n[t]);
    };
    renderFlatRow = (e) => {
        let { section: t, row: n } = e;
        if (t > 0) return null;
        let { results: i } = this.props,
            l = i[n];
        return null == l ? null : this.renderUserRow(l, n, n + 1);
    };
    renderEmptySection() {
        return null;
    }
    getInviteLinkFooter() {
        var e;
        let t,
            { channel: n, invite: l, hideInstantInvites: r } = this.props,
            { copied: s } = this.state;
        if (null == n || !n.isMultiUserDM() || this.isPartyFull()) return null;
        let a = null != l ? (0, eM.A)(l.code) : "",
            o = a.length > 0;
        return (0, i.jsx)(y.D, {
            label: en.intl.string(en.t.dTqtcN),
            helperText: o
                ? (t = Math.floor((e = this.props.inviteMaxAgeSeconds) / eB.A.Seconds.DAY)) <= 1
                    ? en.intl.formatToPlainString(en.t.ZVdJMy, { numHours: Math.round(e / eB.A.Seconds.HOUR) })
                    : en.intl.formatToPlainString(en.t.T96qss, { numDays: t })
                : void 0,
            children: (0, i.jsx)(v.e, {
                supportsCopy: eV.p5,
                placeholder: (0, eM.A)(en.intl.string(en.t.lPVBqP)),
                value: o ? (r ? en.intl.string(en.t["6HzNgZ"]) : a) : "",
                buttonColor: c.$n.Colors.BRAND,
                text: o ? (s ? en.intl.string(en.t.q30c5i) : en.intl.string(en.t.OpuAlK)) : en.intl.string(en.t.qzxqUf),
                mode: s ? v.q.SUCCESS : v.q.DEFAULT,
                onCopy: () => {
                    o ? this.handleCopyInvite(a) : this.createInvite();
                },
            }),
        });
    }
    getFooterProps() {
        let { hasFriends: e, channel: t, selectedUsers: n } = this.props;
        if (this.isNotFriends() && !this.allowNonFriendRecipientPicker()) {
            let e = null != t ? t.getRecipientId() : null;
            if (null == e) throw Error("no recipient in DM");
            let n = eT.default.getUser(e),
                i = null != n && ej.A.getRelationshipType(n.id) === eo.eA$.PENDING_OUTGOING;
            return {
                actions: [
                    {
                        variant: "primary",
                        text: i ? en.intl.string(en.t.xMH6vD) : en.intl.string(en.t["PMsq/b"]),
                        disabled: i,
                        onClick: () => (null != n ? this.handleAddFriend(n) : null),
                    },
                ],
            };
        }
        if (!e && !this.allowNonFriendRecipientPicker())
            return {
                actions: [
                    { variant: "primary", text: en.intl.string(en.t.w5uwoI), onClick: this.handleAddFriendNavigation },
                ],
            };
        if (this.isPartyFull()) return {};
        if (null == t) {
            let e = n.size > 1,
                t = new Set(n);
            return {
                actionBarInput: e
                    ? (0, i.jsx)(to, {
                          previewIcon: this.state.previewIcon,
                          selectedUsers: t,
                          channelName: this.state.newChannelName,
                          onChange: this.handleChannelNameChange,
                          onIconChange: this.handleIconChange,
                          onIconRemove: this.handleIconRemove,
                      })
                    : void 0,
                actions: [
                    { variant: "secondary", text: en.intl.string(en.t["ETE/oC"]), onClick: this.props.onClose },
                    this.getCreateGroupButtonAction(),
                ],
            };
        }
        if (t.isDM()) return { actions: [this.getCreateGroupButtonAction()] };
        let l = this.getInviteLinkFooter();
        return null != l ? { actionBarInput: l } : {};
    }
    renderNitroCapFullState() {
        let { transitionState: e, onClose: t, nitroAudience: n } = this.props;
        if ((0, ee.yh)(n)) return (0, i.jsx)(ed, { transitionState: e, onClose: t, location: e4, nitroAudience: n });
        let l = (0, q.A)();
        return (0, i.jsx)(d.a, {
            transitionState: e ?? M.ip.ENTERED,
            onClose: async () => await t(),
            title: en.intl.formatToPlainString(en.t.IyBYPN, { number: l }),
            subtitle: en.intl.formatToPlainString(en.t.xYr004, { number: l }),
            actions: [],
        });
    }
    render() {
        let { transitionState: e, onClose: t } = this.props;
        if (this.isPartyFull() && this.props.isInNitroCapTreatment) return this.renderNitroCapFullState();
        let { actionBarInput: n, actions: l } = this.getFooterProps(),
            r = this.getListProps();
        return (0, i.jsx)(d.a, {
            transitionState: e ?? M.ip.ENTERED,
            onClose: async () => await t(),
            title: this.getTitle(),
            subtitle: this.shouldShowPersonLimitCounter() ? void 0 : this.getSubtitle(),
            input: this.renderModalInput(null != r),
            preview: this.renderNitroUpsellBannerOverlay(),
            actionBarInput: n,
            listProps: r,
            actions: l ?? [],
            children: this.renderBody(),
        });
    }
    handleAddFriend(e) {
        (this.props.onClose(),
            G.A.sendRequest({
                discordTag: ey.Ay.getUserTag(e, { identifiable: "always" }),
                context: { location: "Group DM" },
            }));
    }
    forceFocus = () => {
        let e = this.searchBarRef.current;
        e?.focus();
    };
    focusResult = (e) => {
        b.select(e);
    };
    handleSelect = (e) => {
        let { channel: t } = this.props;
        if (null == e) return void b.clear(t?.id);
        let n = this.getDisplayedResults()[e];
        null != n && this.handleClick(n.user.id, e);
    };
    handleSelectionChange = (e) => {
        b.select(e);
        let t = this.scrollerRef.current;
        if (null == t) return;
        let n = this.getResultsSections();
        if (null == n) return void t.scrollToIndex({ section: 0, row: e, padding: 8 });
        let { collapsedSections: i } = this.state,
            l = e;
        for (let e = 0; e < n.length; e++)
            if (!i.has(n[e].type)) {
                if (l < n[e].results.length) return void t.scrollToIndex({ section: e, row: l, padding: 8 });
                l -= n[e].results.length;
            }
    };
    handleQueryChange = (e) => {
        let { channel: t } = this.props,
            n = (0, H.dI)(t);
        (b.search(e, t?.id),
            null != this._existingTimeout && clearTimeout(this._existingTimeout),
            (this._existingTimeout = setTimeout(() => {
                (ea.default.track(eo.HAw.SEARCH_USER_LIST_STARTED, {
                    ...n,
                    entry_point_type: this._getAnalyticsEntryPoint().entryPointType,
                    entry_point_source: this._getAnalyticsEntryPoint().entryPointSource,
                    search_query_length: e.length,
                }),
                    this._searchCounter++);
            }, 500)));
    };
    handleRemoveTag = (e) => {
        let t = Array.from(this.props.selectedUsers);
        b.removeUser(t[e]);
    };
    handleRemoveUser = (e) => {
        (e.forEach((e) => {
            let t = eT.default.getUser(e);
            (null != t &&
                m.O.announce(en.intl.formatToPlainString(en.t.JL1QSg, { username: ey.Ay.getName(t) }), "polite"),
                b.removeUser(e));
        }),
            this.forceFocus());
    };
    handleClick = (() => {
        var e = this;
        return function (t) {
            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                { selectedUsers: i, query: l, channel: r } = e.props;
            if (r?.recipients.includes(t)) return;
            let s = !i.has(t),
                a = e.getResultsSections(),
                o = 0,
                u = n;
            if (null != a) {
                let i = ej.A.isFriend(t);
                o = i ? 1 : 2;
                let { collapsedSections: l } = e.state,
                    r = i ? "friends" : "serverMembers",
                    s = 0;
                for (let e of a) {
                    if (e.type === r) break;
                    l.has(e.type) || (s += e.results.length);
                }
                u = n - s;
            }
            let d = eT.default.getUser(t);
            if (s) {
                if (0 >= e.getRemaining()) {
                    e.shouldShowNitroCapRoadblock() &&
                        (e.nitroUpsellBannerRef.current?.shake(), m.O.announce(en.intl.string(en.t.KCD0Hp), "polite"));
                    return;
                }
                e.getRemaining() > 0 &&
                    (ea.default.track(eo.HAw.CREATE_DM_USER_ROW_INTERACTED, {
                        ...(0, H.dI)(r),
                        section: o,
                        row: u,
                        interaction_type: "select",
                        affinity_score: ex.A.getUserAffinity(t)?.communicationProbability ?? -1,
                    }),
                    b.addUser(t),
                    null != d &&
                        m.O.announce(
                            en.intl.formatToPlainString(en.t.iyKU50, { username: ey.Ay.getName(d) }),
                            "polite",
                        ),
                    l.length > 0 && (b.clear(r?.id), e.forceFocus()));
            } else
                (ea.default.track(eo.HAw.CREATE_DM_USER_ROW_INTERACTED, {
                    ...(0, H.dI)(r),
                    section: o,
                    row: u,
                    interaction_type: "deselect",
                    affinity_score: ex.A.getUserAffinity(t)?.communicationProbability ?? -1,
                }),
                    b.removeUser(t),
                    null != d &&
                        m.O.announce(
                            en.intl.formatToPlainString(en.t.JL1QSg, { username: ey.Ay.getName(d) }),
                            "polite",
                        ));
        };
    })();
    handleAddFriendNavigation = () => {
        (U.A.transitionToSection(eo.m3P.ADD_FRIEND, { explicit: !0 }), this.props.onClose());
    };
    handleScroll = () => {
        let e = this.scrollerRef.current;
        null != e && this.setState({ separator: !e.isScrolledToTop() });
    };
    _getUserAffinities(e) {
        return {
            affinities: e.map((e) => {
                let t = ex.A.getUserAffinity(e);
                return t?.communicationProbability ?? -1;
            }),
        };
    }
    handleChannelNameChange = (e) => {
        this.setState({ newChannelName: e });
    };
    handleIconChange = (e) => {
        let { imageUri: t } = e;
        this.setState({ previewIcon: t });
    };
    handleIconRemove = () => {
        this.setState({ previewIcon: null });
    };
    updateGDM = (e, t) => {
        let n = {};
        ("" !== this.state.newChannelName && (n.name = this.state.newChannelName),
            null != this.state.previewIcon && (n.icon = this.state.previewIcon),
            (null != n.name || null != n.icon) && L.default.updateChannel(e, n, t),
            ea.default.track(eo.HAw.GDM_EDIT_INTERACTED, {
                channel_id: e,
                channel_type: eo.rbe.GROUP_DM,
                location: t,
                new_name_set: "" !== this.state.newChannelName,
                new_icon_set: null != this.state.previewIcon,
            }));
    };
    createNewDM = (e) => {
        let t = this._searchCounter,
            { channel: n } = this.props,
            i = (0, H.dI)(n),
            l = !0;
        1 === e.length && (l = null == L.default._openCachedDMChannel(e[0]));
        let r = (0, H.g4)(e);
        ea.default.track(eo.HAw.CREATE_DM_USER_LIST_CLICKED, {
            ...i,
            is_new_dm: l,
            entry_point_type: this._getAnalyticsEntryPoint().entryPointType,
            entry_point_source: this._getAnalyticsEntryPoint().entryPointSource,
            recipient_ids: e,
            num_searches: t,
            affinity_score: this._getUserAffinities(e).affinities,
            name_is_set: "" !== this.state.newChannelName,
            icon_is_set: null != this.state.previewIcon,
            friend_recipient_count: r.friendCount,
            non_friend_recipient_count: r.nonFriendCount,
        });
        let { channelRecipientIds: s, inviteLinkOnlyUserIds: a } =
            e.length > 1 ? tt(e) : { channelRecipientIds: e, inviteLinkOnlyUserIds: [] };
        tn({ recipientIds: s, location: "New Group DM", useGroupDmShell: a.length > 0 })
            .then((e) => {
                (this.props.onComplete?.(e), this.updateGDM(e, V.A.NEW_GROUP_DM_INVITE_MODAL), ev(e, a));
            })
            .catch(ti);
    };
    pushToExistingDM = (e, t) => {
        let { channelRecipientIds: n, inviteLinkOnlyUserIds: i } = tt(t),
            l = e.id;
        e.isGroupDM()
            ? this._addRecipientsToExistingGroupDM(l, n, i)
            : e.isDM() && this._promoteDMToGroupDM(l, e.getRecipientId(), n, i);
        let r = (0, H.g4)(t);
        ea.default.track(eo.HAw.CREATE_DM_USER_LIST_CLICKED, {
            ...(0, H.dI)(e),
            is_new_dm: e.isDM(),
            entry_point_type: this._getAnalyticsEntryPoint().entryPointType,
            entry_point_source: this._getAnalyticsEntryPoint().entryPointSource,
            recipient_ids: t,
            num_searches: this._searchCounter,
            affinity_score: this._getUserAffinities(t).affinities,
            friend_recipient_count: r.friendCount,
            non_friend_recipient_count: r.nonFriendCount,
        });
    };
    _addRecipientsToExistingGroupDM = (e, t, n) => {
        let i = eG.A.getChannelId() === e;
        (t.length > 0 ? L.default.addRecipients(e, t, eo.ThZ.ADD_FRIENDS_TO_DM) : Promise.resolve(e))
            .then((e) => {
                (this.props.onComplete?.(e), ev(e, n), i && t.length > 0 && x.A.ring(e, t, "dm_invite"));
            })
            .catch(ti);
    };
    _promoteDMToGroupDM = (e, t, n, i) => {
        let l = eG.A.getChannelId() === e,
            r = te(t),
            s = r ? [...n, t] : n,
            a = r ? i : [...i, t];
        (r && n.length > 0
            ? L.default.addRecipients(e, n, eo.ThZ.ADD_FRIENDS_TO_DM)
            : s.length > 0 || a.length > 0
              ? tn({ recipientIds: s, location: "New Group DM", useGroupDmShell: a.length > 0 })
              : Promise.resolve(e)
        )
            .then((t) => {
                if ((this.props.onComplete?.(t), ev(t, a), l)) {
                    if (t !== e) return void x.A.call(t, !1, !0);
                    n.length > 0 && x.A.ring(t, n, "dm_invite");
                }
            })
            .catch(ti);
    };
    handleInviteUsers = () => {
        let { channel: e, selectedUsers: t, onClose: n } = this.props,
            l = Array.from(t);
        if (null != e) {
            let t = tf(Array.from(new Set([...e.recipients, ...l])));
            t.size > 0
                ? (0, R.qf)(
                      (n) => (0, i.jsx)(tr, { ...n, onConfirm: () => this.pushToExistingDM(e, l), channelIds: t }),
                      {},
                      (0, R.TI)(this.context.appContext),
                  )
                : this.pushToExistingDM(e, l);
        } else {
            let e = tf(l);
            l.length > 1 && e.size > 0
                ? (0, R.qf)(
                      (t) => (0, i.jsx)(tr, { ...t, onConfirm: () => this.createNewDM(l), channelIds: e }),
                      {},
                      (0, R.TI)(this.context.appContext),
                  )
                : this.createNewDM(l);
        }
        n();
    };
    handleCopyInvite = (e) => {
        let { channel: t, invite: n } = this.props;
        (null != n && (0, eV.C)(e),
            null != this.copyTimeout && clearTimeout(this.copyTimeout),
            this.setState({ copied: !0 }),
            (this.copyTimeout = setTimeout(() => {
                this.setState({ copied: !1 });
            }, 1e3)),
            ea.default.track(eo.HAw.COPY_INSTANT_INVITE, {
                server: null,
                channel: null != t ? t.id : null,
                channel_type: null != t ? t.type : null,
                location: eo.ThZ.ADD_FRIENDS_TO_DM,
                code: null != n ? n.code : null,
            }));
    };
    scrollToCounterSearchBarHeightChange = (e) => {
        let t = this.scrollerRef.current?.getScrollerNode?.();
        null != t && (t.scrollTop = Math.max(0, t.scrollTop + e));
    };
}
function to(e) {
    let { selectedUsers: t, channelName: n, previewIcon: l, onIconChange: r, onIconRemove: s, onChange: a } = e,
        { analyticsLocations: o } = (0, B.Ay)(V.A.NEW_GROUP_DM_INVITE_MODAL),
        u = (0, Y.Jo)(Array.from(t), eT.default, ej.A);
    return (0, i.jsxs)("div", {
        className: e8.zj,
        children: [
            (0, i.jsx)(Z.X, {
                className: e8.r9,
                channel: null,
                previewIcon: l,
                onIconChange: r,
                onIconRemove: s,
                analyticsLocations: o,
                petite: !0,
                allowRemovingIcon: !1,
            }),
            (0, i.jsx)(I.E, {
                className: e8.hL,
                variant: "body-sm/medium",
                color: "text-muted",
                children: en.intl.string(en.t.YynaLK),
            }),
            (0, i.jsx)(E.k, {
                "aria-label": en.intl.string(en.t.YynaLK),
                name: "create-gdm-channel-name",
                placeholder: u,
                value: n,
                onChange: a,
            }),
        ],
    });
}
function tu(e) {
    let { channel: t, onComplete: n, entryPointType: l, ...r } = e,
        s = (0, o.cf)([ek.A, eb.A, eP.A, ew.A, ej.A], () => {
            let e;
            return (
                null != t && null != (e = eP.A.getInvite(t.id)) && e.isExpired() && (e = null),
                {
                    ...eb.A.getState(),
                    hasFriends: ej.A.getFriendCount() > 0,
                    invite: e,
                    hideDiscriminator: ek.A.hidePersonalInformation,
                    hideInstantInvites: ek.A.hideInstantInvites,
                    hasGuilds: ew.A.getGuildCount() > 0,
                }
            );
        }),
        a = (0, o.bG)(
            [eT.default],
            () =>
                !!eT.default.getCurrentUser()?.isStaff() &&
                null != t &&
                !!t.isDM() &&
                t.recipients.every((e) => eT.default.getUser(e)?.isStaff()),
            [t],
        ),
        u = (0, ee.qH)(),
        { enabled: d } = J.useConfig({ location: e4 }),
        c = (function (e) {
            let { location: t } = e,
                { inviteMaxAgeSeconds: n } = eN.useConfig({ location: t });
            return n;
        })({ location: "5326c5_1" });
    return (0, i.jsx)(ta, {
        channel: t,
        isStaffOnlyDM: a,
        onComplete: n,
        entryPointType: l,
        isInNitroCapTreatment: d,
        nitroAudience: u,
        inviteMaxAgeSeconds: c,
        ...r,
        ...s,
    });
}
function td(e) {
    let { channel: t, subscribeToGlobalHotkey: n, entryPointType: r } = e,
        s = `channel-invite-modal-${t?.id}`,
        a = (0, R.Ry)(s),
        o = l.useCallback(
            () =>
                (0, R.mM)(() => Promise.resolve((e) => (0, i.jsx)(tu, { ...e, channel: t, entryPointType: r })), {
                    modalKey: s,
                }),
            [t, r, s],
        ),
        u = l.useCallback(() => (a ? (0, R.Oo)(s) : o()), [a, s, o]);
    return (
        l.useEffect(
            () => (
                n && eH._.subscribe(eo.jej.TOGGLE_DM_CREATE, u),
                () => {
                    eH._.unsubscribe(eo.jej.TOGGLE_DM_CREATE, u);
                }
            ),
            [n, u],
        ),
        (0, j.Ay)(() => {
            (0, eO.u)();
        }),
        { showModal: o, toggleVisible: u }
    );
}
function tc(e) {
    let { channel: t, onComplete: n } = e,
        l = t?.id != null ? `channel-invite-modal-${t.id}` : "channel-invite-modal-new";
    (0, R.mM)(() => Promise.resolve((e) => (0, i.jsx)(tu, { ...e, channel: t, onComplete: n })), { modalKey: l });
}
function th(e) {
    let {
            channel: t,
            iconClassName: n,
            className: r,
            icon: s,
            tooltip: a,
            tooltipPosition: u = "bottom",
            subscribeToGlobalHotkey: d = !1,
        } = e,
        c = l.useRef(null),
        h = s ?? (null == t ? D.ChatPlusIcon : O.GroupPlusIcon),
        { showModal: g } = td({ channel: t, subscribeToGlobalHotkey: d }),
        f = (0, o.bG)([eT.default], () => eT.default.getUser(t?.getRecipientId()));
    return f?.bot || f?.isProvisional
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(ez.Ay.Icon, {
                      ref: c,
                      onClick: g,
                      icon: h,
                      className: r,
                      iconClassName: n,
                      tooltip: a,
                      tooltipPosition: u,
                  }),
                  null != t &&
                      t.isMultiUserDM() &&
                      (0, i.jsx)(ei, { targetElementRef: c, channelId: t.id, location: e4, onAddToGroup: g }, t.id),
              ],
          });
}
function tg(e) {
    let {
            channel: t,
            fullWidth: n = !1,
            text: r,
            icon: s,
            subscribeToGlobalHotkey: a = !1,
            allowFrictionlessGDMUpsell: o,
            entryPointType: d,
            ...c
        } = e,
        h = l.useRef(null),
        { showModal: g } = td({ channel: t, subscribeToGlobalHotkey: a, entryPointType: d }),
        f = l.useMemo(() => (o ? [u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK] : []), [o]),
        [A, I] = (0, K.kn)(f),
        m = l.useCallback(() => {
            (A === u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK && I(et.i.TAKE_ACTION), g());
        }, [g, A, I]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(p.$, {
                variant: "primary",
                ...c,
                onClick: m,
                buttonRef: h,
                text: r,
                "aria-label": r,
                icon: s,
                fullWidth: n,
            }),
            A === u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK && (0, i.jsx)(e5, { targetElementRef: h, markAsDismissed: I }),
        ],
    });
}
function tf(e) {
    let t = tA(e);
    return new Set(
        (0, r.chain)(eU.A.getMutablePrivateChannels())
            .values()
            .filter((e) => (0, eL.MK)(e.type))
            .filter((e) => tA(e.recipients) === t)
            .map((e) => e.id)
            .value(),
    );
}
function tA(e) {
    return JSON.stringify(e.sort());
}
