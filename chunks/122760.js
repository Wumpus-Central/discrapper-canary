let i, r, a, s, l, o, d, c, u, _, E, A, f, h, I, p, m, g, T, S, N, C, O, R, y, L;
n.d(t, { A: () => el });
var b = n(435558),
    D = n(412703),
    v = n(440703),
    P = n(855986),
    M = n(73153),
    U = n(107195),
    w = n(856383),
    G = n(178540),
    x = n(506988),
    k = n(405670),
    F = n(851936),
    B = n(977416),
    V = n(247512),
    H = n(577090);
let j = new Map(),
    W = null,
    Y = null,
    K = new Map();
function $() {
    ((i = !1),
        (r = !1),
        (a = !1),
        (s = new Map()),
        (l = new Map()),
        (o = new Map()),
        (d = new Map()),
        (c = 0),
        (u = !1),
        (_ = new Set()),
        (E = new Set()),
        (A = new Set()),
        (f = new Set()),
        (h = new Set()),
        (I = new Set()),
        (j = new Map()),
        (m = new Map()),
        (g = new Map()),
        (T = new Map()),
        (S = new Map()),
        (N = new Map()),
        (p = new Set()),
        (C = new Map()),
        (O = new Map()),
        ei(),
        (R = null),
        (y = null),
        er(),
        (L = new Map()),
        (K = new Map()));
}
function z(e, t) {
    if (null != t.userStatus)
        for (let n of Object.values(t.userStatus?.progress ?? {}))
            !(0, b.isNil)(n) &&
                D.o.DESKTOP.has(n.eventName) &&
                (n.heartbeat?.lastBeatAt != null ? p.add(e) : n.heartbeat?.lastBeatAt == null && p.delete(e));
}
function X(e, t) {
    let n = (l = new Map(l)).get(e);
    if (null != n) {
        let i = { ...n, ...t };
        if ((z(e, t), l.set(e, i), L.has(e))) {
            let n = L.get(e);
            null != n && (L = new Map(L)).set(e, { ...n, ...t });
        }
    }
}
function q(e, t) {
    let n = new Map(m);
    (n.set(e, t), (m = n));
}
function Q(e) {
    let { entitlements: t } = e,
        n = t.items[0].tenantMetadata?.questRewards.reward;
    return n?.tag !== v.l.REWARD_CODE ? null : n.rewardCode;
}
function Z(e) {
    null != T.get(e) && (T = new Map(T)).delete(e);
}
function J(e) {
    let t = new Set(_);
    (t.delete(e), (_ = t));
}
function ee(e) {
    let t = new Set(f);
    (t.delete(e), (f = t));
}
function et(e) {
    let { adCreativeId: t } = e;
    ee(t);
}
function en() {
    (ei(),
        (function e() {
            let t, n;
            ((t = !1),
                (n = new Map(O)),
                l.forEach((e, i) => {
                    !0 !== n.get(i) && ((0, B.Ic)(e) ? (n.set(i, !0), (t = !0)) : n.has(i) || n.set(i, !1));
                }),
                t && ((O = n), es.emitChange()));
            let i = (0, B.v1)(Array.from(l.values()));
            if (null == i) return;
            let r = Math.max(5e3, i - Date.now() + 2e3);
            r > 864e6 ||
                (W = setTimeout(() => {
                    e();
                }, r));
        })());
}
function ei() {
    null != W && (clearTimeout(W), (W = null));
}
function er() {
    null != Y && (clearTimeout(Y), (Y = null));
}
$();
class ea extends P.Ay.Store {
    static displayName = "QuestStore";
    get quests() {
        return l;
    }
    get excludedQuests() {
        return o;
    }
    get claimedQuests() {
        return d;
    }
    get isFetchingCurrentQuests() {
        return i;
    }
    get isFetchingClaimedQuests() {
        return r;
    }
    isFetchingQuestPreview(e) {
        return I.has(e);
    }
    get hasSucceededFetchingCurrentQuests() {
        return u;
    }
    get lastFetchedCurrentQuests() {
        return c;
    }
    getQuestPreviewOverride(e) {
        let t = S.get(e);
        return null == t ? void 0 : l.get(t);
    }
    get questEnrollmentBlockedUntil() {
        return R;
    }
    get questAccessSuspendedUntil() {
        return y;
    }
    get isQuestAccessSuspended() {
        return null != y;
    }
    getFetchQuestPreviewError(e) {
        return K.get(e);
    }
    isEnrolling(e) {
        return _.has(e);
    }
    isClaimingReward(e) {
        return E.has(e);
    }
    isFetchingRewardCode(e) {
        return A.has(e);
    }
    isDismissingContent(e) {
        return f.has(e);
    }
    isAdContentDismissed(e) {
        return h.has(e);
    }
    getRewardCode(e) {
        return m.get(e);
    }
    getRewards(e) {
        return g.get(e);
    }
    getStreamHeartbeatFailure(e) {
        return T.get(e);
    }
    getQuest(e) {
        return l.get(e);
    }
    getQuestConfig(e) {
        return this.getQuest(e)?.config;
    }
    isProgressingOnDesktop(e) {
        return p.has(e);
    }
    selectedTaskPlatform(e) {
        return N.get(e) ?? null;
    }
    getOptimisticProgress(e, t) {
        return j.get(e)?.get(t);
    }
    getExpiredQuestsMap() {
        return O;
    }
    isQuestExpired(e) {
        return O.get(e) ?? !1;
    }
    getQuestLoadedViaPreview(e) {
        return L.get(e);
    }
    get isFetchingEarnedQuestToDeliver() {
        return a;
    }
    isFetchingEarnedQuestToDeliverByPlacement(e) {
        return s?.get(e) ?? !1;
    }
    get earnedQuestForPlacement() {
        return C;
    }
}
let es = new ea(M.h, {
        LOGOUT: function () {
            (ei(), er(), $(), k.Ay.getState().clearState(), G.A.getState().reset());
        },
        QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS: function (e) {
            let { questWithUserStatus: t } = e;
            if (null == t) return !1;
            let n = l.get(t.id),
                i = (function (e, t) {
                    if (null == e) return t;
                    if (null == t) return e;
                    let n = null == e.completedAt && null != t.completedAt;
                    for (let i of Object.keys(e.progress)) {
                        let r = e.progress[i];
                        if (null == r) continue;
                        let a = t.progress[i];
                        if (null == a || a.value < r.value || (null != r.completedAt && null == a.completedAt))
                            return e;
                        let s = r.heartbeat?.lastBeatAt,
                            l = a.heartbeat?.lastBeatAt;
                        if (
                            a.value === r.value &&
                            !n &&
                            (null != r.completedAt || null == a.completedAt) &&
                            null != s &&
                            (null == l || new Date(l).getTime() < new Date(s).getTime())
                        )
                            return e;
                    }
                    for (let n of ["enrolledAt", "completedAt", "claimedAt"])
                        if (null != e[n] && null == t[n]) return e;
                    return (e.dismissedQuestContent & ~t.dismissedQuestContent) != 0 ? e : t;
                })(n?.userStatus ?? null, t.userStatus),
                r = i === t.userStatus ? t : { ...t, userStatus: i };
            ((l = new Map(l).set(r.id, r)), z(r.id, r), (O = new Map(O).set(r.id, (0, B.Ic)(r))), en());
        },
        QUESTS_FETCH_CURRENT_QUESTS_BEGIN: function () {
            i = !0;
        },
        QUESTS_FETCH_CURRENT_QUESTS_SUCCESS: function (e) {
            let { quests: t, excludedQuests: n, questEnrollmentBlockedUntil: r, questAccessSuspendedUntil: a } = e,
                s = [...l.keys()],
                d = t.map((e) => e.id),
                _ = s.filter((e) => !d.includes(e));
            (_.length > 0 &&
                w.A.addBreadcrumb({
                    category: "quests.store",
                    message: `handleFetchCurrentQuestsSuccess: ${_.length} quest(s) removed during rebuild`,
                    data: { prevQuestIds: s, nextQuestIds: d, removedIds: _ },
                }),
                (c = Date.now()),
                (u = !0),
                (i = !1),
                (l = new Map()));
            let E = new Map();
            for (let e of t)
                (l.set(e.id, e),
                    E.set(e.id, (0, B.Ic)(e)),
                    e.targetedContent.includes(x.uF.QUEST_BAR) &&
                        (0, F.L)({ location: H.rE.QUESTS_STORE }).log(
                            `Delivered ${e.config.messages.questName} (${e.id})`,
                        ));
            for (let e of ((o = new Map()), n)) o.set(e.id, e);
            for (let e of L?.values()) l.has(e.id) || (l.set(e.id, e), E.set(e.id, (0, B.Ic)(e)));
            ((O = E),
                en(),
                (R = null != r ? new Date(r) : null),
                (y = null != a ? new Date(a) : null),
                (function () {
                    if ((er(), null == y)) return;
                    let e = y.getTime() - Date.now();
                    e > 864e6 ||
                        (Y = setTimeout(
                            () => {
                                ((Y = null), (y = null), es.emitChange());
                            },
                            Math.max(e, 0),
                        ));
                })());
        },
        QUESTS_FETCH_CURRENT_QUESTS_FAILURE: function () {
            ((c = 0), (i = !1));
        },
        QUESTS_FETCH_CLAIMED_QUESTS_BEGIN: function () {
            r = !0;
        },
        QUESTS_FETCH_CLAIMED_QUESTS_SUCCESS: function (e) {
            let { quests: t } = e;
            for (let e of ((r = !1), (d = new Map()), t)) d.set(e.id, e);
        },
        QUESTS_FETCH_CLAIMED_QUESTS_FAILURE: function () {
            r = !1;
        },
        QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_BEGIN: function (e) {
            let { content: t } = e;
            ((a = !0), (s = new Map(s)).set(t, !0));
        },
        QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_SUCCESS: function (e) {
            let { serverQuests: t, content: n, fetchedAt: i, responseTtlSeconds: r } = e;
            ((a = !1), (s = new Map(s)).set(n, !1));
            let o = (0, U.Ce)(r),
                d = C.get(n),
                c = new Map(d?.earnedDecisionByQuestId);
            for (let [e, n] of t)
                if ((c.set(e, { fetchedAt: i, ttlMillis: o, shouldDeliver: null != n }), null != n)) {
                    let t = l.get(e),
                        i = (0, V.rO)(n);
                    null != t ? X(e, i) : ((l = new Map(l)).set(e, i), (O = new Map(O)).set(e, (0, B.Ic)(i)));
                }
            C.set(n, { earnedDecisionByQuestId: c });
        },
        QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_FAILURE: function (e) {
            let { content: t } = e;
            ((a = !1), (s = new Map(s)).set(t, !1));
        },
        QUESTS_FETCH_PREVIEW_BEGIN: function (e) {
            let { questId: t } = e;
            ((I = new Set(I)).add(t), (K = new Map(K)).delete(t));
        },
        QUESTS_FETCH_PREVIEW_SUCCESS: function (e) {
            let { questId: t, quest: n } = e;
            ((I = new Set(I)).delete(t),
                (L = new Map(L)).set(t, n),
                (l = new Map(l)).set(t, n),
                (K = new Map(K)).delete(t));
        },
        QUESTS_FETCH_PREVIEW_FAILURE: function (e) {
            let { questId: t, error: n } = e;
            ((I = new Set(I)).delete(t), (K = new Map(K)).set(t, n));
        },
        QUESTS_SEND_HEARTBEAT_SUCCESS: function (e) {
            let { questId: t, streamKey: n, userStatus: i } = e;
            (p.add(t), X(t, { userStatus: i }), null != n && Z(n));
        },
        QUESTS_SEND_HEARTBEAT_FAILURE: function (e) {
            let { questId: t, streamKey: n } = e;
            null != n &&
                null == T.get(n) &&
                (T = new Map(T)).set(n, { questId: t, streamKey: n, firstFailedAt: Date.now() });
        },
        QUESTS_ENROLL_BEGIN: function (e) {
            let { questId: t } = e,
                n = new Set(_);
            (n.add(t), (_ = n));
        },
        QUESTS_ENROLL_SUCCESS: function (e) {
            let { enrolledQuestUserStatus: t } = e;
            (X(t.questId, { userStatus: t }), J(t.questId));
        },
        QUESTS_IN_PLATFORM_CHECK_SUCCESS: (e) => {
            let { userStatus: t } = e;
            X(t.questId, { userStatus: t });
        },
        QUESTS_ENROLL_FAILURE: function (e) {
            let { questId: t } = e;
            J(t);
        },
        QUESTS_FETCH_REWARD_CODE_BEGIN: function (e) {
            let { questId: t } = e,
                n = new Set(A);
            (n.add(t), (A = n));
        },
        QUESTS_FETCH_REWARD_CODE_SUCCESS: function (e) {
            let t,
                n,
                { questId: i, rewardCode: r } = e,
                a = new Set(A);
            (a.delete(i),
                (A = a),
                q(i, r),
                (t = l.get(i)),
                null != (n = t?.userStatus) &&
                    null == n.claimedAt &&
                    X(i, { userStatus: { ...n, claimedAt: r.claimedAt } }));
        },
        QUESTS_FETCH_REWARD_CODE_FAILURE: function (e) {
            let { questId: t } = e,
                n = new Set(A);
            (n.delete(t), (A = n));
        },
        QUESTS_CLAIM_REWARD_BEGIN: function (e) {
            let { questId: t } = e,
                n = new Set(E);
            (n.add(t), (E = n));
        },
        QUESTS_CLAIM_REWARD_SUCCESS: function (e) {
            let { questId: t, entitlements: n } = e,
                i = new Set(E);
            (i.delete(t), (E = i));
            let r = new Map(g);
            (r.set(t, n.items), (g = r));
            let a = l.get(t),
                s = a?.userStatus;
            if (null != s && null == s.claimedAt) {
                let e = Q({ entitlements: n });
                (null != e && q(t, e),
                    X(t, { userStatus: { ...s, claimedAt: n.claimedAt, claimedTier: e?.tier ?? null } }));
            }
        },
        QUESTS_CLAIM_REWARD_FAILURE: function (e) {
            let { questId: t } = e,
                n = new Set(E);
            (n.delete(t), (E = n));
        },
        QUEST_SERIES_CLAIM_REWARD_SUCCESS: function (e) {
            let { entitlements: t } = e,
                n = t.items.length > 0 ? Q({ entitlements: t }) : null;
            if (null == n) return !1;
            q(n.questId, n);
        },
        QUESTS_DISMISS_CONTENT_BEGIN: function (e) {
            let { questId: t } = e,
                n = new Set(f);
            (n.add(t), (f = n));
            let i = new Map(S),
                r = !1;
            for (let [e, n] of i) n === t && (i.delete(e), (r = !0));
            r && (S = i);
        },
        QUESTS_DISMISS_CONTENT_SUCCESS: function (e) {
            let { dismissedQuestUserStatus: t } = e;
            (X(t.questId, { userStatus: t }), ee(t.questId));
        },
        QUESTS_DISMISS_CONTENT_FAILURE: function (e) {
            let { questId: t } = e;
            ee(t);
        },
        AD_CONTENT_DISMISS_BEGIN: function (e) {
            let { adCreativeId: t } = e,
                n = new Set(f);
            (n.add(t), (f = n));
            let i = new Set(h);
            (i.add(t), (h = i));
        },
        AD_CONTENT_DISMISS_SUCCESS: et,
        AD_CONTENT_DISMISS_FAILURE: et,
        ADS_CREATIVE_PREVIEW_DELIVERY_STATE_RESET: function (e) {
            let { adCreativeId: t } = e;
            if (!h.has(t)) return !1;
            let n = new Set(h);
            (n.delete(t), (h = n));
        },
        ADS_PREVIEW_DELIVERY_STATE_LOOKBACK_RESET: function (e) {
            if (0 === h.size) return !1;
            h = new Set();
        },
        QUESTS_USER_STATUS_UPDATE: function (e) {
            let { user_status: t } = e,
                n = (0, F.L)({ location: H.rE.QUESTS_STORE });
            n.log(`Received user status update for ${t.quest_id}`, t);
            let i = (0, V.tp)(t);
            X(t.quest_id, { userStatus: i });
            let r = l.get(t.quest_id);
            if (null != r) {
                let e = (0, B.Ic)(r);
                O.get(t.quest_id) !== e && (O = new Map(O).set(t.quest_id, e));
            }
            0 === Object.keys(i.progress).length &&
                j.has(i.questId) &&
                (n.log(`Removing optimistic progress for ${i.questId}`), j.delete(i.questId));
        },
        STREAM_CLOSE: function (e) {
            let { streamKey: t } = e;
            Z(t);
        },
        QUESTS_DISMISS_PROGRESS_TRACKING_FAILURE_NOTICE: function (e) {
            let { streamKey: t } = e;
            Z(t);
        },
        QUESTS_PREVIEW_UPDATE_SUCCESS: function (e) {
            let { previewQuestUserStatus: t } = e;
            (X(t.questId, { userStatus: t }),
                null == t.claimedAt && (m = new Map(m)).delete(t.questId),
                null == t.enrolledAt && ((N = new Map(N)).delete(t.questId), k.Ay.getState().resetQuest(t.questId)));
            let n = l.get(t.questId);
            if (null != n) {
                let e = (0, B.Ic)(n);
                O.get(t.questId) !== e && (O = new Map(O).set(t.questId, e));
            }
        },
        QUESTS_PREVIEW_OVERRIDE: function (e) {
            let { placement: t, questId: n } = e,
                i = new Map(S);
            (i.get(t) === n ? i.delete(t) : i.set(t, n), (S = i));
        },
        QUESTS_SELECT_TASK_PLATFORM: function (e) {
            let { questId: t, platform: n } = e;
            ((N = new Map(N)), null == n ? N.delete(t) : N.set(t, n));
        },
        QUESTS_UPDATE_OPTIMISTIC_PROGRESS: function (e) {
            let { questId: t, taskEventName: n, progress: i } = e,
                r = j.get(t) ?? new Map();
            (r.set(n, i), j.set(t, r));
        },
        QUESTS_RESET_OPTIMISTIC_PROGRESS: function (e) {
            let { questId: t } = e;
            (j.has(t) && j.delete(t), k.Ay.getState().resetQuest(t));
        },
        QUESTS_USER_COMPLETION_UPDATE: function (e) {
            let { quest_enrollment_blocked_until: t } = e;
            R = null != t ? new Date(t) : null;
        },
    }),
    el = es;
