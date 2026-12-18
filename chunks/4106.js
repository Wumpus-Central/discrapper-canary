(n(323874), n(14289), n(35956));
var i = n(158390),
    r = n(620632),
    a = n(73153),
    s = n(253932),
    l = n(841643),
    o = n(202512),
    d = n(238002),
    u = n(562815),
    c = n(113384),
    _ = n(46653),
    E = n(287809),
    f = n(856383),
    A = n(434561),
    h = n(408348),
    I = n(417692),
    p = n(983253),
    m = n(335934),
    g = n(522606),
    T = n(652215);
let S = Promise.resolve(),
    N = null,
    C = 0,
    O = 0,
    R = 0,
    y = 0,
    L = 0,
    b = 0,
    D = 0,
    v = new i.A(1e3, 6e4),
    P = new Set(),
    M = {},
    U = null,
    w = _.default.isAuthenticated() ? (_.default.getId() ?? null) : null,
    G = null != w ? (_.default.getAuthSessionIdHash() ?? null) : null,
    x = {};
function k() {
    for (let e of P) e();
}
function F() {
    ((U = null),
        (M = {}),
        (O = 0),
        (R = 0),
        (y = 0),
        (L = 0),
        (b = 0),
        (D = 0),
        v.succeed(),
        N?.abort(),
        (x = {}),
        p.C2.resetSession());
}
function B(e) {
    w !== e && (F(), (w = e), (G = null));
}
function V(e) {
    null != e && (null != G && G !== e && F(), (G = e));
}
function H() {
    (F(), (w = null), (G = null));
}
(a.h.subscribe("LOGOUT", H),
    a.h.subscribe("LOGIN_SUCCESS", H),
    a.h.subscribe("LOGIN_RESET", (e) => {
        let { isMultiAccount: t } = e;
        t || H();
    }),
    a.h.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", H),
    a.h.subscribe("CLOSE_SUSPENDED_USER", H),
    a.h.subscribe("CONNECTION_CLOSED", (e) => {
        let { code: t } = e;
        4004 === t && H();
    }),
    a.h.subscribe("CONNECTION_OPEN", (e) => {
        let { user: t, authSessionIdHash: n } = e;
        (B(t.id), V(n));
    }),
    a.h.subscribe("AUTH_SESSION_CHANGE", (e) => {
        let { authSessionIdHash: t } = e;
        V(t);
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
                                url: T.Rsh.GRAVITY_TOPIC_GUILDS,
                                body: { category_ids: e, offset: t },
                                rejectWithError: !1,
                            })
                        ).body;
                        return (
                            a.h.dispatch({ type: "LOAD_ICYMI_POPULAR_GUILDS", categoryIds: e, guilds: n, offset: t }),
                            !0
                        );
                    } catch (e) {
                        f.A.captureException(e);
                    }
                    return !1;
                },
                subscribeDiscoverRequests: (e) => (
                    P.add(e),
                    () => {
                        P.delete(e);
                    }
                ),
                hasDiscoverRequestInFlight: () => C > 0,
                canAutoRetryDiscover: () => Date.now() >= D,
                recordDiscoverJoin() {
                    y++;
                },
                hasDiscoverJoinSinceLoad: () => y !== L,
                shouldSkipDiscoverPullRefresh: () => R > 0 && y === L && Date.now() - R < 6e4,
                async fetchDehydrated() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { isInitialLoad: t, isReloading: n, forceRefresh: i } = e;
                    if (
                        (B(E.default.getCurrentUser()?.id ?? null),
                        V(_.default.getAuthSessionIdHash()),
                        e.isDiscoverPickerCommit &&
                            null != w &&
                            (N?.abort(),
                            (M = {}),
                            (U = { picks: c.A.getPicks() }),
                            p.C2.observeGate((0, l.SL)("fetchDehydrated")),
                            p.C2.commitPicker(),
                            !(async function (e, t) {
                                try {
                                    await a.h.dispatch({
                                        type: "DISCOVER_PICKER_COMMIT",
                                        identity: e,
                                        clearSnapshot: t,
                                    });
                                } catch (e) {
                                    f.A.captureException(e);
                                }
                            })(
                                p.C2.capture(w, _.default.getAuthSessionIdHash() ?? null),
                                e.clearDiscoverSnapshot ?? !1,
                            )),
                        (0, m.Lg)("fetchDehydrated"))
                    ) {
                        if ((0, l.SL)("fetchDehydrated")) {
                            if (e.isDiscoverBackground && (C > 0 || Math.max(0, O + 6e4 - Date.now()) > 0)) return;
                            return (function (e) {
                                let t,
                                    {
                                        isInitialLoad: n,
                                        isReloading: i,
                                        isDiscoverPickerCommit: s,
                                        forceRefresh: m,
                                        isDiscoverPullRefresh: g,
                                    } = e,
                                    P = E.default.getCurrentUser()?.id,
                                    w = s ? U : null,
                                    G = M,
                                    F = x;
                                p.C2.observeGate((0, l.SL)("fetchDehydrated"));
                                let B = p.C2.capture(P ?? null, _.default.getAuthSessionIdHash() ?? null),
                                    V = !1,
                                    H = null,
                                    j = null,
                                    W = null;
                                function Y() {
                                    return (
                                        F === x &&
                                        null != P &&
                                        _.default.isAuthenticated() &&
                                        _.default.getId() === P &&
                                        E.default.getCurrentUser()?.id === P &&
                                        (_.default.getAuthSessionIdHash() ?? null) === B.authSessionIdHash
                                    );
                                }
                                function K() {
                                    return Y() && p.C2.canRun(B, (0, l.SL)("fetchDehydrated"));
                                }
                                function $() {
                                    return K() && G === M && p.C2.matches(B);
                                }
                                let z = S;
                                C++;
                                let X = (async function () {
                                    try {
                                        await (async function () {
                                            if ((await z, !K() || (!s && G !== M) || (g && c.A.isPickerOpen()))) return;
                                            let e = w ?? U,
                                                l = y;
                                            if (
                                                ($() &&
                                                    (await a.h.dispatch({
                                                        type: "DISCOVER_REQUEST_STARTED",
                                                        identity: B,
                                                    }),
                                                    (V = !0)),
                                                K() && (s || G === M))
                                            ) {
                                                i && a.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                                                try {
                                                    let s, _;
                                                    if (Date.now() < b)
                                                        throw (
                                                            (H = b),
                                                            (W = "rate_limited_local"),
                                                            (t = Error("Discover is rate limited"))
                                                        );
                                                    let E = (0, u.GG)("fetchDehydrated"),
                                                        f = new URLSearchParams();
                                                    for (let e of o.FM) f.append("supported_item_types", e);
                                                    for (let t of e?.picks ?? c.A.getPicks()) f.append("game_ids", t);
                                                    (m || (g && l !== L)) && f.append("refresh", "true");
                                                    let h = Date.now();
                                                    ((O = h), (N = j = new AbortController()));
                                                    let p = j.signal,
                                                        S = !1;
                                                    try {
                                                        s = await (0, I.D)(j, () =>
                                                            r.Bo.get({
                                                                url: T.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                                                query: f.toString(),
                                                                rejectWithError: !1,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                onRequestCreated: () => {
                                                                    S = !0;
                                                                },
                                                                signal: p,
                                                                timeout: { deadline: 3e4 },
                                                            }),
                                                        );
                                                    } catch (e) {
                                                        throw (
                                                            (t = e),
                                                            (W = (0, A.C)(e, S)),
                                                            p.aborted && "deadline" !== W && (W = null),
                                                            e
                                                        );
                                                    }
                                                    if (!$()) return;
                                                    try {
                                                        _ =
                                                            ("broker_error" === s.body.error_code ||
                                                                "broker_timeout" === s.body.error_code ||
                                                                "persist_error" === s.body.error_code) &&
                                                            0 === s.body.items.length;
                                                    } catch (e) {
                                                        throw ((t = e), (W = "parse"), e);
                                                    }
                                                    if (_) throw ((W = "empty"), (t = Error("Discover feed failed")));
                                                    let C = (0, u.GG)("fetchDehydrated"),
                                                        y = E && C ? (0, d.m)(s.body.announcement) : null,
                                                        P =
                                                            !0 === s.body.announcement_eligible &&
                                                            E === C &&
                                                            (C ? null != y : null == s.body.announcement);
                                                    (await a.h.dispatch({
                                                        type: "LOAD_ICYMI_DEHYDRATED",
                                                        items: s.body.items,
                                                        loadId: s.body.load_id,
                                                        startTime: h,
                                                        isReloading: i,
                                                        isInitialLoad: null != e || n,
                                                        discoverRequest: B,
                                                        announcement: y,
                                                        announcement_eligible: P,
                                                    }),
                                                        $() && (v.succeed(), (D = 0), (R = Date.now()), (L = l)),
                                                        $() &&
                                                            (null == s.body.error_code ||
                                                                "empty_feed" === s.body.error_code ||
                                                                ("persist_error" === s.body.error_code &&
                                                                    s.body.items.length > 0)) &&
                                                            U === e &&
                                                            (U = null));
                                                } finally {
                                                    (N === j && (N = null),
                                                        i &&
                                                            Y() &&
                                                            a.h.dispatch({
                                                                type: "ICYMI_SET_REFRESHING",
                                                                refreshing: !1,
                                                            }));
                                                }
                                            }
                                        })();
                                    } catch (e) {
                                        if (V && $()) {
                                            if ((null != W && e === t && (0, h.E)(W, e), null == H)) {
                                                let e = v.fail();
                                                D = Date.now() + e + (e === v.max ? Math.random() * e : 0);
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
                                                H = b = Math.max(b, Date.now() + 1e3 * n);
                                            }
                                            try {
                                                await a.h.dispatch({
                                                    type: "DISCOVER_REQUEST_FAILED",
                                                    identity: B,
                                                    retryAfterAt: H,
                                                });
                                            } catch (e) {
                                                f.A.captureException(e);
                                            }
                                        }
                                    } finally {
                                        (C--, k());
                                    }
                                })();
                                return ((S = X), k(), X);
                            })(e);
                        }
                        if (!e.isDiscoverPickerCommit) {
                            n && a.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                            try {
                                let e = Date.now(),
                                    s = await r.Bo.get({
                                        url: T.Rsh.GRAVITY_ITEMS_DEHYDRATED,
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
                                f.A.captureException(e);
                            }
                        }
                    }
                },
                async gravityJoinGuild(e, t) {
                    if ((0, m.Lg)("gravityJoinGuild") && 0 !== e.length)
                        try {
                            return (
                                await r.Bo.post({
                                    url: T.Rsh.GRAVITY_JOIN_GUILD,
                                    body: { guild_ids: e, location: t },
                                    rejectWithError: !1,
                                }),
                                !0
                            );
                        } catch (e) {
                            return (f.A.captureException(e), !1);
                        }
                },
                async fetchForNotification(e, t) {
                    if ((0, m.Lg)("fetchInitial"))
                        try {
                            let n = await r.Bo.post({
                                url: T.Rsh.GRAVITY_ITEMS_HYDRATE,
                                body: { message_items: [{ channel_id: e, message_id: t }], activity_items: [] },
                                rejectWithError: !1,
                            });
                            if (0 === n.body.message_items.length) return;
                            a.h.dispatch({
                                type: "LOAD_ICYMI_FROM_NOTIFICATION",
                                messageItem: n.body.message_items[0],
                            });
                        } catch (e) {
                            f.A.captureException(e);
                        }
                },
                fetchForStatusNotification(e) {
                    (0, m.Lg)("fetchInitialStatus") &&
                        a.h.dispatch({ type: "LOAD_ICYMI_FROM_NOTIFICATION", customStatusItem: e });
                },
                async fetchHydrated(e, t, n) {
                    if (!(0, m.Lg)("fetchHydrated")) return;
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
                            url: T.Rsh.GRAVITY_ITEMS_HYDRATE,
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
                        f.A.captureException(i);
                        let n = (0, g.V)(e, t);
                        a.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_FAILED", hydrationId: n });
                    }
                },
                async getGuildChannelScores() {
                    if ((0, m.Lg)("guildChannelScores"))
                        try {
                            let e = await r.Bo.get({ url: T.Rsh.GRAVITY_CUSTOM_SCORES, rejectWithError: !1 });
                            a.h.dispatch({ type: "LOAD_ICYMI_CUSTOM_SCORES", scores: e.body });
                        } catch (e) {
                            f.A.captureException(e);
                        }
                },
                async getRecommendedGuilds() {
                    if ((0, m.Lg)("recommendedGuilds"))
                        try {
                            let e = await r.Bo.get({ url: T.Rsh.GRAVITY_RECOMMENDED_GUILDS, rejectWithError: !1 });
                            a.h.dispatch({ type: "LOAD_ICYMI_RECOMMENDED_GUILDS", guilds: e.body.guilds });
                        } catch (e) {
                            f.A.captureException(e);
                        }
                },
                async getMediaForCurrentStatus() {
                    if (!(0, m.Lg)("mediaForCurrentStatus")) return;
                    let e = s.G2.getSetting();
                    if (null != e && null != e.createdAtMs)
                        try {
                            let t = await r.Bo.get({ url: T.Rsh.GRAVITY_ATTACHMENTS, rejectWithError: !1 });
                            a.h.dispatch({
                                type: "LOAD_ICYMI_CURRENT_STATUS_MEDIA",
                                attachments: t.body.attachments,
                                createdAtMs: Number(e.createdAtMs),
                            });
                        } catch (e) {
                            f.A.captureException(e);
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
