(n.d(t, { YW: () => e4, NE: () => tf, Ay: () => th, Jz: () => td }), n(321073));
var i = n(477900),
    r = n(582128),
    l = n(435558),
    s = n(536637),
    a = n.n(s),
    o = n(855986),
    u = n(554146),
    c = n(404938),
    d = n(862482),
    h = n(858899),
    f = n(939249),
    g = n(97808),
    p = n(778712),
    m = n(834730),
    A = n(765178),
    C = n(43990),
    E = n(95477),
    _ = n(559106),
    S = n(289873),
    N = n(320448),
    y = n(847374),
    R = n(534514),
    I = n(452027),
    v = n(109802),
    T = n(231723),
    P = n(192308);
if (221552 == n.j) var M = n(888366);
if (221552 == n.j) var D = n(241541);
var w = n(387755),
    x = n(308528),
    b = n(711950),
    L = n(287912),
    O = n(73153);
let U = {
    search(e, t) {
        O.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_QUERY", query: e, channelId: t });
    },
    clear(e) {
        O.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_QUERY", query: "", channelId: e });
    },
    select(e) {
        O.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_SELECT", row: e });
    },
    addUser(e) {
        O.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_ADD_USER", userId: e });
    },
    removeUser(e) {
        O.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_REMOVE_USER", userId: e });
    },
    open: (e) => O.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_OPEN", channelId: e }),
    close() {
        O.h.dispatch({ type: "PRIVATE_CHANNEL_RECIPIENTS_INVITE_CLOSE" });
    },
};
var j = n(492366),
    F = n(684136),
    G = n(964486),
    k = n(775602),
    H = n(793574),
    B = n(149468),
    V = n(688810),
    q = n(571694),
    W = n(47167),
    z = n(915089),
    K = n(263775),
    Z = n(400845);
let Y = (0, Z.Ay)({
    kind: "user",
    name: "2026-06-nitro-gdm-cap-increase",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var J = n(247676),
    $ = n(66442);
if (221552 == n.j) var Q = n(43105);
var X = n(799704),
    ee = n(695526);
n(696101);
var et = n(49999),
    en = n(146587);
function ei(e) {
    let { targetElementRef: t, channelId: n, location: l, onAddToGroup: s } = e,
        a = (0, ee.qH)(),
        c = (0, o.bG)([X.Ay], () => X.Ay.getSection(n)),
        { enabled: d } = Y.useConfig({ location: l }),
        [h, f] = (0, K.kn)(d && "entitled" === a ? [u.M.NITRO_GDM_CAP_COACHMARK] : []),
        g = h === u.M.NITRO_GDM_CAP_COACHMARK,
        p = r.useCallback(() => {
            (s(), f(et.i.TAKE_ACTION));
        }, [s, f]);
    return g
        ? (0, i.jsx)(
              Q.A,
              {
                  targetElementRef: t,
                  position: "bottom",
                  alignmentStrategy: "trigger-center",
                  gradientColor: "nitro-pink",
                  title: en.intl.string(en.t.d8Spvj),
                  body: en.intl.formatToPlainString(en.t.U3CkDg, { number: 25 }),
                  actions: [
                      { text: en.intl.string(en.t.yZOtoD), variant: "primary", icon: D.GroupPlusIcon, onClick: p },
                  ],
                  onRequestClose: () => f(et.i.USER_DISMISS),
              },
              c,
          )
        : null;
}
var er = n(403581),
    el = n(87719),
    es = n(783420),
    ea = n(129230),
    eo = n(652215),
    eu = n(682901);
function ec(e) {
    let { location: t, nitroAudience: n, transitionState: l, onClose: s } = e,
        a = r.useCallback(async () => {
            (ea.default.track(eo.HAw.PREMIUM_PROMOTION_OPENED, { location: t, location_object: eo.ZSU.BUTTON_CTA }),
                await s(),
                (0, el.e)());
        }, [t, s]);
    return (0, i.jsx)(es.A, {
        subscriptionTier: eu.pe.TIER_2,
        children: (e) => {
            let { onClick: t } = e;
            return (0, i.jsx)(c.a, {
                transitionState: l ?? T.ip.ENTERED,
                onClose: async () => await s(),
                title: en.intl.formatToPlainString(en.t.IyBYPN, { number: 10 }),
                subtitle: en.intl.formatToPlainString(en.t["Ae97n/"], { number: 25 }),
                actions: [
                    { text: en.intl.string(en.t.PUZmk4), variant: "secondary", onClick: a },
                    {
                        text: en.intl.string((0, ee.o9)(n)),
                        variant: "expressive",
                        icon: er.NitroWheelIcon,
                        onClick: async (e) => {
                            (t(e), await s());
                        },
                    },
                ],
            });
        },
    });
}
var ed = n(503698),
    eh = n.n(ed),
    ef = n(575675),
    eg = n(866323),
    ep = n(568602);
n(46121);
var em = n(222358);
let eA = { mass: 1, tension: 320, friction: 30, clamp: !0 },
    eC = function (e) {
        let { location: t, memberCount: n, recipientLimit: l, ref: s } = e,
            a = (0, ee.qH)(),
            { enabled: u } = Y.useConfig({ location: t }),
            c = (0, o.bG)([k.Ay], () => k.Ay.useReducedMotion),
            [d, h] = r.useState(!1),
            [f, g] = r.useState(!1),
            [p, A] = r.useState(1.4),
            E = r.useRef(1.4),
            _ = r.useRef(null),
            S = r.useRef(null),
            N = (0, ee.yh)(a) && n >= l && u,
            y = r.useCallback(() => {
                (A(E.current),
                    (E.current = Math.min(E.current + 2, 15)),
                    h(!0),
                    g(!0),
                    null != _.current && clearTimeout(_.current),
                    (_.current = setTimeout(() => {
                        (h(!1), (_.current = null));
                    }, 300)),
                    null != S.current && clearTimeout(S.current),
                    (S.current = setTimeout(() => {
                        (g(!1), (S.current = null));
                    }, 1e3)));
            }, []);
        (r.useImperativeHandle(s, () => ({ shake: y }), [y]),
            r.useEffect(() => {
                N || (E.current = 1.4);
            }, [N]),
            r.useEffect(
                () => () => {
                    (null != _.current && clearTimeout(_.current), null != S.current && clearTimeout(S.current));
                },
                [],
            ));
        let R = r.useCallback(() => {
            ea.default.track(eo.HAw.PREMIUM_PROMOTION_OPENED, { location: t });
        }, [t]);
        return (0, eg.p)(N, {
            from: { transform: "translateY(16px)", opacity: 0.4 },
            enter: { transform: "translateY(0)", opacity: 1 },
            leave: { transform: "translateY(16px)", opacity: 0 },
            config: eA,
        })(
            (e, t) =>
                t &&
                (0, i.jsx)(ef.animated.div, {
                    className: em.kY,
                    style: e,
                    children: (0, i.jsxs)(ep.b, {
                        isShaking: d,
                        intensity: p,
                        className: eh()(em.vK, { [em.hO]: f && c }),
                        children: [
                            (0, i.jsxs)("div", {
                                className: em.Qs,
                                children: [
                                    (0, i.jsx)(m.E, {
                                        variant: "body-md/medium",
                                        color: "text-strong",
                                        children: en.intl.string(en.t.KCD0Hp),
                                    }),
                                    (0, i.jsx)(m.E, {
                                        variant: "body-xs/normal",
                                        color: "text-default",
                                        children: en.intl.formatToPlainString(en.t["8o8Zk5"], { number: 25 }),
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: em.XI,
                                children: (0, i.jsx)(es.A, {
                                    subscriptionTier: eu.pe.TIER_2,
                                    children: (e) => {
                                        let { onClick: t } = e;
                                        return (0, i.jsx)(C.$, {
                                            variant: "expressive",
                                            size: "sm",
                                            text: en.intl.string((0, ee.o9)(a)),
                                            icon: er.NitroWheelIcon,
                                            onClick: (e) => {
                                                (R(), t(e));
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
    e_ = n(84327);
function eS(e) {
    let { memberCount: t, recipientLimit: n } = e,
        r = (0, ee.qH)(),
        l = (0, o.bG)([k.Ay], () => k.Ay.useReducedMotion),
        s = "entitled" === r && n > 10,
        a = t > 10,
        u = en.intl.formatToPlainString(en.t["9EQix0"], { numMembers: t, maxMemberLimit: n }),
        c = (0, i.jsx)("span", {
            className: eh()(e_.hJ, { [e_.VN]: l }),
            children: s
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(er.NitroWheelIcon, {
                              size: "xxs",
                              color: "currentColor",
                              className: eh()(e_.cn, { [e_.fw]: a }),
                              "aria-hidden": !0,
                          }),
                          (0, i.jsx)(m.E, {
                              variant: "body-md/normal",
                              className: eh()(e_.qz, { [e_.fw]: a }),
                              children: u,
                          }),
                      ],
                  })
                : (0, i.jsx)(m.E, {
                      variant: "body-md/normal",
                      color: !s && t >= n ? "text-feedback-critical" : "text-subtle",
                      children: u,
                  }),
        });
    return (0, i.jsx)("div", {
        className: e_.VA,
        children: s
            ? (0, i.jsx)(eE.u, {
                  title: en.intl.string(en.t.u1ilug),
                  body: en.intl.format(en.t["mr27w/"], { number: 25 }),
                  position: "bottom",
                  align: "center",
                  children: c,
              })
            : c,
    });
}
var eN = n(774300);
let ey = (0, Z.Ay)({
    kind: "user",
    name: "2026-02-longer-group-dm-invites",
    defaultConfig: { inviteMaxAgeSeconds: 86400 },
    variations: { 0: { inviteMaxAgeSeconds: 86400 }, 1: { inviteMaxAgeSeconds: 2419200 } },
});
var eR = n(287809),
    eI = n(427262);
async function ev(e, t) {
    if (0 === t.length) return;
    let n = [];
    for (let e of t) {
        let t = eR.default.getUser(e);
        null == t || t.bot || n.push(t);
    }
    if (0 !== n.length)
        try {
            let t = await L.Ay.createInvite(
                    e,
                    {
                        max_age: (function (e) {
                            let { location: t } = e,
                                { inviteMaxAgeSeconds: n } = ey.getConfig({ location: t });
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
                                eN.A.enqueue(
                                    {
                                        inviteKey: n,
                                        type: eN.F.USER,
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
                r = [],
                l = [];
            for (let { user: e, success: t } of i) t ? r.push(e) : l.push(e);
            if (l.length > 0) {
                let e, t;
                ((t =
                    (e = l.map((e) => eI.Ay.getName(e))).length > 0
                        ? en.intl.formatToPlainString(en.t["wWp/+6"], {
                              inviteCount: e.length,
                              username1: e[0],
                              username2: e[1] ?? "",
                              remaining: Math.max(0, e.length - 2),
                          })
                        : en.intl.string(en.t.iRntUl)),
                    (0, h.P0)({ text: t, variant: "critical" }));
            } else
                r.length > 0 &&
                    (function (e) {
                        let t = e.map((e) => eI.Ay.getName(e));
                        if (0 === t.length) return;
                        let n = en.intl.formatToPlainString(en.t.gztrTs, {
                            inviteCount: t.length,
                            username1: t[0],
                            username2: t[1] ?? "",
                            remaining: Math.max(0, t.length - 2),
                        });
                        (0, h.P0)({ text: n, variant: "success" });
                    })(r);
        } catch {
            (0, h.P0)({ text: en.intl.string(en.t.iRntUl), variant: "critical" });
        }
}
var eT = n(279208),
    eP = n(267102),
    eM = n(976860),
    eD = n(404885),
    ew = n(812020),
    ex = n(95701),
    eb = n(734057),
    eL = n(71393),
    eO = n(958590),
    eU = n(584777),
    ej = n(495867),
    eF = n(217366),
    eG = n(994500),
    ek = n(351906),
    eH = n(957565),
    eB = n(203982),
    eV = n(927813),
    eq = n(403362),
    eW = n(661191),
    ez = n(58736),
    eK = n(837381),
    eZ = n(692617),
    eY = n(658675),
    eJ = n(297413),
    e$ = n(966327),
    eQ = n(235986),
    eX = n(682163),
    e1 = n(640708),
    e0 = n(290863),
    e9 = n(294910);
function e5(e) {
    let {
            user: t,
            row: n,
            ariaRowIndex: l,
            hideDiscriminator: s,
            comparator: a,
            mutualGuilds: u,
            selected: c,
            activeCellRef: d,
            checked: h,
            disabled: g = !1,
            onClick: p,
            onMouseEnter: A,
        } = e,
        C = (0, o.bG)([e0.A], () => e0.A.getStatus(t.id)),
        E = (0, eK.rm)(String(t.id)),
        _ = r.useId();
    return (0, i.jsx)("div", {
        role: "row",
        "aria-rowindex": l,
        children: (0, i.jsx)("div", {
            role: "gridcell",
            id: _,
            ref: c ? d : void 0,
            "aria-selected": !0 === h,
            children: (0, i.jsx)(f.D, {
                className: eh()(e9.Se, { [e9.r9]: g }),
                onClick: function () {
                    p?.(t.id, n);
                },
                onMouseEnter: function () {
                    A?.(n);
                },
                ...E,
                role: "checkbox",
                "aria-checked": !0 === h,
                "aria-disabled": g,
                children: (0, i.jsxs)(eQ.A, {
                    align: eQ.A.Align.CENTER,
                    className: eh()(e9.Bc, { [e9.oz]: c }),
                    children: [
                        (0, i.jsx)(e$.A, { user: t, status: C, className: e9.my }),
                        (0, i.jsxs)("div", {
                            className: e9.YW,
                            children: [
                                (0, i.jsx)(m.E, {
                                    tag: "strong",
                                    className: e9.$R,
                                    "aria-hidden": !0,
                                    variant: "body-md/medium",
                                    children:
                                        null != a && a === t.tag
                                            ? eI.Ay.getName(t)
                                            : null != a && "" !== a
                                              ? a
                                              : eI.Ay.getName(t),
                                }),
                                (0, i.jsxs)(m.E, {
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    className: null != u && u.length > 0 ? e9.dj : void 0,
                                    children: [
                                        (0, i.jsx)(eJ.A, {
                                            user: t,
                                            hideDiscriminator: s,
                                            className: e9.xK,
                                            forceUsername: !0,
                                        }),
                                        null != u && u.length > 0
                                            ? (0, i.jsxs)(i.Fragment, {
                                                  children: [
                                                      (0, i.jsx)(e1.A, {
                                                          height: 2,
                                                          width: 2,
                                                          "aria-hidden": "true",
                                                          className: e9.a6,
                                                      }),
                                                      (0, i.jsx)(eZ.A, {
                                                          className: e9.gP,
                                                          guilds: u,
                                                          maxGuilds: 3,
                                                          size: eX.Ay.Sizes.SMOL,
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
                        (0, i.jsx)(eY.P, { checked: h, disabled: g }),
                    ],
                }),
            }),
        }),
    });
}
if (221552 != n.j) var Q = n(43105);
function e2(e) {
    let { targetElementRef: t, markAsDismissed: n } = e,
        l = r.useCallback(() => {
            n(et.i.USER_DISMISS);
        }, [n]);
    return (0, i.jsx)(Q.A, {
        targetElementRef: t,
        position: "left",
        alignmentStrategy: "edge",
        align: "center",
        badge: "new",
        title: en.intl.string(en.t["Ur/4dI"]),
        body: en.intl.string(en.t.AVPtNF),
        actions: [{ text: en.intl.string(en.t["NX+WJN"]), onClick: l }],
        onRequestClose: l,
    });
}
var e3 = n(650583),
    e7 = n(872330);
let e6 = (0, z.Ld)(),
    e8 = "PrivateChannelRecipientsInvite",
    e4 = { ADD_FRIENDS_TO_DM: "Add Friends to DM", NEW_GROUP_DM: "New Group DM", MEMBER_LIST: "Member List" };
function te(e) {
    if (eG.A.isFriend(e)) return !0;
    let t = eR.default.getCurrentUser(),
        n = eR.default.getUser(e);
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
        ? x.default.createGroupDmShell({ recipientId: t[0], location: n })
        : x.default.openPrivateChannel({ recipientIds: t, location: n });
}
function ti() {
    (0, h.P0)({ text: en.intl.string(en.t.fEptJP), variant: "critical" });
}
function tr(e) {
    let { channel: t, onClose: n } = e,
        r = (0, W.Ay)(t) ?? "",
        l = (0, o.bG)([eF.Ay], () => eF.Ay.lastMessageId(t.id) ?? t.id);
    return (0, i.jsx)(f.D, {
        onClick: () => {
            ((0, eM.uh)(eo.ME, t.id), n());
        },
        children: (0, i.jsxs)("div", {
            className: e7.us,
            children: [
                (0, i.jsx)(g.eu, { src: (0, q.Y)(t), size: p._3.SIZE_24, "aria-label": r }),
                (0, i.jsx)(m.E, {
                    variant: "body-sm/medium",
                    color: "text-strong",
                    tag: "span",
                    className: e7.J2,
                    children: r,
                }),
                (0, i.jsx)("span", { className: e7.Pd, children: a()(eW.default.extractTimestamp(l)).fromNow() }),
            ],
        }),
    });
}
function tl(e) {
    let { onConfirm: t, channelIds: n, ...r } = e,
        l = (0, o.yK)([eb.A], () => Array.from(n).map(eb.A.getChannel), [n]);
    return (0, i.jsx)(c.a, {
        title: en.intl.string(en.t.uFHxNd),
        subtitle: en.intl.string(en.t.rIsSqE),
        actions: [
            { variant: "secondary", text: en.intl.string(en.t["ETE/oC"]), onClick: r.onClose },
            {
                variant: "primary",
                text: en.intl.string(en.t.KCNNJu),
                onClick: () => {
                    (t(), r.onClose());
                },
            },
        ],
        input: (0, i.jsx)(m.E, { variant: "body-md/normal", className: e7.Jv, children: en.intl.string(en.t.cjE7wH) }),
        ...r,
        children: l
            .filter(eq.Vq)
            .sort((e, t) => {
                let n = e.lastMessageId ?? e.id,
                    i = t.lastMessageId ?? t.id;
                return eW.default.compare(i, n);
            })
            .map((e) => (0, i.jsx)(tr, { onClose: r.onClose, channel: e }, e.id)),
    });
}
function ts(e) {
    let { targetElementRef: t } = e,
        [n, r] = (0, K.kn)([u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK]);
    return n !== u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK
        ? null
        : (0, i.jsx)(e2, { targetElementRef: t, markAsDismissed: r });
}
class ta extends r.PureComponent {
    state = { separator: !1, copied: !1, newChannelName: "", previewIcon: void 0, collapsedSections: new Set() };
    static contextType = eP.Ay;
    copyTimeout;
    nitroUpsellBannerRef = r.createRef();
    scrollerRef = r.createRef();
    hasAnnouncedNoResults = !1;
    searchBarRef = r.createRef();
    _mobileCloseRef = r.createRef();
    _searchCounter = 0;
    _existingTimeout = null;
    _getAnalyticsEntryPoint() {
        let { channel: e, entryPointType: t } = this.props,
            n = "",
            i = "";
        return (
            null != e
                ? ((n = t ?? e4.ADD_FRIENDS_TO_DM), (i = e.isDM() ? "DM" : "Group DM"))
                : ((n = e4.NEW_GROUP_DM), (i = "Friends List")),
            { entryPointType: n, entryPointSource: i }
        );
    }
    componentDidMount() {
        let { channel: e } = this.props;
        U.open(e?.id).then(() => {
            this.trackModalOpened();
        });
        let t = (0, B.dI)(e);
        (ea.default.track(eo.HAw.OPEN_POPOUT, {
            ...t,
            type: this._getAnalyticsEntryPoint().entryPointType,
            source: this._getAnalyticsEntryPoint().entryPointSource,
            is_friend: !this.isNotFriends(),
        }),
            eB._.subscribe(eo.jej.SCROLL_PAGE_UP, this.scrollPageUp),
            eB._.subscribe(eo.jej.SCROLL_PAGE_DOWN, this.scrollPageDown),
            this.createInvite(),
            this.forceFocus(),
            this.syncGridRowCount());
    }
    componentDidUpdate(e) {
        this.syncGridRowCount();
        let { query: t, results: n, isLoading: i, isUserSearchPending: r } = this.props;
        ((e.query !== t || n.length > 0) && (this.hasAnnouncedNoResults = !1),
            i || r || n.length > 0 || "" === t.trim()
                ? this.announceNoResults.cancel()
                : this.hasAnnouncedNoResults || this.announceNoResults());
    }
    announceNoResults = (0, l.debounce)(() => {
        ((this.hasAnnouncedNoResults = !0), A.O.announce(en.intl.string(en.t.z3yXsY), "polite"));
    }, 350);
    syncGridRowCount() {
        let e = this.scrollerRef.current?.getScrollerNode()?.querySelector('[role="grid"]');
        if (null == e) return;
        let t = this.getGridRowCount();
        0 === t ? e.removeAttribute("aria-rowcount") : e.setAttribute("aria-rowcount", String(t));
    }
    trackModalOpened = () => {
        let { channel: e } = this.props,
            t = eU.A.getResults(),
            { friendCount: n, nonFriendCount: i } = (0, B.g4)(t.map((e) => e.user.id)),
            r = this._getAnalyticsEntryPoint();
        ea.default.track(eo.HAw.PRIVATE_CHANNEL_INVITE_MODAL_OPENED, {
            ...(0, B.dI)(e),
            default_results_count: t.length,
            default_results_friend_count: n,
            default_results_non_friend_count: i,
            entry_point_type: r.entryPointType,
            entry_point_source: r.entryPointSource,
        });
    };
    componentWillUnmount() {
        (this.announceNoResults.cancel(),
            eB._.unsubscribe(eo.jej.SCROLL_PAGE_UP, this.scrollPageUp),
            eB._.unsubscribe(eo.jej.SCROLL_PAGE_DOWN, this.scrollPageDown),
            null != this.copyTimeout && clearTimeout(this.copyTimeout),
            U.close());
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
        return !eG.A.isFriend(n) && !t;
    }
    allowNonFriendRecipientPicker() {
        return this.props.hasGuilds;
    }
    getResultsSections() {
        let { results: e, query: t, isLoading: n } = this.props;
        if (!this.allowNonFriendRecipientPicker() || "" === t) return null;
        let i = [],
            r = [];
        for (let t of e) eG.A.isFriend(t.user.id) ? i.push(t) : r.push(t);
        let l = [];
        return (
            i.length > 0 && l.push({ type: "friends", results: i, showSpinner: !1 }),
            (r.length > 0 || n) && l.push({ type: "serverMembers", results: r, showSpinner: n }),
            l
        );
    }
    getSectionRowLayout(e) {
        let { collapsedSections: t } = this.state,
            n = [],
            i = 0;
        for (let r of e) ((i += 1), n.push(i), t.has(r.type) || (i += r.results.length + +!!r.showSpinner));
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
            L.Ay.createInvite(e.id, { max_age: this.props.inviteMaxAgeSeconds }, eo.PE1.GROUP_DM);
    }
    isPartyFull() {
        let { channel: e } = this.props;
        return null != e && e.recipients.length + 1 >= (0, J.A)();
    }
    getRemaining() {
        let { channel: e, selectedUsers: t } = this.props,
            n = (null == e ? 0 : e.recipients.length) + 1;
        return (0, J.A)() - t.size - n;
    }
    getTotalSelectedMemberCount() {
        let { channel: e, selectedUsers: t } = this.props;
        return new Set([...(e?.recipients ?? []), ...t]).size + 1;
    }
    shouldShowNitroCapRoadblock() {
        return this.props.isInNitroCapTreatment && (0, ee.yh)(this.props.nitroAudience);
    }
    getListBottomPadding() {
        return this.shouldShowNitroCapRoadblock() && this.getTotalSelectedMemberCount() >= (0, J.A)() ? 104 : 14;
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
            r = t.size > 1 || null != e ? en.intl.string(en.t["h1/FMu"]) : en.intl.string(en.t.bA875g);
        return { variant: "primary", autoFocus: !1, disabled: i, onClick: this.handleInviteUsers, text: r };
    }
    renderAddUsersButton() {
        let { channel: e, selectedUsers: t } = this.props;
        if (null == e || e.isDM()) return;
        let n = this.getRemaining(),
            r = 0 === t.size || n < 0;
        return (0, i.jsx)(C.$, {
            variant: "primary",
            text: en.intl.string(en.t.OYkgVk),
            disabled: r,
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
                    let e = eR.default.getUser(t),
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
            let n = eR.default.getUser(t),
                i = null != n ? n.username : "";
            return en.intl.format(en.t["eg+R9x"], { username: i });
        }
        if (null == e) return en.intl.format(en.t.t9mhPt, { number: (0, J.A)() });
        let n = this.getRemaining();
        return n <= 0
            ? en.intl.formatToPlainString(en.t.xYr004, { number: (0, J.A)() })
            : en.intl.formatToPlainString(en.t.barkEr, { number: n });
    }
    handleKeyDown(e) {
        let { selectedRow: t, selectedUsers: n, query: i } = this.props,
            { current: r } = this.searchBarRef;
        if (null == r) return;
        let l = this.getDisplayedResults(),
            s = t;
        switch (e.key) {
            case e3.dh.BACKSPACE:
                (null == i || 0 === i.length) &&
                    n.size > 0 &&
                    (e.preventDefault(), e.stopPropagation(), this.handleRemoveTag(n.size - 1));
                break;
            case e3.dh.ARROW_DOWN:
                (e.preventDefault(), e.stopPropagation(), ++s >= l.length && (s = 0), this.handleSelectionChange(s));
                break;
            case e3.dh.ARROW_UP:
                (e.preventDefault(), e.stopPropagation(), --s < 0 && (s = l.length - 1), this.handleSelectionChange(s));
                break;
            case e3.dh.ENTER:
                (e.preventDefault(), e.stopPropagation(), l.length > s && this.handleSelect(s));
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
            let t = eR.default.getUser(e);
            null != t &&
                n.push({ id: e, label: eI.Ay.getName(t), icon: { type: "avatar", src: t.getAvatarURL(void 0, 32) } });
        });
        let r = !1;
        for (let e of t) {
            if (eG.A.isFriend(e)) continue;
            let t = eR.default.getUser(e);
            if (null != t && !t.bot) {
                r = !0;
                break;
            }
        }
        return (0, i.jsxs)("div", {
            className: e7.ON,
            children: [
                (0, i.jsx)(E.k, {
                    inputRef: this.searchBarRef,
                    fullWidth: !0,
                    helperText: en.intl.string(r ? en.t.xHuK72 : en.t.FIHggl),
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
                    "aria-controls": e6,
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
                  className: e7.qu,
                  children: (0, i.jsx)(eC, {
                      ref: this.nitroUpsellBannerRef,
                      location: e8,
                      memberCount: this.getTotalSelectedMemberCount(),
                      recipientLimit: (0, J.A)(),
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
                        (0, i.jsx)(eS, { memberCount: this.getTotalSelectedMemberCount(), recipientLimit: (0, J.A)() }),
                    n,
                ],
            });
    }
    renderMobileCloseButton = () =>
        (0, i.jsx)("div", {
            className: e7.Lh,
            ref: this._mobileCloseRef,
            children: (0, i.jsx)(_.xp, {
                containerRef: this._mobileCloseRef,
                children: (0, i.jsx)("div", {
                    children: (0, i.jsx)(F.A, { className: e7.RR, closeAction: this.props.onClose, keybind: "ESC" }),
                }),
            }),
        });
    renderBody() {
        let { hasFriends: e } = this.props;
        return (!e || this.isNotFriends()) && !this.allowNonFriendRecipientPicker()
            ? null
            : this.isPartyFull()
              ? (0, i.jsx)("div", { children: en.intl.format(en.t.xYr004, { number: (0, J.A)() }) })
              : null;
    }
    getGridProps() {
        return {
            ref: this.scrollerRef,
            role: void 0,
            innerRole: "grid",
            innerId: e6,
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
                    className: e7.XG,
                    innerClassName: e7.bv,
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
                            className: e7.wV,
                            children: [
                                (0, i.jsx)(m.E, {
                                    variant: "body-md/normal",
                                    color: "text-default",
                                    children: en.intl.string(en.t.z3yXsY),
                                }),
                                (0, i.jsx)(m.E, {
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
            r = 0;
        for (let i = 0; i < e.length; i++) t.has(e[i].type) || ((n[i] = r), (r += e[i].results.length));
        let { headerRowIndices: l } = this.getSectionRowLayout(e);
        return {
            ...this.getGridProps(),
            sections: e.map((e) => e.results.length + +!!e.showSpinner),
            className: e7.XG,
            innerClassName: e7.bv,
            renderRow: (r) => {
                let { section: s, row: a } = r,
                    o = e[s];
                if (null == o || t.has(o.type)) return null;
                if (a >= o.results.length)
                    return (0, i.jsx)(
                        "div",
                        {
                            role: "row",
                            "aria-rowindex": l[s] + 1 + o.results.length,
                            children: (0, i.jsx)("div", {
                                role: "gridcell",
                                className: e7.Q_,
                                children: (0, i.jsx)(S.y, { type: S.t.SPINNING_CIRCLE, className: e7.u1 }),
                            }),
                        },
                        `spinner-${o.type}`,
                    );
                let u = o.results[a];
                if (null == u) return null;
                let c = n[s] + a;
                return this.renderUserRow(u, c, l[s] + 1 + a);
            },
            rowHeight: (n, i) => {
                let r = e[n];
                return null == r || t.has(r.type) ? 0 : i >= r.results.length ? 40 : 48 * (null != r.results[i]);
            },
            renderSection: (n) => {
                let { section: r } = n,
                    s = e[r];
                if (null == s) return null;
                let a = t.has(s.type),
                    o = "friends" === s.type ? en.intl.string(en.t.TdEu5X) : en.intl.string(en.t.y29JXs),
                    u = a ? N.ChevronSmallRightIcon : y.ChevronSmallDownIcon;
                return (0, i.jsx)(
                    "div",
                    {
                        role: "row",
                        "aria-rowindex": l[r],
                        children: (0, i.jsx)("div", {
                            role: "gridcell",
                            children: (0, i.jsxs)(f.D, {
                                className: e7.bV,
                                onClick: () => this.handleSectionToggle(s.type),
                                "aria-expanded": !a,
                                "aria-label": o,
                                children: [
                                    (0, i.jsx)(R.D, {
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
                this.props.selectedRow >= e.length && U.select(Math.max(0, e.length - 1));
            },
        );
    };
    renderUserRow(e, t, n) {
        let { selectedUsers: r, selectedRow: l, hideDiscriminator: s, channel: a } = this.props,
            { user: o, comparator: u, mutualGuilds: c } = e,
            d = r.has(o.id) || a?.recipients.includes(o.id),
            h = (!d && 0 >= this.getRemaining() && !this.shouldShowNitroCapRoadblock()) || a?.recipients.includes(o.id);
        return (0, i.jsx)(
            e5,
            {
                row: t,
                ariaRowIndex: n,
                user: o,
                hideDiscriminator: s,
                comparator: u,
                mutualGuilds: c,
                checked: d,
                disabled: h,
                selected: t === l,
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
            r = i[n];
        return null == r ? null : this.renderUserRow(r, n, n + 1);
    };
    renderEmptySection() {
        return null;
    }
    getInviteLinkFooter() {
        var e;
        let t,
            { channel: n, invite: r, hideInstantInvites: l } = this.props,
            { copied: s } = this.state;
        if (null == n || !n.isMultiUserDM() || this.isPartyFull()) return null;
        let a = null != r ? (0, eT.A)(r.code) : "",
            o = a.length > 0;
        return (0, i.jsx)(I.D, {
            label: en.intl.string(en.t.dTqtcN),
            helperText: o
                ? (t = Math.floor((e = this.props.inviteMaxAgeSeconds) / eV.A.Seconds.DAY)) <= 1
                    ? en.intl.formatToPlainString(en.t.ZVdJMy, { numHours: Math.round(e / eV.A.Seconds.HOUR) })
                    : en.intl.formatToPlainString(en.t.T96qss, { numDays: t })
                : void 0,
            children: (0, i.jsx)(v.e, {
                supportsCopy: eH.p5,
                placeholder: (0, eT.A)(en.intl.string(en.t.lPVBqP)),
                value: o ? (l ? en.intl.string(en.t["6HzNgZ"]) : a) : "",
                buttonColor: d.$n.Colors.BRAND,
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
            let n = eR.default.getUser(e),
                i = null != n && eG.A.getRelationshipType(n.id) === eo.eA$.PENDING_OUTGOING;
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
        let r = this.getInviteLinkFooter();
        return null != r ? { actionBarInput: r } : {};
    }
    renderNitroCapFullState() {
        let { transitionState: e, onClose: t, nitroAudience: n } = this.props;
        if ((0, ee.yh)(n)) return (0, i.jsx)(ec, { transitionState: e, onClose: t, location: e8, nitroAudience: n });
        let r = (0, J.A)();
        return (0, i.jsx)(c.a, {
            transitionState: e ?? T.ip.ENTERED,
            onClose: async () => await t(),
            title: en.intl.formatToPlainString(en.t.IyBYPN, { number: r }),
            subtitle: en.intl.formatToPlainString(en.t.xYr004, { number: r }),
            actions: [],
        });
    }
    render() {
        let { transitionState: e, onClose: t } = this.props;
        if (this.isPartyFull() && this.props.isInNitroCapTreatment) return this.renderNitroCapFullState();
        let { actionBarInput: n, actions: r } = this.getFooterProps(),
            l = this.getListProps();
        return (0, i.jsx)(c.a, {
            transitionState: e ?? T.ip.ENTERED,
            onClose: async () => await t(),
            title: this.getTitle(),
            subtitle: this.shouldShowPersonLimitCounter() ? void 0 : this.getSubtitle(),
            input: this.renderModalInput(null != l),
            preview: this.renderNitroUpsellBannerOverlay(),
            actionBarInput: n,
            listProps: l,
            actions: r ?? [],
            children: this.renderBody(),
        });
    }
    handleAddFriend(e) {
        (this.props.onClose(),
            j.A.sendRequest({
                discordTag: eI.Ay.getUserTag(e, { identifiable: "always" }),
                context: { location: "Group DM" },
            }));
    }
    forceFocus = () => {
        let e = this.searchBarRef.current;
        e?.focus();
    };
    focusResult = (e) => {
        U.select(e);
    };
    handleSelect = (e) => {
        let { channel: t } = this.props;
        if (null == e) return void U.clear(t?.id);
        let n = this.getDisplayedResults()[e];
        null != n && this.handleClick(n.user.id, e);
    };
    handleSelectionChange = (e) => {
        U.select(e);
        let t = this.scrollerRef.current;
        if (null == t) return;
        let n = this.getResultsSections();
        if (null == n) return void t.scrollToIndex({ section: 0, row: e, padding: 8 });
        let { collapsedSections: i } = this.state,
            r = e;
        for (let e = 0; e < n.length; e++)
            if (!i.has(n[e].type)) {
                if (r < n[e].results.length) return void t.scrollToIndex({ section: e, row: r, padding: 8 });
                r -= n[e].results.length;
            }
    };
    handleQueryChange = (e) => {
        let { channel: t } = this.props,
            n = (0, B.dI)(t);
        (U.search(e, t?.id),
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
        U.removeUser(t[e]);
    };
    handleRemoveUser = (e) => {
        (e.forEach((e) => {
            let t = eR.default.getUser(e);
            (null != t &&
                A.O.announce(en.intl.formatToPlainString(en.t.JL1QSg, { username: eI.Ay.getName(t) }), "polite"),
                U.removeUser(e));
        }),
            this.forceFocus());
    };
    handleClick = (() => {
        var e = this;
        return function (t) {
            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                { selectedUsers: i, query: r, channel: l } = e.props;
            if (l?.recipients.includes(t)) return;
            let s = !i.has(t),
                a = e.getResultsSections(),
                o = 0,
                u = n;
            if (null != a) {
                let i = eG.A.isFriend(t);
                o = i ? 1 : 2;
                let { collapsedSections: r } = e.state,
                    l = i ? "friends" : "serverMembers",
                    s = 0;
                for (let e of a) {
                    if (e.type === l) break;
                    r.has(e.type) || (s += e.results.length);
                }
                u = n - s;
            }
            let c = eR.default.getUser(t);
            if (s) {
                if (0 >= e.getRemaining()) {
                    e.shouldShowNitroCapRoadblock() &&
                        (e.nitroUpsellBannerRef.current?.shake(), A.O.announce(en.intl.string(en.t.KCD0Hp), "polite"));
                    return;
                }
                e.getRemaining() > 0 &&
                    (ea.default.track(eo.HAw.CREATE_DM_USER_ROW_INTERACTED, {
                        ...(0, B.dI)(l),
                        section: o,
                        row: u,
                        interaction_type: "select",
                        affinity_score: ew.A.getUserAffinity(t)?.communicationProbability ?? -1,
                    }),
                    U.addUser(t),
                    null != c &&
                        A.O.announce(
                            en.intl.formatToPlainString(en.t.iyKU50, { username: eI.Ay.getName(c) }),
                            "polite",
                        ),
                    r.length > 0 && (U.clear(l?.id), e.forceFocus()));
            } else
                (ea.default.track(eo.HAw.CREATE_DM_USER_ROW_INTERACTED, {
                    ...(0, B.dI)(l),
                    section: o,
                    row: u,
                    interaction_type: "deselect",
                    affinity_score: ew.A.getUserAffinity(t)?.communicationProbability ?? -1,
                }),
                    U.removeUser(t),
                    null != c &&
                        A.O.announce(
                            en.intl.formatToPlainString(en.t.JL1QSg, { username: eI.Ay.getName(c) }),
                            "polite",
                        ));
        };
    })();
    handleAddFriendNavigation = () => {
        (b.A.transitionToSection(eo.m3P.ADD_FRIEND, { explicit: !0 }), this.props.onClose());
    };
    handleScroll = () => {
        let e = this.scrollerRef.current;
        null != e && this.setState({ separator: !e.isScrolledToTop() });
    };
    _getUserAffinities(e) {
        return {
            affinities: e.map((e) => {
                let t = ew.A.getUserAffinity(e);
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
            (null != n.name || null != n.icon) && x.default.updateChannel(e, n, t),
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
            i = (0, B.dI)(n),
            r = !0;
        1 === e.length && (r = null == x.default._openCachedDMChannel(e[0]));
        let l = (0, B.g4)(e);
        ea.default.track(eo.HAw.CREATE_DM_USER_LIST_CLICKED, {
            ...i,
            is_new_dm: r,
            entry_point_type: this._getAnalyticsEntryPoint().entryPointType,
            entry_point_source: this._getAnalyticsEntryPoint().entryPointSource,
            recipient_ids: e,
            num_searches: t,
            affinity_score: this._getUserAffinities(e).affinities,
            name_is_set: "" !== this.state.newChannelName,
            icon_is_set: null != this.state.previewIcon,
            friend_recipient_count: l.friendCount,
            non_friend_recipient_count: l.nonFriendCount,
        });
        let { channelRecipientIds: s, inviteLinkOnlyUserIds: a } =
            e.length > 1 ? tt(e) : { channelRecipientIds: e, inviteLinkOnlyUserIds: [] };
        tn({ recipientIds: s, location: "New Group DM", useGroupDmShell: a.length > 0 })
            .then((e) => {
                (this.props.onComplete?.(e), this.updateGDM(e, H.A.NEW_GROUP_DM_INVITE_MODAL), ev(e, a));
            })
            .catch(ti);
    };
    pushToExistingDM = (e, t) => {
        let { channelRecipientIds: n, inviteLinkOnlyUserIds: i } = tt(t),
            r = e.id;
        e.isGroupDM()
            ? this._addRecipientsToExistingGroupDM(r, n, i)
            : e.isDM() && this._promoteDMToGroupDM(r, e.getRecipientId(), n, i);
        let l = (0, B.g4)(t);
        ea.default.track(eo.HAw.CREATE_DM_USER_LIST_CLICKED, {
            ...(0, B.dI)(e),
            is_new_dm: e.isDM(),
            entry_point_type: this._getAnalyticsEntryPoint().entryPointType,
            entry_point_source: this._getAnalyticsEntryPoint().entryPointSource,
            recipient_ids: t,
            num_searches: this._searchCounter,
            affinity_score: this._getUserAffinities(t).affinities,
            friend_recipient_count: l.friendCount,
            non_friend_recipient_count: l.nonFriendCount,
        });
    };
    _addRecipientsToExistingGroupDM = (e, t, n) => {
        let i = ej.A.getChannelId() === e;
        (t.length > 0 ? x.default.addRecipients(e, t, eo.ThZ.ADD_FRIENDS_TO_DM) : Promise.resolve(e))
            .then((e) => {
                (this.props.onComplete?.(e), ev(e, n), i && t.length > 0 && w.A.ring(e, t, "dm_invite"));
            })
            .catch(ti);
    };
    _promoteDMToGroupDM = (e, t, n, i) => {
        let r = ej.A.getChannelId() === e,
            l = te(t),
            s = l ? [...n, t] : n,
            a = l ? i : [...i, t];
        (l && n.length > 0
            ? x.default.addRecipients(e, n, eo.ThZ.ADD_FRIENDS_TO_DM)
            : s.length > 0 || a.length > 0
              ? tn({ recipientIds: s, location: "New Group DM", useGroupDmShell: a.length > 0 })
              : Promise.resolve(e)
        )
            .then((t) => {
                if ((this.props.onComplete?.(t), ev(t, a), r)) {
                    if (t !== e) return void w.A.call(t, !1, !0);
                    n.length > 0 && w.A.ring(t, n, "dm_invite");
                }
            })
            .catch(ti);
    };
    handleInviteUsers = () => {
        let { channel: e, selectedUsers: t, onClose: n } = this.props,
            r = Array.from(t);
        if (null != e) {
            let t = tg(Array.from(new Set([...e.recipients, ...r])));
            t.size > 0
                ? (0, P.qf)(
                      (n) => (0, i.jsx)(tl, { ...n, onConfirm: () => this.pushToExistingDM(e, r), channelIds: t }),
                      {},
                      (0, P.TI)(this.context.appContext),
                  )
                : this.pushToExistingDM(e, r);
        } else {
            let e = tg(r);
            r.length > 1 && e.size > 0
                ? (0, P.qf)(
                      (t) => (0, i.jsx)(tl, { ...t, onConfirm: () => this.createNewDM(r), channelIds: e }),
                      {},
                      (0, P.TI)(this.context.appContext),
                  )
                : this.createNewDM(r);
        }
        n();
    };
    handleCopyInvite = (e) => {
        let { channel: t, invite: n } = this.props;
        (null != n && (0, eH.C)(e),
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
    let { selectedUsers: t, channelName: n, previewIcon: r, onIconChange: l, onIconRemove: s, onChange: a } = e,
        { analyticsLocations: o } = (0, V.Ay)(H.A.NEW_GROUP_DM_INVITE_MODAL),
        u = (0, W.Jo)(Array.from(t), eR.default, eG.A);
    return (0, i.jsxs)("div", {
        className: e7.zj,
        children: [
            (0, i.jsx)($.X, {
                className: e7.r9,
                channel: null,
                previewIcon: r,
                onIconChange: l,
                onIconRemove: s,
                analyticsLocations: o,
                petite: !0,
                allowRemovingIcon: !1,
            }),
            (0, i.jsx)(m.E, {
                className: e7.hL,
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
    let { channel: t, onComplete: n, entryPointType: r, ...l } = e,
        s = (0, o.cf)([ek.A, eU.A, eO.A, eL.A, eG.A], () => {
            let e;
            return (
                null != t && null != (e = eO.A.getInvite(t.id)) && e.isExpired() && (e = null),
                {
                    ...eU.A.getState(),
                    hasFriends: eG.A.getFriendCount() > 0,
                    invite: e,
                    hideDiscriminator: ek.A.hidePersonalInformation,
                    hideInstantInvites: ek.A.hideInstantInvites,
                    hasGuilds: eL.A.getGuildCount() > 0,
                }
            );
        }),
        a = (0, o.bG)(
            [eR.default],
            () =>
                !!eR.default.getCurrentUser()?.isStaff() &&
                null != t &&
                !!t.isDM() &&
                t.recipients.every((e) => eR.default.getUser(e)?.isStaff()),
            [t],
        ),
        u = (0, ee.qH)(),
        { enabled: c } = Y.useConfig({ location: e8 }),
        d = (function (e) {
            let { location: t } = e,
                { inviteMaxAgeSeconds: n } = ey.useConfig({ location: t });
            return n;
        })({ location: "5326c5_1" });
    return (0, i.jsx)(ta, {
        channel: t,
        isStaffOnlyDM: a,
        onComplete: n,
        entryPointType: r,
        isInNitroCapTreatment: c,
        nitroAudience: u,
        inviteMaxAgeSeconds: d,
        ...l,
        ...s,
    });
}
function tc(e) {
    let { channel: t, subscribeToGlobalHotkey: n, entryPointType: l } = e,
        s = `channel-invite-modal-${t?.id}`,
        a = (0, P.Ry)(s),
        o = r.useCallback(
            () =>
                (0, P.mM)(() => Promise.resolve((e) => (0, i.jsx)(tu, { ...e, channel: t, entryPointType: l })), {
                    modalKey: s,
                }),
            [t, l, s],
        ),
        u = r.useCallback(() => (a ? (0, P.Oo)(s) : o()), [a, s, o]);
    return (
        r.useEffect(
            () => (
                n && eB._.subscribe(eo.jej.TOGGLE_DM_CREATE, u),
                () => {
                    eB._.unsubscribe(eo.jej.TOGGLE_DM_CREATE, u);
                }
            ),
            [n, u],
        ),
        (0, G.Ay)(() => {
            (0, eD.u)();
        }),
        { showModal: o, toggleVisible: u }
    );
}
function td(e) {
    let { channel: t, onComplete: n } = e,
        r = t?.id != null ? `channel-invite-modal-${t.id}` : "channel-invite-modal-new";
    (0, P.mM)(() => Promise.resolve((e) => (0, i.jsx)(tu, { ...e, channel: t, onComplete: n })), { modalKey: r });
}
function th(e) {
    let {
            channel: t,
            iconClassName: n,
            className: l,
            icon: s,
            tooltip: a,
            tooltipPosition: u = "bottom",
            subscribeToGlobalHotkey: c = !1,
        } = e,
        d = r.useRef(null),
        h = s ?? (null == t ? M.ChatPlusIcon : D.GroupPlusIcon),
        { showModal: f } = tc({ channel: t, subscribeToGlobalHotkey: c }),
        g = (0, o.bG)([eR.default], () => eR.default.getUser(t?.getRecipientId()));
    return g?.bot || g?.isProvisional
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(ez.Ay.Icon, {
                      ref: d,
                      onClick: f,
                      icon: h,
                      className: l,
                      iconClassName: n,
                      tooltip: a,
                      tooltipPosition: u,
                  }),
                  null != t &&
                      t.isMultiUserDM() &&
                      (0, i.jsx)(ei, { targetElementRef: d, channelId: t.id, location: e8, onAddToGroup: f }, t.id),
              ],
          });
}
function tf(e) {
    let {
            channel: t,
            fullWidth: n = !1,
            text: l,
            icon: s,
            subscribeToGlobalHotkey: a = !1,
            allowFrictionlessGDMUpsell: o,
            entryPointType: c,
            ...d
        } = e,
        h = r.useRef(null),
        { showModal: f } = tc({ channel: t, subscribeToGlobalHotkey: a, entryPointType: c }),
        g = r.useMemo(() => (o ? [u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK] : []), [o]),
        [p, m] = (0, K.kn)(g),
        A = r.useCallback(() => {
            (p === u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK && m(et.i.TAKE_ACTION), f());
        }, [f, p, m]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(C.$, {
                variant: "primary",
                ...d,
                onClick: A,
                buttonRef: h,
                text: l,
                "aria-label": l,
                icon: s,
                fullWidth: n,
            }),
            p === u.M.INVITE_NONFRIENDS_TO_GDM_COACHMARK && (0, i.jsx)(e2, { targetElementRef: h, markAsDismissed: m }),
        ],
    });
}
function tg(e) {
    let t = tp(e);
    return new Set(
        (0, l.chain)(eb.A.getMutablePrivateChannels())
            .values()
            .filter((e) => (0, ex.MK)(e.type))
            .filter((e) => tp(e.recipients) === t)
            .map((e) => e.id)
            .value(),
    );
}
function tp(e) {
    return JSON.stringify(e.sort());
}
