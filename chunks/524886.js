(n.d(t, { Ay: () => eC, aW: () => e_, rj: () => eN }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    a = n.n(s),
    r = n(435558),
    o = n.n(r),
    d = n(855986),
    u = n(646514),
    c = n(863610),
    m = n(602853),
    p = n(73153),
    g = n(129230),
    h = n(652215);
let A = {
    dismissForApplicationId(e) {
        (p.h.dispatch({ type: "ACTIVITY_INVITE_EDUCATION_DISMISS", key: e, value: !0 }),
            g.default.track(h.HAw.CLOSE_TUTORIAL, {
                tutorial: "activity-invite-nux-inline",
                application_id: e,
                acknowledged: !0,
            }));
    },
};
var f = n(770178),
    I = n(55730),
    y = n(587895),
    v = n(834730),
    x = n(291747),
    E = n(866665),
    j = n(101392),
    N = n(203982),
    _ = n(960850),
    C = n(233531);
function T(e) {
    let { isEnabled: t, rateLimitPerUser: n, isBypassSlowmode: s, slowmodeCooldownGuess: a } = e,
        [r, o] = l.useState(!1);
    if (
        (l.useEffect(() => {
            function e() {
                (o(!0),
                    setTimeout(() => {
                        o(!1);
                    }, 1e3));
            }
            return (
                N._.subscribe(h.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e),
                () => {
                    N._.unsubscribe(h.jej.EMPHASIZE_SLOWMODE_COOLDOWN, e);
                }
            );
        }, []),
        !t)
    )
        return null;
    let d = (0, _.VI)(n),
        u = (0, _.pS)(a, s),
        c = (0, i.jsxs)(v.E, {
            className: C.rk,
            variant: "body-xs/medium",
            color: r ? "text-feedback-critical" : "text-muted",
            tabularNumbers: !0,
            children: [(0, i.jsx)(x.TimerIcon, { size: "xxs", color: "currentColor", className: C.Eq }), u],
        });
    return (0, i.jsx)(E.m, { text: d, children: (0, i.jsx)("div", { className: C.ns, children: c }) });
}
function S(e) {
    let { channel: t, isThreadCreation: n = !1 } = e,
        l = (0, d.bG)([j.A], () => j.A.getSlowmodeCooldownGuess(t.id, n ? j.R.CreateThread : j.R.SendMessage)),
        s = (0, _._i)(t),
        { rateLimitPerUser: a } = t;
    return (0, i.jsx)(T, { isEnabled: a > 0, rateLimitPerUser: a, isBypassSlowmode: s, slowmodeCooldownGuess: l });
}
var b = n(546942),
    U = n(870600),
    R = n(983391),
    G = n(623888),
    O = n(405651),
    w = n(265872),
    D = n(939249),
    L = n(793574),
    P = n(688810),
    k = n(192308),
    M = n(305866),
    F = n(404778),
    V = n(403581),
    z = n(805251),
    W = n(43990),
    B = n(964486),
    H = n(465794),
    q = n(780964),
    Y = n(766075),
    Z = n(287809),
    Q = n(927578),
    K = n(149435),
    X = n(151634),
    $ = n(682901),
    J = n(887017),
    ee = n(146587),
    et = n(406259);
function en(e) {
    let {
            channel: t,
            customTypingIndicator: { userId: n, config: s },
            displayName: a,
            closePopout: r,
        } = e,
        o = l.useId(),
        c = l.useRef(null),
        { analyticsLocations: m } = (0, P.Ay)(),
        p = (0, d.bG)([Z.default], () => Q.Ay.canUsePremiumProfileCustomization(Z.default.getCurrentUser()));
    function A() {
        (r(), (0, Y.openUserSettings)(q.X.APPEARANCE_TYPING_INDICATOR_CATEGORY, { analyticsLocations: m }));
    }
    return (
        (0, B.Ay)(() => {
            g.default.track(h.HAw.TYPING_INDICATOR_STYLE_CLICKED, {
                channel_id: t.id,
                channel_type: t.type,
                style_owner_user_id: n,
                ...(0, K.S)(s),
            });
        }),
        l.useEffect(() => {
            let e = c.current;
            if (null == e) return;
            let t = (t) => {
                    (0, k.ue)() || e.contains(t.target) || r();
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
        (0, i.jsxs)(M.l, {
            ref: c,
            "aria-labelledby": o,
            className: et.SW,
            children: [
                (0, i.jsx)("div", {
                    className: et.VH,
                    children: (0, i.jsx)(X.A, { config: s, displayName: a, size: "md" }),
                }),
                (0, i.jsxs)("div", {
                    className: et.qr,
                    children: [
                        (0, i.jsx)(F.c, {}),
                        (0, i.jsxs)("div", {
                            className: et.$,
                            children: [
                                (0, i.jsx)("span", {
                                    className: et.EF,
                                    children: (0, i.jsx)(V.NitroWheelIcon, {
                                        size: "xs",
                                        color: u.A.colors.ICON_DEFAULT,
                                    }),
                                }),
                                (0, i.jsx)(v.E, {
                                    id: o,
                                    variant: "body-xs/medium",
                                    color: "text-default",
                                    className: et.DD,
                                    children: ee.intl.formatToPlainString(J.default.sGIFh1, { username: a }),
                                }),
                                (0, i.jsx)("span", {
                                    className: et.EF,
                                    children: (0, i.jsx)(z.E, { type: "beta", variant: "primary" }),
                                }),
                            ],
                        }),
                        p
                            ? (0, i.jsx)(W.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  text: ee.intl.string(J.default.vuKNKu),
                                  onClick: A,
                              })
                            : (0, i.jsx)(H.A, {
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  subscriptionTier: $.pe.TIER_2,
                                  defaultTextOverride: ee.intl.string(ee.t.hIVbiP),
                                  onSubscribeModalClose: (e) => (e ? A() : r()),
                                  premiumModalAnalyticsLocation: {
                                      page: t.isPrivate() ? h.liQ.DM_CHANNEL : h.liQ.GUILD_CHANNEL,
                                      object: h.ZSU.PREMIUM_UPSELL_BUTTON,
                                  },
                              }),
                    ],
                }),
            ],
        })
    );
}
function ei(e) {
    let { channel: t, customTypingIndicator: n, displayName: s, className: a, children: r } = e,
        { analyticsLocations: o } = (0, P.Ay)(L.A.CHAT_TYPING_INDICATOR),
        d = l.useRef(null),
        u = l.useId();
    l.useEffect(() => () => (0, O.jf)(u), [u]);
    let c = ee.intl.formatToPlainString((0, R.wS)(n.config.typingSuggestion), { name: s });
    return (0, i.jsx)(P.f5, {
        value: o,
        children: (0, i.jsx)(w.Y, {
            animation: w.Y.Animation.FADE,
            scrollBehavior: "close",
            align: "left",
            position: "top",
            autoInvert: !0,
            nudgeAlignIntoViewport: !0,
            ignoreModalClicks: !0,
            targetElementRef: d,
            onRequestOpen: () => (0, O.qE)({ ownerId: u, channelId: t.id, displayName: s, customTypingIndicator: n }),
            onRequestClose: () => (0, O.jf)(u),
            renderPopout: (e) => {
                let { closePopout: l } = e;
                return (0, i.jsx)(en, { channel: t, customTypingIndicator: n, displayName: s, closePopout: l });
            },
            children: (e) =>
                (0, i.jsx)(D.D, {
                    ...e,
                    innerRef: d,
                    "aria-label": c,
                    "aria-haspopup": "dialog",
                    className: a,
                    children: r,
                }),
        }),
    });
}
var el = n(810181),
    es = n(608960),
    ea = n(741961),
    er = n(407278);
let eo = {};
class ed extends d.Ay.PersistedStore {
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
let eu = new ed(p.h, {
    ACTIVITY_INVITE_EDUCATION_DISMISS: function (e) {
        return ((eo[e.key] = e.value), !0);
    },
});
var ec = n(629016),
    em = n(576705),
    ep = n(994500),
    eg = n(894768),
    eh = n(531685),
    eA = n(403362),
    ef = n(562153),
    eI = n(345870),
    ey = n(24504);
let ev = [];
class ex extends l.PureComponent {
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
            -1 === ev.indexOf(e) &&
            (g.default.track(h.HAw.SHOW_TUTORIAL, { tutorial: "activity-invite-nux-inline", application_id: e }),
            ev.push(e));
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
            className: a()(ey.F4, { [ey.gV]: this.state.fadeIn }),
            children: [
                (0, i.jsx)("div", { className: ey.GZ }),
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
function eE() {
    return (0, i.jsxs)("div", {
        className: ey.r$,
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("span", { className: ey.Om }),
            (0, i.jsx)("span", { className: ey.Om }),
            (0, i.jsx)("span", { className: ey.Om }),
        ],
    });
}
function ej(e) {
    let {
            activityInviteEducationActivity: t,
            isFocused: n,
            typingUsers: s,
            customTypingIndicator: r,
            className: o,
            channel: d,
            isThreadCreation: u,
            renderDots: m,
            renderSlowmode: p,
            isInTextChannel: g = !1,
            shouldShowLegacyGameInviteCreationBanner: h = !1,
        } = e,
        A = (0, eI.v)("TypingUsers"),
        I = (0, b.GZ)("TypingUsers") && g && !__OVERLAY__ && !0 !== u,
        y = (0, O.QG)(d.id),
        v = I ? y : null,
        x = l.useMemo(() => (null != v ? [v.displayName] : s), [v, s]),
        E = v?.customTypingIndicator ?? r,
        j = E?.config ?? null,
        { rateLimitPerUser: N } = d,
        _ = l.useRef(null),
        C = l.useRef(null),
        [T, w] = l.useState(!1),
        D = l.useCallback(() => {
            if (null == _.current || null == C.current) return;
            let e = _.current.getBoundingClientRect();
            C.current.scrollWidth + 56 > e.width ? w(!0) : w(!1);
        }, []);
    ((0, f.g)(_, D, [], { enabled: g }), (0, f.g)(C, D, [], { enabled: g }));
    let L = (function (e, t) {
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
        })(x, j),
        P = 1 === x.length ? x[0] : null,
        k = null == j && T && x.length > 0 && x.length <= 3 ? ee.intl.format(ee.t["qD/0qZ"], {}) : L,
        M = x.length > 0 || N > 0 || h,
        F = !M && null != t,
        V = null;
    if (M) {
        let e = (0, i.jsxs)(i.Fragment, {
            children: [
                x.length > 0 &&
                    !1 !== m &&
                    (null != j && (0, U.zM)(j.emojis)
                        ? (0, i.jsx)(G.A, { config: j, className: ey.n6 })
                        : A
                          ? (0, i.jsx)(eE, {})
                          : (0, i.jsx)(c.n, { className: ey.gO, dotRadius: 3.5, themed: !0 })),
                (0, i.jsx)("span", { className: ey.Qq, "aria-hidden": !0, children: k }),
            ],
        });
        V = (0, i.jsxs)("div", {
            className: a()(ey.IW, { "stop-animation": !n, [ey.Il]: g }, o),
            "data-mtctest-ignore": "true",
            children: [
                0 === x.length && h
                    ? (0, i.jsx)(er.A, {})
                    : (0, i.jsxs)("div", {
                          className: ey.y5,
                          ref: _,
                          children: [
                              I && null != E && null != P
                                  ? (0, i.jsx)(ei, {
                                        channel: d,
                                        customTypingIndicator: E,
                                        displayName: P,
                                        className: ey.xC,
                                        children: e,
                                    })
                                  : e,
                              (0, i.jsx)("span", {
                                  className: ey.Qq,
                                  style: { position: "absolute", visibility: "hidden" },
                                  "aria-hidden": !0,
                                  ref: C,
                                  children: L,
                              }),
                          ],
                      }),
                !1 !== p && (0, i.jsx)(S, { channel: d, isThreadCreation: u }),
            ],
        });
    } else F && null != t && (V = (0, i.jsx)(ex, { activity: t, isFocused: n }));
    return (0, i.jsxs)(i.Fragment, {
        children: [V, (0, i.jsx)("span", { className: ey.y4, "aria-live": "polite", "aria-atomic": !0, children: L })],
    });
}
function eN(e) {
    let t = (0, d.bG)([ea.A], () => ea.A.getTypingUsers(e.id)),
        n = (0, d.bG)([Z.default], () => Z.default.getCurrentUser());
    return (0, R._w)() && null != n
        ? [ef.Ay.getName(e.guild_id, e.id, n)]
        : o()(t)
              .keys()
              .filter((e) => e !== n?.id)
              .reject((e) => ep.A.isBlockedOrIgnored(e))
              .map((e) => Z.default.getUser(e))
              .filter(eA.Vq)
              .map((t) => ef.Ay.getName(e.guild_id, e.id, t))
              .value();
}
function e_(e) {
    let t = (0, d.bG)([eg.A], () => eg.A.findActivity((e) => null != e.application_id));
    return (0, d.bG)([eu, y.A, ep.A, ec.A, em.A], () =>
        (function (e) {
            let {
                    channel: t,
                    activity: n,
                    ActivityInviteEducationStore: i,
                    ApplicationStore: l,
                    RelationshipStore: s,
                    GamePartyStore: a,
                    PermissionStore: r,
                } = e,
                o = n?.application_id;
            if (
                null == t ||
                null == n ||
                !(0, I.A)(n, h.jUm.JOIN) ||
                null == o ||
                (!t.isPrivate() && !r.can(h.xBc.SEND_MESSAGES, t))
            )
                return !1;
            let d = l.getApplication(o);
            return (
                !(
                    null == d ||
                    d.isEmbedded ||
                    (t.isPrivate() && s.isBlockedOrIgnored(t.getRecipientId())) ||
                    (t.isDM() && a.getParty(n.party?.id)?.has(t.getRecipientId()) === !0)
                ) && i.shouldShowEducation(o)
            );
        })({
            channel: e,
            activity: t,
            ActivityInviteEducationStore: eu,
            ApplicationStore: y.A,
            RelationshipStore: ep.A,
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
        s,
        a,
        r,
        c,
        p,
        { channel: A, isThreadCreation: f = !1, ...I } = e,
        y = eN(A),
        v =
            ((t = (0, b.DQ)("TypingUsers")),
            (n = (0, R._w)()),
            (s = (0, el.m)(A.id, 2)),
            (a = (function (e) {
                let { isThreadCreation: t, isPreviewingOwnTypingIndicator: n, currentUserId: i, typingUserIds: l } = e;
                return t ? null : n ? (i ?? null) : 1 === l.length ? l[0] : null;
            })({
                isThreadCreation: f,
                isPreviewingOwnTypingIndicator: n,
                currentUserId: (0, d.bG)([Z.default], () => Z.default.getCurrentUser()?.id),
                typingUserIds: s,
            })),
            (r = (0, d.bG)(
                [ea.A, Z.default, es.A],
                () => {
                    if (null == a) return null;
                    let e = n ? Z.default.getUser(a)?.typingIndicatorStyle : ea.A.getCustomTypingIndicatorConfig(a);
                    if (null == e) return null;
                    let t = A.getGuildId(),
                        i = null != t ? es.A.getGuildEmojis(t) : null;
                    return (0, R.z7)(e, A, a, i);
                },
                [a, n, A],
                o().isEqual,
            )),
            (p = null != (c = t ? r : null)),
            l.useEffect(() => {
                p && g.default.track(h.HAw.TYPING_INDICATOR_STYLE_SEEN, { channel_id: A.id, channel_type: A.type });
            }, [p, A.id, A.type]),
            l.useMemo(() => (null != a && null != c ? { userId: a, config: c } : null), [a, c])),
        x = (0, er.L)(A.id),
        E = {
            ...I,
            baseTextColor: (0, m.r)(u.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activeTextColor: (0, m.r)(u.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activityInviteEducationActivity: e_(A),
            typingUsers: f ? [] : y,
            customTypingIndicator: v,
            isFocused: (0, d.bG)([eh.A], () => eh.A.isFocused()),
            guildId: A.guild_id,
            channel: A,
            isThreadCreation: f,
        };
    return (0, i.jsx)(ej, { ...E, shouldShowLegacyGameInviteCreationBanner: x });
}
