(n(323874), n(14289), n(35956));
var i = n(158390),
    r = n(731738),
    a = n(620632),
    s = n(73153),
    l = n(913379),
    o = n(253932),
    d = n(841643),
    c = n(202512),
    u = n(238002),
    _ = n(562815),
    E = n(113384),
    A = n(46653),
    f = n(287809),
    h = n(856383),
    I = n(434561),
    p = n(417692),
    m = n(983253),
    g = n(335934),
    T = n(522606),
    S = n(652215);
let N = Promise.resolve(),
    C = null,
    O = 0,
    R = 0,
    y = 0,
    L = 0,
    b = 0,
    D = 0,
    v = 0,
    P = new i.A(1e3, 6e4),
    M = new Set(),
    U = {},
    w = null,
    G = A.default.isAuthenticated() ? (A.default.getId() ?? null) : null,
    x = null != G ? (A.default.getAuthSessionIdHash() ?? null) : null,
    k = {};
function F() {
    for (let e of M) e();
}
function B() {
    ((w = null),
        (U = {}),
        (R = 0),
        (y = 0),
        (L = 0),
        (b = 0),
        (D = 0),
        (v = 0),
        P.succeed(),
        C?.abort(),
        (k = {}),
        m.C2.resetSession());
}
function V(e) {
    G !== e && (B(), (G = e), (x = null));
}
function H(e) {
    null != e && (null != x && x !== e && B(), (x = e));
}
function j() {
    (B(), (G = null), (x = null));
}
(s.h.subscribe("LOGOUT", j),
    s.h.subscribe("LOGIN_SUCCESS", j),
    s.h.subscribe("LOGIN_RESET", (e) => {
        let { isMultiAccount: t } = e;
        t || j();
    }),
    s.h.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", j),
    s.h.subscribe("CLOSE_SUSPENDED_USER", j),
    s.h.subscribe("CONNECTION_CLOSED", (e) => {
        let { code: t } = e;
        4004 === t && j();
    }),
    s.h.subscribe("CONNECTION_OPEN", (e) => {
        let { user: t, authSessionIdHash: n } = e;
        (V(t.id), H(n));
    }),
    s.h.subscribe("AUTH_SESSION_CHANGE", (e) => {
        let { authSessionIdHash: t } = e;
        H(t);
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
                                url: S.Rsh.GRAVITY_TOPIC_GUILDS,
                                body: { category_ids: e, offset: t },
                                rejectWithError: !1,
                            })
                        ).body;
                        return (
                            s.h.dispatch({ type: "LOAD_ICYMI_POPULAR_GUILDS", categoryIds: e, guilds: n, offset: t }),
                            !0
                        );
                    } catch (e) {
                        h.A.captureException(e);
                    }
                    return !1;
                },
                subscribeDiscoverRequests: (e) => (
                    M.add(e),
                    () => {
                        M.delete(e);
                    }
                ),
                hasDiscoverRequestInFlight: () => O > 0,
                canAutoRetryDiscover: () => Date.now() >= v,
                recordDiscoverJoin() {
                    L++;
                },
                hasDiscoverJoinSinceLoad: () => L !== b,
                shouldSkipDiscoverPullRefresh: () => y > 0 && L === b && Date.now() - y < 6e4,
                async fetchDehydrated() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { isInitialLoad: t, isReloading: n, forceRefresh: i } = e;
                    if (
                        (V(f.default.getCurrentUser()?.id ?? null),
                        H(A.default.getAuthSessionIdHash()),
                        e.isDiscoverPickerCommit &&
                            null != G &&
                            (C?.abort(),
                            (U = {}),
                            (w = { picks: E.A.getPicks() }),
                            m.C2.observeGate((0, d.SL)("fetchDehydrated")),
                            m.C2.commitPicker(),
                            !(async function (e, t) {
                                try {
                                    await s.h.dispatch({
                                        type: "DISCOVER_PICKER_COMMIT",
                                        identity: e,
                                        clearSnapshot: t,
                                    });
                                } catch (e) {
                                    h.A.captureException(e);
                                }
                            })(
                                m.C2.capture(G, A.default.getAuthSessionIdHash() ?? null),
                                e.clearDiscoverSnapshot ?? !1,
                            )),
                        (0, g.Lg)("fetchDehydrated"))
                    ) {
                        if ((0, d.SL)("fetchDehydrated")) {
                            if (e.isDiscoverBackground && (O > 0 || Math.max(0, R + 6e4 - Date.now()) > 0)) return;
                            return (function (e) {
                                let t,
                                    {
                                        isInitialLoad: n,
                                        isReloading: i,
                                        isDiscoverPickerCommit: o,
                                        forceRefresh: g,
                                        isDiscoverPullRefresh: T,
                                    } = e,
                                    M = f.default.getCurrentUser()?.id,
                                    G = o ? w : null,
                                    x = U,
                                    B = k;
                                m.C2.observeGate((0, d.SL)("fetchDehydrated"));
                                let V = m.C2.capture(M ?? null, A.default.getAuthSessionIdHash() ?? null),
                                    H = !1,
                                    j = null,
                                    W = null,
                                    Y = null;
                                function K() {
                                    return (
                                        B === k &&
                                        null != M &&
                                        A.default.isAuthenticated() &&
                                        A.default.getId() === M &&
                                        f.default.getCurrentUser()?.id === M &&
                                        (A.default.getAuthSessionIdHash() ?? null) === V.authSessionIdHash
                                    );
                                }
                                function $() {
                                    return K() && m.C2.canRun(V, (0, d.SL)("fetchDehydrated"));
                                }
                                function z() {
                                    return $() && x === U && m.C2.matches(V);
                                }
                                let X = N;
                                O++;
                                let q = (async function () {
                                    try {
                                        await (async function () {
                                            if ((await X, !$() || (!o && x !== U) || (T && E.A.isPickerOpen()))) return;
                                            let e = G ?? w,
                                                r = L;
                                            if (
                                                (z() &&
                                                    (await s.h.dispatch({
                                                        type: "DISCOVER_REQUEST_STARTED",
                                                        identity: V,
                                                    }),
                                                    (H = !0)),
                                                $() && (o || x === U))
                                            ) {
                                                i && s.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                                                try {
                                                    let l, o;
                                                    if (Date.now() < D)
                                                        throw (
                                                            (j = D),
                                                            (Y = "rate_limited_local"),
                                                            (t = Error("Discover is rate limited"))
                                                        );
                                                    let d = (0, _.GG)("fetchDehydrated"),
                                                        A = new URLSearchParams();
                                                    for (let e of c.FM) A.append("supported_item_types", e);
                                                    for (let t of e?.picks ?? E.A.getPicks()) A.append("game_ids", t);
                                                    (g || (T && r !== b)) && A.append("refresh", "true");
                                                    let f = Date.now();
                                                    ((R = f), (C = W = new AbortController()));
                                                    let h = W.signal,
                                                        m = !1;
                                                    try {
                                                        l = await (0, p.D)(W, () =>
                                                            a.Bo.get({
                                                                url: S.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                                                query: A.toString(),
                                                                rejectWithError: !1,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                onRequestCreated: () => {
                                                                    m = !0;
                                                                },
                                                                signal: h,
                                                                timeout: { deadline: 3e4 },
                                                            }),
                                                        );
                                                    } catch (e) {
                                                        throw (
                                                            (t = e),
                                                            (Y = (0, I.C)(e, m)),
                                                            h.aborted && "deadline" !== Y && (Y = null),
                                                            e
                                                        );
                                                    }
                                                    if (!z()) return;
                                                    try {
                                                        o =
                                                            ("broker_error" === l.body.error_code ||
                                                                "broker_timeout" === l.body.error_code ||
                                                                "persist_error" === l.body.error_code) &&
                                                            0 === l.body.items.length;
                                                    } catch (e) {
                                                        throw ((t = e), (Y = "parse"), e);
                                                    }
                                                    if (o) throw ((Y = "empty"), (t = Error("Discover feed failed")));
                                                    let N = (0, _.GG)("fetchDehydrated"),
                                                        O = d && N ? (0, u.m)(l.body.announcement) : null,
                                                        L =
                                                            !0 === l.body.announcement_eligible &&
                                                            d === N &&
                                                            (N ? null != O : null == l.body.announcement);
                                                    (await s.h.dispatch({
                                                        type: "LOAD_ICYMI_DEHYDRATED",
                                                        items: l.body.items,
                                                        loadId: l.body.load_id,
                                                        startTime: f,
                                                        isReloading: i,
                                                        isInitialLoad: null != e || n,
                                                        discoverRequest: V,
                                                        announcement: O,
                                                        announcement_eligible: L,
                                                    }),
                                                        z() && (P.succeed(), (v = 0), (y = Date.now()), (b = r)),
                                                        z() &&
                                                            (null == l.body.error_code ||
                                                                "empty_feed" === l.body.error_code ||
                                                                ("persist_error" === l.body.error_code &&
                                                                    l.body.items.length > 0)) &&
                                                            w === e &&
                                                            (w = null));
                                                } finally {
                                                    (C === W && (C = null),
                                                        i &&
                                                            K() &&
                                                            s.h.dispatch({
                                                                type: "ICYMI_SET_REFRESHING",
                                                                refreshing: !1,
                                                            }));
                                                }
                                            }
                                        })();
                                    } catch (e) {
                                        if (H && z()) {
                                            if (null != Y && e === t)
                                                try {
                                                    l.A.increment({
                                                        name: r.K.DISCOVER_FETCH_FAILED,
                                                        tags: [`reason:${Y}`],
                                                    });
                                                } catch {}
                                            if (null == j) {
                                                let e = P.fail();
                                                v = Date.now() + e + (e === P.max ? Math.random() * e : 0);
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
                                                j = D = Math.max(D, Date.now() + 1e3 * n);
                                            }
                                            try {
                                                await s.h.dispatch({
                                                    type: "DISCOVER_REQUEST_FAILED",
                                                    identity: V,
                                                    retryAfterAt: j,
                                                });
                                            } catch (e) {
                                                h.A.captureException(e);
                                            }
                                        }
                                    } finally {
                                        (O--, F());
                                    }
                                })();
                                return ((N = q), F(), q);
                            })(e);
                        }
                        if (!e.isDiscoverPickerCommit) {
                            n && s.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                            try {
                                let e = Date.now(),
                                    r = await a.Bo.get({
                                        url: S.Rsh.GRAVITY_ITEMS_DEHYDRATED,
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
                                h.A.captureException(e);
                            }
                        }
                    }
                },
                async gravityJoinGuild(e, t) {
                    if ((0, g.Lg)("gravityJoinGuild") && 0 !== e.length)
                        try {
                            return (
                                await a.Bo.post({
                                    url: S.Rsh.GRAVITY_JOIN_GUILD,
                                    body: { guild_ids: e, location: t },
                                    rejectWithError: !1,
                                }),
                                !0
                            );
                        } catch (e) {
                            return (h.A.captureException(e), !1);
                        }
                },
                async fetchForNotification(e, t) {
                    if ((0, g.Lg)("fetchInitial"))
                        try {
                            let n = await a.Bo.post({
                                url: S.Rsh.GRAVITY_ITEMS_HYDRATE,
                                body: { message_items: [{ channel_id: e, message_id: t }], activity_items: [] },
                                rejectWithError: !1,
                            });
                            if (0 === n.body.message_items.length) return;
                            s.h.dispatch({
                                type: "LOAD_ICYMI_FROM_NOTIFICATION",
                                messageItem: n.body.message_items[0],
                            });
                        } catch (e) {
                            h.A.captureException(e);
                        }
                },
                fetchForStatusNotification(e) {
                    (0, g.Lg)("fetchInitialStatus") &&
                        s.h.dispatch({ type: "LOAD_ICYMI_FROM_NOTIFICATION", customStatusItem: e });
                },
                async fetchHydrated(e, t, n) {
                    if (!(0, g.Lg)("fetchHydrated")) return;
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
                            url: S.Rsh.GRAVITY_ITEMS_HYDRATE,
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
                        h.A.captureException(i);
                        let n = (0, T.V)(e, t);
                        s.h.dispatch({ type: "LOAD_ICYMI_HYDRATED_FAILED", hydrationId: n });
                    }
                },
                async getGuildChannelScores() {
                    if ((0, g.Lg)("guildChannelScores"))
                        try {
                            let e = await a.Bo.get({ url: S.Rsh.GRAVITY_CUSTOM_SCORES, rejectWithError: !1 });
                            s.h.dispatch({ type: "LOAD_ICYMI_CUSTOM_SCORES", scores: e.body });
                        } catch (e) {
                            h.A.captureException(e);
                        }
                },
                async getRecommendedGuilds() {
                    if ((0, g.Lg)("recommendedGuilds"))
                        try {
                            let e = await a.Bo.get({ url: S.Rsh.GRAVITY_RECOMMENDED_GUILDS, rejectWithError: !1 });
                            s.h.dispatch({ type: "LOAD_ICYMI_RECOMMENDED_GUILDS", guilds: e.body.guilds });
                        } catch (e) {
                            h.A.captureException(e);
                        }
                },
                async getMediaForCurrentStatus() {
                    if (!(0, g.Lg)("mediaForCurrentStatus")) return;
                    let e = o.G2.getSetting();
                    if (null != e && null != e.createdAtMs)
                        try {
                            let t = await a.Bo.get({ url: S.Rsh.GRAVITY_ATTACHMENTS, rejectWithError: !1 });
                            s.h.dispatch({
                                type: "LOAD_ICYMI_CURRENT_STATUS_MEDIA",
                                attachments: t.body.attachments,
                                createdAtMs: Number(e.createdAtMs),
                            });
                        } catch (e) {
                            h.A.captureException(e);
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
