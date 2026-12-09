(n(323874), n(14289), n(35956));
var i = n(158390),
    r = n(731738),
    a = n(620632),
    s = n(73153),
    l = n(913379),
    o = n(253932),
    d = n(841643),
    c = n(202512),
    u = n(113384),
    _ = n(46653),
    E = n(287809),
    A = n(856383),
    f = n(434561),
    h = n(417692),
    I = n(983253),
    p = n(335934),
    m = n(522606),
    g = n(652215);
let T = Promise.resolve(),
    S = null,
    N = 0,
    C = 0,
    O = 0,
    R = 0,
    y = 0,
    L = 0,
    b = 0,
    D = new i.A(1e3, 6e4),
    v = new Set(),
    P = {},
    M = null,
    U = _.default.isAuthenticated() ? (_.default.getId() ?? null) : null,
    w = null != U ? (_.default.getAuthSessionIdHash() ?? null) : null,
    G = {};
function x() {
    for (let e of v) e();
}
function k() {
    ((M = null),
        (P = {}),
        (C = 0),
        (O = 0),
        (R = 0),
        (y = 0),
        (L = 0),
        (b = 0),
        D.succeed(),
        S?.abort(),
        (G = {}),
        I.C2.resetSession());
}
function F(e) {
    U !== e && (k(), (U = e), (w = null));
}
function B(e) {
    null != e && (null != w && w !== e && k(), (w = e));
}
function V() {
    (k(), (U = null), (w = null));
}
(s.h.subscribe("LOGOUT", V),
    s.h.subscribe("LOGIN_SUCCESS", V),
    s.h.subscribe("LOGIN_RESET", (e) => {
        let { isMultiAccount: t } = e;
        t || V();
    }),
    s.h.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", V),
    s.h.subscribe("CLOSE_SUSPENDED_USER", V),
    s.h.subscribe("CONNECTION_CLOSED", (e) => {
        let { code: t } = e;
        4004 === t && V();
    }),
    s.h.subscribe("CONNECTION_OPEN", (e) => {
        let { user: t, authSessionIdHash: n } = e;
        (F(t.id), B(n));
    }),
    s.h.subscribe("AUTH_SESSION_CHANGE", (e) => {
        let { authSessionIdHash: t } = e;
        B(t);
    }),
    n.d(
        t,
        {},
        {
            A: {
                async fetchPopularGuildsFromCategories(e, t) {
                    try {
                        let { guilds: n } = (
                            await a.Bo.post({
                                url: g.Rsh.GRAVITY_TOPIC_GUILDS,
                                body: { category_ids: e, offset: t },
                                rejectWithError: !1,
                            })
                        ).body;
                        return (
                            s.h.dispatch({ type: "LOAD_ICYMI_POPULAR_GUILDS", categoryIds: e, guilds: n, offset: t }),
                            !0
                        );
                    } catch (e) {
                        A.A.captureException(e);
                    }
                    return !1;
                },
                subscribeDiscoverRequests: (e) => (
                    v.add(e),
                    () => {
                        v.delete(e);
                    }
                ),
                hasDiscoverRequestInFlight: () => N > 0,
                canAutoRetryDiscover: () => Date.now() >= b,
                recordDiscoverJoin() {
                    R++;
                },
                hasDiscoverJoinSinceLoad: () => R !== y,
                shouldSkipDiscoverPullRefresh: () => O > 0 && R === y && Date.now() - O < 6e4,
                async fetchDehydrated() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { isInitialLoad: t, isReloading: n, forceRefresh: i } = e;
                    if (
                        (F(E.default.getCurrentUser()?.id ?? null),
                        B(_.default.getAuthSessionIdHash()),
                        e.isDiscoverPickerCommit &&
                            null != U &&
                            (S?.abort(),
                            (P = {}),
                            (M = { picks: u.A.getPicks() }),
                            I.C2.observeGate((0, d.SL)("fetchDehydrated")),
                            I.C2.commitPicker(),
                            !(async function (e, t) {
                                try {
                                    await s.h.dispatch({
                                        type: "DISCOVER_PICKER_COMMIT",
                                        identity: e,
                                        clearSnapshot: t,
                                    });
                                } catch (e) {
                                    A.A.captureException(e);
                                }
                            })(
                                I.C2.capture(U, _.default.getAuthSessionIdHash() ?? null),
                                e.clearDiscoverSnapshot ?? !1,
                            )),
                        (0, p.Lg)("fetchDehydrated"))
                    ) {
                        if ((0, d.SL)("fetchDehydrated")) {
                            if (e.isDiscoverBackground && (N > 0 || Math.max(0, C + 6e4 - Date.now()) > 0)) return;
                            return (function (e) {
                                let t,
                                    {
                                        isInitialLoad: n,
                                        isReloading: i,
                                        isDiscoverPickerCommit: o,
                                        forceRefresh: p,
                                        isDiscoverPullRefresh: m,
                                    } = e,
                                    v = E.default.getCurrentUser()?.id,
                                    U = o ? M : null,
                                    w = P,
                                    k = G;
                                I.C2.observeGate((0, d.SL)("fetchDehydrated"));
                                let F = I.C2.capture(v ?? null, _.default.getAuthSessionIdHash() ?? null),
                                    B = !1,
                                    V = null,
                                    H = null,
                                    j = null;
                                function W() {
                                    return (
                                        k === G &&
                                        null != v &&
                                        _.default.isAuthenticated() &&
                                        _.default.getId() === v &&
                                        E.default.getCurrentUser()?.id === v &&
                                        (_.default.getAuthSessionIdHash() ?? null) === F.authSessionIdHash
                                    );
                                }
                                function Y() {
                                    return W() && I.C2.canRun(F, (0, d.SL)("fetchDehydrated"));
                                }
                                function K() {
                                    return Y() && w === P && I.C2.matches(F);
                                }
                                let $ = T;
                                N++;
                                let z = (async function () {
                                    try {
                                        await (async function () {
                                            if ((await $, !Y() || (!o && w !== P) || (m && u.A.isPickerOpen()))) return;
                                            let e = U ?? M,
                                                r = R;
                                            if (
                                                (K() &&
                                                    (await s.h.dispatch({
                                                        type: "DISCOVER_REQUEST_STARTED",
                                                        identity: F,
                                                    }),
                                                    (B = !0)),
                                                Y() && (o || w === P))
                                            ) {
                                                i && s.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                                                try {
                                                    let l, o;
                                                    if (Date.now() < L)
                                                        throw (
                                                            (V = L),
                                                            (j = "rate_limited_local"),
                                                            (t = Error("Discover is rate limited"))
                                                        );
                                                    let d = new URLSearchParams();
                                                    for (let e of c.FM) d.append("supported_item_types", e);
                                                    for (let t of e?.picks ?? u.A.getPicks()) d.append("game_ids", t);
                                                    (p || (m && r !== y)) && d.append("refresh", "true");
                                                    let _ = Date.now();
                                                    ((C = _), (S = H = new AbortController()));
                                                    let E = H.signal,
                                                        A = !1;
                                                    try {
                                                        l = await (0, h.D)(H, () =>
                                                            a.Bo.get({
                                                                url: g.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                                                query: d.toString(),
                                                                rejectWithError: !1,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                onRequestCreated: () => {
                                                                    A = !0;
                                                                },
                                                                signal: E,
                                                                timeout: { deadline: 3e4 },
                                                            }),
                                                        );
                                                    } catch (e) {
                                                        throw (
                                                            (t = e),
                                                            (j = (0, f.C)(e, A)),
                                                            E.aborted && "deadline" !== j && (j = null),
                                                            e
                                                        );
                                                    }
                                                    if (!K()) return;
                                                    try {
                                                        o =
                                                            ("broker_error" === l.body.error_code ||
                                                                "broker_timeout" === l.body.error_code ||
                                                                "persist_error" === l.body.error_code) &&
                                                            0 === l.body.items.length;
                                                    } catch (e) {
                                                        throw ((t = e), (j = "parse"), e);
                                                    }
                                                    if (o) throw ((j = "empty"), (t = Error("Discover feed failed")));
                                                    (await s.h.dispatch({
                                                        type: "LOAD_ICYMI_DEHYDRATED",
                                                        items: l.body.items,
                                                        loadId: l.body.load_id,
                                                        startTime: _,
                                                        isReloading: i,
                                                        isInitialLoad: null != e || n,
                                                        discoverRequest: F,
                                                    }),
                                                        K() && (D.succeed(), (b = 0), (O = Date.now()), (y = r)),
                                                        K() &&
                                                            (null == l.body.error_code ||
                                                                "empty_feed" === l.body.error_code ||
                                                                ("persist_error" === l.body.error_code &&
                                                                    l.body.items.length > 0)) &&
                                                            M === e &&
                                                            (M = null));
                                                } finally {
                                                    (S === H && (S = null),
                                                        i &&
                                                            W() &&
                                                            s.h.dispatch({
                                                                type: "ICYMI_SET_REFRESHING",
                                                                refreshing: !1,
                                                            }));
                                                }
                                            }
                                        })();
                                    } catch (e) {
                                        if (B && K()) {
                                            if (null != j && e === t)
                                                try {
                                                    l.A.increment({
                                                        name: r.K.DISCOVER_FETCH_FAILED,
                                                        tags: [`reason:${j}`],
                                                    });
                                                } catch {}
                                            if (null == V) {
                                                let e = D.fail();
                                                b = Date.now() + e + (e === D.max ? Math.random() * e : 0);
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
                                                V = L = Math.max(L, Date.now() + 1e3 * n);
                                            }
                                            try {
                                                await s.h.dispatch({
                                                    type: "DISCOVER_REQUEST_FAILED",
                                                    identity: F,
                                                    retryAfterAt: V,
                                                });
                                            } catch (e) {
                                                A.A.captureException(e);
                                            }
                                        }
                                    } finally {
                                        (N--, x());
                                    }
                                })();
                                return ((T = z), x(), z);
                            })(e);
                        }
                        if (!e.isDiscoverPickerCommit) {
                            n && s.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                            try {
                                let e = Date.now(),
                                    r = await a.Bo.get({
                                        url: g.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                        query: { refresh: i },
                                        rejectWithError: !1,
                                    });
                                await s.h.dispatch({
                                    type: "LOAD_ICYMI_DEHYDRATED",
                                    items: r.body.items,
                                    loadId: r.body.load_id,
                                    startTime: e,
                                    isReloading: n,
                                    isInitialLoad: t,
                                });
                            } catch (e) {
                                A.A.captureException(e);
                            }
                        }
                    }
                },
                async gravityJoinGuild(e, t) {
                    if ((0, p.Lg)("gravityJoinGuild") && 0 !== e.length)
                        try {
                            return (
                                await a.Bo.post({
                                    url: g.Rsh.GRAVITY_JOIN_GUILD,
                                    body: { guild_ids: e, location: t },
                                    rejectWithError: !1,
                                }),
                                !0
                            );
                        } catch (e) {
                            return (A.A.captureException(e), !1);
                        }
                },
                async fetchForNotification(e, t) {
                    if ((0, p.Lg)("fetchInitial"))
                        try {
                            let n = await a.Bo.post({
                                url: g.Rsh.GRAVITY_ITEMS_HYDRATE,
                                body: { message_items: [{ channel_id: e, message_id: t }], activity_items: [] },
                                rejectWithError: !1,
                            });
                            if (0 === n.body.message_items.length) return;
                            s.h.dispatch({
                                type: "LOAD_ICYMI_FROM_NOTIFICATION",
                                messageItem: n.body.message_items[0],
                            });
                        } catch (e) {
                            A.A.captureException(e);
                        }
                },
                fetchForStatusNotification(e) {
                    (0, p.Lg)("fetchInitialStatus") &&
                        s.h.dispatch({ type: "LOAD_ICYMI_FROM_NOTIFICATION", customStatusItem: e });
                },
                async fetchHydrated(e, t, n) {
                    if (!(0, p.Lg)("fetchHydrated")) return;
                    let { messageItems: i, activityItems: r } = n;
                    if (0 === i.length && 0 === r.length)
                        return void s.h.dispatch({
                            type: "LOAD_ICYMI_HYDRATED",
                            requestMessageItems: [],
                            requestActivityItems: [],
                            messageItems: [],
                            activityItems: [],
                            startingIndex: e,
                            endingIndex: t,
                        });
                    try {
                        let n = await a.Bo.post({
                            url: g.Rsh.GRAVITY_ITEMS_HYDRATE,
                            body: { message_items: i, activity_items: r },
                            rejectWithError: !1,
                        });
                        s.h.dispatch({
                            type: "LOAD_ICYMI_HYDRATED",
                            requestMessageItems: i,
                            requestActivityItems: r,
                            messageItems: n.body.message_items,
                            activityItems: n.body.activity_items,
                            startingIndex: e,
                            endingIndex: t,
                        });
                    } catch (i) {
                        A.A.captureException(i);
                        let n = (0, m.V)(e, t);
                        s.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_FAILED", hydrationId: n });
                    }
                },
                async getGuildChannelScores() {
                    if ((0, p.Lg)("guildChannelScores"))
                        try {
                            let e = await a.Bo.get({ url: g.Rsh.GRAVITY_CUSTOM_SCORES, rejectWithError: !1 });
                            s.h.dispatch({ type: "LOAD_ICYMI_CUSTOM_SCORES", scores: e.body });
                        } catch (e) {
                            A.A.captureException(e);
                        }
                },
                async getRecommendedGuilds() {
                    if ((0, p.Lg)("recommendedGuilds"))
                        try {
                            let e = await a.Bo.get({ url: g.Rsh.GRAVITY_RECOMMENDED_GUILDS, rejectWithError: !1 });
                            s.h.dispatch({ type: "LOAD_ICYMI_RECOMMENDED_GUILDS", guilds: e.body.guilds });
                        } catch (e) {
                            A.A.captureException(e);
                        }
                },
                async getMediaForCurrentStatus() {
                    if (!(0, p.Lg)("mediaForCurrentStatus")) return;
                    let e = o.G2.getSetting();
                    if (null != e && null != e.createdAtMs)
                        try {
                            let t = await a.Bo.get({ url: g.Rsh.GRAVITY_ATTACHMENTS, rejectWithError: !1 });
                            s.h.dispatch({
                                type: "LOAD_ICYMI_CURRENT_STATUS_MEDIA",
                                attachments: t.body.attachments,
                                createdAtMs: Number(e.createdAtMs),
                            });
                        } catch (e) {
                            A.A.captureException(e);
                        }
                },
                reloadICYMITab() {
                    s.h.dispatch({ type: "RELOAD_ICYMI" });
                },
                loadHydratedAttempt(e) {
                    s.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_ATTEMPT", hydrationId: e });
                },
                openICYMITab() {
                    s.h.dispatch({ type: "ICYMI_TAB_OPENED" });
                },
                closeICYMITab() {
                    s.h.dispatch({ type: "ICYMI_TAB_CLOSED" });
                },
                startItemsDwell(e) {
                    s.h.dispatch({ type: "ICYMI_ITEMS_DWELL_START", items: e });
                },
                triggerItemsLongImpression(e) {
                    s.h.dispatch({ type: "ICYMI_ITEMS_LONG_IMPRESSION", items: e });
                },
                ackGravityItems: (e, t) => s.h.dispatch({ type: "ICYMI_ACK_ITEMS", items: e, override: t }),
                gravityScrollEvent: (e) => s.h.dispatch({ type: "ICYMI_SCROLL_EVENT", timestamp: e }),
                setFilters: (e) => s.h.dispatch({ type: "SET_ICYMI_FILTERS", filters: e }),
                giveFeedback: () => s.h.dispatch({ type: "ICYMI_FEEDBACK_GIVEN" }),
                addedRecommendedGuild: () => s.h.dispatch({ type: "ICYMI_JOINED_RECOMMENDED_GUILD" }),
                setVideosMuted(e) {
                    s.h.dispatch({ type: "ICYMI_SET_VIDEOS_MUTED", muted: e });
                },
                setTabFocused(e) {
                    s.h.dispatch({ type: "ICYMI_SET_FOCUSED_TAB", focused: e });
                },
                setCardHeight(e, t) {
                    s.h.dispatch({ type: "ICYMI_SET_CARD_HEIGHT", itemId: e, height: t });
                },
                takeSurvey() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
                    s.h.dispatch({ type: "ICYMI_TAKE_SURVEY", takenAt: e });
                },
                itemInteracted(e, t, n) {
                    s.h.dispatch({ type: "ICYMI_ITEM_INTERACTED", itemId: e, itemType: t, actionType: n });
                },
                feedItemActioned(e) {
                    s.h.dispatch({ type: "ICYMI_FEED_ITEM_ACTIONED", ...e });
                },
                feedFilterActioned(e) {
                    s.h.dispatch({ type: "ICYMI_FEED_FILTER_ACTIONED", ...e });
                },
                feedPageActioned(e) {
                    s.h.dispatch({ type: "ICYMI_FEED_PAGE_ACTIONED", ...e });
                },
            },
        },
    ));
