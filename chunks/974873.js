var i = n(855986),
    r = n(73153),
    a = n(849171),
    s = n(253932),
    l = n(734057),
    o = n(696451),
    d = n(458294),
    c = n(596344),
    u = n(217366),
    _ = n(994500),
    E = n(543465),
    A = n(287809),
    f = n(661191),
    h = n(514583),
    I = n(538544),
    p = n(309169),
    m = n(230771);
let g = new p.I(),
    T = new h.q(),
    S = !1,
    N = null,
    C = null;
function O() {
    ((N = d.default.getStoreChangeSentinel()), (C = a.Ay.getMentions()));
    let e = !1;
    for (let t of new Set([...g.keys(), ...u.Ay.getMentionChannelIds()]))
        e =
            (0 === u.Ay.getMentionCount(t)
                ? (T.delete(t), g.delete(t))
                : g.set(t, {
                      guildId: l.A.getChannel(t)?.getGuildId() ?? null,
                      kind: (function (e) {
                          let t = u.Ay.getIsMentionLowImportance(e),
                              n = A.default.getCurrentUser();
                          if (null == n) return t ? m.eN.LOW_IMPORTANCE : m.eN.UNKNOWN;
                          let i = l.A.getChannel(e)?.getGuildId(),
                              r = null != i ? o.Ay.getSelfMember(i)?.roles : void 0,
                              s = E.Ay.isSuppressEveryoneEnabled(i),
                              d = E.Ay.isSuppressRolesEnabled(i),
                              _ = u.Ay.ackMessageId(e),
                              h = c.A.getMessages(e),
                              I = T.recentFor(e, a.Ay.getMentions());
                          return T.get(e, [h, I, u.Ay.getMentionCount(e), _, r, l.A.getChannel(e), t, s, d], () => {
                              let i = new Set(r),
                                  a = new Map(
                                      [...h.toArray(), ...(I ?? [])]
                                          .filter(
                                              (t) =>
                                                  t.channel_id === e &&
                                                  t.author.id !== n.id &&
                                                  (null == _ || f.default.compare(t.id, _) > 0) &&
                                                  (0, u.Wm)(t, n),
                                          )
                                          .map((e) => [e.id, e]),
                                  ),
                                  l = { lowImportance: +!!t, unknown: Math.max(0, u.Ay.getMentionCount(e) - a.size) };
                              for (let e of a.values()) {
                                  let t = (0, m.wF)({
                                      direct: +!!e.mentions.includes(n.id),
                                      everyone: e.mentionEveryone && !s ? 1 : 0,
                                      role: !d && e.mentionRoles.some((e) => i.has(e)) ? 1 : 0,
                                  });
                                  l[t] = (l[t] ?? 0) + 1;
                              }
                              return (0, m.wF)(l);
                          });
                      })(t),
                  })) || e;
    return e;
}
function R() {
    let e = S;
    return ((S = !1), (N = null), (C = null), g.clear(), T.clear(), e);
}
function y() {
    return (
        !!S &&
        (N !== d.default.getStoreChangeSentinel() || C !== a.Ay.getMentions()) &&
        (s.GC.getSetting() && (0, I.U)("mention_badge_color_store").enabled ? O() : (R(), !1))
    );
}
function L() {
    S || ((S = !0), O());
}
class b extends i.Ay.Store {
    static displayName = "MentionBadgeColorStore";
    initialize() {
        (this.waitFor(l.A, o.Ay, d.default, c.A, u.Ay, a.Ay, _.A, E.Ay, A.default),
            this.syncWith([d.default, u.Ay, a.Ay], y));
    }
    getChannelKind(e) {
        return (L(), g.getChannel(e));
    }
    getGuildsKind(e) {
        return (L(), g.getGuilds(e));
    }
}
let D = new b(r.h, { CONNECTION_OPEN: R, LOGOUT: R });
n.d(t, {}, { A: D });
