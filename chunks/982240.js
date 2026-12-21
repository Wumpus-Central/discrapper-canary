var i = n(635377),
    r = n.n(i),
    a = n(158390),
    s = n(855986),
    l = n(73153),
    o = n(287809),
    d = n(927813),
    c = n(682618),
    u = n(731309);
function _(e) {
    if (null != e) return (null != e.current_tier ? e.tier_obtained_at?.[e.current_tier] : void 0) ?? e.obtained_at;
}
let E = d.A.Millis.HOUR,
    f = new (r())({ max: 50 });
function A() {
    return {
        badges: new Map(),
        catalogFetched: !1,
        fetchError: !1,
        fetchedAt: null,
        driftBackoff: null,
        driftFetchGateUntil: null,
        acks: new Map(),
    };
}
function h(e, t, n) {
    let i = e.acks.get(t);
    return null != i && n < i;
}
class I extends s.Ay.Store {
    initialize() {
        this.waitFor(o.default);
    }
    static displayName = "BadgeDirectoryStore";
    getBadges(e) {
        let t = e ?? o.default.getCurrentUser()?.id;
        if (null == t) return [];
        let n = f.get(t);
        return null != n ? Array.from(n.badges.values()) : [];
    }
    hasCatalogFor(e) {
        return f.peek(e)?.catalogFetched ?? !1;
    }
    isCatalogStaleFor(e) {
        let t = f.peek(e)?.fetchedAt;
        return null == t || Date.now() - t >= E;
    }
    hasCatalogFetchErrorFor(e) {
        let t = e ?? o.default.getCurrentUser()?.id;
        return null != t && (f.peek(t)?.fetchError ?? !1);
    }
    getUnreadBadges(e) {
        return this.getBadges(e).filter((e) => !0 === e.has_updates);
    }
    getBadgeById(e, t) {
        let n = t ?? o.default.getCurrentUser()?.id;
        return null != n ? f.get(n)?.badges.get(e) : void 0;
    }
    getSingleRequirementProgress(e, t) {
        let n = this.getBadgeById(e, t)?.progress;
        if (null != n && 0 !== n.length) return n[0];
    }
    getCurrentTier(e, t) {
        let n = this.getBadgeById(e, t);
        if (n?.current_tier != null) return n.tiers.find((e) => e.key === n.current_tier);
    }
    getObtainedAt(e, t) {
        return _(this.getBadgeById(e, t));
    }
    getNextTier(e, t) {
        let n = this.getBadgeById(e, t);
        if (n?.next_tier != null) return n.tiers.find((e) => e.key === n.next_tier);
    }
    getRemainingToNextTier(e, t) {
        let n = this.getSingleRequirementProgress(e, t);
        return n?.threshold == null ? 0 : Math.max(0, n.threshold - n.current);
    }
}
let p = new I(l.h, {
    BADGE_DIRECTORY_FETCH_START: function (e) {
        let { userId: t } = e,
            n = f.get(t);
        null != n && (n.fetchError = !1);
    },
    BADGE_DIRECTORY_FETCH_SUCCESS: function (e) {
        let { userId: t, badges: n, requestedAt: i } = e,
            r = f.peek(t) ?? A();
        ((r.badges = new Map(
            n.map((e) => {
                let t = h(r, e.badge_id, i) ? r.badges.get(e.badge_id) : null;
                return [e.badge_id, t ?? e];
            }),
        )),
            (r.catalogFetched = !0),
            (r.fetchError = !1),
            (r.fetchedAt = Date.now()),
            f.set(t, r));
    },
    BADGE_DIRECTORY_FETCH_FAILURE: function (e) {
        let { userId: t } = e,
            n = f.peek(t) ?? A();
        ((n.fetchError = !0), f.set(t, n));
    },
    BADGE_FETCH_SUCCESS: function (e) {
        let { userId: t, badge: n, requestedAt: i } = e,
            r = f.peek(t) ?? A();
        if (h(r, n.badge_id, i)) return !1;
        (r.badges.set(n.badge_id, n), f.set(t, r));
    },
    BADGE_SUMMARY_FETCH_SUCCESS: function (e) {
        let { userId: t, badge: n, requestedAt: i } = e,
            r = f.peek(t) ?? A();
        if (h(r, n.badge_id, i)) return !1;
        let a = r.badges.get(n.badge_id);
        (r.badges.set(n.badge_id, {
            ...n,
            progress: n.progress ?? a?.progress,
            info_label: n.info_label ?? a?.info_label,
            stats: n.stats ?? a?.stats,
        }),
            f.set(t, r));
    },
    BADGE_ACK_SUCCESS: function (e) {
        let { userId: t, badgeId: n } = e,
            i = f.peek(t);
        if (null == i) return !1;
        i.acks.set(n, Date.now());
        let r = i.badges.get(n);
        if (r?.has_updates !== !0) return !1;
        i.badges.set(n, { ...r, has_updates: !1, previous_acked_tier: null });
    },
    USER_PROFILE_FETCH_SUCCESS: function (e) {
        let { userProfile: t } = e,
            n = t.user.id,
            i = f.get(n);
        if (null != i && i.catalogFetched)
            if (
                (t.badges ?? []).filter((e) => null != (0, u.w0)(e.id)).length !==
                Array.from(i.badges.values()).filter((e) => e.owned).length
            ) {
                let e = i.driftFetchGateUntil ?? 0;
                if (Date.now() >= e) {
                    let e = i.driftBackoff ?? new a.A(d.A.Millis.MINUTE, E, !0);
                    ((i.driftBackoff = e), (i.driftFetchGateUntil = Date.now() + e.fail()), (0, c.RS)(n));
                }
            } else (i.driftBackoff?.succeed(), (i.driftFetchGateUntil = null));
        return !1;
    },
    LOGOUT: function () {
        f.reset();
    },
});
n.d(
    t,
    {},
    {
        Ay: p,
        H5: _,
        rL: function (e) {
            return e?.requirements[0]?.threshold ?? 0;
        },
    },
);
