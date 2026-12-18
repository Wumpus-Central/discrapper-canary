n(321073);
var i = n(855986),
    r = n(73153),
    a = n(343446),
    s = n(698441),
    l = n(432005),
    o = n(383233),
    d = n(994500),
    c = n(287809),
    u = n(661191),
    _ = n(322387),
    E = n(995273),
    f = n(652215);
let A = {
    loading: !1,
    initialized: !1,
    errored: !1,
    isDataStale: !1,
    notifCenterItems: [],
    staleNotifCenterItems: [],
    notifCenterIds: new Set(),
    notifCenterLocalItems: [],
    paginationHasMore: !0,
    paginationCursor: void 0,
    notifCenterActive: !1,
    notifCenterTabFocused: !1,
};
function h(e) {
    return null != e.id && null != e.type;
}
function I() {
    let { keepLocalItems: e = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    A = {
        loading: !1,
        initialized: !1,
        errored: !1,
        isDataStale: !1,
        notifCenterItems: [],
        staleNotifCenterItems: [],
        notifCenterIds: new Set(),
        notifCenterLocalItems: e ? A.notifCenterLocalItems : [],
        paginationHasMore: !0,
        paginationCursor: void 0,
        notifCenterActive: !1,
        notifCenterTabFocused: !1,
    };
}
function p() {
    I({ keepLocalItems: !0 });
}
function m(e) {
    return {
        ...e,
        kind: "notification-center-item",
        message: null != e.message ? (0, l.rh)(e.message) : void 0,
        applicationId: null != e.application ? e.application.id : void 0,
    };
}
function g(e) {
    let t = "NOTIFICATION_CENTER_ITEM_CREATE" === e.type ? m(e.item) : e.item;
    if (!A.initialized || !h(t) || A.notifCenterIds.has(t.id)) return !1;
    (A.notifCenterIds.add(t.id),
        (A.notifCenterItems = [t, ...A.notifCenterItems]),
        A.notifCenterItems.sort((e, t) => u.default.compare(t.id, e.id)));
}
function T(e, t) {
    A.notifCenterItems = A.notifCenterItems.map((n) => (e.includes(n.id) ? { ...n, acked: t } : n)).filter(h);
}
function S(e, t, n) {
    return e.type === t && e.other_user?.id === n;
}
function N(e, t, n, i) {
    return S(e, t, n) && e.applicationId === i;
}
function C(e) {
    let { relationship: t } = e,
        { id: n, type: i, isSpamRequest: r, userIgnored: a, user: s, since: l, originApplicationId: o } = t;
    if (i === f.eA$.PENDING_INCOMING && !r && !a) {
        if (null == l) return null;
        if (null != s) {
            let e = c.default.getUser(s.id);
            null != e && (A.notifCenterLocalItems = [...A.notifCenterLocalItems, (0, E.Qi)(e, l, o)]);
        }
    }
    (i !== f.eA$.FRIEND ||
        null == t.user ||
        a ||
        (A.notifCenterLocalItems = A.notifCenterLocalItems.map((e) =>
            S(e, _.Uo.INCOMING_FRIEND_REQUESTS, t.user.id)
                ? {
                      ...e,
                      acked: !0,
                      forceUnacked: !1,
                      local_id: `incoming_friend_requests_accepted_${s.id}_${e.id}`,
                      type: _.Uo.INCOMING_FRIEND_REQUESTS_ACCEPTED,
                  }
                : e,
        )),
        (i === f.eA$.BLOCKED || a) &&
            (A.notifCenterLocalItems = A.notifCenterLocalItems.filter(
                (e) =>
                    !S(e, _.Uo.INCOMING_FRIEND_REQUESTS, n) &&
                    !S(e, _.Uo.INCOMING_FRIEND_REQUESTS_ACCEPTED, n) &&
                    !S(e, _.Uo.INCOMING_GAME_FRIEND_REQUESTS, n) &&
                    !S(e, _.Uo.INCOMING_GAME_FRIEND_REQUESTS_ACCEPTED, n),
            )));
}
function O(e) {
    (0, s.AZ)(e) &&
        (A.notifCenterItems = A.notifCenterItems.map((t) =>
            t.type === _.hW.GUILD_SCHEDULED_EVENT_STARTED && t.guild_scheduled_event_id === e.id
                ? { ...t, disable_action: !0 }
                : t,
        ));
}
class R extends i.Ay.PersistedStore {
    static displayName = "NotificationCenterItemsStore";
    static persistKey = "NotificationCenterItemsStore_v2";
    initialize(e) {
        if ((this.waitFor(c.default, d.A, a.A), null != e)) {
            let t = e.notifCenterItems.map(function (e) {
                return { ...e, message: null != e.message ? new o.Ay(e.message) : void 0 };
            });
            t.length > 0 &&
                (A = { ...A, initialized: !0, isDataStale: !0, notifCenterItems: [], staleNotifCenterItems: t });
        }
    }
    getState() {
        function e(e) {
            return { ...e, message: null != e.message ? e.message.toJS() : void 0 };
        }
        return {
            ...A,
            notifCenterItems: A.notifCenterItems.map(e),
            staleNotifCenterItems: A.staleNotifCenterItems.map(e),
        };
    }
    get loading() {
        return A.loading;
    }
    get initialized() {
        return A.initialized;
    }
    get items() {
        return A.isDataStale ? A.staleNotifCenterItems : A.notifCenterItems;
    }
    get hasMore() {
        return A.paginationHasMore;
    }
    get cursor() {
        return A.paginationCursor;
    }
    get errored() {
        return A.errored;
    }
    get active() {
        return A.notifCenterActive;
    }
    get localItems() {
        return A.notifCenterLocalItems;
    }
    get tabFocused() {
        return A.notifCenterTabFocused;
    }
}
let y = new R(r.h, {
    CONNECTION_OPEN: function (e) {
        I();
        let t = [],
            n = new Set();
        (e.relationships.forEach((e) => {
            let { id: i, type: r, since: a, is_spam_request: s, user_ignored: l, origin_application_id: o } = e;
            if ((l && n.add(i), r !== f.eA$.PENDING_INCOMING || s || l || null == a)) return null;
            let d = c.default.getUser(i);
            if (null == d) return null;
            t.push((0, E.Qi)(d, a, o));
        }),
            e.gameRelationships.forEach((e) => {
                let { type: i, id: r, application_id: a, since: s } = e;
                if (i !== f.eA$.PENDING_INCOMING || n.has(r)) return;
                let l = c.default.getUser(r);
                null != l && t.push((0, E.KS)(l, s, a));
            }),
            e.guilds.forEach((e) => {
                e.guild_scheduled_events.forEach((e) => {
                    O(e);
                });
            }),
            (A.notifCenterLocalItems = t));
    },
    LOGOUT: () => I(),
    NOTIFICATION_CENTER_ITEMS_ACK: function (e) {
        let { ids: t } = e;
        T(t, !0);
    },
    NOTIFICATION_CENTER_ITEMS_ACK_FAILURE: function (e) {
        let { ids: t } = e;
        T(t, !1);
    },
    GUILD_SCHEDULED_EVENT_UPDATE: function (e) {
        let { guildScheduledEvent: t } = e;
        O(t);
    },
    NOTIFICATION_CENTER_ITEM_CREATE: g,
    NOTIFICATION_CENTER_ITEM_DELETE: function (e) {
        let { id: t } = e;
        if (!A.notifCenterIds.has(t)) return !1;
        (A.notifCenterIds.delete(t), (A.notifCenterItems = A.notifCenterItems.filter((e) => e.id !== t)));
    },
    NOTIFICATION_CENTER_ITEM_DELETE_FAILURE: g,
    LOAD_NOTIFICATION_CENTER_ITEMS: function () {
        A.loading = !0;
    },
    LOAD_NOTIFICATION_CENTER_ITEMS_FAILURE: function () {
        ((A.loading = !1), (A.initialized = !0), (A.errored = !0));
    },
    LOAD_NOTIFICATION_CENTER_ITEMS_SUCCESS: function (e) {
        let { items: t, hasMore: n, cursor: i } = e;
        A.loading &&
            ((A.loading = !1),
            (A.initialized = !0),
            (A.errored = !1),
            (A.isDataStale = !1),
            (null != i && A.notifCenterIds.has(i)) ||
                ((A.paginationHasMore = t.length > 0 && n), (A.paginationCursor = t.length > 0 ? i : void 0)),
            (A.notifCenterItems = [...A.notifCenterItems, ...t.map(m).filter((e) => !A.notifCenterIds.has(e.id))]),
            A.notifCenterItems.sort((e, t) => u.default.compare(t.id, e.id)),
            t.forEach((e) => A.notifCenterIds.add(e.id)));
    },
    RESET_NOTIFICATION_CENTER: () => p(),
    NOTIFICATION_CENTER_SET_ACTIVE: function (e) {
        let { active: t } = e;
        A.notifCenterActive = t;
    },
    NOTIFICATION_CENTER_TAB_FOCUSED: function (e) {
        let { focused: t } = e;
        A.notifCenterTabFocused = t;
    },
    RELATIONSHIP_ADD: C,
    RELATIONSHIP_UPDATE: C,
    RELATIONSHIP_REMOVE: function (e) {
        A.notifCenterLocalItems = A.notifCenterLocalItems.filter(
            (t) =>
                !S(t, _.Uo.INCOMING_FRIEND_REQUESTS, e.relationship.id) &&
                !S(t, _.Uo.INCOMING_FRIEND_REQUESTS_ACCEPTED, e.relationship.id),
        );
    },
    GAME_RELATIONSHIP_ADD: function (e) {
        let { gameRelationship: t } = e,
            { id: n, type: i, since: r, applicationId: a } = t;
        if (d.A.isBlockedOrIgnored(n)) return !1;
        if (i === f.eA$.PENDING_INCOMING) {
            let e = c.default.getUser(n);
            null != r && null != e && (A.notifCenterLocalItems = [...A.notifCenterLocalItems, (0, E.KS)(e, r, a)]);
        } else {
            if (i !== f.eA$.FRIEND) return !1;
            A.notifCenterLocalItems = A.notifCenterLocalItems.map((e) =>
                N(e, _.Uo.INCOMING_GAME_FRIEND_REQUESTS, n, a)
                    ? {
                          ...e,
                          acked: !0,
                          forceUnacked: !1,
                          local_id: `incoming_game_friend_requests_accepted_${n}_${e.id}`,
                          type: _.Uo.INCOMING_GAME_FRIEND_REQUESTS_ACCEPTED,
                      }
                    : e,
            );
        }
    },
    GAME_RELATIONSHIP_REMOVE: function (e) {
        let { userId: t, applicationId: n } = e;
        A.notifCenterLocalItems = A.notifCenterLocalItems.filter(
            (e) =>
                !N(e, _.Uo.INCOMING_GAME_FRIEND_REQUESTS, t, n) &&
                !N(e, _.Uo.INCOMING_GAME_FRIEND_REQUESTS_ACCEPTED, t, n),
        );
    },
    NOTIFICATION_CENTER_ITEM_COMPLETED: function (e) {
        let { item_enum: t } = e;
        A.notifCenterItems = A.notifCenterItems
            .map((e) => (e.item_enum === t ? { ...e, completed: !0, acked: !0 } : e))
            .filter(h);
    },
    SET_RECENT_MENTIONS_FILTER: () => p(),
    MOBILE_NATIVE_UPDATE_CHECK_FINISHED: function (e) {
        let { newBuild: t } = e;
        if (null !== t) {
            let e = (0, E._u)(t);
            void 0 === A.notifCenterLocalItems.find((t) => t.local_id === e.local_id) &&
                (A.notifCenterLocalItems = [...A.notifCenterLocalItems.filter((t) => t.type !== e.type), e]);
        }
    },
    APPLICATIONS_FETCH_SUCCESS: function (e) {
        let { unknownApplicationIds: t } = e;
        if (null == t) return;
        let n = new Set(t);
        A.notifCenterLocalItems = A.notifCenterLocalItems.filter(
            (e) => null == e.applicationId || !n.has(e.applicationId),
        );
    },
});
n.d(t, {}, { A: y });
