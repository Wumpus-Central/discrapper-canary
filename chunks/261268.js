(n.d(t, { Ay: () => eT, aW: () => ex, rj: () => ej }), n(321073));
var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(435558),
    u = n.n(r),
    o = n(855986),
    d = n(646514),
    c = n(863610),
    m = n(602853),
    g = n(73153),
    I = n(129230),
    f = n(652215);
let p = {
    dismissForApplicationId(e) {
        (g.h.dispatch({ type: "ACTIVITY_INVITE_EDUCATION_DISMISS", key: e, value: !0 }),
            I.default.track(f.HAw.CLOSE_TUTORIAL, {
                tutorial: "activity-invite-nux-inline",
                application_id: e,
                acknowledged: !0,
            }));
    },
};
var A = n(770178),
    h = n(55730),
    N = n(587895),
    E = n(834730),
    y = n(291747),
    v = n(866665),
    S = n(101392),
    C = n(203982),
    j = n(960850),
    x = n(233531);
function T(e) {
    let { isEnabled: t, rateLimitPerUser: n, isBypassSlowmode: a, slowmodeCooldownGuess: s } = e,
        [r, u] = l.useState(!1);
    if (
        (l.useEffect(() => {
            function e() {
                (u(!0),
                    setTimeout(() => {
                        u(!1);
                    }, 1e3));
            }
            return (
                C._.subscribe(f.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e),
                () => {
                    C._.unsubscribe(f.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e);
                }
            );
        }, []),
        !t)
    )
        return null;
    let o = (0, j.VI)(n),
        d = (0, j.pS)(s, a),
        c = (0, i.jsxs)(E.E, {
            className: x.rk,
            variant: "body-xs/medium",
            color: r ? "text-feedback-critical" : "text-muted",
            tabularNumbers: !0,
            children: [(0, i.jsx)(y.TimerIcon, { size: "xxs", color: "currentColor", className: x.Eq }), d],
        });
    return (0, i.jsx)(v.m, { text: o, children: (0, i.jsx)("div", { className: x.ns, children: c }) });
}
function G(e) {
    let { channel: t, isThreadCreation: n = !1 } = e,
        l = (0, o.bG)([S.A], () => S.A.getSlowmodeCooldownGuess(t.id, n ? S.R.CreateThread : S.R.SendMessage)),
        a = (0, j._i)(t),
        { rateLimitPerUser: s } = t;
    return (0, i.jsx)(T, { isEnabled: s > 0, rateLimitPerUser: s, isBypassSlowmode: a, slowmodeCooldownGuess: l });
}
var _ = n(870600),
    R = n(983391),
    b = n(623888),
    U = n(405651),
    P = n(265872),
    D = n(939249),
    w = n(793574),
    O = n(688810),
    M = n(546942),
    L = n(192308),
    k = n(305866),
    B = n(404778),
    F = n(403581),
    H = n(805251),
    V = n(43990),
    Y = n(964486),
    W = n(465794),
    K = n(780964),
    z = n(766075),
    q = n(287809),
    Q = n(927578),
    X = n(149435),
    Z = n(151634),
    J = n(682901),
    $ = n(887017),
    ee = n(146587),
    et = n(406259);
function en(e) {
    let {
            channel: t,
            customTypingIndicator: { userId: n, config: a },
            displayName: s,
            closePopout: r,
        } = e,
        u = l.useId(),
        c = l.useRef(null),
        { analyticsLocations: m } = (0, O.Ay)(),
        g = (0, o.bG)([q.default], () => Q.Ay.canUsePremiumProfileCustomization(q.default.getCurrentUser()));
    function p() {
        (r(), (0, z.openUserSettings)(K.X.APPEARANCE_TYPING_INDICATOR_CATEGORY, { analyticsLocations: m }));
    }
    return (
        (0, Y.Ay)(() => {
            I.default.track(f.HAw.TYPING_INDICATOR_STYLE_CLICKED, {
                channel_id: t.id,
                channel_type: t.type,
                style_owner_user_id: n,
                ...(0, X.S)(a),
            });
        }),
        l.useEffect(() => {
            let e = c.current;
            if (null == e) return;
            let t = (t) => {
                    (0, L.ue)() || e.contains(t.target) || r();
                },
                n = e.ownerDocument,
                i = { capture: !0, passive: !0 };
            return (
                n.addEventListener("wheel", t, i),
                n.addEventListener("touchmove", t, i),
                () => {
                    (n.removeEventListener("wheel", t, i), n.removeEventListener("touchmove", t, i));
                }
            );
        }, [r]),
        (0, i.jsxs)(k.l, {
            ref: c,
            "aria-labelledby": u,
            className: et.SW,
            children: [
                (0, i.jsx)("div", {
                    className: et.VH,
                    children: (0, i.jsx)(Z.A, { config: a, displayName: s, size: "md" }),
                }),
                (0, i.jsxs)("div", {
                    className: et.qr,
                    children: [
                        (0, i.jsx)(B.c, {}),
                        (0, i.jsxs)("div", {
                            className: et.$,
                            children: [
                                (0, i.jsx)("span", {
                                    className: et.EF,
                                    children: (0, i.jsx)(F.NitroWheelIcon, {
                                        size: "xs",
                                        color: d.A.colors.ICON_DEFAULT,
                                    }),
                                }),
                                (0, i.jsx)(E.E, {
                                    id: u,
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    className: et.DD,
                                    children: ee.intl.formatToPlainString($.default.sGIFh1, { username: s }),
                                }),
                                (0, i.jsx)("span", {
                                    className: et.EF,
                                    children: (0, i.jsx)(H.E, { type: "beta", variant: "primary" }),
                                }),
                            ],
                        }),
                        g
                            ? (0, i.jsx)(V.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  text: ee.intl.string($.default.vuKNKu),
                                  onClick: p,
                              })
                            : (0, i.jsx)(W.A, {
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  subscriptionTier: J.pe.TIER_2,
                                  defaultTextOverride: ee.intl.string(ee.t.hIVbiP),
                                  onSubscribeModalClose: (e) => (e ? p() : r()),
                                  premiumModalAnalyticsLocation: {
                                      page: t.isPrivate() ? f.liQ.DM_CHANNEL : f.liQ.GUILD_CHANNEL,
                                      object: f.ZSU.PREMIUM_UPSELL_BUTTON,
                                  },
                              }),
                    ],
                }),
            ],
        })
    );
}
function ei(e) {
    let { channel: t, customTypingIndicator: n, displayName: a, className: s, children: r } = e,
        u = (0, M.o)("CustomTypingIndicatorViewerTrigger"),
        { analyticsLocations: o } = (0, O.Ay)(w.A.CHAT_TYPING_INDICATOR),
        d = l.useRef(null),
        c = l.useId();
    if ((l.useEffect(() => () => (0, U.jf)(c), [c]), !u)) return r;
    let m = ee.intl.formatToPlainString((0, R.wS)(n.config.typingSuggestion), { name: a });
    return (0, i.jsx)(O.f5, {
        value: o,
        children: (0, i.jsx)(P.Y, {
            animation: P.Y.Animation.FADE,
            scrollBehavior: "close",
            align: "left",
            position: "top",
            autoInvert: !0,
            nudgeAlignIntoViewport: !0,
            ignoreModalClicks: !0,
            targetElementRef: d,
            onRequestOpen: () => (0, U.qE)({ ownerId: c, channelId: t.id, displayName: a, customTypingIndicator: n }),
            onRequestClose: () => (0, U.jf)(c),
            renderPopout: (e) => {
                let { closePopout: l } = e;
                return (0, i.jsx)(en, { channel: t, customTypingIndicator: n, displayName: a, closePopout: l });
            },
            children: (e) =>
                (0, i.jsx)(D.D, {
                    ...e,
                    innerRef: d,
                    "aria-label": m,
                    "aria-haspopup": "dialog",
                    className: s,
                    children: r,
                }),
        }),
    });
}
var el = n(810181),
    ea = n(608960),
    es = n(741961);
let er = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-cti-desktop-viewer",
    defaultConfig: !1,
    variations: { 0: !1, 1: !0 },
});
var eu = n(407278);
let eo = {};
class ed extends o.Ay.PersistedStore {
    static displayName = "ActivityInviteEducationStore";
    static persistKey = "ActivityInviteEducationExperimentStore";
    initialize(e) {
        Object.assign(eo, e);
    }
    getState() {
        return eo;
    }
    shouldShowEducation(e) {
        return !0 !== eo[e];
    }
}
let ec = new ed(g.h, {
    ACTIVITY_INVITE_EDUCATION_DISMISS: function (e) {
        return ((eo[e.key] = e.value), !0);
    },
});
var em = n(629016),
    eg = n(576705),
    eI = n(994500),
    ef = n(894768),
    ep = n(531685),
    eA = n(403362),
    eh = n(562153),
    eN = n(345870),
    eE = n(24504);
let ey = [];
class ev extends l.PureComponent {
    state = { fadeIn: !1 };
    timeout = null;
    componentDidMount() {
        this.timeout = setTimeout(() => {
            (this.setState({ fadeIn: !0 }), (this.timeout = null), this.logShownEventIfNeeded());
        }, 100);
    }
    componentDidUpdate() {
        this.logShownEventIfNeeded();
    }
    logShownEventIfNeeded() {
        let e = this.props.activity.application_id;
        null != e &&
            -1 === ey.indexOf(e) &&
            (I.default.track(f.HAw.SHOW_TUTORIAL, { tutorial: "activity-invite-nux-inline", application_id: e }),
            ey.push(e));
    }
    componentWillUnmount() {
        null !== this.timeout && clearTimeout(this.timeout);
    }
    handleDismissInviteEducation = () => {
        let { activity: e } = this.props;
        null != e && null != e.application_id && p.dismissForApplicationId(e.application_id);
    };
    render() {
        let { activity: e } = this.props;
        return (0, i.jsxs)("div", {
            className: s()(eE.F4, { [eE.gV]: this.state.fadeIn }),
            children: [
                (0, i.jsx)("div", { className: eE.GZ }),
                (0, i.jsx)("span", {
                    children: ee.intl.format(ee.t["i/MoCt"], {
                        game: e.name,
                        dismissOnClick: this.handleDismissInviteEducation,
                    }),
                }),
            ],
        });
    }
}
function eS() {
    return (0, i.jsxs)("div", {
        className: eE.r$,
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("span", { className: eE.Om }),
            (0, i.jsx)("span", { className: eE.Om }),
            (0, i.jsx)("span", { className: eE.Om }),
        ],
    });
}
function eC(e) {
    let {
            activityInviteEducationActivity: t,
            isFocused: n,
            typingUsers: a,
            customTypingIndicator: r,
            className: u,
            channel: o,
            isThreadCreation: d,
            renderDots: m,
            renderSlowmode: g,
            isInTextChannel: I = !1,
            shouldShowLegacyGameInviteCreationBanner: f = !1,
        } = e,
        p = (0, eN.v)("TypingUsers"),
        h = I && !__OVERLAY__ && !0 !== d,
        N = (0, U.QG)(o.id),
        E = h ? N : null,
        y = l.useMemo(() => (null != E ? [E.displayName] : a), [E, a]),
        v = E?.customTypingIndicator ?? r,
        S = v?.config ?? null,
        { rateLimitPerUser: C } = o,
        j = l.useRef(null),
        x = l.useRef(null),
        [T, P] = l.useState(!1),
        D = l.useCallback(() => {
            if (null == j.current || null == x.current) return;
            let e = j.current.getBoundingClientRect();
            x.current.scrollWidth + 56 > e.width ? P(!0) : P(!1);
        }, []);
    ((0, A.g)(j, D, [], { enabled: I }), (0, A.g)(x, D, [], { enabled: I }));
    let w = (function (e, t) {
            let [n, i, l] = e;
            return 1 === e.length
                ? null != t
                    ? ee.intl.format((0, R.wS)(t.typingSuggestion), { name: n })
                    : ee.intl.format(ee.t.lJ9sZX, { a: n })
                : 2 === e.length
                  ? ee.intl.format(ee.t.rB0CUa, { a: n, b: i })
                  : 3 === e.length
                    ? ee.intl.format(ee.t.StKThj, { a: n, b: i, c: l })
                    : e.length > 3
                      ? ee.intl.format(ee.t.Q8lUnE, {})
                      : "";
        })(y, S),
        O = 1 === y.length ? y[0] : null,
        M = null == S && T && y.length > 0 && y.length <= 3 ? ee.intl.format(ee.t["qD/0qZ"], {}) : w,
        L = y.length > 0 || C > 0 || f,
        k = !L && null != t,
        B = null;
    if (L) {
        let e = (0, i.jsxs)(i.Fragment, {
            children: [
                y.length > 0 &&
                    !1 !== m &&
                    (null != S && (0, _.zM)(S.emojis)
                        ? (0, i.jsx)(b.A, { config: S, className: eE.n6 })
                        : p
                          ? (0, i.jsx)(eS, {})
                          : (0, i.jsx)(c.n, { className: eE.gO, dotRadius: 3.5, themed: !0 })),
                (0, i.jsx)("span", { className: eE.Qq, "aria-hidden": !0, children: M }),
            ],
        });
        B = (0, i.jsxs)("div", {
            className: s()(eE.IW, { "stop-animation": !n, [eE.Il]: I }, u),
            "data-mtctest-ignore": "true",
            children: [
                0 === y.length && f
                    ? (0, i.jsx)(eu.A, {})
                    : (0, i.jsxs)("div", {
                          className: eE.y5,
                          ref: j,
                          children: [
                              h && null != v && null != O
                                  ? (0, i.jsx)(ei, {
                                        channel: o,
                                        customTypingIndicator: v,
                                        displayName: O,
                                        className: eE.xC,
                                        children: e,
                                    })
                                  : e,
                              (0, i.jsx)("span", {
                                  className: eE.Qq,
                                  style: { position: "absolute", visibility: "hidden" },
                                  "aria-hidden": !0,
                                  ref: x,
                                  children: w,
                              }),
                          ],
                      }),
                !1 !== g && (0, i.jsx)(G, { channel: o, isThreadCreation: d }),
            ],
        });
    } else k && null != t && (B = (0, i.jsx)(ev, { activity: t, isFocused: n }));
    return (0, i.jsxs)(i.Fragment, {
        children: [B, (0, i.jsx)("span", { className: eE.y4, "aria-live": "polite", "aria-atomic": !0, children: w })],
    });
}
function ej(e) {
    let t = (0, o.bG)([es.A], () => es.A.getTypingUsers(e.id)),
        n = (0, o.bG)([q.default], () => q.default.getCurrentUser());
    return (0, R._w)() && null != n
        ? [eh.Ay.getName(e.guild_id, e.id, n)]
        : u()(t)
              .keys()
              .filter((e) => e !== n?.id)
              .reject((e) => eI.A.isBlockedOrIgnored(e))
              .map((e) => q.default.getUser(e))
              .filter(eA.Vq)
              .map((t) => eh.Ay.getName(e.guild_id, e.id, t))
              .value();
}
function ex(e) {
    let t = (0, o.bG)([ef.A], () => ef.A.findActivity((e) => null != e.application_id));
    return (0, o.bG)([ec, N.A, eI.A, em.A, eg.A], () =>
        (function (e) {
            let {
                    channel: t,
                    activity: n,
                    ActivityInviteEducationStore: i,
                    ApplicationStore: l,
                    RelationshipStore: a,
                    GamePartyStore: s,
                    PermissionStore: r,
                } = e,
                u = n?.application_id;
            if (
                null == t ||
                null == n ||
                !(0, h.A)(n, f.jUm.JOIN) ||
                null == u ||
                (!t.isPrivate() && !r.can(f.xBc.SEND_MESSAGES, t))
            )
                return !1;
            let o = l.getApplication(u);
            return (
                !(
                    null == o ||
                    o.isEmbedded ||
                    (t.isPrivate() && a.isBlockedOrIgnored(t.getRecipientId())) ||
                    (t.isDM() && s.getParty(n.party?.id)?.has(t.getRecipientId()) === !0)
                ) && i.shouldShowEducation(u)
            );
        })({
            channel: e,
            activity: t,
            ActivityInviteEducationStore: ec,
            ApplicationStore: N.A,
            RelationshipStore: eI.A,
            GamePartyStore: em.A,
            PermissionStore: eg.A,
        }),
    )
        ? t
        : null;
}
function eT(e) {
    let t,
        n,
        a,
        s,
        r,
        c,
        { channel: g, isThreadCreation: p = !1, ...A } = e,
        h = ej(g),
        N =
            ((t = er.useConfig({ location: "TypingUsers" })),
            (n = (0, R._w)()),
            (a = (0, el.m)(g.id, 2)),
            (s = (function (e) {
                let { isThreadCreation: t, isPreviewingOwnTypingIndicator: n, currentUserId: i, typingUserIds: l } = e;
                return t ? null : n ? (i ?? null) : 1 === l.length ? l[0] : null;
            })({
                isThreadCreation: p,
                isPreviewingOwnTypingIndicator: n,
                currentUserId: (0, o.bG)([q.default], () => q.default.getCurrentUser()?.id),
                typingUserIds: a,
            })),
            (c =
                null !=
                (r = (0, o.bG)(
                    [es.A, q.default, ea.A],
                    () => {
                        if (null == s || !t) return null;
                        let e = n ? q.default.getUser(s)?.typingIndicatorStyle : es.A.getCustomTypingIndicatorConfig(s);
                        if (null == e) return null;
                        let i = g.getGuildId(),
                            l = null != i ? ea.A.getGuildEmojis(i) : null;
                        return (0, R.z7)(e, g, s, l);
                    },
                    [s, t, n, g],
                    u().isEqual,
                ))),
            l.useEffect(() => {
                c && I.default.track(f.HAw.TYPING_INDICATOR_STYLE_SEEN, { channel_id: g.id, channel_type: g.type });
            }, [c, g.id, g.type]),
            l.useMemo(() => (null != s && null != r ? { userId: s, config: r } : null), [s, r])),
        E = (0, eu.L)(g.id),
        y = {
            ...A,
            baseTextColor: (0, m.r)(d.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activeTextColor: (0, m.r)(d.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activityInviteEducationActivity: ex(g),
            typingUsers: p ? [] : h,
            customTypingIndicator: N,
            isFocused: (0, o.bG)([ep.A], () => ep.A.isFocused()),
            guildId: g.guild_id,
            channel: g,
            isThreadCreation: p,
        };
    return (0, i.jsx)(eC, { ...y, shouldShowLegacyGameInviteCreationBanner: E });
}
