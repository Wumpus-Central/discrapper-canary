var n = l(582128),
    u = l(512750),
    r = l(855986),
    i = l(831617);
l(162113);
var o = l(71393),
    A = l(576705),
    s = l(568065),
    E = l(652215);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, i.C$)(e, "useGuildPowerupNewPerkMarketingVersion"),
                _ = (0, r.bG)([o.A], () => o.A.getGuild(e)?.features.has(E.GuildFeatures.GAME_SERVERS)),
                a = (0, r.bG)([A.A, o.A], () => A.A.can(E.xBc.MANAGE_GUILD, o.A.getGuild(e)));
            return n.useMemo(() => {
                (t?.allPowerups?.[u.SL], t?.unlockedPowerups?.[u.SL]);
                let e = t?.allPowerups?.[u.zY] != null,
                    n = t?.unlockedPowerups?.[u.zY] != null;
                return e && !n
                    ? s.QS.FILE_UPLOAD_250_MB
                    : Array.from(s.Q0[s.QS.GUILD_TAG_BADGE_PACKS_WAVE_TWO]).some(
                            (e) => t?.unlockedPowerups?.[e] != null,
                        )
                      ? l && !_
                          ? s.QS.GAME_SERVER_HOSTING
                          : Array.from(s.Q0[s.QS.GUILD_TAG_BADGE_PACKS_WAVE_ONE]).some(
                                  (e) => t?.unlockedPowerups?.[e] != null,
                              )
                            ? 0
                            : s.QS.GUILD_TAG_BADGE_PACKS_WAVE_ONE
                      : s.QS.GUILD_TAG_BADGE_PACKS_WAVE_TWO;
            }, [t, l, _, e, a]);
        },
    },
);
