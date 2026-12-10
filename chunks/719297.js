(n.d(t, { Ay: () => ei, aW: () => en, rj: () => et }), n(321073));
var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(435558),
    d = n.n(r),
    u = n(855986),
    o = n(646514),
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
var h = n(770178),
    E = n(55730),
    N = n(587895),
    p = n(834730),
    S = n(291747),
    G = n(866665),
    v = n(101392),
    C = n(203982),
    y = n(960850),
    R = n(233531);
function j(e) {
    let { isEnabled: t, rateLimitPerUser: n, isBypassSlowmode: a, slowmodeCooldownGuess: s } = e,
        [r, d] = l.useState(!1);
    if (
        (l.useEffect(() => {
            function e() {
                (d(!0),
                    setTimeout(() => {
                        d(!1);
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
    let u = (0, y.VI)(n),
        o = (0, y.pS)(s, a),
        c = (0, i.jsxs)(p.E, {
            className: R.rk,
            variant: "body-xs/medium",
            color: r ? "text-feedback-critical" : "text-muted",
            tabularNumbers: !0,
            children: [(0, i.jsx)(S.TimerIcon, { size: "xxs", color: "currentColor", className: R.Eq }), o],
        });
    return (0, i.jsx)(G.m, { text: u, children: (0, i.jsx)("div", { className: R.ns, children: c }) });
}
function x(e) {
    let { channel: t, isThreadCreation: n = !1 } = e,
        l = (0, u.bG)([v.A], () => v.A.getSlowmodeCooldownGuess(t.id, n ? v.R.CreateThread : v.R.SendMessage)),
        a = (0, y._i)(t),
        { rateLimitPerUser: s } = t;
    return (0, i.jsx)(j, { isEnabled: s > 0, rateLimitPerUser: s, isBypassSlowmode: a, slowmodeCooldownGuess: l });
}
var T = n(870600),
    _ = n(983391),
    b = n(623888),
    U = n(810181),
    P = n(608960),
    O = n(741961),
    M = n(287809);
let D = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-cti-desktop-viewer",
    defaultConfig: !1,
    variations: { 0: !1, 1: !0 },
});
var w = n(407278);
let k = {};
class L extends u.Ay.PersistedStore {
    static displayName = "ActivityInviteEducationStore";
    static persistKey = "ActivityInviteEducationExperimentStore";
    initialize(e) {
        Object.assign(k, e);
    }
    getState() {
        return k;
    }
    shouldShowEducation(e) {
        return !0 !== k[e];
    }
}
let B = new L(g.h, {
    ACTIVITY_INVITE_EDUCATION_DISMISS: function (e) {
        return ((k[e.key] = e.value), !0);
    },
});
var H = n(629016),
    V = n(576705),
    F = n(994500),
    W = n(894768),
    Y = n(531685),
    K = n(403362),
    z = n(562153),
    q = n(345870),
    Q = n(792996),
    X = n(24504);
let Z = [];
class J extends l.PureComponent {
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
            -1 === Z.indexOf(e) &&
            (I.default.track(f.HAw.SHOW_TUTORIAL, { tutorial: "activity-invite-nux-inline", application_id: e }),
            Z.push(e));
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
            className: s()(X.F4, { [X.gV]: this.state.fadeIn }),
            children: [
                (0, i.jsx)("div", { className: X.GZ }),
                (0, i.jsx)("span", {
                    children: Q.intl.format(Q.t["i/MoCt"], {
                        game: e.name,
                        dismissOnClick: this.handleDismissInviteEducation,
                    }),
                }),
            ],
        });
    }
}
function $() {
    return (0, i.jsxs)("div", {
        className: X.r$,
        "aria-hidden": !0,
        children: [
            (0, i.jsx)("span", { className: X.Om }),
            (0, i.jsx)("span", { className: X.Om }),
            (0, i.jsx)("span", { className: X.Om }),
        ],
    });
}
function ee(e) {
    let {
            activityInviteEducationActivity: t,
            isFocused: n,
            typingUsers: a,
            customTypingIndicatorConfig: r,
            className: d,
            channel: u,
            isThreadCreation: o,
            renderDots: m,
            renderSlowmode: g,
            isInTextChannel: I = !1,
            shouldShowLegacyGameInviteCreationBanner: f = !1,
        } = e,
        A = (0, q.v)("TypingUsers"),
        { rateLimitPerUser: E } = u,
        N = l.useRef(null),
        p = l.useRef(null),
        [S, G] = l.useState(!1),
        v = l.useCallback(() => {
            if (null == N.current || null == p.current) return;
            let e = N.current.getBoundingClientRect();
            p.current.scrollWidth + 56 > e.width ? G(!0) : G(!1);
        }, []);
    ((0, h.g)(N, v, [], { enabled: I }), (0, h.g)(p, v, [], { enabled: I }));
    let [C, y, R] = a,
        j = "";
    1 === a.length
        ? (j =
              null != r
                  ? Q.intl.format((0, _.wS)(r.typingSuggestion), { name: C })
                  : Q.intl.format(Q.t.lJ9sZX, { a: C }))
        : 2 === a.length
          ? (j = Q.intl.format(Q.t.rB0CUa, { a: C, b: y }))
          : 3 === a.length
            ? (j = Q.intl.format(Q.t.StKThj, { a: C, b: y, c: R }))
            : a.length > 3 && (j = Q.intl.format(Q.t.Q8lUnE, {}));
    let U = null == r && S && a.length > 0 && a.length <= 3 ? Q.intl.format(Q.t["qD/0qZ"], {}) : j,
        P = a.length > 0 || E > 0 || f,
        O = !P && null != t,
        M = null;
    if (P)
        M = (0, i.jsxs)("div", {
            className: s()(X.IW, { "stop-animation": !n, [X.Il]: I }, d),
            "data-mtctest-ignore": "true",
            children: [
                0 === a.length && f
                    ? (0, i.jsx)(w.A, {})
                    : (0, i.jsxs)("div", {
                          className: X.y5,
                          ref: N,
                          children: [
                              a.length > 0 &&
                                  !1 !== m &&
                                  (null != r && (0, T.zM)(r.emojis)
                                      ? (0, i.jsx)(b.A, { config: r, className: X.n6 })
                                      : A
                                        ? (0, i.jsx)($, {})
                                        : (0, i.jsx)(c.n, { className: X.gO, dotRadius: 3.5, themed: !0 })),
                              (0, i.jsx)("span", { className: X.Qq, "aria-hidden": !0, children: U }),
                              (0, i.jsx)("span", {
                                  className: X.Qq,
                                  style: { position: "absolute", visibility: "hidden" },
                                  "aria-hidden": !0,
                                  ref: p,
                                  children: j,
                              }),
                          ],
                      }),
                !1 !== g && (0, i.jsx)(x, { channel: u, isThreadCreation: o }),
            ],
        });
    else O && null != t && (M = (0, i.jsx)(J, { activity: t, isFocused: n }));
    return (0, i.jsxs)(i.Fragment, {
        children: [M, (0, i.jsx)("span", { className: X.y4, "aria-live": "polite", "aria-atomic": !0, children: j })],
    });
}
function et(e) {
    let t = (0, u.bG)([O.A], () => O.A.getTypingUsers(e.id)),
        n = (0, u.bG)([M.default], () => M.default.getCurrentUser());
    return (0, _._w)() && null != n
        ? [z.Ay.getName(e.guild_id, e.id, n)]
        : d()(t)
              .keys()
              .filter((e) => e !== n?.id)
              .reject((e) => F.A.isBlockedOrIgnored(e))
              .map((e) => M.default.getUser(e))
              .filter(K.Vq)
              .map((t) => z.Ay.getName(e.guild_id, e.id, t))
              .value();
}
function en(e) {
    let t = (0, u.bG)([W.A], () => W.A.findActivity((e) => null != e.application_id));
    return (0, u.bG)([B, N.A, F.A, H.A, V.A], () =>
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
                d = n?.application_id;
            if (
                null == t ||
                null == n ||
                !(0, E.A)(n, f.jUm.JOIN) ||
                null == d ||
                (!t.isPrivate() && !r.can(f.xBc.SEND_MESSAGES, t))
            )
                return !1;
            let u = l.getApplication(d);
            return (
                !(
                    null == u ||
                    u.isEmbedded ||
                    (t.isPrivate() && a.isBlockedOrIgnored(t.getRecipientId())) ||
                    (t.isDM() && s.getParty(n.party?.id)?.has(t.getRecipientId()) === !0)
                ) && i.shouldShowEducation(d)
            );
        })({
            channel: e,
            activity: t,
            ActivityInviteEducationStore: B,
            ApplicationStore: N.A,
            RelationshipStore: F.A,
            GamePartyStore: H.A,
            PermissionStore: V.A,
        }),
    )
        ? t
        : null;
}
function ei(e) {
    let t,
        n,
        a,
        s,
        r,
        c,
        { channel: g, isThreadCreation: A = !1, ...h } = e,
        E = et(g),
        N =
            ((t = D.useConfig({ location: "TypingUsers" })),
            (n = (0, _._w)()),
            (a = (0, U.m)(g.id, 2)),
            (s = (function (e) {
                let { isThreadCreation: t, isPreviewingOwnTypingIndicator: n, currentUserId: i, typingUserIds: l } = e;
                return t ? null : n ? (i ?? null) : 1 === l.length ? l[0] : null;
            })({
                isThreadCreation: A,
                isPreviewingOwnTypingIndicator: n,
                currentUserId: (0, u.bG)([M.default], () => M.default.getCurrentUser()?.id),
                typingUserIds: a,
            })),
            (c =
                null !=
                (r = (0, u.bG)(
                    [O.A, M.default, P.A],
                    () => {
                        if (null == s || !t) return null;
                        let e = n ? M.default.getUser(s)?.typingIndicatorStyle : O.A.getCustomTypingIndicatorConfig(s);
                        if (null == e) return null;
                        let i = g.getGuildId(),
                            l = null != i ? P.A.getGuildEmojis(i) : null;
                        return (0, _.z7)(e, g, s, l);
                    },
                    [s, t, n, g],
                    d().isEqual,
                ))),
            l.useEffect(() => {
                c && I.default.track(f.HAw.TYPING_INDICATOR_STYLE_SEEN, { channel_id: g.id, channel_type: g.type });
            }, [c, g.id, g.type]),
            r),
        p = (0, w.L)(g.id),
        S = {
            ...h,
            baseTextColor: (0, m.r)(o.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activeTextColor: (0, m.r)(o.A.colors.INTERACTIVE_TEXT_DEFAULT).hex(),
            activityInviteEducationActivity: en(g),
            typingUsers: A ? [] : E,
            customTypingIndicatorConfig: N,
            isFocused: (0, u.bG)([Y.A], () => Y.A.isFocused()),
            guildId: g.guild_id,
            channel: g,
            isThreadCreation: A,
        };
    return (0, i.jsx)(ee, { ...S, shouldShowLegacyGameInviteCreationBanner: p });
}
