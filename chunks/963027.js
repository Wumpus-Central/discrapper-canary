(e(321073), e(667532));
var i = e(583846),
    r = e(994500),
    l = e(287809),
    s = e(427262),
    a = e(148719),
    u = e(47167),
    c = e(652215),
    o = e(792996);
e.d(
    n,
    {},
    {
        Ay: function (t) {
            let n,
                e,
                {
                    channel: D,
                    channelName: b = (0, u.m1)(D, l.default, r.A),
                    unread: h = !1,
                    mentionCount: g = 0,
                    voiceStates: p,
                    embeddedActivitiesCount: I,
                    activityNames: f,
                    isSubscriptionGated: T,
                    needSubscriptionToAccess: E,
                    isIncomingCall: U = !1,
                    isOngoingCall: L = !1,
                    voiceChannelStartTime: m,
                    ignored: A = !1,
                    blocked: N = !1,
                } = t,
                P = (function (t) {
                    if (t) return o.intl.string(o.t["4qvAtn"]);
                })((0, a.A)(D)),
                C = (function (t) {
                    let { blocked: n, ignored: e } = t;
                    return n ? o.intl.string(o.t.dByf4y) : e ? o.intl.string(o.t.mMCUM9) : void 0;
                })({ blocked: N, ignored: A });
            switch (D.type) {
                case c.rbe.DM:
                    n = g > 0 ? o.t.TO8LYt : h ? o.t.F2MZsu : o.t.fYqXVY;
                    break;
                case c.rbe.GROUP_DM: {
                    let t;
                    ((t = g > 0 ? o.t.Lo0dCa : h ? o.t["fxxUo/"] : o.t.lts3Ld),
                        (e = [
                            o.intl.formatToPlainString(t, { channelName: b, mentionCount: g }),
                            o.intl.formatToPlainString(o.t.CxSA5N, { members: D.recipients.length + 1 }),
                        ].join(", ")));
                    break;
                }
                case c.rbe.GUILD_STORE:
                    n = o.t.Bo4msg;
                    break;
                case c.rbe.GUILD_DIRECTORY:
                    n = o.t["92EAF2"];
                    break;
                case c.rbe.GUILD_ANNOUNCEMENT:
                    n = g > 0 ? o.t.sDKIpm : h ? o.t.VM7z8f : o.t.WJ3MPt;
                    break;
                case c.rbe.GUILD_APP:
                    n = g > 0 ? o.t.BILI3J : h ? o.t["xzhzM/"] : o.t.F98YPC;
                    break;
                case c.rbe.GUILD_FORUM:
                    n = g > 0 ? o.t.rSsuUF : h ? o.t["dr/Oik"] : o.t.Ajnhpa;
                    break;
                case c.rbe.GUILD_MEDIA:
                    n = g > 0 ? o.t.KqEUsJ : h ? o.t["37AyNG"] : o.t.KuUltE;
                    break;
                case c.rbe.GUILD_VOICE:
                    let G = [o.intl.formatToPlainString(o.t.bkpadO, { channelName: b })];
                    (g > 0 && G.push(o.intl.formatToPlainString(o.t["3l1GOx"], { mentionCount: g })),
                        h && G.push(o.intl.string(o.t.x5zAGZ)));
                    let M = D.userLimit,
                        O = null != M && M > 0;
                    if (null != p && p.length > 0) {
                        let t = p.length - 3,
                            n = p
                                .slice(0, 3)
                                .map((t) => {
                                    let { nick: n, user: e } = t;
                                    return n ?? (0, s.mG)(e);
                                })
                                .join(", ");
                        (G.push(n),
                            t > 0 && G.push(o.intl.formatToPlainString(o.t.sfgpgr, { overflow: t })),
                            O && G.push(o.intl.formatToPlainString(o.t["6qgTOF"], { userCount: p.length, limit: M })));
                    }
                    (null != m &&
                        G.push(
                            o.intl.formatToPlainString(o.t.JQtsGh, { duration: (0, i.U3)({ start: m }, Date.now()) }),
                        ),
                        null != f &&
                            f.length > 0 &&
                            G.push(o.intl.formatToPlainString(o.t.LmYuHT, { activeActivities: f.join(", ") })),
                        (e = G.join(", ")));
                    break;
                case c.rbe.GUILD_STAGE_VOICE:
                    n = o.t.TPPk2T;
                    break;
                case c.rbe.ANNOUNCEMENT_THREAD:
                case c.rbe.PUBLIC_THREAD:
                case c.rbe.PRIVATE_THREAD:
                case c.rbe.MEDIA_THREAD:
                    n = g > 0 ? o.t["ZL7+I6"] : h ? o.t.YlVvmc : o.t["0nZpiF"];
                    break;
                case c.rbe.GUILD_TEXT:
                case c.rbe.GUILD_CATEGORY:
                case c.rbe.GUILD_SPACE:
                case c.rbe.UNKNOWN:
                default:
                    n = g > 0 ? o.t.g8ONM0 : h ? o.t.smf1CZ : o.t.s0JADj;
            }
            let S =
                null != e ? [e] : null != n ? [o.intl.formatToPlainString(n, { channelName: b, mentionCount: g })] : [];
            (null != C && S.unshift(C),
                U ? S.push(o.intl.string(o.t["fk1/bX"])) : L && S.push(o.intl.string(o.t["NGg/fm"])),
                null != I && I > 0 && S.push(o.intl.formatToPlainString(o.t.O6PLYd, { activitiesCount: I })),
                D.isNSFW() && S.push(o.intl.string(o.t.jVv7YM)),
                D.isSpoilerChannel() && S.push(o.intl.string(o.t["+Pu3G1"])));
            let k = (function (t) {
                let { isSubscriptionGated: n, needSubscriptionToAccess: e } = t;
                if (n)
                    if (e) return o.intl.string(o.t["oj+HOs"]);
                    else return o.intl.string(o.t.xI3TQQ);
            })({ isSubscriptionGated: T, needSubscriptionToAccess: E });
            return (null != k && S.push(k), null != P && S.push(P), S.join(", "));
        },
        r2: function (t) {
            let { channel: n, muted: e, userStatus: i, isFavorite: r } = t,
                l = [];
            return (r && l.push(o.intl.string(o.t.cCPjSK)), !0 === e)
                ? (l.push(o.intl.string(o.t.C4zCMb)), l.join(", "))
                : (n.type === c.rbe.DM &&
                      null != i &&
                      l.push(
                          (function (t) {
                              switch (t) {
                                  case c.clD.ONLINE:
                                      return (0, s.MU)(c.clD.ONLINE);
                                  case c.clD.IDLE:
                                      return (0, s.MU)(c.clD.IDLE);
                                  case c.clD.DND:
                                      return (0, s.MU)(c.clD.DND);
                                  case c.clD.INVISIBLE:
                                      return (0, s.MU)(c.clD.INVISIBLE);
                                  default:
                                      return "";
                              }
                          })(i),
                      ),
                  l.length > 0 ? l.join(", ") : void 0);
        },
    },
);
