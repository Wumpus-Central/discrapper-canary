var i = n(435558),
    r = n(635377),
    a = n.n(r),
    s = n(158390),
    l = n(855986),
    o = n(73153),
    d = n(287809),
    u = n(927813),
    c = n(682618),
    _ = n(731309);
function E(e) {
    if (null != e) return (null != e.current_tier ? e.tier_obtained_at?.[e.current_tier] : void 0) ?? e.obtained_at;
}
let f = u.A.Millis.HOUR,
    A = new (a())({ max: 50 });
function h() {
    return {
        badges: new Map(),
        catalogFetched: !1,
        fetchError: !1,
        fetchedAt: null,
        driftBackoff: null,
        driftFetchGateUntil: null,
        invalidatedAt: null,
        appliedRequestedAt: null,
        acks: new Map(),
    };
}
function I(e, t, n) {
    let i = e.acks.get(t);
    return null != i && n < i;
}
function p(e, t, n) {
    (null != t &&
        t.owned === n.owned &&
        t.obtained_at === n.obtained_at &&
        (0, i.isEqual)(t.tier_obtained_at, n.tier_obtained_at)) ||
        (e.invalidatedAt = Date.now());
}
class m extends l.Ay.Store {
    initialize() {
        this.waitFor(d.default);
    }
    static displayName = "BadgeDirectoryStore";
    getBadges(e) {
        let t = e ?? d.default.getCurrentUser()?.id;
        if (null == t) return [];
        let n = A.get(t);
        return null != n ? Array.from(n.badges.values()) : [];
    }
    hasCatalogFor(e) {
        return A.peek(e)?.catalogFetched ?? !1;
    }
    isCatalogStaleFor(e) {
        let t = A.peek(e)?.fetchedAt;
        return null == t || Date.now() - t >= f;
    }
    getInvalidatedAt(e) {
        return A.peek(e)?.invalidatedAt ?? null;
    }
    hasCatalogFetchErrorFor(e) {
        let t = e ?? d.default.getCurrentUser()?.id;
        return null != t && (A.peek(t)?.fetchError ?? !1);
    }
    getUnreadBadges(e) {
        return this.getBadges(e).filter((e) => !0 === e.has_updates);
    }
    getBadgeById(e, t) {
        let n = t ?? d.default.getCurrentUser()?.id;
        return null != n ? A.get(n)?.badges.get(e) : void 0;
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
        return E(this.getBadgeById(e, t));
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
let g = new m(o.h, {
    BADGE_DIRECTORY_FETCH_START: function (e) {
        let { userId: t } = e,
            n = A.get(t);
        null != n && (n.fetchError = !1);
    },
    BADGE_DIRECTORY_FETCH_SUCCESS: function (e) {
        let { userId: t, badges: n, requestedAt: i } = e,
            r = A.peek(t) ?? h();
        if (null != r.appliedRequestedAt && i < r.appliedRequestedAt) return !1;
        ((r.appliedRequestedAt = i),
            (r.badges = new Map(
                n.map((e) => {
                    let t = I(r, e.badge_id, i) ? r.badges.get(e.badge_id) : null;
                    return [e.badge_id, t ?? e];
                }),
            )),
            (r.catalogFetched = !0),
            (r.fetchError = !1),
            (r.fetchedAt = Date.now()),
            null != r.invalidatedAt && i > r.invalidatedAt && (r.invalidatedAt = null),
            A.set(t, r));
    },
    BADGE_DIRECTORY_FETCH_FAILURE: function (e) {
        let { userId: t } = e,
            n = A.peek(t) ?? h();
        ((n.fetchError = !0), A.set(t, n));
    },
    BADGE_FETCH_SUCCESS: function (e) {
        let { userId: t, badge: n, requestedAt: i } = e,
            r = A.peek(t) ?? h();
        if (I(r, n.badge_id, i)) return !1;
        (p(r, r.badges.get(n.badge_id), n), r.badges.set(n.badge_id, n), A.set(t, r));
    },
    BADGE_SUMMARY_FETCH_SUCCESS: function (e) {
        let { userId: t, badge: n, requestedAt: i } = e,
            r = A.peek(t) ?? h();
        if (I(r, n.badge_id, i)) return !1;
        let a = r.badges.get(n.badge_id);
        (p(r, a, n),
            r.badges.set(n.badge_id, {
                ...n,
                progress: n.progress ?? a?.progress,
                info_label: n.info_label ?? a?.info_label,
                stats: n.stats ?? a?.stats,
            }),
            A.set(t, r));
    },
    BADGE_ACK_SUCCESS: function (e) {
        let { userId: t, badgeId: n } = e,
            i = A.peek(t);
        if (null == i) return !1;
        i.acks.set(n, Date.now());
        let r = i.badges.get(n);
        if (r?.has_updates !== !0) return !1;
        i.badges.set(n, { ...r, has_updates: !1, previous_acked_tier: null });
    },
    USER_PROFILE_FETCH_SUCCESS: function (e) {
        let { userProfile: t } = e,
            n = t.user.id,
            i = A.get(n);
        if (null != i && i.catalogFetched)
            if (
                (t.badges ?? []).filter((e) => null != (0, _.w0)(e.id)).length !==
                Array.from(i.badges.values()).filter((e) => e.owned).length
            ) {
                let e = i.driftFetchGateUntil ?? 0;
                if (Date.now() >= e) {
                    let e = i.driftBackoff ?? new s.A(u.A.Millis.MINUTE, f, !0);
                    ((i.driftBackoff = e), (i.driftFetchGateUntil = Date.now() + e.fail()), (0, c.RS)(n));
                }
            } else (i.driftBackoff?.succeed(), (i.driftFetchGateUntil = null));
        return !1;
    },
    LOGOUT: function () {
        A.reset();
    },
});
n.d(
    t,
    {},
    {
        Ay: g,
        H5: E,
        rL: function (e) {
            return e?.requirements[0]?.threshold ?? 0;
        },
    },
);
