(n.d(t, { Ay: () => ej, aW: () => eC, rj: () => eT }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    a = n.n(s),
    r = n(435558),
    o = n.n(r),
    u = n(855986),
    d = n(646514),
    c = n(863610),
    m = n(602853),
    p = n(73153),
    g = n(129230),
    h = n(652215);
let f = {
    dismissForApplicationId(e) {
        (p.h.dispatch({ type: "ACTIVITY_INVITE_EDUCATION_DISMISS", key: e, value: !0 }),
            g.default.track(h.HAw.CLOSE_TUTORIAL, {
                tutorial: "activity-invite-nux-inline",
                application_id: e,
                acknowledged: !0,
            }));
    },
};
var I = n(770178),
    A = n(55730),
    E = n(587895),
    _ = n(834730),
    v = n(291747),
    y = n(866665),
    x = n(101392),
    N = n(203982),
    T = n(960850),
    C = n(233531);
function j(e) {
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
    let u = (0, T.VI)(n),
        d = (0, T.pS)(a, s),
        c = (0, i.jsxs)(_.E, {
            className: C.rk,
            variant: "body-xs/medium",
            color: r ? "text-feedback-critical" : "text-muted",
            tabularNumbers: !0,
            children: [(0, i.jsx)(v.TimerIcon, { size: "xxs", color: "currentColor", className: C.Eq }), d],
        });
    return (0, i.jsx)(y.m, { text: u, children: (0, i.jsx)("div", { className: C.ns, children: c }) });
}
function S(e) {
    let { channel: t, isThreadCreation: n = !1 } = e,
        l = (0, u.bG)([x.A], () => x.A.getSlowmodeCooldownGuess(t.id, n ? x.R.CreateThread : x.R.SendMessage)),
        s = (0, T._i)(t),
        { rateLimitPerUser: a } = t;
    return (0, i.jsx)(j, { isEnabled: a > 0, rateLimitPerUser: a, isBypassSlowmode: s, slowmodeCooldownGuess: l });
}
var b = n(546942),
    U = n(870600),
    O = n(983391),
    R = n(623888),
    G = n(405651),
    w = n(265872),
    D = n(939249),
    P = n(793574),
    L = n(688810),
    k = n(678022),
    M = n(287809),
    F = n(149435);
function V(e, t, n) {
    return {
        channel_id: e.id,
        channel_type: e.type,
        style_owner_user_id: t,
        ...(0, F.S)(n),
        viewer_can_use_perk: (0, k.zF)(M.default.getCurrentUser()),
    };
}
var W = n(192308),
    z = n(305866),
    H = n(404778),
    Y = n(403581),
    B = n(805251),
    q = n(43990),
    Z = n(964486),
    Q = n(465794),
    K = n(780964),
    X = n(766075),
    J = n(151634),
    $ = n(682901),
    ee = n(944303),
    et = n(146587),
    en = n(406259);
function ei(e) {
    let {
            channel: t,
            customTypingIndicator: { config: n },
            displayName: s,
            closePopout: a,
        } = e,
        r = l.useId(),
        o = l.useRef(null),
        { analyticsLocations: c } = (0, L.Ay)(),
        m = (0, u.bG)([M.default], () => (0, k.zF)(M.default.getCurrentUser())),
        p = {
            page: t.isPrivate() ? h.liQ.DM_CHANNEL : h.liQ.GUILD_CHANNEL,
            section: h.JJy.CUSTOM_TYPING_INDICATOR_VIEWER_POPOUT,
        };
    function f(e) {
        g.default.track(h.HAw.UPSELL_CLICKED, {
            type: $.e.CUSTOM_TYPING_INDICATOR_VIEWER_POPOUT,
            action: e,
            location: p,
            location_stack: c,
        });
    }
    function I() {
        (a(),
            (0, X.openUserSettings)(K.WebUserSettings.APPEARANCE_TYPING_INDICATOR_CATEGORY, { analyticsLocations: c }));
    }
    return (
        (0, Z.Ay)(() => {
            m ||
                g.default.track(h.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: $.e.CUSTOM_TYPING_INDICATOR_VIEWER_POPOUT,
                    location: p,
                    location_stack: c,
                });
        }),
        l.useEffect(() => {
            let e = o.current;
            if (null == e) return;
            let t = (t) => {
                    (0, W.ue)() || e.contains(t.target) || a();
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
        }, [a]),
        (0, i.jsxs)(z.l, {
            ref: o,
            "aria-labelledby": r,
            className: en.SW,
            children: [
                (0, i.jsx)("div", {
                    className: en.VH,
                    children: (0, i.jsx)(J.A, { config: n, displayName: s, size: "md" }),
                }),
                (0, i.jsxs)("div", {
                    className: en.qr,
                    children: [
                        (0, i.jsx)(H.c, {}),
                        (0, i.jsxs)("div", {
                            className: en.$,
                            children: [
                                (0, i.jsx)("span", {
                                    className: en.EF,
                                    children: (0, i.jsx)(Y.NitroWheelIcon, {
                                        size: "xs",
                                        color: d.A.colors.ICON_DEFAULT,
                                    }),
                                }),
                                (0, i.jsx)(_.E, {
                                    id: r,
                                    variant: "body-xs/medium",
                                    color: "text-default",
                                    className: en.DD,
                                    children: et.intl.formatToPlainString(ee.default.sGIFh1, { username: s }),
                                }),
                                (0, i.jsx)("span", {
                                    className: en.EF,
                                    children: (0, i.jsx)(B.E, { type: "beta", variant: "primary" }),
                                }),
                            ],
                        }),
                        m
                            ? (0, i.jsx)(q.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  text: et.intl.string(ee.default.vuKNKu),
                                  onClick: function () {
                                      (f("make_your_own"), I());
                                  },
                              })
                            : (0, i.jsx)(Q.A, {
                                  size: "sm",
                                  fullWidth: !0,
                                  autoFocus: !0,
                                  subscriptionTier: $.pe.TIER_2,
                                  defaultTextOverride: et.intl.string(et.t.hIVbiP),
                                  onClick: () => f("get_nitro"),
                                  onSubscribeModalClose: (e) => (e ? I() : a()),
                                  premiumModalAnalyticsLocation: { ...p, object: h.ZSU.PREMIUM_UPSELL_BUTTON },
                              }),
                    ],
                }),
            ],
        })
    );
}
function el(e) {
    let { channel: t, customTypingIndicator: n, displayName: s, className: a, children: r } = e,
        { analyticsLocations: o } = (0, L.Ay)(P.A.CHAT_TYPING_INDICATOR),
        u = l.useRef(null),
        d = l.useId();
    l.useEffect(() => () => (0, G.jf)(d), [d]);
    let c = et.intl.formatToPlainString((0, O.wS)(n.config.typingSuggestion), { name: s });
    return (0, i.jsx)(L.f5, {
        value: o,
        children: (0, i.jsx)(w.Y, {
            animation: w.Y.Animation.FADE,
            scrollBehavior: "close",
            align: "left",
            position: "top",
            autoInvert: !0,
            nudgeAlignIntoViewport: !0,
            ignoreModalClicks: !0,
            targetElementRef: u,
            onRequestOpen: function () {
                ((0, G.qE)({ ownerId: d, channelId: t.id, displayName: s, customTypingIndicator: n }),
                    g.default.track(h.HAw.TYPING_INDICATOR_STYLE_CLICKED, V(t, n.userId, n.config)));
            },
            onRequestClose: () => (0, G.jf)(d),
            renderPopout: (e) => {
                let { closePopout: l } = e;
                return (0, i.jsx)(ei, { channel: t, customTypingIndicator: n, displayName: s, closePopout: l });
            },
            children: (e) =>
                (0, i.jsx)(D.D, {
                    ...e,
                    innerRef: u,
                    "aria-label": c,
                    "aria-haspopup": "dialog",
                    className: a,
                    children: r,
                }),
        }),
    });
}
var es = n(810181),
    ea = n(608960),
    er = n(741961),
    eo = n(407278);
let eu = {};
class ed extends u.Ay.PersistedStore {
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
let ec = new ed(p.h, {
    ACTIVITY_INVITE_EDUCATION_DISMISS: function (e) {
        return ((eu[e.key] = e.value), !0);
    },
});
var em = n(629016),
    ep = n(576705),
    eg = n(994500),
    eh = n(894768),
    ef = n(531685),
    eI = n(403362),
    eA = n(562153),
    eE = n(345870),
    e_ = n(24504);
let ev = [];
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
            -1 === ev.indexOf(e) &&
            (g.default.track(h.HAw.SHOW_TUTORIAL, { tutorial: "activity-invite-nux-inline", application_id: e }),
            ev.push(e));
    }
    componentWillUnmount() {
        null !== this.timeout && clearTimeout(this.timeout);
    }
    handleDismissInviteEducation = () => {
        let { activity: e } = this.props;
        null != e && null != e.application_id && f.dismissForApplicationId(e.application_id);
    };
    render() {
        let { activity: e } = this.props;
        return (0, i.jsxs)("div", {
            className: a()(e_.F4, { [e_.gV]: this.state.fadeIn }),
            children: [
                (0, i.jsx)("div", { className: e_.GZ }),
                (0, i.jsx)("span", {
                    children: et.intl.format(et.t["i/MoCt"], {
                        game: e.name,
                        dismissOnClick: this.handleDismissInviteEducation,
                    }),
                }),
            ],
        });
    }
}
function ex() {
    return (0, i.jsxs)("div", {
        className: e_.r$,
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("span", { className: e_.Om }),
            (0, i.jsx)("span", { className: e_.Om }),
            (0, i.jsx)("span", { className: e_.Om }),
        ],
    });
}
function eN(e) {
    let {
            activityInviteEducationActivity: t,
            isFocused: n,
            typingUsers: s,
            customTypingIndicator: r,
            className: o,
            channel: u,
            isThreadCreation: d,
            renderDots: m,
            renderSlowmode: p,
            isInTextChannel: g = !1,
            shouldShowLegacyGameInviteCreationBanner: h = !1,
        } = e,
        f = (0, eE.v)("TypingUsers"),
        A = (0, b.GZ)("TypingUsers") && g && !__OVERLAY__ && !0 !== d,
        E = (0, G.QG)(u.id),
        _ = A ? E : null,
        v = l.useMemo(() => (null != _ ? [_.displayName] : s), [_, s]),
        y = _?.customTypingIndicator ?? r,
        x = y?.config ?? null,
        { rateLimitPerUser: N } = u,
        T = l.useRef(null),
        C = l.useRef(null),
        [j, w] = l.useState(!1),
        D = l.useCallback(() => {
            if (null == T.current || null == C.current) return;
            let e = T.current.getBoundingClientRect();
            C.current.scrollWidth + 56 > e.width ? w(!0) : w(!1);
        }, []);
    ((0, I.g)(T, D, [], { enabled: g }), (0, I.g)(C, D, [], { enabled: g }));
    let P = (function (e, t) {
            let [n, i, l] = e;
            return 1 === e.length
                ? null != t
                    ? et.intl.format((0, O.wS)(t.typingSuggestion), { name: n })
                    : et.intl.format(et.t.lJ9sZX, { a: n })
                : 2 === e.length
                  ? et.intl.format(et.t.rB0CUa, { a: n, b: i })
                  : 3 === e.length
                    ? et.intl.format(et.t.StKThj, { a: n, b: i, c: l })
                    : e.length > 3
                      ? et.intl.format(et.t.Q8lUnE, {})
                      : "";
        })(v, x),
        L = 1 === v.length ? v[0] : null,
        k = null == x && j && v.length > 0 && v.length <= 3 ? et.intl.format(et.t["qD/0qZ"], {}) : P,
        M = v.length > 0 || N > 0 || h,
        F = !M && null != t,
        V = null;
    if (M) {
        let e = (0, i.jsxs)(i.Fragment, {
            children: [
                v.length > 0 &&
                    !1 !== m &&
                    (null != x && (0, U.zM)(x.emojis)
                        ? (0, i.jsx)(R.A, { config: x, className: e_.n6 })
                        : f
                          ? (0, i.jsx)(ex, {})
                          : (0, i.jsx)(c.n, { className: e_.gO, dotRadius: 3.5, themed: !0 })),
                (0, i.jsx)("span", { className: e_.Qq, "aria-hidden": !0, children: k }),
            ],
        });
        V = (0, i.jsxs)("div", {
            className: a()(e_.IW, { "stop-animation": !n, [e_.Il]: g }, o),
            "data-mtctest-ignore": "true",
            children: [
                0 === v.length && h
                    ? (0, i.jsx)(eo.A, {})
                    : (0, i.jsxs)("div", {
                          className: e_.y5,
                          ref: T,
                          children: [
                              A && null != y && null != L
                                  ? (0, i.jsx)(el, {
                                        channel: u,
                                        customTypingIndicator: y,
                                        displayName: L,
                                        className: e_.xC,
                                        children: e,
                                    })
                                  : e,
                              (0, i.jsx)("span", {
                                  className: e_.Qq,
                                  style: { position: "absolute", visibility: "hidden" },
                                  "aria-hidden": !0,
                                  ref: C,
                                  children: P,
                              }),
                          ],
                      }),
                !1 !== p && (0, i.jsx)(S, { channel: u, isThreadCreation: d }),
            ],
        });
    } else F && null != t && (V = (0, i.jsx)(ey, { activity: t, isFocused: n }));
    return (0, i.jsxs)(i.Fragment, {
        children: [V, (0, i.jsx)("span", { className: e_.y4, "aria-live": "polite", "aria-atomic": !0, children: P })],
    });
}
function eT(e) {
    let t = (0, u.bG)([er.A], () => er.A.getTypingUsers(e.id)),
        n = (0, u.bG)([M.default], () => M.default.getCurrentUser());
    return (0, O._w)() && null != n
        ? [eA.Ay.getName(e.guild_id, e.id, n)]
        : o()(t)
              .keys()
              .filter((e) => e !== n?.id)
              .reject((e) => eg.A.isBlockedOrIgnored(e))
              .map((e) => M.default.getUser(e))
              .filter(eI.Vq)
              .map((t) => eA.Ay.getName(e.guild_id, e.id, t))
              .value();
}
function eC(e) {
    let t = (0, u.bG)([eh.A], () => eh.A.findActivity((e) => null != e.application_id));
    return (0, u.bG)([ec, E.A, eg.A, em.A, ep.A], () =>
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
                !(0, A.A)(n, h.jUm.JOIN) ||
                null == o ||
                (!t.isPrivate() && !r.can(h.xBc.SEND_MESSAGES, t))
            )
                return !1;
            let u = l.getApplication(o);
            return (
                !(
                    null == u ||
                    u.isEmbedded ||
                    (t.isPrivate() && s.isBlockedOrIgnored(t.getRecipientId())) ||
                    (t.isDM() && a.getParty(n.party?.id)?.has(t.getRecipientId()) === !0)
                ) && i.shouldShowEducation(o)
            );
        })({
            channel: e,
            activity: t,
            ActivityInviteEducationStore: ec,
            ApplicationStore: E.A,
            RelationshipStore: eg.A,
            GamePartyStore: em.A,
            PermissionStore: ep.A,
        }),
    )
        ? t
        : null;
}
function ej(e) {
    let t,
        n,
        s,
        a,
        r,
        c,
        p,
        f,
        { channel: I, isThreadCreation: A = !1, ...E } = e,
        _ = eT(I),
        v =
            ((t = (0, b.DQ)("TypingUsers")),
            (n = (0, O._w)()),
            (s = (0, es.m)(I.id, 2)),
            (a = (function (e) {
                let { isThreadCreation: t, isPreviewingOwnTypingIndicator: n, currentUserId: i, typingUserIds: l } = e;
                return t ? null : n ? (i ?? null) : 1 === l.length ? l[0] : null;
            })({
                isThreadCreation: A,
                isPreviewingOwnTypingIndicator: n,
                currentUserId: (0, u.bG)([M.default], () => M.default.getCurrentUser()?.id),
                typingUserIds: s,
            })),
            (r = (0, u.bG)(
                [er.A, M.default, ea.A],
                () => {
                    if (null == a) return null;
                    let e = n ? M.default.getUser(a)?.typingIndicatorStyle : er.A.getCustomTypingIndicatorConfig(a);
                    if (null == e) return null;
                    let t = I.getGuildId(),
                        i = null != t ? ea.A.getGuildEmojis(t) : null;
                    return (0, O.z7)(e, I, a, i);
                },
                [a, n, I],
                o().isEqual,
            )),
            (c = t ? r : null),
            (p = l.useEffectEvent(() => {
                null != a && null != c && g.default.track(h.HAw.TYPING_INDICATOR_STYLE_SEEN, V(I, a, c));
            })),
            (f = null != c),
            l.useEffect(() => {
                f && p();
            }, [f, I.id, I.type]),
            l.useMemo(() => (null != a && null != c ? { userId: a, config: c } : null), [a, c])),
        y = (0, eo.L)(I.id),
        x = {
            ...E,
            baseTextColor: (0, m.r)(d.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activeTextColor: (0, m.r)(d.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activityInviteEducationActivity: eC(I),
            typingUsers: A ? [] : _,
            customTypingIndicator: v,
            isFocused: (0, u.bG)([ef.A], () => ef.A.isFocused()),
            guildId: I.guild_id,
            channel: I,
            isThreadCreation: A,
        };
    return (0, i.jsx)(eN, { ...x, shouldShowLegacyGameInviteCreationBanner: y });
}
