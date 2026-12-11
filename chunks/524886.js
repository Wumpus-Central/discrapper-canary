(n.d(t, { Ay: () => eC, aW: () => ex, rj: () => ej }), n(321073));
var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(435558),
    u = n.n(r),
    d = n(855986),
    o = n(646514),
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
    S = n(866665),
    v = n(101392),
    j = n(203982),
    x = n(960850),
    C = n(233531);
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
                j._.subscribe(f.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e),
                () => {
                    j._.unsubscribe(f.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e);
                }
            );
        }, []),
        !t)
    )
        return null;
    let d = (0, x.VI)(n),
        o = (0, x.pS)(s, a),
        c = (0, i.jsxs)(E.E, {
            className: C.rk,
            variant: "body-xs/medium",
            color: r ? "text-feedback-critical" : "text-muted",
            tabularNumbers: !0,
            children: [(0, i.jsx)(y.TimerIcon, { size: "xxs", color: "currentColor", className: C.Eq }), o],
        });
    return (0, i.jsx)(S.m, { text: d, children: (0, i.jsx)("div", { className: C.ns, children: c }) });
}
function G(e) {
    let { channel: t, isThreadCreation: n = !1 } = e,
        l = (0, d.bG)([v.A], () => v.A.getSlowmodeCooldownGuess(t.id, n ? v.R.CreateThread : v.R.SendMessage)),
        a = (0, x._i)(t),
        { rateLimitPerUser: s } = t;
    return (0, i.jsx)(T, { isEnabled: s > 0, rateLimitPerUser: s, isBypassSlowmode: a, slowmodeCooldownGuess: l });
}
var _ = n(546942),
    R = n(870600),
    U = n(983391),
    b = n(623888),
    P = n(405651),
    D = n(265872),
    O = n(939249),
    M = n(793574),
    w = n(688810),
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
    Z = n(149435),
    X = n(151634),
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
        { analyticsLocations: m } = (0, w.Ay)(),
        g = (0, d.bG)([q.default], () => Q.Ay.canUsePremiumProfileCustomization(q.default.getCurrentUser()));
    function p() {
        (r(), (0, z.openUserSettings)(K.X.APPEARANCE_TYPING_INDICATOR_CATEGORY, { analyticsLocations: m }));
    }
    return (
        (0, Y.Ay)(() => {
            I.default.track(f.HAw.TYPING_INDICATOR_STYLE_CLICKED, {
                channel_id: t.id,
                channel_type: t.type,
                style_owner_user_id: n,
                ...(0, Z.S)(a),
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
                    children: (0, i.jsx)(X.A, { config: a, displayName: s, size: "md" }),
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
                                        color: o.A.colors.ICON_DEFAULT,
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
        { analyticsLocations: u } = (0, w.Ay)(M.A.CHAT_TYPING_INDICATOR),
        d = l.useRef(null),
        o = l.useId();
    l.useEffect(() => () => (0, P.jf)(o), [o]);
    let c = ee.intl.formatToPlainString((0, U.wS)(n.config.typingSuggestion), { name: a });
    return (0, i.jsx)(w.f5, {
        value: u,
        children: (0, i.jsx)(D.Y, {
            animation: D.Y.Animation.FADE,
            scrollBehavior: "close",
            align: "left",
            position: "top",
            autoInvert: !0,
            nudgeAlignIntoViewport: !0,
            ignoreModalClicks: !0,
            targetElementRef: d,
            onRequestOpen: () => (0, P.qE)({ ownerId: o, channelId: t.id, displayName: a, customTypingIndicator: n }),
            onRequestClose: () => (0, P.jf)(o),
            renderPopout: (e) => {
                let { closePopout: l } = e;
                return (0, i.jsx)(en, { channel: t, customTypingIndicator: n, displayName: a, closePopout: l });
            },
            children: (e) =>
                (0, i.jsx)(O.D, {
                    ...e,
                    innerRef: d,
                    "aria-label": c,
                    "aria-haspopup": "dialog",
                    className: s,
                    children: r,
                }),
        }),
    });
}
var el = n(810181),
    ea = n(608960),
    es = n(741961),
    er = n(407278);
let eu = {};
class ed extends d.Ay.PersistedStore {
    static displayName = "ActivityInviteEducationStore";
    static persistKey = "ActivityInviteEducationExperimentStore";
    initialize(e) {
        Object.assign(eu, e);
    }
    getState() {
        return eu;
    }
    shouldShowEducation(e) {
        return !0 !== eu[e];
    }
}
let eo = new ed(g.h, {
    ACTIVITY_INVITE_EDUCATION_DISMISS: function (e) {
        return ((eu[e.key] = e.value), !0);
    },
});
var ec = n(629016),
    em = n(576705),
    eg = n(994500),
    eI = n(894768),
    ef = n(531685),
    ep = n(403362),
    eA = n(562153),
    eh = n(345870),
    eN = n(24504);
let eE = [];
class ey extends l.PureComponent {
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
            -1 === eE.indexOf(e) &&
            (I.default.track(f.HAw.SHOW_TUTORIAL, { tutorial: "activity-invite-nux-inline", application_id: e }),
            eE.push(e));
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
            className: s()(eN.F4, { [eN.gV]: this.state.fadeIn }),
            children: [
                (0, i.jsx)("div", { className: eN.GZ }),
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
        className: eN.r$,
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("span", { className: eN.Om }),
            (0, i.jsx)("span", { className: eN.Om }),
            (0, i.jsx)("span", { className: eN.Om }),
        ],
    });
}
function ev(e) {
    let {
            activityInviteEducationActivity: t,
            isFocused: n,
            typingUsers: a,
            customTypingIndicator: r,
            className: u,
            channel: d,
            isThreadCreation: o,
            renderDots: m,
            renderSlowmode: g,
            isInTextChannel: I = !1,
            shouldShowLegacyGameInviteCreationBanner: f = !1,
        } = e,
        p = (0, eh.v)("TypingUsers"),
        h = (0, _.GZ)("TypingUsers") && I && !__OVERLAY__ && !0 !== o,
        N = (0, P.QG)(d.id),
        E = h ? N : null,
        y = l.useMemo(() => (null != E ? [E.displayName] : a), [E, a]),
        S = E?.customTypingIndicator ?? r,
        v = S?.config ?? null,
        { rateLimitPerUser: j } = d,
        x = l.useRef(null),
        C = l.useRef(null),
        [T, D] = l.useState(!1),
        O = l.useCallback(() => {
            if (null == x.current || null == C.current) return;
            let e = x.current.getBoundingClientRect();
            C.current.scrollWidth + 56 > e.width ? D(!0) : D(!1);
        }, []);
    ((0, A.g)(x, O, [], { enabled: I }), (0, A.g)(C, O, [], { enabled: I }));
    let M = (function (e, t) {
            let [n, i, l] = e;
            return 1 === e.length
                ? null != t
                    ? ee.intl.format((0, U.wS)(t.typingSuggestion), { name: n })
                    : ee.intl.format(ee.t.lJ9sZX, { a: n })
                : 2 === e.length
                  ? ee.intl.format(ee.t.rB0CUa, { a: n, b: i })
                  : 3 === e.length
                    ? ee.intl.format(ee.t.StKThj, { a: n, b: i, c: l })
                    : e.length > 3
                      ? ee.intl.format(ee.t.Q8lUnE, {})
                      : "";
        })(y, v),
        w = 1 === y.length ? y[0] : null,
        L = null == v && T && y.length > 0 && y.length <= 3 ? ee.intl.format(ee.t["qD/0qZ"], {}) : M,
        k = y.length > 0 || j > 0 || f,
        B = !k && null != t,
        F = null;
    if (k) {
        let e = (0, i.jsxs)(i.Fragment, {
            children: [
                y.length > 0 &&
                    !1 !== m &&
                    (null != v && (0, R.zM)(v.emojis)
                        ? (0, i.jsx)(b.A, { config: v, className: eN.n6 })
                        : p
                          ? (0, i.jsx)(eS, {})
                          : (0, i.jsx)(c.n, { className: eN.gO, dotRadius: 3.5, themed: !0 })),
                (0, i.jsx)("span", { className: eN.Qq, "aria-hidden": !0, children: L }),
            ],
        });
        F = (0, i.jsxs)("div", {
            className: s()(eN.IW, { "stop-animation": !n, [eN.Il]: I }, u),
            "data-mtctest-ignore": "true",
            children: [
                0 === y.length && f
                    ? (0, i.jsx)(er.A, {})
                    : (0, i.jsxs)("div", {
                          className: eN.y5,
                          ref: x,
                          children: [
                              h && null != S && null != w
                                  ? (0, i.jsx)(ei, {
                                        channel: d,
                                        customTypingIndicator: S,
                                        displayName: w,
                                        className: eN.xC,
                                        children: e,
                                    })
                                  : e,
                              (0, i.jsx)("span", {
                                  className: eN.Qq,
                                  style: { position: "absolute", visibility: "hidden" },
                                  "aria-hidden": !0,
                                  ref: C,
                                  children: M,
                              }),
                          ],
                      }),
                !1 !== g && (0, i.jsx)(G, { channel: d, isThreadCreation: o }),
            ],
        });
    } else B && null != t && (F = (0, i.jsx)(ey, { activity: t, isFocused: n }));
    return (0, i.jsxs)(i.Fragment, {
        children: [F, (0, i.jsx)("span", { className: eN.y4, "aria-live": "polite", "aria-atomic": !0, children: M })],
    });
}
function ej(e) {
    let t = (0, d.bG)([es.A], () => es.A.getTypingUsers(e.id)),
        n = (0, d.bG)([q.default], () => q.default.getCurrentUser());
    return (0, U._w)() && null != n
        ? [eA.Ay.getName(e.guild_id, e.id, n)]
        : u()(t)
              .keys()
              .filter((e) => e !== n?.id)
              .reject((e) => eg.A.isBlockedOrIgnored(e))
              .map((e) => q.default.getUser(e))
              .filter(ep.Vq)
              .map((t) => eA.Ay.getName(e.guild_id, e.id, t))
              .value();
}
function ex(e) {
    let t = (0, d.bG)([eI.A], () => eI.A.findActivity((e) => null != e.application_id));
    return (0, d.bG)([eo, N.A, eg.A, ec.A, em.A], () =>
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
            let d = l.getApplication(u);
            return (
                !(
                    null == d ||
                    d.isEmbedded ||
                    (t.isPrivate() && a.isBlockedOrIgnored(t.getRecipientId())) ||
                    (t.isDM() && s.getParty(n.party?.id)?.has(t.getRecipientId()) === !0)
                ) && i.shouldShowEducation(u)
            );
        })({
            channel: e,
            activity: t,
            ActivityInviteEducationStore: eo,
            ApplicationStore: N.A,
            RelationshipStore: eg.A,
            GamePartyStore: ec.A,
            PermissionStore: em.A,
        }),
    )
        ? t
        : null;
}
function eC(e) {
    let t,
        n,
        a,
        s,
        r,
        c,
        g,
        { channel: p, isThreadCreation: A = !1, ...h } = e,
        N = ej(p),
        E =
            ((t = (0, _.DQ)("TypingUsers")),
            (n = (0, U._w)()),
            (a = (0, el.m)(p.id, 2)),
            (s = (function (e) {
                let { isThreadCreation: t, isPreviewingOwnTypingIndicator: n, currentUserId: i, typingUserIds: l } = e;
                return t ? null : n ? (i ?? null) : 1 === l.length ? l[0] : null;
            })({
                isThreadCreation: A,
                isPreviewingOwnTypingIndicator: n,
                currentUserId: (0, d.bG)([q.default], () => q.default.getCurrentUser()?.id),
                typingUserIds: a,
            })),
            (r = (0, d.bG)(
                [es.A, q.default, ea.A],
                () => {
                    if (null == s) return null;
                    let e = n ? q.default.getUser(s)?.typingIndicatorStyle : es.A.getCustomTypingIndicatorConfig(s);
                    if (null == e) return null;
                    let t = p.getGuildId(),
                        i = null != t ? ea.A.getGuildEmojis(t) : null;
                    return (0, U.z7)(e, p, s, i);
                },
                [s, n, p],
                u().isEqual,
            )),
            (g = null != (c = t ? r : null)),
            l.useEffect(() => {
                g && I.default.track(f.HAw.TYPING_INDICATOR_STYLE_SEEN, { channel_id: p.id, channel_type: p.type });
            }, [g, p.id, p.type]),
            l.useMemo(() => (null != s && null != c ? { userId: s, config: c } : null), [s, c])),
        y = (0, er.L)(p.id),
        S = {
            ...h,
            baseTextColor: (0, m.r)(o.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activeTextColor: (0, m.r)(o.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activityInviteEducationActivity: ex(p),
            typingUsers: A ? [] : N,
            customTypingIndicator: E,
            isFocused: (0, d.bG)([ef.A], () => ef.A.isFocused()),
            guildId: p.guild_id,
            channel: p,
            isThreadCreation: A,
        };
    return (0, i.jsx)(ev, { ...S, shouldShowLegacyGameInviteCreationBanner: y });
}
