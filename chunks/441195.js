n.d(t, { A: () => T });
var r = n(855986),
    o = n(73153),
    a = n(849171),
    i = n(253932),
    l = n(734057),
    s = n(696451),
    _ = n(458294),
    c = n(596344),
    d = n(217366),
    p = n(994500),
    u = n(543465),
    m = n(287809),
    g = n(661191);
n(321073);
var h = n(538544),
    x = n(230771);
let C = new (class {
        channels = new Map();
        guilds = new Map();
        set(e, t) {
            let n = this.channels.get(e);
            if (n?.guildId === t.guildId && n.kind === t.kind) return !1;
            if ((this.delete(e), this.channels.set(e, t), null != t.guildId)) {
                let n = this.guilds.get(t.guildId) ?? new Map();
                (n.set(e, t.kind), this.guilds.set(t.guildId, n));
            }
            return !0;
        }
        delete(e) {
            let t = this.channels.get(e);
            if (null == t) return !1;
            if ((this.channels.delete(e), null != t.guildId)) {
                let n = this.guilds.get(t.guildId);
                (n?.delete(e), n?.size === 0 && this.guilds.delete(t.guildId));
            }
            return !0;
        }
        clear() {
            let e = this.channels.size > 0;
            return (this.channels.clear(), this.guilds.clear(), e);
        }
        keys() {
            return this.channels.keys();
        }
        getChannel(e) {
            return this.channels.get(e)?.kind ?? x.eN.UNKNOWN;
        }
        getGuilds(e) {
            return (0, x.U0)(e.flatMap((e) => [...(this.guilds.get(e)?.values() ?? [])]));
        }
    })(),
    f = new (class {
        channels = new Map();
        recent;
        recentByChannel = new Map();
        recentFor(e, t) {
            if (t !== this.recent) {
                let e = new Map();
                for (let n of t ?? []) {
                    let t = e.get(n.channel_id) ?? [];
                    (t.push(n), e.set(n.channel_id, t));
                }
                let n = new Map(e);
                for (let [t, r] of e) {
                    let e = this.recentByChannel.get(t);
                    e?.length === r.length && r.every((t, n) => t === e[n]) && n.set(t, e);
                }
                ((this.recent = t), (this.recentByChannel = n));
            }
            return this.recentByChannel.get(e);
        }
        get(e, t, n) {
            let r = this.channels.get(e);
            if (r?.inputs.length === t.length && t.every((e, t) => Object.is(e, r.inputs[t]))) return r.value;
            let o = n();
            return (this.channels.set(e, { inputs: t, value: o }), o);
        }
        delete(e) {
            this.channels.delete(e);
        }
        clear() {
            (this.channels.clear(), (this.recent = void 0), this.recentByChannel.clear());
        }
    })(),
    b = !1,
    v = null,
    A = null;
function I() {
    ((v = _.default.getStoreChangeSentinel()), (A = a.Ay.getMentions()));
    let e = !1;
    for (let t of new Set([...C.keys(), ...d.Ay.getMentionChannelIds()]))
        e =
            (0 === d.Ay.getMentionCount(t)
                ? (f.delete(t), C.delete(t))
                : C.set(t, {
                      guildId: l.A.getChannel(t)?.getGuildId() ?? null,
                      kind: (function (e) {
                          let t = d.Ay.getIsMentionLowImportance(e),
                              n = m.default.getCurrentUser();
                          if (null == n) return t ? x.eN.LOW_IMPORTANCE : x.eN.UNKNOWN;
                          let r = l.A.getChannel(e)?.getGuildId(),
                              o = null != r ? s.Ay.getSelfMember(r)?.roles : void 0,
                              i = u.Ay.isSuppressEveryoneEnabled(r),
                              _ = u.Ay.isSuppressRolesEnabled(r),
                              p = d.Ay.ackMessageId(e),
                              h = c.A.getMessages(e),
                              C = f.recentFor(e, a.Ay.getMentions());
                          return f.get(e, [h, C, d.Ay.getMentionCount(e), p, o, l.A.getChannel(e), t, i, _], () => {
                              let r = new Set(o),
                                  a = new Map(
                                      [...h.toArray(), ...(C ?? [])]
                                          .filter(
                                              (t) =>
                                                  t.channel_id === e &&
                                                  t.author.id !== n.id &&
                                                  (null == p || g.default.compare(t.id, p) > 0) &&
                                                  (0, d.Wm)(t, n),
                                          )
                                          .map((e) => [e.id, e]),
                                  ),
                                  l = { lowImportance: +!!t, unknown: Math.max(0, d.Ay.getMentionCount(e) - a.size) };
                              for (let e of a.values()) {
                                  let t = (0, x.wF)({
                                      direct: +!!e.mentions.includes(n.id),
                                      everyone: e.mentionEveryone && !i ? 1 : 0,
                                      role: !_ && e.mentionRoles.some((e) => r.has(e)) ? 1 : 0,
                                  });
                                  l[t] = (l[t] ?? 0) + 1;
                              }
                              return (0, x.wF)(l);
                          });
                      })(t),
                  })) || e;
    return e;
}
function y() {
    let e = b;
    return ((b = !1), (v = null), (A = null), C.clear(), f.clear(), e);
}
function k() {
    return (
        !!b &&
        (v !== _.default.getStoreChangeSentinel() || A !== a.Ay.getMentions()) &&
        (i.GC.getSetting() && (0, h.U)("mention_badge_color_store").enabled ? I() : (y(), !1))
    );
}
function w() {
    b || ((b = !0), I());
}
class S extends r.Ay.Store {
    static displayName = "MentionBadgeColorStore";
    initialize() {
        (this.waitFor(l.A, s.Ay, _.default, c.A, d.Ay, a.Ay, p.A, u.Ay, m.default),
            this.syncWith([_.default, d.Ay, a.Ay], k));
    }
    getChannelKind(e) {
        return (w(), C.getChannel(e));
    }
    getGuildsKind(e) {
        return (w(), C.getGuilds(e));
    }
}
let T = new S(o.h, { CONNECTION_OPEN: y, LOGOUT: y });
