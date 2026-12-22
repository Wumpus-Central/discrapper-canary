let i;
n(321073);
var l = n(855986),
    r = n(73153),
    s = n(450827),
    a = n(343446),
    o = n(812020),
    u = n(253932),
    d = n(95701),
    c = n(695184),
    h = n(240248),
    g = n(427262),
    f = n(734057),
    A = n(153488),
    I = n(205761),
    p = n(696451),
    m = n(71393),
    E = n(994500),
    S = n(287809),
    C = n(652215);
let _ = !1,
    N = "",
    T = 0,
    y = [],
    v = !1,
    M = !1,
    R = !1,
    D = new Set(),
    O = null;
function x() {
    ((N = ""), (T = 0), (y = []), (D = new Set()), (_ = !1), (O = null), (M = !1), (R = !1));
}
function L(e) {
    return M !== e && ((M = e), !0);
}
function U(e) {
    return ((N = e), (T = 0), w());
}
function w() {
    if (!_) return !1;
    let e = f.A.getChannel(O);
    if (0 === N.trim().length)
        return (
            null != i && i.clearQuery(),
            (y = (function (e) {
                let t = S.default.getCurrentUser(),
                    n = [...E.A.getFriendIDs()];
                if (t?.isStaff()) {
                    let e = S.default.filter((e) => e.isStaff() && e.id !== t.id, !1).map((e) => e.id);
                    n = Array.from(new Set([...n, ...e]));
                }
                let i = null;
                {
                    i = new Set(m.A.getGuildIds());
                    let e = o.A.getUserAffinities()
                        .map((e) => e.otherUserId)
                        .filter((e) => e !== t?.id)
                        .filter((e) => !E.A.isBlockedOrIgnored(e))
                        .filter((e) => !E.A.isFriend(e));
                    n = Array.from(new Set([...n, ...e]));
                }
                return (
                    e?.isGroupDM() && (n = n.filter((t) => !e.recipients.includes(t))),
                    n
                        .reduce((e, n) => {
                            let l = S.default.getUser(n);
                            if (null == l || l.isProvisional || (l.bot && !(l.isStaff() && t?.isStaff()))) return e;
                            let r = { user: l, comparator: g.Ay.getName(l) };
                            if (null != i && !E.A.isFriend(l.id)) {
                                let n = G(l.id, i);
                                if (0 === n.length && !(l.isStaff() && t?.isStaff())) return e;
                                n.length > 0 && (r.mutualGuilds = n);
                            }
                            return (e.push(r), e);
                        }, [])
                        .sort(b)
                );
            })(e)),
            (R = !1),
            L(!1),
            !0
        );
    let t = S.default.getCurrentUser();
    (t?.isStaff(), c.A.requestMembers(null, N));
    let n = null != e ? e.recipients : [];
    if (null != i) {
        let e, t, l;
        i.setQuery({
            query: N,
            filters: void 0,
            blacklist: n,
            boosters:
                ((t = Math.max(
                    ...(e = I.A.getFrequentlyWithoutFetchingLatest().filter((e) => e instanceof d.cq && e.isDM())).map(
                        (e) => {
                            let { id: t } = e;
                            return I.A.getScoreWithoutFetchingLatest(t);
                        },
                    ),
                )),
                (l = {}),
                e.forEach((e) => {
                    let n = I.A.getScoreWithoutFetchingLatest(e.id),
                        i = e.getRecipientId(),
                        r = 0.2 * !!E.A.isFriend(i),
                        s = 0.1 * (null != f.A.getDMFromUserId(i));
                    l[i] = 1 + n / t + r + s;
                }),
                l),
        });
        let r = R;
        return ((R = !0), !r);
    }
    return !1;
}
function P() {
    if (!_) return !1;
    let e = v;
    return (v = E.A.getFriendCount() > 0) !== e;
}
function b(e, t) {
    if (A.A.hasConsented(C.YAq.PERSONALIZATION)) {
        let n = o.A.getUserAffinity(e.user.id)?.communicationProbability ?? 0,
            i = o.A.getUserAffinity(t.user.id)?.communicationProbability ?? 0;
        if (n !== i) return i - n;
    }
    return (0, h.sS)(g.Ay.getName(e.user).toLocaleLowerCase()).localeCompare(
        (0, h.sS)(g.Ay.getName(t.user).toLocaleLowerCase()),
    );
}
function G(e, t) {
    let n = u.$s.getSetting(),
        i = [];
    for (let l of t) {
        if (n.includes(l) || !p.Ay.isMember(l, e)) continue;
        let t = m.A.getGuild(l);
        null != t && i.push(t);
    }
    return i;
}
function F(e) {
    let { query: t, results: n } = e;
    if (!_ || "" === N) return;
    let l = S.default.getCurrentUser(),
        r = new Set(m.A.getGuildIds()),
        s = [];
    for (let { id: e, comparator: t } of n) {
        if (null != l && e === l.id) continue;
        let n = S.default.getUser(e);
        if (null == n || n.isProvisional || (n.bot && !(n.isStaff() && l?.isStaff()))) continue;
        let i = { user: n, comparator: t };
        if (null != r && !E.A.isFriend(n.id)) {
            let e = G(n.id, r);
            if (0 === e.length && !(n.isStaff() && l?.isStaff())) continue;
            e.length > 0 && (i.mutualGuilds = e);
        }
        s.push(i);
    }
    ((y = s), (R = t !== N || i?.hasQueuedQuery() === !0), Y.emitChange());
}
function j() {
    return (null != i && (i.destroy(), (i = null)), s.A.getUserSearchContext(F, 1e3));
}
function k(e) {
    if (e.key !== C.TLS) return !1;
    ((_ = !0), P(), (i = j()), (O = null), U(""));
}
function V(e) {
    if (e.key !== C.TLS) return !1;
    H();
}
function H() {
    (null != i && (i.destroy(), (i = null)), x());
}
function B() {
    return !!_ && w();
}
class W extends l.Ay.Store {
    static displayName = "PrivateChannelRecipientsInviteStore";
    initialize() {
        (this.waitFor(f.A, A.A, a.A, I.A, p.Ay, m.A, E.A, o.A, S.default),
            this.syncWith([S.default, f.A], w),
            this.syncWith([o.A], B),
            this.syncWith([E.A], P));
    }
    getResults() {
        return y;
    }
    hasFriends() {
        return v;
    }
    getSelectedUsers() {
        return D;
    }
    getQuery() {
        return N;
    }
    getState() {
        return {
            query: N,
            selectedRow: T,
            selectedUsers: D,
            results: y,
            hasFriends: v,
            isLoading: M,
            isUserSearchPending: R,
        };
    }
}
let Y = new W(r.h, {
    CONNECTION_OPEN: function () {
        x();
    },
    GUILD_MEMBERS_CHUNK_BATCH: function (e) {
        return !!_ && L(!1);
    },
    GUILD_MEMBERS_REQUEST: function (e) {
        let { query: t } = e;
        return !!_ && t === N.toLocaleLowerCase() && L(!0);
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t, channelId: n } = e;
        if (null != t) return !1;
        let i = _;
        return (x(), (_ = i), (O = n), w());
    },
    MODAL_PUSH: k,
    SHOW_ACTION_SHEET: k,
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_OPEN: function (e) {
        ((_ = !0), P(), (i = j()), (O = e.channelId), U(""));
    },
    MODAL_POP: V,
    HIDE_ACTION_SHEET: V,
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_CLOSE: H,
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_QUERY: function (e) {
        ((O = e.channelId), U(e.query));
    },
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_SELECT: function (e) {
        T = e.row;
    },
    PRIVATE_CHANNEL_RECIPIENTS_ADD_USER: function (e) {
        let { userId: t } = e;
        (D.add(t), (D = new Set(D)));
    },
    PRIVATE_CHANNEL_RECIPIENTS_REMOVE_USER: function (e) {
        let { userId: t } = e;
        (D.delete(t), (D = new Set(D)));
    },
});
n.d(t, {}, { A: Y });
