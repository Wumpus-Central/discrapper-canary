(n.d(t, { Ay: () => ex, aW: () => ev, rj: () => eC }), n(321073));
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
let A = {
    dismissForApplicationId(e) {
        (g.h.dispatch({ type: "ACTIVITY_INVITE_EDUCATION_DISMISS", key: e, value: !0 }),
            I.default.track(f.HAw.CLOSE_TUTORIAL, {
                tutorial: "activity-invite-nux-inline",
                application_id: e,
                acknowledged: !0,
            }));
    },
};
var p = n(770178),
    h = n(55730),
    N = n(587895),
    E = n(834730),
    y = n(291747),
    S = n(866665),
    C = n(101392),
    v = n(203982),
    x = n(960850),
    j = n(233531);
function G(e) {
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
                v._.subscribe(f.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e),
                () => {
                    v._.unsubscribe(f.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e);
                }
            );
        }, []),
        !t)
    )
        return null;
    let o = (0, x.VI)(n),
        d = (0, x.pS)(s, a),
        c = (0, i.jsxs)(E.E, {
            className: j.rk,
            variant: "body-xs/medium",
            color: r ? "text-feedback-critical" : "text-muted",
            tabularNumbers: !0,
            children: [(0, i.jsx)(y.TimerIcon, { size: "xxs", color: "currentColor", className: j.Eq }), d],
        });
    return (0, i.jsx)(S.m, { text: o, children: (0, i.jsx)("div", { className: j.ns, children: c }) });
}
function T(e) {
    let { channel: t, isThreadCreation: n = !1 } = e,
        l = (0, o.bG)([C.A], () => C.A.getSlowmodeCooldownGuess(t.id, n ? C.R.CreateThread : C.R.SendMessage)),
        a = (0, x._i)(t),
        { rateLimitPerUser: s } = t;
    return (0, i.jsx)(G, { isEnabled: s > 0, rateLimitPerUser: s, isBypassSlowmode: a, slowmodeCooldownGuess: l });
}
var _ = n(870600),
    R = n(983391),
    b = n(623888),
    P = n(265872),
    U = n(939249),
    D = n(793574),
    O = n(688810),
    M = n(546942),
    w = n(305866),
    L = n(404778),
    k = n(403581),
    B = n(805251),
    H = n(43990),
    V = n(964486),
    F = n(465794),
    Y = n(780964),
    W = n(766075),
    K = n(287809),
    z = n(927578),
    q = n(149435),
    Q = n(151634),
    X = n(682901),
    Z = n(887017),
    J = n(146587),
    $ = n(406259);
function ee(e) {
    let {
            channel: t,
            customTypingIndicator: { userId: n, config: a },
            displayName: s,
            closePopout: r,
        } = e,
        u = l.useId(),
        { analyticsLocations: c } = (0, O.Ay)(),
        m = (0, o.bG)([K.default], () => z.Ay.canUsePremiumProfileCustomization(K.default.getCurrentUser()));
    function g() {
        (r(), (0, W.openUserSettings)(Y.X.APPEARANCE_TYPING_INDICATOR_CATEGORY, { analyticsLocations: c }));
    }
    return (
        (0, V.Ay)(() => {
            I.default.track(f.HAw.TYPING_INDICATOR_STYLE_CLICKED, {
                channel_id: t.id,
                channel_type: t.type,
                style_owner_user_id: n,
                ...(0, q.S)(a),
            });
        }),
        (0, i.jsxs)(w.l, {
            "aria-labelledby": u,
            className: $.SW,
            children: [
                (0, i.jsx)("div", {
                    className: $.VH,
                    children: (0, i.jsx)(Q.A, { config: a, displayName: s, size: "lg" }),
                }),
                (0, i.jsxs)("div", {
                    className: $.qr,
                    children: [
                        (0, i.jsx)(L.c, {}),
                        (0, i.jsxs)("div", {
                            className: $.$,
                            children: [
                                (0, i.jsx)(k.NitroWheelIcon, { size: "xs", color: d.A.colors.ICON_DEFAULT }),
                                (0, i.jsx)(E.E, {
                                    id: u,
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    lineClamp: 1,
                                    className: $.DD,
                                    children: J.intl.formatToPlainString(Z.default.sGIFh1, { username: s }),
                                }),
                                (0, i.jsx)(B.E, { type: "beta", variant: "primary" }),
                            ],
                        }),
                        m
                            ? (0, i.jsx)(H.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  text: J.intl.string(Z.default.vuKNKu),
                                  onClick: g,
                              })
                            : (0, i.jsx)(F.A, {
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  subscriptionTier: X.pe.TIER_2,
                                  defaultTextOverride: J.intl.string(J.t.hIVbiP),
                                  onSubscribeModalClose: (e) => (e ? g() : r()),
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
function et(e) {
    let { channel: t, customTypingIndicator: n, displayName: a, className: s, onPopoutShownChange: r, children: u } = e,
        o = (0, M.o)("CustomTypingIndicatorViewerTrigger"),
        { analyticsLocations: d } = (0, O.Ay)(D.A.CHAT_TYPING_INDICATOR),
        c = l.useRef(null);
    if (!o) return u;
    let m = J.intl.formatToPlainString((0, R.wS)(n.config.typingSuggestion), { name: a });
    return (0, i.jsx)(O.f5, {
        value: d,
        children: (0, i.jsx)(P.Y, {
            animation: P.Y.Animation.FADE,
            scrollBehavior: "close",
            align: "left",
            position: "top",
            autoInvert: !0,
            nudgeAlignIntoViewport: !0,
            ignoreModalClicks: !0,
            targetElementRef: c,
            onRequestOpen: () => r(!0),
            onRequestClose: () => r(!1),
            renderPopout: (e) => {
                let { closePopout: l } = e;
                return (0, i.jsx)(ee, { channel: t, customTypingIndicator: n, displayName: a, closePopout: l });
            },
            children: (e) =>
                (0, i.jsx)(U.D, {
                    ...e,
                    innerRef: c,
                    "aria-label": m,
                    "aria-haspopup": "dialog",
                    className: s,
                    children: u,
                }),
        }),
    });
}
var en = n(810181),
    ei = n(608960),
    el = n(741961);
let ea = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-cti-desktop-viewer",
    defaultConfig: !1,
    variations: { 0: !1, 1: !0 },
});
var es = n(407278);
let er = {};
class eu extends o.Ay.PersistedStore {
    static displayName = "ActivityInviteEducationStore";
    static persistKey = "ActivityInviteEducationExperimentStore";
    initialize(e) {
        Object.assign(er, e);
    }
    getState() {
        return er;
    }
    shouldShowEducation(e) {
        return !0 !== er[e];
    }
}
let eo = new eu(g.h, {
    ACTIVITY_INVITE_EDUCATION_DISMISS: function (e) {
        return ((er[e.key] = e.value), !0);
    },
});
var ed = n(629016),
    ec = n(576705),
    em = n(994500),
    eg = n(894768),
    eI = n(531685),
    ef = n(403362),
    eA = n(562153),
    ep = n(345870),
    eh = n(24504);
let eN = [];
class eE extends l.PureComponent {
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
            -1 === eN.indexOf(e) &&
            (I.default.track(f.HAw.SHOW_TUTORIAL, { tutorial: "activity-invite-nux-inline", application_id: e }),
            eN.push(e));
    }
    componentWillUnmount() {
        null !== this.timeout && clearTimeout(this.timeout);
    }
    handleDismissInviteEducation = () => {
        let { activity: e } = this.props;
        null != e && null != e.application_id && A.dismissForApplicationId(e.application_id);
    };
    render() {
        let { activity: e } = this.props;
        return (0, i.jsxs)("div", {
            className: s()(eh.F4, { [eh.gV]: this.state.fadeIn }),
            children: [
                (0, i.jsx)("div", { className: eh.GZ }),
                (0, i.jsx)("span", {
                    children: J.intl.format(J.t["i/MoCt"], {
                        game: e.name,
                        dismissOnClick: this.handleDismissInviteEducation,
                    }),
                }),
            ],
        });
    }
}
function ey() {
    return (0, i.jsxs)("div", {
        className: eh.r$,
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("span", { className: eh.Om }),
            (0, i.jsx)("span", { className: eh.Om }),
            (0, i.jsx)("span", { className: eh.Om }),
        ],
    });
}
function eS(e) {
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
        A = (0, ep.v)("TypingUsers"),
        [h, N] = l.useState(null),
        E = l.useMemo(() => (null != h ? [h.displayName] : a), [h, a]),
        y = h?.customTypingIndicator ?? r,
        S = y?.config ?? null,
        C = I && !__OVERLAY__,
        { rateLimitPerUser: v } = o,
        x = l.useRef(null),
        j = l.useRef(null),
        [G, P] = l.useState(!1),
        U = l.useCallback(() => {
            if (null == x.current || null == j.current) return;
            let e = x.current.getBoundingClientRect();
            j.current.scrollWidth + 56 > e.width ? P(!0) : P(!1);
        }, []);
    ((0, p.g)(x, U, [], { enabled: I }), (0, p.g)(j, U, [], { enabled: I }));
    let D = (function (e, t) {
            let [n, i, l] = e;
            return 1 === e.length
                ? null != t
                    ? J.intl.format((0, R.wS)(t.typingSuggestion), { name: n })
                    : J.intl.format(J.t.lJ9sZX, { a: n })
                : 2 === e.length
                  ? J.intl.format(J.t.rB0CUa, { a: n, b: i })
                  : 3 === e.length
                    ? J.intl.format(J.t.StKThj, { a: n, b: i, c: l })
                    : e.length > 3
                      ? J.intl.format(J.t.Q8lUnE, {})
                      : "";
        })(E, S),
        O = 1 === E.length ? E[0] : null,
        M = null == S && G && E.length > 0 && E.length <= 3 ? J.intl.format(J.t["qD/0qZ"], {}) : D,
        w = E.length > 0 || v > 0 || f,
        L = !w && null != t,
        k = null;
    if (w) {
        let e = (0, i.jsxs)(i.Fragment, {
            children: [
                E.length > 0 &&
                    !1 !== m &&
                    (null != S && (0, _.zM)(S.emojis)
                        ? (0, i.jsx)(b.A, { config: S, className: eh.n6 })
                        : A
                          ? (0, i.jsx)(ey, {})
                          : (0, i.jsx)(c.n, { className: eh.gO, dotRadius: 3.5, themed: !0 })),
                (0, i.jsx)("span", { className: eh.Qq, "aria-hidden": !0, children: M }),
            ],
        });
        k = (0, i.jsxs)("div", {
            className: s()(eh.IW, { "stop-animation": !n, [eh.Il]: I }, u),
            "data-mtctest-ignore": "true",
            children: [
                0 === E.length && f
                    ? (0, i.jsx)(es.A, {})
                    : (0, i.jsxs)("div", {
                          className: eh.y5,
                          ref: x,
                          children: [
                              C && null != y && null != O
                                  ? (0, i.jsx)(et, {
                                        channel: o,
                                        customTypingIndicator: y,
                                        displayName: O,
                                        className: eh.xC,
                                        onPopoutShownChange: (e) =>
                                            N(e ? { displayName: O, customTypingIndicator: y } : null),
                                        children: e,
                                    })
                                  : e,
                              (0, i.jsx)("span", {
                                  className: eh.Qq,
                                  style: { position: "absolute", visibility: "hidden" },
                                  "aria-hidden": !0,
                                  ref: j,
                                  children: D,
                              }),
                          ],
                      }),
                !1 !== g && (0, i.jsx)(T, { channel: o, isThreadCreation: d }),
            ],
        });
    } else L && null != t && (k = (0, i.jsx)(eE, { activity: t, isFocused: n }));
    return (0, i.jsxs)(i.Fragment, {
        children: [k, (0, i.jsx)("span", { className: eh.y4, "aria-live": "polite", "aria-atomic": !0, children: D })],
    });
}
function eC(e) {
    let t = (0, o.bG)([el.A], () => el.A.getTypingUsers(e.id)),
        n = (0, o.bG)([K.default], () => K.default.getCurrentUser());
    return (0, R._w)() && null != n
        ? [eA.Ay.getName(e.guild_id, e.id, n)]
        : u()(t)
              .keys()
              .filter((e) => e !== n?.id)
              .reject((e) => em.A.isBlockedOrIgnored(e))
              .map((e) => K.default.getUser(e))
              .filter(ef.Vq)
              .map((t) => eA.Ay.getName(e.guild_id, e.id, t))
              .value();
}
function ev(e) {
    let t = (0, o.bG)([eg.A], () => eg.A.findActivity((e) => null != e.application_id));
    return (0, o.bG)([eo, N.A, em.A, ed.A, ec.A], () =>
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
            ActivityInviteEducationStore: eo,
            ApplicationStore: N.A,
            RelationshipStore: em.A,
            GamePartyStore: ed.A,
            PermissionStore: ec.A,
        }),
    )
        ? t
        : null;
}
function ex(e) {
    let t,
        n,
        a,
        s,
        r,
        c,
        { channel: g, isThreadCreation: A = !1, ...p } = e,
        h = eC(g),
        N =
            ((t = ea.useConfig({ location: "TypingUsers" })),
            (n = (0, R._w)()),
            (a = (0, en.m)(g.id, 2)),
            (s = (function (e) {
                let { isThreadCreation: t, isPreviewingOwnTypingIndicator: n, currentUserId: i, typingUserIds: l } = e;
                return t ? null : n ? (i ?? null) : 1 === l.length ? l[0] : null;
            })({
                isThreadCreation: A,
                isPreviewingOwnTypingIndicator: n,
                currentUserId: (0, o.bG)([K.default], () => K.default.getCurrentUser()?.id),
                typingUserIds: a,
            })),
            (c =
                null !=
                (r = (0, o.bG)(
                    [el.A, K.default, ei.A],
                    () => {
                        if (null == s || !t) return null;
                        let e = n ? K.default.getUser(s)?.typingIndicatorStyle : el.A.getCustomTypingIndicatorConfig(s);
                        if (null == e) return null;
                        let i = g.getGuildId(),
                            l = null != i ? ei.A.getGuildEmojis(i) : null;
                        return (0, R.z7)(e, g, s, l);
                    },
                    [s, t, n, g],
                    u().isEqual,
                ))),
            l.useEffect(() => {
                c && I.default.track(f.HAw.TYPING_INDICATOR_STYLE_SEEN, { channel_id: g.id, channel_type: g.type });
            }, [c, g.id, g.type]),
            l.useMemo(() => (null != s && null != r ? { userId: s, config: r } : null), [s, r])),
        E = (0, es.L)(g.id),
        y = {
            ...p,
            baseTextColor: (0, m.r)(d.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activeTextColor: (0, m.r)(d.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activityInviteEducationActivity: ev(g),
            typingUsers: A ? [] : h,
            customTypingIndicator: N,
            isFocused: (0, o.bG)([eI.A], () => eI.A.isFocused()),
            guildId: g.guild_id,
            channel: g,
            isThreadCreation: A,
        };
    return (0, i.jsx)(eS, { ...y, shouldShowLegacyGameInviteCreationBanner: E });
}
