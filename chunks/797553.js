(n.d(t, {
    WM: () => eo,
    UA: () => eM,
    Yb: () => eA,
    lk: () => eE,
    Zb: () => eU,
    g5: () => e_,
    Oy: () => ed,
    HA: () => eg,
    N1: () => es,
    yO: () => eC,
    xB: () => eL,
    Yf: () => eb,
    IV: () => ev,
    dQ: () => ey,
    jh: () => eu,
    r8: () => eN,
    qY: () => eR,
    CV: () => er,
    vD: () => ei,
    zh: () => ew,
    qV: () => eG,
    sB: () => ex,
    L4: () => ep,
    QG: () => eS,
    Gt: () => eI,
    UZ: () => ef,
    s6: () => eh,
    Ov: () => ea,
    lx: () => em,
    R2: () => el,
    Gn: () => eT,
    uI: () => eO,
}),
    n(323874),
    n(14289),
    n(35956));
var i,
    r = n(613412),
    a = n(323889),
    s = n(517846),
    l = n(620632),
    o = n(73153),
    d = n(181658),
    c = n(157695),
    u = n(438457),
    _ = n(144779),
    E = n(196979),
    A = n(107195),
    f = n(881615),
    h = n(903063),
    I = n(183636),
    p = n(626584),
    m = n(69114),
    g = n(633965),
    T = n(669700),
    S = n(463347),
    N = n(310829),
    C = n(383394),
    O = n(544180),
    R = n(711014),
    L = n(129230),
    y = n(927813),
    D = n(856383),
    b = n(499785),
    v = n(789999),
    P = n(322683),
    M = n(652215);
function U(e) {
    if (Math.random() > 0.1) return;
    let t = null == e.apiResponseTimestamp ? null : e.apiResponseTimestamp - e.initialSendTimestamp,
        n = (0, P.O)();
    L.default.track(M.HAw.EARNED_DECISION_ROUNDTRIP, {
        ...(0, m.A)(),
        endpoint: e.endpoint,
        was_successful: e.wasSuccessful,
        api_latency_ms: t,
        mobile_network_type: O.A.getType(),
        ...(null != n && { mobile_signal_strength_level: n }),
        caller_source: e.callerSource,
        request_id: e.requestId,
        fetched_at: e.fetchedAt,
        is_foregrounded: (0, v.R)(),
    });
}
let w = new (class {
    pendingRequests = new Map();
    recordEarnedRequestAttempt(e) {
        let t = Symbol(),
            n = {
                timeoutId: setTimeout(() => {
                    let e = this.pendingRequests.get(t);
                    null != e && (this.pendingRequests.delete(t), U(e));
                }, 3e4),
                initialSendTimestamp: Date.now(),
                endpoint: "/quests/earned-decision",
                apiResponseTimestamp: null,
                wasSuccessful: !1,
                callerSource: e,
                requestId: null,
                fetchedAt: null,
            };
        return (this.pendingRequests.set(t, n), t);
    }
    recordEarnedRequestApiResponse(e, t) {
        let { wasSuccessful: n, requestId: i = null, fetchedAt: r = null } = t,
            a = this.pendingRequests.get(e);
        null != a &&
            (clearTimeout(a.timeoutId),
            this.pendingRequests.delete(e),
            U({ ...a, apiResponseTimestamp: Date.now(), wasSuccessful: n, requestId: i, fetchedAt: r }));
    }
})();
var G = n(260364);
function x(e, t, n) {
    if (Math.random() > 0.1) return;
    let i = null == e.apiResponseTimestamp ? null : e.apiResponseTimestamp - e.initialSendTimestamp,
        r = (0, P.O)();
    L.default.track(M.HAw.QUEST_DECISION_ROUNDTRIP, {
        ...(0, m.A)(),
        endpoint: e.endpoint,
        was_successful: e.wasSuccessful,
        api_latency_ms: i,
        mobile_network_type: O.A.getType(),
        ...(null != r && { mobile_signal_strength_level: r }),
        caller_source: e.callerSource,
        ad_request_id: e.adRequestId,
        fetched_at: n,
        previous_ad_request_id: e.previousAdDecision?.adDecisionData?.decision_id ?? null,
        previous_fetched_at: e.previousAdDecision?.fetchedAt ?? null,
        transition_case: t,
        is_foregrounded: (0, v.R)(),
    });
}
let k = new (class {
    pendingRequests = new Map();
    recordQuestRequestAttempt(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            i = Symbol(),
            r = null != n ? (c.A.getAdDecisionsForPlacement(n)[0] ?? null) : null,
            a = {
                timeoutId: setTimeout(() => {
                    let e = this.pendingRequests.get(i);
                    null != e && (this.pendingRequests.delete(i), x(e, "timeout", null));
                }, 3e4),
                initialSendTimestamp: Date.now(),
                endpoint: e,
                apiResponseTimestamp: null,
                wasSuccessful: !1,
                callerSource: t,
                adRequestId: null,
                previousAdDecision: r,
                placement: n,
            };
        return (this.pendingRequests.set(i, a), i);
    }
    recordQuestRequestApiResponse(e, t) {
        let { wasSuccessful: n, adRequestId: i = null, currentCreative: r = null, currentFetchedAt: s = null } = t,
            l = this.pendingRequests.get(e);
        if (null != l) {
            (clearTimeout(l.timeoutId), this.pendingRequests.delete(e));
            let t = (function (e, t) {
                function n(e) {
                    if (null == e) return "null";
                    if (null == e.creative) return "no_serve";
                    switch (e.creative.type) {
                        case a.p.QUEST:
                            return "quest";
                        case a.p.BOUNTY:
                            return "bounty";
                        case a.p.PLAYABLE:
                            return "playable";
                        case a.p.QUEST_HOME_HERO:
                            return "quest_home_hero";
                    }
                }
                let i = n(e),
                    r = n(t);
                return i === r && "null" !== i && "no_serve" !== i
                    ? (0, A.K2)(e?.creative) === (0, A.K2)(t?.creative)
                        ? `same_${i}`
                        : `different_${i}`
                    : `${i}_to_${r}`;
            })(
                l.previousAdDecision,
                null !== s
                    ? {
                          creative: r,
                          fetchedAt: s,
                          ttlMillis: 0,
                          adDecisionData: null != i ? { decision_id: i } : void 0,
                      }
                    : null,
            );
            x({ ...l, apiResponseTimestamp: Date.now(), wasSuccessful: n, adRequestId: i }, t, s);
        }
    }
})();
var F = n(945810);
let B = (0, F.mj)({
    name: "2026-11-multiquest-client",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var V = n(760914),
    H = n(247512);
function j(e) {
    var t, n;
    let i = e.creative_content,
        { enabled: r } = B.getConfig({ location: "quest_home_hero" });
    return {
        id: i.id,
        labelTitle: i.label_title,
        labelSubtitle: i.label_subtitle,
        heroImage: (0, V.dv)(i.hero_image),
        heroVideo: (0, V.Zf)(i.hero_video),
        sponsorImage: (0, V.Zf)(i.sponsor_image),
        cta: {
            url: (t = i.cta).url,
            buttonLabel: t.button_label,
            android: null != t.android ? { androidAppId: t.android.android_app_id } : void 0,
            ios: null != t.ios ? { iosAppId: t.ios.ios_app_id } : void 0,
        },
        questIds: i.quest_ids,
        questHomeEntrypoint:
            null != i.quest_home_entrypoint
                ? {
                      linearGradient: (n = i.quest_home_entrypoint).linear_gradient,
                      radialGradient: n.radial_gradient,
                      gradientPreset: n.gradient_preset,
                      image: (0, V.Zf)(n.image),
                      tooltipImage: (0, V.Zf)(n.tooltip_image),
                      tooltipTitle: n.tooltip_title,
                      tooltipSubtitle: n.tooltip_subtitle,
                  }
                : void 0,
        shelfImage: (0, V.Zf)(i.shelf_image),
        shelfVideo: (0, V.Zf)(i.shelf_video),
        features: i.features ?? [],
        questSeries:
            r && null != i.quest_series
                ? (function (e) {
                      try {
                          let t = {
                              id: e.reward_config_quest.id,
                              preview: !1,
                              config: e.reward_config_quest,
                              user_status: e.reward_config_user_status,
                              targeted_content: [],
                          };
                          if (!(0, H.s2)(t)) return;
                          return { rewardQuest: (0, H.rO)(t) };
                      } catch (e) {
                          D.A.captureException(e, { tags: { app_context: "quests" } });
                          return;
                      }
                  })(i.quest_series)
                : void 0,
        startsAt: e.starts_at,
        endsAt: e.ends_at,
    };
}
var W = n(122760),
    Y = n(506988),
    K = n(405670),
    $ = n(479442);
let z = "illustration3",
    X = (0, F.mj)({
        name: "2026-08-bounties-mobile-quest-bar",
        kind: "user",
        defaultConfig: { enabled: !1, illustration: z, ctrVariant: 0, hapticFeedbackOnRewardEarnedEnabled: !1 },
        variations: {
            1: { enabled: !0, illustration: "illustration1", ctrVariant: 0, hapticFeedbackOnRewardEarnedEnabled: !1 },
            2: { enabled: !0, illustration: "illustration2", ctrVariant: 0, hapticFeedbackOnRewardEarnedEnabled: !1 },
            3: { enabled: !0, illustration: "illustration3", ctrVariant: 0, hapticFeedbackOnRewardEarnedEnabled: !1 },
            4: { enabled: !0, illustration: z, ctrVariant: 2, hapticFeedbackOnRewardEarnedEnabled: !1 },
            5: { enabled: !0, illustration: z, ctrVariant: 3, hapticFeedbackOnRewardEarnedEnabled: !1 },
            6: { enabled: !0, illustration: z, ctrVariant: 1, hapticFeedbackOnRewardEarnedEnabled: !1 },
            7: { enabled: !0, illustration: z, ctrVariant: 0, hapticFeedbackOnRewardEarnedEnabled: !0 },
        },
    });
var q = n(221640),
    Q = n(881609),
    J = n(710969),
    Z = n(221596);
n(23766);
var ee = n(792996);
n(887947);
let et = new p.A("QuestActionCreators"),
    en = new Set([Y.uF.QUEST_BAR, Y.uF.QUEST_BAR_V2, Y.uF.QUEST_BAR_MOBILE]);
async function ei(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    try {
        let n = (
            await l.Bo.post({
                url: M.Rsh.QUEST_ON_CONSOLE_START(e),
                query: t ? { preview: t } : void 0,
                failImmediatelyWhenRateLimited: !0,
                rejectWithError: !1,
            })
        ).body;
        if (null != n.quest_user_status)
            o.h.dispatch({ type: "QUESTS_USER_STATUS_UPDATE", user_status: n.quest_user_status });
        else if (null != n.error_hints_v2 && n.error_hints_v2.length > 0)
            return { errorHints: n.error_hints_v2.slice(0, 5) };
    } catch (n) {
        let e = new d.A(n);
        if (429 === e.status)
            return {
                errorHints: [
                    {
                        type: Y.xv.RATE_LIMITED,
                        message: ee.intl.string(ee.t.Whhv4w),
                        connected_account_id: "",
                        connected_account_type: "",
                    },
                ],
            };
        let t = e.getAnyErrorMessage() ?? ee.intl.string(ee.t.xSCvBf);
        return {
            errorHints: [{ type: Y.xv.GENERIC, message: t, connected_account_id: "", connected_account_type: "" }],
        };
    }
    return { errorHints: [] };
}
async function er(e) {
    await l.Bo.post({ url: M.Rsh.QUEST_ON_CONSOLE_STOP(e), rejectWithError: !1 });
}
async function ea() {
    await l.Bo.del({ url: M.Rsh.QUESTS_RESET_RECENT_QUEST_COMPLETIONS, rejectWithError: !1 });
}
async function es() {
    if (W.A.isFetchingCurrentQuests) return;
    let e = [...W.A.quests.keys()];
    o.h.dispatch({ type: "QUESTS_FETCH_CURRENT_QUESTS_BEGIN" });
    try {
        let t = await l.Bo.get({ url: M.Rsh.QUESTS_CURRENT_QUESTS, rejectWithError: !1 }),
            n = t.body.quests,
            i = n.filter((e) => (0, H.s2)(e)).map((e) => (0, H.rO)(e)),
            r = t.body.quest_enrollment_blocked_until,
            a = t.body.quest_access_suspended_until,
            s = i.filter((e) => e.userStatus?.claimedAt != null || e.config.rewardsConfig.platforms.length > 0),
            d = n.map((e) => e.id),
            c = i.map((e) => e.id),
            u = d.filter((e) => !c.includes(e)),
            _ = s.map((e) => e.id),
            E = c.filter((e) => !_.includes(e)),
            A = e.filter((e) => !_.includes(e));
        D.A.addBreadcrumb({
            category: "quests.fetch",
            message: "fetchCurrentQuests completed",
            data: {
                rawCount: d.length,
                rawIds: d,
                validCount: _.length,
                validIds: _,
                prevQuestIds: e,
                droppedByConfigVersion: u,
                droppedByPlatformFilter: E,
                removedFromStore: A,
            },
        });
        let f = t.body.excluded_quests.map((e) => (0, H._g)(e));
        o.h.dispatch({
            type: "QUESTS_FETCH_CURRENT_QUESTS_SUCCESS",
            quests: s,
            excludedQuests: f,
            questEnrollmentBlockedUntil: r,
            questAccessSuspendedUntil: a,
        });
    } catch (e) {
        o.h.dispatch({ type: "QUESTS_FETCH_CURRENT_QUESTS_FAILURE", error: new d.A(e) });
    }
}
async function el(e) {
    let {
        questId: t,
        streamKey: n,
        applicationId: i,
        terminal: a = !1,
        executablePath: s,
        executableFingerprint: l,
    } = e;
    try {
        let e = await b.A.post({
            url: M.Rsh.QUESTS_HEARTBEAT(t),
            body: { stream_key: n, application_id: i, terminal: a, executable_path: s, executable_fingerprint: l },
            trackedActionData: {
                event: r.NetworkActionNames.QUEST_HEARTBEAT,
                properties: {
                    quest_id: t,
                    application_id: i,
                    terminal: a,
                    is_overlay: __OVERLAY__,
                    stack_trace: Error().stack ?? "",
                    is_playtime_eligible: !0,
                },
            },
            rejectWithError: !1,
        });
        o.h.dispatch({
            type: "QUESTS_SEND_HEARTBEAT_SUCCESS",
            userStatus: (0, H.tp)(e.body),
            questId: t,
            streamKey: n,
        });
    } catch (e) {
        o.h.dispatch({ type: "QUESTS_SEND_HEARTBEAT_FAILURE", error: new d.A(e), questId: t, streamKey: n });
    }
}
var eo =
    (((i = {}).SUCCESS = "success"),
    (i.UNKNOWN_ERROR = "unknown_error"),
    (i.PREVIOUS_IN_FLIGHT_REQUEST = "previous_in_flight_request"),
    i);
async function ed(e, t) {
    if (null != t.questContentCTA) {
        let n = t.questContentCTA;
        (0, u.r)({
            type: _.F.CLICK_INTERNAL,
            adCreativeType: a.p.QUEST,
            adCreativeId: e,
            questContentCTA: n,
            surfaceId: t.questContent,
            sourceQuestContent: t.sourceQuestContent,
            questContentPosition: t.questContentPosition,
            questContentRowIndex: t.questContentRowIndex,
        });
    }
    if ((e === Z.Fw && (0, N.u)(), W.A.isEnrolling(e))) return { type: "previous_in_flight_request" };
    o.h.dispatch({ type: "QUESTS_ENROLL_BEGIN", questId: e });
    try {
        let n = (0, J.L4)(t.questContent),
            i = (0, J.Gp)(t.questContent, e),
            r = await l.Bo.post({
                url: M.Rsh.QUESTS_ENROLL(e),
                body: {
                    location: t.questContent,
                    ...(0, J.Kc)(e, t.questContent),
                    metadata_sealed: null != n ? n : null,
                    traffic_metadata_sealed: null != i ? i : null,
                },
                rejectWithError: !0,
            }),
            a = (0, H.tp)(r.body);
        return (
            o.h.dispatch({ type: "QUESTS_ENROLL_SUCCESS", enrolledQuestUserStatus: a }),
            { type: "success", userStatus: a }
        );
    } catch {
        return (o.h.dispatch({ type: "QUESTS_ENROLL_FAILURE", questId: e }), { type: "unknown_error" });
    }
}
let ec = new Map();
async function eu(e) {
    if (!W.A.isFetchingRewardCode(e)) {
        o.h.dispatch({ type: "QUESTS_FETCH_REWARD_CODE_BEGIN", questId: e });
        try {
            let t = await l.Bo.get({ url: M.Rsh.QUESTS_REWARD_CODE(e), rejectWithError: !1 });
            o.h.dispatch({ type: "QUESTS_FETCH_REWARD_CODE_SUCCESS", questId: e, rewardCode: (0, H.Rd)(t.body) });
        } catch (t) {
            throw (o.h.dispatch({ type: "QUESTS_FETCH_REWARD_CODE_FAILURE", error: new d.A(t), questId: e }), t);
        }
    }
}
async function e_(e, t) {
    let n,
        i = W.A.isDismissingContent(e),
        r = (0, J.vy)(t);
    if (i || !r) return;
    o.h.dispatch({ type: "QUESTS_DISMISS_CONTENT_BEGIN", questId: e, content: t });
    let c = !1;
    try {
        let i = (0, J.Gp)(t, e),
            r = (0, J.Kc)(e, t),
            a = { ...r },
            d = { ...a, traffic_metadata_sealed: null != i ? i : null };
        n = { decisionData: a, metadataSealed: null, trafficMetadataSealed: d.traffic_metadata_sealed };
        try {
            r !== Z.K3 && (n.metadataSealed = (0, J.L4)(t, e) ?? null);
        } catch {}
        let u = await l.Bo.post({ url: M.Rsh.QUESTS_DISMISS_CONTENT(e, t), body: d, rejectWithError: !1 });
        ((c = !0),
            o.h.dispatch({ type: "QUESTS_DISMISS_CONTENT_SUCCESS", dismissedQuestUserStatus: (0, H.tp)(u.body) }),
            en.has(t) && (0, T.hs)(s.w.QUEST_DISMISSED, { quest_id: e }));
    } catch (r) {
        let i = new d.A(r);
        if ((o.h.dispatch({ type: "QUESTS_DISMISS_CONTENT_FAILURE", error: i, questId: e }), !c && null != n))
            try {
                (0, Q.j)(e, a.p.QUEST, t, n)(i);
            } catch {
                try {
                    et.error("Failed to dismiss ad content", i, { quest_id: e, content_id: t });
                } catch {}
            }
    }
}
function eE(e) {
    o.h.dispatch({ type: "QUESTS_DISMISS_PROGRESS_TRACKING_FAILURE_NOTICE", streamKey: e });
}
async function eA(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
    try {
        let n = await l.Bo.post({ url: M.Rsh.QUESTS_PREVIEW_COMPLETE(e), body: { percent: t }, rejectWithError: !1 });
        o.h.dispatch({ type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: (0, H.tp)(n.body) });
    } catch (t) {
        o.h.dispatch({ type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: new d.A(t), questId: e });
    }
}
async function ef(e) {
    try {
        let t = await l.Bo.del({ url: M.Rsh.QUESTS_PREVIEW_STATUS(e), body: {}, rejectWithError: !1 });
        o.h.dispatch({ type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: (0, H.tp)(t.body) });
    } catch (t) {
        o.h.dispatch({ type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: new d.A(t), questId: e });
    }
}
async function eh(e) {
    await l.Bo.del({
        url: M.Rsh.QUESTS_PREVIEW_STATUS(e),
        query: { ad_creative_type: a.p.QUEST_HOME_HERO },
        rejectWithError: !1,
    });
}
async function eI(e) {
    try {
        o.h.dispatch({ type: "QUESTS_DOCK_RESET_SOFT_DISMISSAL" });
        let t = await l.Bo.del({ url: M.Rsh.QUESTS_PREVIEW_DISMISSIBILITY(e), body: {}, rejectWithError: !1 });
        o.h.dispatch({ type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: (0, H.tp)(t.body) });
    } catch (t) {
        o.h.dispatch({ type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: new d.A(t), questId: e });
    }
}
function ep(e, t) {
    o.h.dispatch({ type: "QUESTS_PREVIEW_OVERRIDE", placement: e, questId: t });
}
function em(e, t) {
    o.h.dispatch({ type: "QUESTS_SELECT_TASK_PLATFORM", questId: e, platform: t });
}
async function eg() {
    if (!W.A.isFetchingClaimedQuests) {
        o.h.dispatch({ type: "QUESTS_FETCH_CLAIMED_QUESTS_BEGIN" });
        try {
            let e = (await l.Bo.get({ url: M.Rsh.QUESTS_CLAIMED_QUESTS, rejectWithError: !1 })).body.quests.map((e) =>
                (0, H.S)(e),
            );
            o.h.dispatch({ type: "QUESTS_FETCH_CLAIMED_QUESTS_SUCCESS", quests: e });
        } catch (e) {
            o.h.dispatch({ type: "QUESTS_FETCH_CLAIMED_QUESTS_FAILURE", error: new d.A(e) });
        }
    }
}
function eT(e, t, n) {
    o.h.dispatch({ type: "QUESTS_UPDATE_OPTIMISTIC_PROGRESS", questId: e, taskEventName: t, progress: n });
}
function eS(e) {
    o.h.dispatch({ type: "QUESTS_RESET_OPTIMISTIC_PROGRESS", questId: e });
}
async function eN(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = Date.now(),
        r = k.recordQuestRequestAttempt("/quests/decision", t, e);
    o.h.dispatch({ type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement: e });
    try {
        let s,
            d,
            c = await (0, h.Ht)(),
            u = await (0, f.sN)(),
            _ = (0, g.pc)(),
            I = null != _ ? _() : [],
            p = R.Ay.getGuildsTree(),
            T = I.filter((e) => {
                if ((0, S.tZ)(e)) return !1;
                let t = p.getNode(e);
                return t?.parentId == null || C.A.isFolderExpanded(t.parentId);
            }).slice(0, 100),
            N = new URLSearchParams({ placement: String(e) });
        (c?.uuid != null && N.append("client_heartbeat_session_id", c.uuid),
            null != u.uuid && N.append("client_ad_session_id", u.uuid),
            T.forEach((e) => N.append("visible_guild_ids", e)));
        let y = (
                await l.Bo.get({
                    url: `${M.Rsh.QUEST_FETCH_QUEST_TO_DELIVER}?${N.toString()}`,
                    rejectWithError: !1,
                    context: { connection_type: O.A.getType() },
                })
            ).body,
            D = !1;
        e === Y.p9.MOBILE_HOME_DOCK_AREA
            ? (D = X.getConfig({ location: "QuestActionCreators.fetchQuestToDeliver" }).enabled)
            : e === Y.p9.DESKTOP_ACCOUNT_PANEL_AREA &&
              (D = $.w.getConfig({ location: "QuestActionCreators.fetchQuestToDeliver" }).enabled);
        let b = y.creative?.creative_type !== a.p.BOUNTY || D ? y.creative : null,
            v = null,
            P = null;
        if (null != b)
            switch (b.creative_type) {
                case a.p.QUEST: {
                    let e = b.creative_content,
                        t = e.id,
                        i = y.user_status,
                        r = null != i && i.quest_id !== t;
                    ((s =
                        n && void 0 !== i && !r
                            ? (d = (0, H.rO)({
                                  id: t,
                                  config: e,
                                  user_status: i,
                                  targeted_content: [],
                                  preview: !1,
                                  traffic_metadata_sealed: y.traffic_metadata_sealed,
                              })).config
                            : (0, H.Yn)(e)),
                        (v = { type: a.p.QUEST, questId: s.id }),
                        n && (void 0 === i || r) && (await es()));
                    break;
                }
                case a.p.BOUNTY:
                case a.p.PLAYABLE:
                    v = (0, E.Y)(b);
                    break;
                case a.p.NO_FILL:
                    P = b.creative_content?.ad_content_id ?? null;
            }
        else {
            let e = y.quest;
            null != e && ((s = (0, H.Yn)(e)), (v = { type: a.p.QUEST, questId: s.id }), n && (await es()));
        }
        (o.h.dispatch({
            type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS",
            questWithUserStatus: d,
            quest: s,
            creative: v,
            isNoFill: b?.creative_type === a.p.NO_FILL,
            noFillAdContentId: P,
            adDecisionData: {
                ad_id: y.ad_identifiers?.ad_id,
                adset_id: y.ad_identifiers?.adset_id,
                ad_set_id: y.ad_identifiers?.ad_set_id,
                campaign_id: y.ad_identifiers?.campaign_id,
                creative_id: y.ad_identifiers?.creative_id,
                creative_type: y.ad_identifiers?.creative_type,
                decision_id: y.request_id,
                is_targeted: null != y.ad_identifiers,
            },
            metadataSealed: y.metadata_sealed,
            trafficMetadataSealed: y.traffic_metadata_sealed,
            provenanceMetadataSealed: y.provenance_metadata_sealed,
            adContext: y.ad_context,
            responseTtlSeconds: y.response_ttl_seconds,
            placement: e,
            fetchedAt: i,
        }),
            k.recordQuestRequestApiResponse(r, {
                wasSuccessful: !0,
                adRequestId: String(y.request_id),
                currentCreative: v,
                currentFetchedAt: i,
            }));
        let U = (0, A.K2)(v);
        if (null == v || null == U) return;
        (e === Y.p9.DESKTOP_ACCOUNT_PANEL_AREA && G.A.startTracking(U, v.type),
            L.default.track(M.HAw.QUEST_DECISION_RECEIVED, {
                ...(0, m.A)(),
                quest_id: v.type === a.p.QUEST ? U : null,
                ad_content_id: U,
                creative_type: v.type,
                caller_source: t,
                ad_request_id: String(y.request_id),
            }));
    } catch (n) {
        (k.recordQuestRequestApiResponse(r, { wasSuccessful: !1, currentFetchedAt: i }),
            L.default.track(M.HAw.QUEST_DECISION_ROUNDTRIP_ERROR, {
                ...(0, m.A)(),
                reason: n?.message ?? null,
                api_error: new d.A(n).getAnyErrorMessage(),
                caller_source: t,
            }),
            o.h.dispatch({ type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", error: new d.A(n), placement: e }));
    }
}
async function eC(e, t, n) {
    if (W.A.isFetchingEarnedQuestToDeliverByPlacement(t)) return;
    let i = W.A.earnedQuestForPlacement.get(t)?.earnedDecisionByQuestId,
        r = e.filter((e) => {
            let t = i?.get(e);
            return !(0, J.Oh)(t);
        });
    if (0 === r.length) return;
    let a = Date.now(),
        s = w.recordEarnedRequestAttempt(n);
    o.h.dispatch({ type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_BEGIN", content: t });
    try {
        let e = await (0, h.Ht)(),
            n = r.join(","),
            i = await l.Bo.get({ url: M.Rsh.QUEST_EARNED_DECISION(n, t, e?.uuid), rejectWithError: !1 }),
            d = i.body.quests,
            c = i.body.response_ttl_seconds,
            u = new Map(
                r.map((e) => {
                    let t = d?.[e];
                    return [e, null != t && (0, H.s2)(t) ? t : null];
                }),
            );
        (o.h.dispatch({
            type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_SUCCESS",
            serverQuests: u,
            content: t,
            fetchedAt: a,
            responseTtlSeconds: c,
        }),
            w.recordEarnedRequestApiResponse(s, {
                wasSuccessful: !0,
                requestId: i.body.request_id ?? null,
                fetchedAt: a,
            }));
    } catch (e) {
        (w.recordEarnedRequestApiResponse(s, { wasSuccessful: !1, fetchedAt: a }),
            o.h.dispatch({ type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_FAILURE", error: new d.A(e), content: t }));
    }
}
async function eO(e, t) {
    await b.A.post({
        url: M.Rsh.QUESTS_VIDEO_PROGRESS(e),
        body: { timestamp: t },
        trackedActionData: {
            event: r.NetworkActionNames.QUEST_VIDEO_PROGRESS,
            properties: { quest_id: e, timestamp_sec: t.toString(), stack_trace: Error().stack ?? "" },
        },
        rejectWithError: !1,
    });
}
async function eR(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = (0, V.tW)(e, V.fY.VIDEO_PLAYER_TRANSCRIPT, void 0, t);
    if (null == n) return void K.Ay.getState().setTranscriptAsset({ questId: e.id, fetchStatus: K.Lx.FAILURE });
    K.Ay.getState().setTranscriptAsset({ questId: e.id, fetchStatus: K.Lx.FETCHING });
    try {
        let t = await l.Bo.get({ url: n.url, rejectWithError: !0 });
        K.Ay.getState().setTranscriptAsset({ questId: e.id, fetchStatus: K.Lx.SUCCESS, text: t.text, url: n.url });
    } catch (t) {
        K.Ay.getState().setTranscriptAsset({ questId: e.id, fetchStatus: K.Lx.FAILURE });
    }
}
async function eL(e) {
    let t = await l.Bo.get({ url: M.Rsh.QUEST(e), rejectWithError: !1 });
    return (0, H.Yn)(t.body);
}
async function ey(e) {
    if (!W.A.isFetchingQuestPreview(e)) {
        o.h.dispatch({ type: "QUESTS_FETCH_PREVIEW_BEGIN", questId: e });
        try {
            let t = await l.Bo.get({ url: M.Rsh.QUEST_PREVIEW(e), rejectWithError: !1 });
            o.h.dispatch({ type: "QUESTS_FETCH_PREVIEW_SUCCESS", questId: e, quest: (0, H.rO)(t.body) });
        } catch (t) {
            throw (o.h.dispatch({ type: "QUESTS_FETCH_PREVIEW_FAILURE", error: new d.A(t), questId: e }), t);
        }
    }
}
let eD = 5 * y.A.Millis.MINUTE;
async function eb() {
    let e = Y.p9.QUEST_HOME_BANNER_DESKTOP;
    if (c.A.isFetchingAdToDeliverByPlacement(e) || !c.A.canRefreshAd(e)) return;
    let { enabled: t } = q.Y.getConfig({ location: Z.rE.QUEST_HOME_HERO }, { autoTrackExposure: !1 });
    if (t) {
        if ("focused" !== I.A.getState() || (0, A.sv)(c.A.getAdDecisionsForPlacement(e)[0])) return;
    } else {
        let e = c.A.getLastFetchedQuestHomeHero();
        if (null != e && Date.now() - e <= eD) return;
    }
    let n = Date.now();
    o.h.dispatch({ type: "QUESTS_FETCH_QUEST_HOME_HERO_BEGIN", placement: e });
    try {
        let t = await (0, h.Ht)(),
            i = await (0, f.sN)(),
            r = new URLSearchParams({ placement: String(e), num_decisions_requested: "1" });
        (t?.uuid != null && r.append("client_heartbeat_session_id", t.uuid),
            null != i.uuid && r.append("client_ad_session_id", i.uuid));
        let s = (
                await l.Bo.get({
                    url: `${M.Rsh.QUESTS_GET_DECISIONS}?${r.toString()}`,
                    rejectWithError: !1,
                    context: { connection_type: O.A.getType() },
                })
            ).body,
            d = s.decisions?.[0] ?? null,
            c = d?.creative ?? null,
            u = null;
        (null != c && c.creative_type === a.p.QUEST_HOME_HERO && (u = j(c)),
            o.h.dispatch({
                type: "QUESTS_FETCH_QUEST_HOME_HERO_SUCCESS",
                questHomeHero: u,
                adDecisionData: {
                    ad_id: d?.ad_identifiers?.ad_id,
                    ad_set_id: d?.ad_identifiers?.ad_set_id,
                    campaign_id: d?.ad_identifiers?.campaign_id,
                    creative_id: d?.ad_identifiers?.creative_id,
                    creative_type: d?.ad_identifiers?.creative_type,
                    decision_id: s.request_id,
                    is_targeted: d?.ad_identifiers != null,
                },
                metadataSealed: d?.metadata_sealed,
                trafficMetadataSealed: d?.traffic_metadata_sealed,
                provenanceMetadataSealed: d?.provenance_metadata_sealed,
                adContext: d?.ad_context,
                responseTtlSeconds: d?.response_ttl_seconds,
                placement: e,
                fetchedAt: n,
            }));
    } catch (t) {
        throw (o.h.dispatch({ type: "QUESTS_FETCH_QUEST_HOME_HERO_FAILURE", error: new d.A(t), placement: e }), t);
    }
}
async function ev(e) {
    let t = Y.p9.QUEST_HOME_BANNER_DESKTOP,
        n = Date.now();
    o.h.dispatch({ type: "QUESTS_FETCH_QUEST_HOME_HERO_BEGIN", placement: t });
    try {
        let i = new URLSearchParams([
                ["ad_creative_ids", e],
                ["placement", String(t)],
            ]),
            r = (await l.Bo.get({ url: `${M.Rsh.QUESTS_CREATIVE_PREVIEW}?${i.toString()}`, rejectWithError: !1 })).body,
            s = r.decisions?.[0] ?? null,
            d = s?.creative ?? null,
            c = null;
        (null != d && d.creative_type === a.p.QUEST_HOME_HERO && (c = j(d)),
            o.h.dispatch({
                type: "QUESTS_FETCH_QUEST_HOME_HERO_SUCCESS",
                questHomeHero: c,
                adDecisionData: {
                    ad_id: s?.ad_identifiers?.ad_id,
                    ad_set_id: s?.ad_identifiers?.ad_set_id,
                    campaign_id: s?.ad_identifiers?.campaign_id,
                    creative_id: s?.ad_identifiers?.creative_id,
                    creative_type: s?.ad_identifiers?.creative_type,
                    decision_id: r.request_id,
                    is_targeted: s?.ad_identifiers != null,
                },
                metadataSealed: s?.metadata_sealed,
                trafficMetadataSealed: s?.traffic_metadata_sealed,
                provenanceMetadataSealed: s?.provenance_metadata_sealed,
                adContext: s?.ad_context,
                responseTtlSeconds: s?.response_ttl_seconds,
                placement: t,
                fetchedAt: n,
            }));
    } catch (e) {
        throw (o.h.dispatch({ type: "QUESTS_FETCH_QUEST_HOME_HERO_FAILURE", error: new d.A(e), placement: t }), e);
    }
}
let eP = new Map();
async function eM(e, t, n, i) {
    if (null == i) {
        let i = ec.get(e);
        if (null != i) return i;
        let r = (async function (e, t, n) {
            try {
                return await (async function (e, t, n) {
                    o.h.dispatch({ type: "QUESTS_CLAIM_REWARD_BEGIN", questId: e });
                    try {
                        let i = (0, J.L4)(n),
                            r = (0, J.Gp)(n, e),
                            a = await l.Bo.post({
                                url: M.Rsh.QUESTS_CLAIM_REWARD(e),
                                body: {
                                    platform: t,
                                    location: n,
                                    ...(0, J.Kc)(e, n),
                                    metadata_sealed: null != i ? i : null,
                                    traffic_metadata_sealed: null != r ? r : null,
                                },
                                rejectWithError: !1,
                            }),
                            s = (0, H.Dv)(a.body);
                        return (
                            0 === s.errors.length
                                ? o.h.dispatch({ type: "QUESTS_CLAIM_REWARD_SUCCESS", questId: e, entitlements: s })
                                : o.h.dispatch({ type: "QUESTS_CLAIM_REWARD_FAILURE", error: s.errors, questId: e }),
                            s
                        );
                    } catch (t) {
                        throw (o.h.dispatch({ type: "QUESTS_CLAIM_REWARD_FAILURE", error: new d.A(t), questId: e }), t);
                    }
                })(e, t, n);
            } finally {
                ec.delete(e);
            }
        })(e, t, n);
        return (ec.set(e, r), r);
    }
    let r = await (function (e, t) {
        let n = eP.get(e.id);
        if (null != n) return n;
        let i = (async function (e, t) {
            try {
                return await (async function (e, t) {
                    o.h.dispatch({ type: "QUEST_SERIES_CLAIM_REWARD_BEGIN", heroId: e });
                    try {
                        let n = await (0, h.Ht)(),
                            i = (0, f.sN)(),
                            r = (0, J.L4)(t, e),
                            s = (0, J.Gp)(t, void 0, e),
                            d = await l.Bo.post({
                                url: M.Rsh.QUESTS_CREATIVES_CLAIM_REWARD(e),
                                body: {
                                    ad_creative_type: a.p.QUEST_HOME_HERO,
                                    decision_metadata_sealed: null != r ? r : null,
                                    traffic_metadata_sealed: null != s ? s : null,
                                    client_ad_session_id: i.uuid,
                                    client_heartbeat_session_id: n?.uuid,
                                },
                                rejectWithError: !1,
                            }),
                            c = (0, H.Dv)(d.body);
                        return (
                            0 === c.errors.length
                                ? o.h.dispatch({
                                      type: "QUEST_SERIES_CLAIM_REWARD_SUCCESS",
                                      heroId: e,
                                      entitlements: c,
                                  })
                                : o.h.dispatch({
                                      type: "QUEST_SERIES_CLAIM_REWARD_FAILURE",
                                      heroId: e,
                                      error: c.errors,
                                  }),
                            c
                        );
                    } catch (n) {
                        let t = new d.A(n);
                        throw (o.h.dispatch({ type: "QUEST_SERIES_CLAIM_REWARD_FAILURE", heroId: e, error: t }), t);
                    }
                })(e, t);
            } finally {
                eP.delete(e);
            }
        })(e.id, t);
        return (eP.set(e.id, i), i);
    })(i, Y.uF.QUEST_HOME_HERO);
    if (r.errors.length > 0) throw Error("Failed to claim quest series reward");
    return r;
}
function eU(e) {
    o.h.dispatch({ type: "UNENROLLED_ACTIVITY_QUEST_DISMISS", questId: e });
}
function ew(e, t) {
    o.h.dispatch({ type: "AD_CONTENT_MARK_SEEN", adCreativeType: e, contentIds: t });
}
function eG(e, t) {
    o.h.dispatch({ type: "AD_CONTENT_MARK_UNSEEN", adCreativeType: e, contentIds: t });
}
function ex(e) {
    o.h.dispatch({ type: "QUESTS_MARK_DISCOVERED", questId: e });
}
