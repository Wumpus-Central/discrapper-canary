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
    L = new i.A(1e3, 6e4),
    y = new Set(),
    b = {},
    D = null,
    v = _.default.isAuthenticated() ? (_.default.getId() ?? null) : null,
    P = null != v ? (_.default.getAuthSessionIdHash() ?? null) : null,
    M = {};
function U() {
    for (let e of y) e();
}
function w() {
    ((D = null), (b = {}), (C = 0), (O = 0), (R = 0), L.succeed(), S?.abort(), (M = {}), I.C2.resetSession());
}
function G(e) {
    v !== e && (w(), (v = e), (P = null));
}
function x(e) {
    null != e && (null != P && P !== e && w(), (P = e));
}
function k() {
    (w(), (v = null), (P = null));
}
(s.h.subscribe("LOGOUT", k),
    s.h.subscribe("LOGIN_SUCCESS", k),
    s.h.subscribe("LOGIN_RESET", (e) => {
        let { isMultiAccount: t } = e;
        t || k();
    }),
    s.h.subscribe("AGE_GATE_LOGOUT_UNDERAGE_NEW_USER", k),
    s.h.subscribe("CLOSE_SUSPENDED_USER", k),
    s.h.subscribe("CONNECTION_CLOSED", (e) => {
        let { code: t } = e;
        4004 === t && k();
    }),
    s.h.subscribe("CONNECTION_OPEN", (e) => {
        let { user: t, authSessionIdHash: n } = e;
        (G(t.id), x(n));
    }),
    s.h.subscribe("AUTH_SESSION_CHANGE", (e) => {
        let { authSessionIdHash: t } = e;
        x(t);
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
                    y.add(e),
                    () => {
                        y.delete(e);
                    }
                ),
                hasDiscoverRequestInFlight: () => N > 0,
                canAutoRetryDiscover: () => Date.now() >= R,
                async fetchDehydrated() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { isInitialLoad: t, isReloading: n, forceRefresh: i } = e;
                    if (
                        (G(E.default.getCurrentUser()?.id ?? null),
                        x(_.default.getAuthSessionIdHash()),
                        e.isDiscoverPickerCommit &&
                            null != v &&
                            (S?.abort(),
                            (b = {}),
                            (D = { picks: u.A.getPicks() }),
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
                                I.C2.capture(v, _.default.getAuthSessionIdHash() ?? null),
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
                                    y = E.default.getCurrentUser()?.id,
                                    v = o ? D : null,
                                    P = b,
                                    w = M;
                                I.C2.observeGate((0, d.SL)("fetchDehydrated"));
                                let G = I.C2.capture(y ?? null, _.default.getAuthSessionIdHash() ?? null),
                                    x = !1,
                                    k = null,
                                    F = null,
                                    B = null;
                                function V() {
                                    return (
                                        w === M &&
                                        null != y &&
                                        _.default.isAuthenticated() &&
                                        _.default.getId() === y &&
                                        E.default.getCurrentUser()?.id === y &&
                                        (_.default.getAuthSessionIdHash() ?? null) === G.authSessionIdHash
                                    );
                                }
                                function H() {
                                    return V() && I.C2.canRun(G, (0, d.SL)("fetchDehydrated"));
                                }
                                function j() {
                                    return H() && P === b && I.C2.matches(G);
                                }
                                let W = T;
                                N++;
                                let Y = (async function () {
                                    try {
                                        await (async function () {
                                            if ((await W, !H() || (!o && P !== b) || (m && u.A.isPickerOpen()))) return;
                                            let e = v ?? D;
                                            if (
                                                (j() &&
                                                    (await s.h.dispatch({
                                                        type: "DISCOVER_REQUEST_STARTED",
                                                        identity: G,
                                                    }),
                                                    (x = !0)),
                                                H() && (o || P === b))
                                            ) {
                                                i && s.h.dispatch({ type: "ICYMI_SET_REFRESHING", refreshing: !0 });
                                                try {
                                                    let r, l;
                                                    if (Date.now() < O)
                                                        throw (
                                                            (k = O),
                                                            (B = "rate_limited_local"),
                                                            (t = Error("Discover is rate limited"))
                                                        );
                                                    let o = new URLSearchParams();
                                                    for (let e of c.FM) o.append("supported_item_types", e);
                                                    for (let t of e?.picks ?? u.A.getPicks()) o.append("game_ids", t);
                                                    p && o.append("refresh", "true");
                                                    let d = Date.now();
                                                    ((C = d), (S = F = new AbortController()));
                                                    let _ = F.signal,
                                                        E = !1;
                                                    try {
                                                        r = await (0, h.D)(F, () =>
                                                            a.Bo.get({
                                                                url: g.Rsh.GRAVITY_ITEMS_DEHYDRATED,
                                                                query: o.toString(),
                                                                rejectWithError: !1,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                onRequestCreated: () => {
                                                                    E = !0;
                                                                },
                                                                signal: _,
                                                                timeout: { deadline: 3e4 },
                                                            }),
                                                        );
                                                    } catch (e) {
                                                        throw (
                                                            (t = e),
                                                            (B = (0, f.C)(e, E)),
                                                            _.aborted && "deadline" !== B && (B = null),
                                                            e
                                                        );
                                                    }
                                                    if (!j()) return;
                                                    try {
                                                        l =
                                                            ("broker_error" === r.body.error_code ||
                                                                "broker_timeout" === r.body.error_code ||
                                                                "persist_error" === r.body.error_code) &&
                                                            0 === r.body.items.length;
                                                    } catch (e) {
                                                        throw ((t = e), (B = "parse"), e);
                                                    }
                                                    if (l) throw ((B = "empty"), (t = Error("Discover feed failed")));
                                                    (await s.h.dispatch({
                                                        type: "LOAD_ICYMI_DEHYDRATED",
                                                        items: r.body.items,
                                                        loadId: r.body.load_id,
                                                        startTime: d,
                                                        isReloading: i,
                                                        isInitialLoad: null != e || n,
                                                        discoverRequest: G,
                                                    }),
                                                        j() && (L.succeed(), (R = 0)),
                                                        j() &&
                                                            (null == r.body.error_code ||
                                                                "empty_feed" === r.body.error_code ||
                                                                ("persist_error" === r.body.error_code &&
                                                                    r.body.items.length > 0)) &&
                                                            D === e &&
                                                            (D = null));
                                                } finally {
                                                    (S === F && (S = null),
                                                        i &&
                                                            V() &&
                                                            s.h.dispatch({
                                                                type: "ICYMI_SET_REFRESHING",
                                                                refreshing: !1,
                                                            }));
                                                }
                                            }
                                        })();
                                    } catch (e) {
                                        if (x && j()) {
                                            if (null != B && e === t)
                                                try {
                                                    l.A.increment({
                                                        name: r.K.DISCOVER_FETCH_FAILED,
                                                        tags: [`reason:${B}`],
                                                    });
                                                } catch {}
                                            if (null == k) {
                                                let e = L.fail();
                                                R = Date.now() + e + (e === L.max ? Math.random() * e : 0);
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
                                                k = O = Math.max(O, Date.now() + 1e3 * n);
                                            }
                                            try {
                                                await s.h.dispatch({
                                                    type: "DISCOVER_REQUEST_FAILED",
                                                    identity: G,
                                                    retryAfterAt: k,
                                                });
                                            } catch (e) {
                                                A.A.captureException(e);
                                            }
                                        }
                                    } finally {
                                        (N--, U());
                                    }
                                })();
                                return ((T = Y), U(), Y);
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
