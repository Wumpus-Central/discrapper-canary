n(938796);
var i = n(855986),
    r = n(73153),
    a = n(21599),
    s = n(652215);
let l = new Map(),
    o = new Set(),
    d = new Map(),
    c = {},
    u = new Map();
function _(e, t) {
    ((e = e ?? ""), o.delete(e));
    let n = (0, a.y$)(e),
        i = l.get(e),
        r = null != i ? { state: s.elq.RESOLVING, ...i } : { state: s.elq.RESOLVING, code: n.baseCode };
    (t(r), (l = new Map(l)).set(e, r), r.guild?.id != null && (c = { ...c, [r.guild.id]: e }));
}
function E(e) {
    return "cancelled" in e && e.cancelled
        ? void (l = new Map(l)).delete(e.code ?? "")
        : _(e.code, (t) => {
              "banned" in e && e.banned
                  ? (t.state = s.elq.BANNED)
                  : "transient" in e && e.transient
                    ? (o.add(e.code ?? ""), (t.state = s.elq.ERROR))
                    : (t.state = s.elq.EXPIRED);
          });
}
function A(e) {
    d.get(e)?.transient && d.delete(e);
}
class f extends i.Ay.Store {
    static displayName = "InviteStore";
    getInvite(e) {
        return l.get(e);
    }
    getInviteError(e) {
        return d.get(e);
    }
    isTransientResolveFailure(e) {
        return o.has(e);
    }
    getInvites() {
        return l;
    }
    getInviteKeyForGuildId(e) {
        return c[e];
    }
    getFriendMemberIds(e) {
        return u.get(e);
    }
}
let h = new f(r.h, {
    INVITE_RESOLVE: function (e) {
        let { code: t } = e,
            n = (0, a.y$)(t);
        (d.delete(t), o.delete(t), (l = new Map(l)).set(t, { code: n.baseCode, state: s.elq.RESOLVING }));
    },
    INVITE_RESOLVE_SUCCESS: function (e) {
        return _(e.code, (t) => {
            ((t.state = s.elq.RESOLVED),
                (t.guild = e.invite.guild),
                (t.channel = e.invite.channel),
                (t.inviter = e.invite.inviter),
                (t.approximate_member_count = e.invite.approximate_member_count ?? null),
                (t.approximate_presence_count = e.invite.approximate_presence_count ?? null),
                (t.target_type = e.invite.target_type),
                (t.target_user = e.invite.target_user),
                (t.target_application = e.invite.target_application),
                (t.expires_at = e.invite.expires_at),
                (t.friends_count = e.invite.friends_count),
                (t.is_contact = e.invite.is_contact),
                (t.guild_scheduled_event = e.invite.guild_scheduled_event),
                (t.type = e.invite.type),
                (t.flags = e.invite.flags),
                (t.is_nickname_changeable = e.invite.is_nickname_changeable),
                (t.profile = e.invite.profile),
                (t.roles = e.invite.roles),
                (t.target_channel_id = e.invite.target_channel_id),
                (t.target_message_id = e.invite.target_message_id),
                (t.guild_experiments = e.invite.guild_experiments));
        });
    },
    INVITE_RESOLVE_FAILURE: E,
    INSTANT_INVITE_REVOKE_SUCCESS: E,
    FRIEND_INVITE_CREATE_SUCCESS: function (e) {
        return _(e.invite.code, (t) => {
            ((t.state = s.elq.RESOLVED), (t.inviter = e.invite.inviter));
        });
    },
    FRIEND_INVITE_REVOKE_SUCCESS: function (e) {
        e.invites.forEach((e) =>
            _(e.code, (e) => {
                e.state = s.elq.EXPIRED;
            }),
        );
    },
    INSTANT_INVITE_CREATE_SUCCESS: function (e) {
        return _(e.invite.code, (t) => {
            ((t.state = s.elq.RESOLVED),
                (t.guild = e.invite.guild),
                (t.channel = e.invite.channel),
                (t.inviter = e.invite.inviter),
                (t.approximate_member_count = e.invite.approximate_member_count ?? null),
                (t.approximate_presence_count = e.invite.approximate_presence_count ?? null),
                (t.target_type = e.invite.target_type),
                (t.target_user = e.invite.target_user),
                (t.target_application = e.invite.target_application),
                (t.guild_scheduled_event = e.invite.guild_scheduled_event),
                (t.type = e.invite.type),
                (t.is_nickname_changeable = e.invite.is_nickname_changeable),
                (t.profile = e.invite.profile),
                (t.roles = e.invite.roles));
        });
    },
    DISPLAYED_INVITE_SHOW: function (e) {
        let { code: t } = e;
        if (!d.get(t)?.transient) return !1;
        A(t);
    },
    INVITE_ACCEPT: function (e) {
        return (
            A(e.code ?? ""),
            _(e.code, (e) => {
                e.state = s.elq.ACCEPTING;
            })
        );
    },
    INVITE_ACCEPT_SUCCESS: function (e) {
        return (
            A(e.code),
            _(e.code, (t) => {
                ((t.state = s.elq.ACCEPTED),
                    (t.guild = e.invite.guild),
                    (t.new_member = e.invite.new_member),
                    (t.channel = { ...t.channel, ...e.invite.channel }));
            })
        );
    },
    INVITE_ACCEPT_FAILURE: function (e) {
        let t = !0 === e.cancelled || e.error?.transient === !0;
        return (
            (!t || l.get(e.code)?.state === s.elq.ACCEPTING) &&
            (e.cancelled ? d.delete(e.code) : d.set(e.code, e.error),
            _(e.code, (e) => {
                e.state = t ? s.elq.RESOLVED : s.elq.ERROR;
            }))
        );
    },
    INVITE_APP_OPENING: function (e) {
        return _(e.code, (e) => {
            e.state = s.elq.APP_OPENING;
        });
    },
    INVITE_APP_OPENED: function (e) {
        return _(e.code, (e) => {
            e.state = s.elq.APP_OPENED;
        });
    },
    INVITE_APP_NOT_OPENED: function (e) {
        return _(e.code, (e) => {
            e.state = s.elq.APP_NOT_OPENED;
        });
    },
    INVITE_FRIEND_MEMBERS_FETCH_SUCCESS: function (e) {
        (u = new Map(u)).set(e.code, e.friendMemberIds);
    },
    INVITE_FRIEND_MEMBERS_FETCH_FAILURE: function (e) {
        if (!u.has(e.code)) return !1;
        (u = new Map(u)).delete(e.code);
    },
});
n.d(t, {}, { A: h });
