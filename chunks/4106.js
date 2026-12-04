(n(323874), n(14289), n(35956));
var i = n(620632),
    r = n(73153),
    a = n(253932),
    s = n(841643),
    l = n(202512),
    o = n(113384),
    d = n(46653),
    c = n(287809),
    u = n(856383),
    _ = n(417692),
    E = n(983253),
    A = n(335934),
    f = n(522606),
    h = n(652215);
let I = Promise.resolve(),
    p = null,
    m = 0,
    g = 0,
    T = 0,
    S = new Set(),
    N = {},
    C = null,
    O = d.default.isAuthenticated() ? (d.default.getId() ?? null) : null,
    R = null != O ? (d.default.getAuthSessionIdHash() ?? null) : null,
    L = {};
function y() {
    for (let e of S) e();
}
function b() {
    ((C = null), (N = {}), (g = 0), (T = 0), p?.abort(), (L = {}), E.C2.resetSession());
}
function D(e) {
    O !== e && (b(), (O = e), (R = null));
}
function v(e) {
    null != e && (null != R && R !== e && b(), (R = e));
}
function P() {
    (b(), (O = null), (R = null));
}
(r.h.subscribe("LOGOUT", P),
    r.h.subscribe("LOGIN_SUCCESS", P),
    r.h.subscribe("LOGIN_RESET", (e) => {
        let { isMultiAccount: t } = e;
        t || P();
    }),
    r.h.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", P),
    r.h.subscribe("CLOSE_SUSPENDED_USER", P),
    r.h.subscribe("CONNECTION_CLOSED", (e) => {
        let { code: t } = e;
        4004 === t && P();
    }),
    r.h.subscribe("CONNECTION_OPEN", (e) => {
        let { user: t, authSessionIdHash: n } = e;
        (D(t.id), v(n));
    }),
    r.h.subscribe("AUTH_SESSION_CHANGE", (e) => {
        let { authSessionIdHash: t } = e;
        v(t);
    }),
    n.d(
        t,
        {},
        {
            A: {
                async fetchPopularGuildsFromCategories(e, t) {
                    try {
                        let { guilds: n } = (
                            await i.Bo.post({
                                url: h.Rsh.GRAVITY_TOPIC_GUILDS,
                                body: { category_ids: e, offset: t },
                                rejectWithError: !1,
                            })
                        ).body;
                        return (
                            r.h.dispatch({ type: "LOAD_ICYMI_POPULAR_GUILDS", categoryIds: e, guilds: n, offset: t }),
                            !0
                        );
                    } catch (e) {
                        u.A.captureException(e);
                    }
                    return !1;
                },
                subscribeDiscoverRequests: (e) => (
                    S.add(e),
                    () => {
                        S.delete(e);
                    }
                ),
                hasDiscoverRequestInFlight: () => m > 0,
                async fetchDehydrated() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { isInitialLoad: t, isReloading: n, forceRefresh: a } = e;
                    if (
                        (D(c.default.getCurrentUser()?.id ?? null),
                        v(d.default.getAuthSessionIdHash()),
                        e.isDiscoverPickerCommit &&
                            null != O &&
                            (p?.abort(),
                            (N = {}),
                            (C = { picks: o.A.getPicks() }),
                            E.C2.observeGate((0, s.SL)("fetchDehydrated")),
                            E.C2.commitPicker(),
                            !(async function (e, t) {
                                try {
                                    await r.h.dispatch({
                                        type: "DISCOVER_PICKER_COMMIT",
                                        identity: e,
                                        clearSnapshot: t,
                                    });
                                } catch (e) {
                                    u.A.captureException(e);
                                }
                            })(
                                E.C2.capture(O, d.default.getAuthSessionIdHash() ?? null),
                                e.clearDiscoverSnapshot ?? !1,
                            )),
                        (0, A.Lg)("fetchDehydrated"))
                    ) {
                        if ((0, s.SL)("fetchDehydrated")) {
                            if (e.isDiscoverBackground && (m > 0 || Math.max(0, g + 6e4 - Date.now()) > 0)) return;
                            return (function (e) {
                                let {
                                        isInitialLoad: t,
                                        isReloading: n,
                                        isDiscoverPickerCommit: a,
                                        forceRefresh: A,
                                    } = e,
                                    f = c.default.getCurrentUser()?.id,
                                    S = a ? C : null,
                                    O = N,
                                    R = L;
                                E.C2.observeGate((0, s.SL)("fetchDehydrated"));
                                let b = E.C2.capture(f ?? null, d.default.getAuthSessionIdHash() ?? null),
                                    D = !1,
                                    v = null,
                                    P = null;
                                function M() {
                                    return (
                                        R === L &&
                                        null != f &&
                                        d.default.isAuthenticated() &&
                                        d.default.getId() === f &&
                                        c.default.getCurrentUser()?.id === f &&
                                        (d.default.getAuthSessionIdHash() ?? null) === b.authSessionIdHash
                                    );
                                }
                                function U() {
                                    return M() && E.C2.canRun(b, (0, s.SL)("fetchDehydrated"));
                                }
                                function w() {
                                    return U() && O === N && E.C2.matches(b);
                                }
                                let G = I;
                                m++;
                                let x = (async function () {
                                    try {
                                        await (async function () {
                                            if ((await G, !U() || (!a && O !== N))) return;
                                            let e = S ?? C;
                                            if (
                                                (w() &&
                                                    (await r.h.dispatch({
                                                        type: "DISCOVER_REQUEST_STARTED",
                                                        identity: b,
                                                    }),
                                                    (D = !0)),
                                                U() && (a || O === N))
                                            ) {
                                                n && r.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                                                try {
                                                    if (Date.now() < T)
                                                        throw ((v = T), Error("Discover is rate limited"));
                                                    let a = new URLSearchParams();
                                                    for (let e of l.FM) a.append("supported_item_types", e);
                                                    for (let t of e?.picks ?? o.A.getPicks()) a.append("game_ids", t);
                                                    A && a.append("refresh", "true");
                                                    let s = Date.now();
                                                    ((g = s), (p = P = new AbortController()));
                                                    let d = P.signal,
                                                        c = await (0, _.D)(P, () =>
                                                            i.Bo.get({
                                                                url: h.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                                                query: a.toString(),
                                                                rejectWithError: !1,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                signal: d,
                                                                timeout: { deadline: 3e4 },
                                                            }),
                                                        );
                                                    if (!w()) return;
                                                    if (
                                                        ("broker_error" === c.body.error_code ||
                                                            "broker_timeout" === c.body.error_code ||
                                                            "persist_error" === c.body.error_code) &&
                                                        0 === c.body.items.length
                                                    )
                                                        throw Error("Discover feed failed");
                                                    (await r.h.dispatch({
                                                        type: "LOAD_ICYMI_DEHYDRATED",
                                                        items: c.body.items,
                                                        loadId: c.body.load_id,
                                                        startTime: s,
                                                        isReloading: n,
                                                        isInitialLoad: null != e || t,
                                                        discoverRequest: b,
                                                    }),
                                                        w() &&
                                                            (null == c.body.error_code ||
                                                                "empty_feed" === c.body.error_code) &&
                                                            C === e &&
                                                            (C = null));
                                                } finally {
                                                    (p === P && (p = null),
                                                        n &&
                                                            M() &&
                                                            r.h.dispatch({
                                                                type: "ICYMI_SET_REFRESHING",
                                                                refreshing: !1,
                                                            }));
                                                }
                                            }
                                        })();
                                    } catch (e) {
                                        if (D && w()) {
                                            if (
                                                null != e &&
                                                "object" == typeof e &&
                                                "status" in e &&
                                                429 === e.status
                                            ) {
                                                let t = e.retryAfter ?? e.body?.retry_after,
                                                    n =
                                                        "number" == typeof t && Number.isFinite(t) && t >= 0
                                                            ? Math.max(1, t)
                                                            : 5;
                                                v = T = Math.max(T, Date.now() + 1e3 * n);
                                            }
                                            try {
                                                await r.h.dispatch({
                                                    type: "DISCOVER_REQUEST_FAILED",
                                                    identity: b,
                                                    retryAfterAt: v,
                                                });
                                            } catch (e) {
                                                u.A.captureException(e);
                                            }
                                        }
                                    } finally {
                                        (m--, y());
                                    }
                                })();
                                return ((I = x), y(), x);
                            })(e);
                        }
                        if (!e.isDiscoverPickerCommit) {
                            n && r.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                            try {
                                let e = Date.now(),
                                    s = await i.Bo.get({
                                        url: h.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                        query: { refresh: a },
                                        rejectWithError: !1,
                                    });
                                await r.h.dispatch({
                                    type: "LOAD_ICYMI_DEHYDRATED",
                                    items: s.body.items,
                                    loadId: s.body.load_id,
                                    startTime: e,
                                    isReloading: n,
                                    isInitialLoad: t,
                                });
                            } catch (e) {
                                u.A.captureException(e);
                            }
                        }
                    }
                },
                async gravityJoinGuild(e, t) {
                    if ((0, A.Lg)("gravityJoinGuild") && 0 !== e.length)
                        try {
                            return (
                                await i.Bo.post({
                                    url: h.Rsh.GRAVITY_JOIN_GUILD,
                                    body: { guild_ids: e, location: t },
                                    rejectWithError: !1,
                                }),
                                !0
                            );
                        } catch (e) {
                            return (u.A.captureException(e), !1);
                        }
                },
                async fetchForNotification(e, t) {
                    if ((0, A.Lg)("fetchInitial"))
                        try {
                            let n = await i.Bo.post({
                                url: h.Rsh.GRAVITY_ITEMS_HYDRATE,
                                body: { message_items: [{ channel_id: e, message_id: t }], activity_items: [] },
                                rejectWithError: !1,
                            });
                            if (0 === n.body.message_items.length) return;
                            r.h.dispatch({
                                type: "LOAD_ICYMI_FROM_NOTIFICATION",
                                messageItem: n.body.message_items[0],
                            });
                        } catch (e) {
                            u.A.captureException(e);
                        }
                },
                fetchForStatusNotification(e) {
                    (0, A.Lg)("fetchInitialStatus") &&
                        r.h.dispatch({ type: "LOAD_ICYMI_FROM_NOTIFICATION", customStatusItem: e });
                },
                async fetchHydrated(e, t, n) {
                    if (!(0, A.Lg)("fetchHydrated")) return;
                    let { messageItems: a, activityItems: s } = n;
                    if (0 === a.length && 0 === s.length)
                        return void r.h.dispatch({
                            type: "LOAD_ICYMI_HYDRATED",
                            requestMessageItems: [],
                            requestActivityItems: [],
                            messageItems: [],
                            activityItems: [],
                            startingIndex: e,
                            endingIndex: t,
                        });
                    try {
                        let n = await i.Bo.post({
                            url: h.Rsh.GRAVITY_ITEMS_HYDRATE,
                            body: { message_items: a, activity_items: s },
                            rejectWithError: !1,
                        });
                        r.h.dispatch({
                            type: "LOAD_ICYMI_HYDRATED",
                            requestMessageItems: a,
                            requestActivityItems: s,
                            messageItems: n.body.message_items,
                            activityItems: n.body.activity_items,
                            startingIndex: e,
                            endingIndex: t,
                        });
                    } catch (i) {
                        u.A.captureException(i);
                        let n = (0, f.V)(e, t);
                        r.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_FAILED", hydrationId: n });
                    }
                },
                async getGuildChannelScores() {
                    if ((0, A.Lg)("guildChannelScores"))
                        try {
                            let e = await i.Bo.get({ url: h.Rsh.GRAVITY_CUSTOM_SCORES, rejectWithError: !1 });
                            r.h.dispatch({ type: "LOAD_ICYMI_CUSTOM_SCORES", scores: e.body });
                        } catch (e) {
                            u.A.captureException(e);
                        }
                },
                async getRecommendedGuilds() {
                    if ((0, A.Lg)("recommendedGuilds"))
                        try {
                            let e = await i.Bo.get({ url: h.Rsh.GRAVITY_RECOMMENDED_GUILDS, rejectWithError: !1 });
                            r.h.dispatch({ type: "LOAD_ICYMI_RECOMMENDED_GUILDS", guilds: e.body.guilds });
                        } catch (e) {
                            u.A.captureException(e);
                        }
                },
                async getMediaForCurrentStatus() {
                    if (!(0, A.Lg)("mediaForCurrentStatus")) return;
                    let e = a.G2.getSetting();
                    if (null != e && null != e.createdAtMs)
                        try {
                            let t = await i.Bo.get({ url: h.Rsh.GRAVITY_ATTACHMENTS, rejectWithError: !1 });
                            r.h.dispatch({
                                type: "LOAD_ICYMI_CURRENT_STATUS_MEDIA",
                                attachments: t.body.attachments,
                                createdAtMs: Number(e.createdAtMs),
                            });
                        } catch (e) {
                            u.A.captureException(e);
                        }
                },
                reloadICYMITab() {
                    r.h.dispatch({ type: "RELOAD_ICYMI" });
                },
                loadHydratedAttempt(e) {
                    r.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_ATTEMPT", hydrationId: e });
                },
                openICYMITab() {
                    r.h.dispatch({ type: "ICYMI_TAB_OPENED" });
                },
                closeICYMITab() {
                    r.h.dispatch({ type: "ICYMI_TAB_CLOSED" });
                },
                startItemsDwell(e) {
                    r.h.dispatch({ type: "ICYMI_ITEMS_DWELL_START", items: e });
                },
                triggerItemsLongImpression(e) {
                    r.h.dispatch({ type: "ICYMI_ITEMS_LONG_IMPRESSION", items: e });
                },
                ackGravityItems: (e, t) => r.h.dispatch({ type: "ICYMI_ACK_ITEMS", items: e, override: t }),
                gravityScrollEvent: (e) => r.h.dispatch({ type: "ICYMI_SCROLL_EVENT", timestamp: e }),
                setFilters: (e) => r.h.dispatch({ type: "SET_ICYMI_FILTERS", filters: e }),
                giveFeedback: () => r.h.dispatch({ type: "ICYMI_FEEDBACK_GIVEN" }),
                addedRecommendedGuild: () => r.h.dispatch({ type: "ICYMI_JOINED_RECOMMENDED_GUILD" }),
                setVideosMuted(e) {
                    r.h.dispatch({ type: "ICYMI_SET_VIDEOS_MUTED", muted: e });
                },
                setTabFocused(e) {
                    r.h.dispatch({ type: "ICYMI_SET_FOCUSED_TAB", focused: e });
                },
                setCardHeight(e, t) {
                    r.h.dispatch({ type: "ICYMI_SET_CARD_HEIGHT", itemId: e, height: t });
                },
                takeSurvey() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
                    r.h.dispatch({ type: "ICYMI_TAKE_SURVEY", takenAt: e });
                },
                itemInteracted(e, t, n) {
                    r.h.dispatch({ type: "ICYMI_ITEM_INTERACTED", itemId: e, itemType: t, actionType: n });
                },
                feedItemActioned(e) {
                    r.h.dispatch({ type: "ICYMI_FEED_ITEM_ACTIONED", ...e });
                },
                feedFilterActioned(e) {
                    r.h.dispatch({ type: "ICYMI_FEED_FILTER_ACTIONED", ...e });
                },
                feedPageActioned(e) {
                    r.h.dispatch({ type: "ICYMI_FEED_PAGE_ACTIONED", ...e });
                },
            },
        },
    ));
