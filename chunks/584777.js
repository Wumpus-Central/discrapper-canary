let i;
n(321073);
var r = n(855986),
    l = n(73153),
    s = n(450827),
    a = n(343446),
    o = n(812020),
    u = n(253932),
    c = n(95701),
    d = n(695184),
    h = n(240248),
    f = n(427262),
    g = n(734057),
    p = n(153488),
    m = n(205761),
    A = n(696451),
    C = n(71393),
    E = n(994500),
    _ = n(287809),
    S = n(652215);
let N = !1,
    y = "",
    R = 0,
    I = [],
    v = !1,
    T = !1,
    P = !1,
    M = new Set(),
    D = null;
function w() {
    ((y = ""), (R = 0), (I = []), (M = new Set()), (N = !1), (D = null), (T = !1), (P = !1));
}
function x(e) {
    return T !== e && ((T = e), !0);
}
function b(e) {
    return ((y = e), (R = 0), L());
}
function L() {
    if (!N) return !1;
    let e = g.A.getChannel(D);
    if (0 === y.trim().length)
        return (
            null != i && i.clearQuery(),
            (I = (function (e) {
                let t = _.default.getCurrentUser(),
                    n = [...E.A.getFriendIDs()];
                if (t?.isStaff()) {
                    let e = _.default.filter((e) => e.isStaff() && e.id !== t.id, !1).map((e) => e.id);
                    n = Array.from(new Set([...n, ...e]));
                }
                let i = null;
                {
                    i = new Set(C.A.getGuildIds());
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
                            let r = _.default.getUser(n);
                            if (null == r || r.isProvisional || (r.bot && !(r.isStaff() && t?.isStaff()))) return e;
                            let l = { user: r, comparator: f.Ay.getName(r) };
                            if (null != i && !E.A.isFriend(r.id)) {
                                let n = j(r.id, i);
                                if (0 === n.length && !(r.isStaff() && t?.isStaff())) return e;
                                n.length > 0 && (l.mutualGuilds = n);
                            }
                            return (e.push(l), e);
                        }, [])
                        .sort(U)
                );
            })(e)),
            (P = !1),
            x(!1),
            !0
        );
    let t = _.default.getCurrentUser();
    (t?.isStaff(), d.A.requestMembers(null, y));
    let n = null != e ? e.recipients : [];
    if (null != i) {
        let e, t, r;
        i.setQuery({
            query: y,
            filters: void 0,
            blacklist: n,
            boosters:
                ((t = Math.max(
                    ...(e = m.A.getFrequentlyWithoutFetchingLatest().filter((e) => e instanceof c.cq && e.isDM())).map(
                        (e) => {
                            let { id: t } = e;
                            return m.A.getScoreWithoutFetchingLatest(t);
                        },
                    ),
                )),
                (r = {}),
                e.forEach((e) => {
                    let n = m.A.getScoreWithoutFetchingLatest(e.id),
                        i = e.getRecipientId(),
                        l = 0.2 * !!E.A.isFriend(i),
                        s = 0.1 * (null != g.A.getDMFromUserId(i));
                    r[i] = 1 + n / t + l + s;
                }),
                r),
        });
        let l = P;
        return ((P = !0), !l);
    }
    return !1;
}
function O() {
    if (!N) return !1;
    let e = v;
    return (v = E.A.getFriendCount() > 0) !== e;
}
function U(e, t) {
    if (p.A.hasConsented(S.YAq.PERSONALIZATION)) {
        let n = o.A.getUserAffinity(e.user.id)?.communicationProbability ?? 0,
            i = o.A.getUserAffinity(t.user.id)?.communicationProbability ?? 0;
        if (n !== i) return i - n;
    }
    return (0, h.sS)(f.Ay.getName(e.user).toLocaleLowerCase()).localeCompare(
        (0, h.sS)(f.Ay.getName(t.user).toLocaleLowerCase()),
    );
}
function j(e, t) {
    let n = u.$s.getSetting(),
        i = [];
    for (let r of t) {
        if (n.includes(r) || !A.Ay.isMember(r, e)) continue;
        let t = C.A.getGuild(r);
        null != t && i.push(t);
    }
    return i;
}
function F(e) {
    let { query: t, results: n } = e;
    if (!N || "" === y) return;
    let r = _.default.getCurrentUser(),
        l = new Set(C.A.getGuildIds()),
        s = [];
    for (let { id: e, comparator: t } of n) {
        if (null != r && e === r.id) continue;
        let n = _.default.getUser(e);
        if (null == n || n.isProvisional || (n.bot && !(n.isStaff() && r?.isStaff()))) continue;
        let i = { user: n, comparator: t };
        if (null != l && !E.A.isFriend(n.id)) {
            let e = j(n.id, l);
            if (0 === e.length && !(n.isStaff() && r?.isStaff())) continue;
            e.length > 0 && (i.mutualGuilds = e);
        }
        s.push(i);
    }
    ((I = s), (P = t !== y || i?.hasQueuedQuery() === !0), W.emitChange());
}
function G() {
    return (null != i && (i.destroy(), (i = null)), s.A.getUserSearchContext(F, 1e3));
}
function k(e) {
    if (e.key !== S.TLS) return !1;
    ((N = !0), O(), (i = G()), (D = null), b(""));
}
function H(e) {
    if (e.key !== S.TLS) return !1;
    B();
}
function B() {
    (null != i && (i.destroy(), (i = null)), w());
}
function V() {
    return !!N && L();
}
class q extends r.Ay.Store {
    static displayName = "PrivateChannelRecipientsInviteStore";
    initialize() {
        (this.waitFor(g.A, p.A, a.A, m.A, A.Ay, C.A, E.A, o.A, _.default),
            this.syncWith([_.default, g.A], L),
            this.syncWith([o.A], V),
            this.syncWith([E.A], O));
    }
    getResults() {
        return I;
    }
    hasFriends() {
        return v;
    }
    getSelectedUsers() {
        return M;
    }
    getQuery() {
        return y;
    }
    getState() {
        return {
            query: y,
            selectedRow: R,
            selectedUsers: M,
            results: I,
            hasFriends: v,
            isLoading: T,
            isUserSearchPending: P,
        };
    }
}
let W = new q(l.h, {
    CONNECTION_OPEN: function () {
        w();
    },
    GUILD_MEMBERS_CHUNK_BATCH: function (e) {
        return !!N && x(!1);
    },
    GUILD_MEMBERS_REQUEST: function (e) {
        let { query: t } = e;
        return !!N && t === y.toLocaleLowerCase() && x(!0);
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t, channelId: n } = e;
        if (null != t) return !1;
        let i = N;
        return (w(), (N = i), (D = n), L());
    },
    MODAL_PUSH: k,
    SHOW_ACTION_SHEET: k,
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_OPEN: function (e) {
        ((N = !0), O(), (i = G()), (D = e.channelId), b(""));
    },
    MODAL_POP: H,
    HIDE_ACTION_SHEET: H,
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_CLOSE: B,
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_QUERY: function (e) {
        ((D = e.channelId), b(e.query));
    },
    PRIVATE_CHANNEL_RECIPIENTS_INVITE_SELECT: function (e) {
        R = e.row;
    },
    PRIVATE_CHANNEL_RECIPIENTS_ADD_USER: function (e) {
        let { userId: t } = e;
        (M.add(t), (M = new Set(M)));
    },
    PRIVATE_CHANNEL_RECIPIENTS_REMOVE_USER: function (e) {
        let { userId: t } = e;
        (M.delete(t), (M = new Set(M)));
    },
});
n.d(t, {}, { A: W });
