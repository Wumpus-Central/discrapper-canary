var i = n(582128),
    r = n(855986),
    a = n(554146),
    s = n(590209),
    l = n(617617),
    o = n(967198),
    d = n(129230);
n(460288);
var c = n(898660),
    u = n(199773),
    _ = n(825272),
    E = n(517057),
    A = n(543862),
    f = n(68656),
    h = n(717494),
    I = n(652215),
    p = n(355097);
let m = {};
function g(e) {
    return "single_use" === e.kind || "single_use_guild" === e.kind;
}
function T(e, t, n) {
    let T = e.filter((e) => "snowflake_bound_guild" !== e.kind || "" !== e.scope.snowflakeId),
        S = (function (e) {
            let t = e.some((e) => {
                    let { kind: t } = e;
                    return "single_use" === t;
                }),
                n = e.some(_.hM),
                i = [...new Set(e.flatMap((e) => ((0, _.vv)(e) ? [e.scope.guildId] : [])))],
                { dismissedContents: a, recurringStates: s } = (0, r.cf)([l.A], () => {
                    let e = l.A.settings.userContent;
                    return {
                        dismissedContents: t ? e?.dismissedContents : void 0,
                        recurringStates: n ? e?.recurringDismissibleContentStates : void 0,
                    };
                }),
                o = (0, r.yK)([l.A], () => i.map((e) => l.A.getGuildDismissedContentState(e)));
            return { dismissedContents: a, recurringStates: s, guildStates: new Map(i.map((e, t) => [e, o[t]])) };
        })(T),
        N = (0, f.Sg)(
            T.filter(g).map((e) => {
                let { content: t } = e;
                return t;
            }),
        ),
        C = (0, r.bG)([l.A], () => l.A.hasLoaded(p.oD.PRELOADED_USER_SETTINGS)),
        O = T.find((e) => (!g(e) || N.includes(e.content)) && (0, c.z)(e, S, C)) ?? null,
        { version: R, snowflakeId: L } = null != O ? (0, _.JK)(O) : m,
        y = T.some((e) => !(0, _.vv)(e)),
        D = (0, r.bG)([o.A], () => (y ? o.A.getGuildId() : null)),
        b = null != O && (0, _.vv)(O) ? O.scope.guildId : D,
        v = O?.content ?? null,
        P = (function (e, t, n, o) {
            let { version: c, snowflakeId: _, deduplicateImpressions: f } = o,
                h = (0, E.Ay)((t) => null != e && t.currentlyShown.has(e)),
                [m, g] = (0, s.eK)(),
                T = null != e && (0, A.NZ)(e, m, g),
                S = (0, r.bG)([u.A], () => null != e && u.A.hasUserHitDCCap(e, t)),
                N = i.useRef(t);
            return (
                (N.current = t),
                i.useEffect(() => {
                    if (null != e) {
                        var t;
                        return (
                            l.A.hasLoaded(p.oD.PRELOADED_USER_SETTINGS) ||
                                ((t = N.current),
                                d.default.track(I.HAw.DISMISSIBLE_CONTENT_SHOWN_BEFORE_CONNECTION_OPEN, {
                                    content_type: a.M[e],
                                    group_name: n ?? null,
                                    latest_version: c ?? null,
                                    guild_id: t ?? null,
                                    snowflake_id: _ ?? null,
                                })),
                            (0, A.Vh)(
                                e,
                                {
                                    groupName: n,
                                    guildId: N.current,
                                    version: c,
                                    snowflakeId: _,
                                    deduplicateImpressions: f,
                                },
                                m,
                                g,
                            ),
                            () => {
                                if (null == e) return;
                                let t = !u.A.hasUserHitDCCap();
                                (0, E.pd)({ content: e, groupName: n }, t);
                            }
                        );
                    }
                }, [e, n, S, T, c, _, f]),
                h && null != e ? e : null
            );
        })(v, b, t, { version: R, snowflakeId: L, deduplicateImpressions: n }),
        M = i.useCallback(
            (e, n) => {
                null != O && (0, h.c)(O, { dismissAction: e, groupName: t, guildId: b, forceTrack: n });
            },
            [v, t, b, R, L],
        );
    return { candidate: O, visibleContent: P, markAsDismissed: M };
}
function S(e, t) {
    let { visibleContent: n, markAsDismissed: i } = T(e, t);
    return [n, i];
}
n.d(
    t,
    {},
    {
        AA: function (e, t, n) {
            return S(
                e.map((e) => ({ kind: "single_use_guild", content: e, scope: { guildId: t } })),
                n,
            );
        },
        Bo: function (e, t, n) {
            return S(null != e ? [{ kind: "time_recurring", content: e, scope: { timeRecurringConfig: t } }] : [], n);
        },
        DP: function (e, t) {
            let [n, i] = S(
                e.flatMap((e) => (0, _.qd)(e) ?? []),
                t,
            );
            return [n, i];
        },
        PP: function (e, t, n, i) {
            return S(
                null != e
                    ? [{ kind: "time_recurring_guild", content: e, scope: { timeRecurringConfig: n, guildId: t } }]
                    : [],
                i,
            );
        },
        Tr: function (e, t, n, i) {
            return S(
                null != e
                    ? [
                          {
                              kind: "time_recurring_snowflake_bound",
                              content: e,
                              scope: { snowflakeId: n, timeRecurringConfig: t },
                          },
                      ]
                    : [],
                i,
            );
        },
        Vu: function (e, t, n) {
            return S(null != e ? [{ kind: "snowflake_bound", content: e, scope: { snowflakeId: t } }] : [], n);
        },
        b5: function (e, t, n, i) {
            return S(
                null != e ? [{ kind: "snowflake_bound_guild", content: e, scope: { snowflakeId: t, guildId: n } }] : [],
                i,
            );
        },
        eE: function (e, t, n) {
            return S(null != e ? [{ kind: "versioned", content: e, scope: { version: t } }] : [], n);
        },
        tE: T,
    },
);
