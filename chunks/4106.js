(n(323874), n(14289), n(35956));
var i = n(158390),
    r = n(620632),
    a = n(73153),
    s = n(253932),
    l = n(841643),
    o = n(202512),
    d = n(113384),
    c = n(46653),
    u = n(287809),
    _ = n(856383),
    E = n(417692),
    A = n(983253),
    f = n(335934),
    h = n(522606),
    I = n(652215);
let p = Promise.resolve(),
    m = null,
    g = 0,
    T = 0,
    S = 0,
    N = 0,
    C = new i.A(1e3, 6e4),
    O = new Set(),
    R = {},
    L = null,
    y = c.default.isAuthenticated() ? (c.default.getId() ?? null) : null,
    b = null != y ? (c.default.getAuthSessionIdHash() ?? null) : null,
    D = {};
function v() {
    for (let e of O) e();
}
function P() {
    ((L = null), (R = {}), (T = 0), (S = 0), (N = 0), C.succeed(), m?.abort(), (D = {}), A.C2.resetSession());
}
function M(e) {
    y !== e && (P(), (y = e), (b = null));
}
function U(e) {
    null != e && (null != b && b !== e && P(), (b = e));
}
function w() {
    (P(), (y = null), (b = null));
}
(a.h.subscribe("LOGOUT", w),
    a.h.subscribe("LOGIN_SUCCESS", w),
    a.h.subscribe("LOGIN_RESET", (e) => {
        let { isMultiAccount: t } = e;
        t || w();
    }),
    a.h.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", w),
    a.h.subscribe("CLOSE_SUSPENDED_USER", w),
    a.h.subscribe("CONNECTION_CLOSED", (e) => {
        let { code: t } = e;
        4004 === t && w();
    }),
    a.h.subscribe("CONNECTION_OPEN", (e) => {
        let { user: t, authSessionIdHash: n } = e;
        (M(t.id), U(n));
    }),
    a.h.subscribe("AUTH_SESSION_CHANGE", (e) => {
        let { authSessionIdHash: t } = e;
        U(t);
    }),
    n.d(
        t,
        {},
        {
            A: {
                async fetchPopularGuildsFromCategories(e, t) {
                    try {
                        let { guilds: n } = (
                            await r.Bo.post({
                                url: I.Rsh.GRAVITY_TOPIC_GUILDS,
                                body: { category_ids: e, offset: t },
                                rejectWithError: !1,
                            })
                        ).body;
                        return (
                            a.h.dispatch({ type: "LOAD_ICYMI_POPULAR_GUILDS", categoryIds: e, guilds: n, offset: t }),
                            !0
                        );
                    } catch (e) {
                        _.A.captureException(e);
                    }
                    return !1;
                },
                subscribeDiscoverRequests: (e) => (
                    O.add(e),
                    () => {
                        O.delete(e);
                    }
                ),
                hasDiscoverRequestInFlight: () => g > 0,
                canAutoRetryDiscover: () => Date.now() >= N,
                async fetchDehydrated() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { isInitialLoad: t, isReloading: n, forceRefresh: i } = e;
                    if (
                        (M(u.default.getCurrentUser()?.id ?? null),
                        U(c.default.getAuthSessionIdHash()),
                        e.isDiscoverPickerCommit &&
                            null != y &&
                            (m?.abort(),
                            (R = {}),
                            (L = { picks: d.A.getPicks() }),
                            A.C2.observeGate((0, l.SL)("fetchDehydrated")),
                            A.C2.commitPicker(),
                            !(async function (e, t) {
                                try {
                                    await a.h.dispatch({
                                        type: "DISCOVER_PICKER_COMMIT",
                                        identity: e,
                                        clearSnapshot: t,
                                    });
                                } catch (e) {
                                    _.A.captureException(e);
                                }
                            })(
                                A.C2.capture(y, c.default.getAuthSessionIdHash() ?? null),
                                e.clearDiscoverSnapshot ?? !1,
                            )),
                        (0, f.Lg)("fetchDehydrated"))
                    ) {
                        if ((0, l.SL)("fetchDehydrated")) {
                            if (e.isDiscoverBackground && (g > 0 || Math.max(0, T + 6e4 - Date.now()) > 0)) return;
                            return (function (e) {
                                let {
                                        isInitialLoad: t,
                                        isReloading: n,
                                        isDiscoverPickerCommit: i,
                                        forceRefresh: s,
                                        isDiscoverPullRefresh: f,
                                    } = e,
                                    h = u.default.getCurrentUser()?.id,
                                    O = i ? L : null,
                                    y = R,
                                    b = D;
                                A.C2.observeGate((0, l.SL)("fetchDehydrated"));
                                let P = A.C2.capture(h ?? null, c.default.getAuthSessionIdHash() ?? null),
                                    M = !1,
                                    U = null,
                                    w = null;
                                function G() {
                                    return (
                                        b === D &&
                                        null != h &&
                                        c.default.isAuthenticated() &&
                                        c.default.getId() === h &&
                                        u.default.getCurrentUser()?.id === h &&
                                        (c.default.getAuthSessionIdHash() ?? null) === P.authSessionIdHash
                                    );
                                }
                                function x() {
                                    return G() && A.C2.canRun(P, (0, l.SL)("fetchDehydrated"));
                                }
                                function k() {
                                    return x() && y === R && A.C2.matches(P);
                                }
                                let F = p;
                                g++;
                                let B = (async function () {
                                    try {
                                        await (async function () {
                                            if ((await F, !x() || (!i && y !== R) || (f && d.A.isPickerOpen()))) return;
                                            let e = O ?? L;
                                            if (
                                                (k() &&
                                                    (await a.h.dispatch({
                                                        type: "DISCOVER_REQUEST_STARTED",
                                                        identity: P,
                                                    }),
                                                    (M = !0)),
                                                x() && (i || y === R))
                                            ) {
                                                n && a.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                                                try {
                                                    if (Date.now() < S)
                                                        throw ((U = S), Error("Discover is rate limited"));
                                                    let i = new URLSearchParams();
                                                    for (let e of o.FM) i.append("supported_item_types", e);
                                                    for (let t of e?.picks ?? d.A.getPicks()) i.append("game_ids", t);
                                                    s && i.append("refresh", "true");
                                                    let l = Date.now();
                                                    ((T = l), (m = w = new AbortController()));
                                                    let c = w.signal,
                                                        u = await (0, E.D)(w, () =>
                                                            r.Bo.get({
                                                                url: I.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                                                query: i.toString(),
                                                                rejectWithError: !1,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                signal: c,
                                                                timeout: { deadline: 3e4 },
                                                            }),
                                                        );
                                                    if (!k()) return;
                                                    if (
                                                        ("broker_error" === u.body.error_code ||
                                                            "broker_timeout" === u.body.error_code ||
                                                            "persist_error" === u.body.error_code) &&
                                                        0 === u.body.items.length
                                                    )
                                                        throw Error("Discover feed failed");
                                                    (await a.h.dispatch({
                                                        type: "LOAD_ICYMI_DEHYDRATED",
                                                        items: u.body.items,
                                                        loadId: u.body.load_id,
                                                        startTime: l,
                                                        isReloading: n,
                                                        isInitialLoad: null != e || t,
                                                        discoverRequest: P,
                                                    }),
                                                        k() && (C.succeed(), (N = 0)),
                                                        k() &&
                                                            (null == u.body.error_code ||
                                                                "empty_feed" === u.body.error_code ||
                                                                ("persist_error" === u.body.error_code &&
                                                                    u.body.items.length > 0)) &&
                                                            L === e &&
                                                            (L = null));
                                                } finally {
                                                    (m === w && (m = null),
                                                        n &&
                                                            G() &&
                                                            a.h.dispatch({
                                                                type: "ICYMI_SET_REFRESHING",
                                                                refreshing: !1,
                                                            }));
                                                }
                                            }
                                        })();
                                    } catch (e) {
                                        if (M && k()) {
                                            if (null == U) {
                                                let e = C.fail();
                                                N = Date.now() + e + (e === C.max ? Math.random() * e : 0);
                                            }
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
                                                U = S = Math.max(S, Date.now() + 1e3 * n);
                                            }
                                            try {
                                                await a.h.dispatch({
                                                    type: "DISCOVER_REQUEST_FAILED",
                                                    identity: P,
                                                    retryAfterAt: U,
                                                });
                                            } catch (e) {
                                                _.A.captureException(e);
                                            }
                                        }
                                    } finally {
                                        (g--, v());
                                    }
                                })();
                                return ((p = B), v(), B);
                            })(e);
                        }
                        if (!e.isDiscoverPickerCommit) {
                            n && a.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                            try {
                                let e = Date.now(),
                                    s = await r.Bo.get({
                                        url: I.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                        query: { refresh: i },
                                        rejectWithError: !1,
                                    });
                                await a.h.dispatch({
                                    type: "LOAD_ICYMI_DEHYDRATED",
                                    items: s.body.items,
                                    loadId: s.body.load_id,
                                    startTime: e,
                                    isReloading: n,
                                    isInitialLoad: t,
                                });
                            } catch (e) {
                                _.A.captureException(e);
                            }
                        }
                    }
                },
                async gravityJoinGuild(e, t) {
                    if ((0, f.Lg)("gravityJoinGuild") && 0 !== e.length)
                        try {
                            return (
                                await r.Bo.post({
                                    url: I.Rsh.GRAVITY_JOIN_GUILD,
                                    body: { guild_ids: e, location: t },
                                    rejectWithError: !1,
                                }),
                                !0
                            );
                        } catch (e) {
                            return (_.A.captureException(e), !1);
                        }
                },
                async fetchForNotification(e, t) {
                    if ((0, f.Lg)("fetchInitial"))
                        try {
                            let n = await r.Bo.post({
                                url: I.Rsh.GRAVITY_ITEMS_HYDRATE,
                                body: { message_items: [{ channel_id: e, message_id: t }], activity_items: [] },
                                rejectWithError: !1,
                            });
                            if (0 === n.body.message_items.length) return;
                            a.h.dispatch({
                                type: "LOAD_ICYMI_FROM_NOTIFICATION",
                                messageItem: n.body.message_items[0],
                            });
                        } catch (e) {
                            _.A.captureException(e);
                        }
                },
                fetchForStatusNotification(e) {
                    (0, f.Lg)("fetchInitialStatus") &&
                        a.h.dispatch({ type: "LOAD_ICYMI_FROM_NOTIFICATION", customStatusItem: e });
                },
                async fetchHydrated(e, t, n) {
                    if (!(0, f.Lg)("fetchHydrated")) return;
                    let { messageItems: i, activityItems: s } = n;
                    if (0 === i.length && 0 === s.length)
                        return void a.h.dispatch({
                            type: "LOAD_ICYMI_HYDRATED",
                            requestMessageItems: [],
                            requestActivityItems: [],
                            messageItems: [],
                            activityItems: [],
                            startingIndex: e,
                            endingIndex: t,
                        });
                    try {
                        let n = await r.Bo.post({
                            url: I.Rsh.GRAVITY_ITEMS_HYDRATE,
                            body: { message_items: i, activity_items: s },
                            rejectWithError: !1,
                        });
                        a.h.dispatch({
                            type: "LOAD_ICYMI_HYDRATED",
                            requestMessageItems: i,
                            requestActivityItems: s,
                            messageItems: n.body.message_items,
                            activityItems: n.body.activity_items,
                            startingIndex: e,
                            endingIndex: t,
                        });
                    } catch (i) {
                        _.A.captureException(i);
                        let n = (0, h.V)(e, t);
                        a.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_FAILED", hydrationId: n });
                    }
                },
                async getGuildChannelScores() {
                    if ((0, f.Lg)("guildChannelScores"))
                        try {
                            let e = await r.Bo.get({ url: I.Rsh.GRAVITY_CUSTOM_SCORES, rejectWithError: !1 });
                            a.h.dispatch({ type: "LOAD_ICYMI_CUSTOM_SCORES", scores: e.body });
                        } catch (e) {
                            _.A.captureException(e);
                        }
                },
                async getRecommendedGuilds() {
                    if ((0, f.Lg)("recommendedGuilds"))
                        try {
                            let e = await r.Bo.get({ url: I.Rsh.GRAVITY_RECOMMENDED_GUILDS, rejectWithError: !1 });
                            a.h.dispatch({ type: "LOAD_ICYMI_RECOMMENDED_GUILDS", guilds: e.body.guilds });
                        } catch (e) {
                            _.A.captureException(e);
                        }
                },
                async getMediaForCurrentStatus() {
                    if (!(0, f.Lg)("mediaForCurrentStatus")) return;
                    let e = s.G2.getSetting();
                    if (null != e && null != e.createdAtMs)
                        try {
                            let t = await r.Bo.get({ url: I.Rsh.GRAVITY_ATTACHMENTS, rejectWithError: !1 });
                            a.h.dispatch({
                                type: "LOAD_ICYMI_CURRENT_STATUS_MEDIA",
                                attachments: t.body.attachments,
                                createdAtMs: Number(e.createdAtMs),
                            });
                        } catch (e) {
                            _.A.captureException(e);
                        }
                },
                reloadICYMITab() {
                    a.h.dispatch({ type: "RELOAD_ICYMI" });
                },
                loadHydratedAttempt(e) {
                    a.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_ATTEMPT", hydrationId: e });
                },
                openICYMITab() {
                    a.h.dispatch({ type: "ICYMI_TAB_OPENED" });
                },
                closeICYMITab() {
                    a.h.dispatch({ type: "ICYMI_TAB_CLOSED" });
                },
                startItemsDwell(e) {
                    a.h.dispatch({ type: "ICYMI_ITEMS_DWELL_START", items: e });
                },
                triggerItemsLongImpression(e) {
                    a.h.dispatch({ type: "ICYMI_ITEMS_LONG_IMPRESSION", items: e });
                },
                ackGravityItems: (e, t) => a.h.dispatch({ type: "ICYMI_ACK_ITEMS", items: e, override: t }),
                gravityScrollEvent: (e) => a.h.dispatch({ type: "ICYMI_SCROLL_EVENT", timestamp: e }),
                setFilters: (e) => a.h.dispatch({ type: "SET_ICYMI_FILTERS", filters: e }),
                giveFeedback: () => a.h.dispatch({ type: "ICYMI_FEEDBACK_GIVEN" }),
                addedRecommendedGuild: () => a.h.dispatch({ type: "ICYMI_JOINED_RECOMMENDED_GUILD" }),
                setVideosMuted(e) {
                    a.h.dispatch({ type: "ICYMI_SET_VIDEOS_MUTED", muted: e });
                },
                setTabFocused(e) {
                    a.h.dispatch({ type: "ICYMI_SET_FOCUSED_TAB", focused: e });
                },
                setCardHeight(e, t) {
                    a.h.dispatch({ type: "ICYMI_SET_CARD_HEIGHT", itemId: e, height: t });
                },
                takeSurvey() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
                    a.h.dispatch({ type: "ICYMI_TAKE_SURVEY", takenAt: e });
                },
                itemInteracted(e, t, n) {
                    a.h.dispatch({ type: "ICYMI_ITEM_INTERACTED", itemId: e, itemType: t, actionType: n });
                },
                feedItemActioned(e) {
                    a.h.dispatch({ type: "ICYMI_FEED_ITEM_ACTIONED", ...e });
                },
                feedFilterActioned(e) {
                    a.h.dispatch({ type: "ICYMI_FEED_FILTER_ACTIONED", ...e });
                },
                feedPageActioned(e) {
                    a.h.dispatch({ type: "ICYMI_FEED_PAGE_ACTIONED", ...e });
                },
            },
        },
    ));
