var n = l(582128),
    u = l(512750),
    r = l(855986);
l(162113);
var i = l(71393),
    o = l(576705),
    s = l(568065),
    A = l(652215);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, r.bG)([o.A, i.A], () => o.A.can(A.xBc.MANAGE_GUILD, i.A.getGuild(e)));
            return n.useMemo(() => {
                (t?.allPowerups?.[u.SL], t?.unlockedPowerups?.[u.SL]);
                let e = t?.allPowerups?.[u.zY] != null,
                    l = t?.unlockedPowerups?.[u.zY] != null;
                return e && !l
                    ? s.QS.FILE_UPLOAD_250_MB
                    : Array.from(s.Q0[s.QS.GUILD_TAG_BADGE_PACKS_WAVE_TWO]).some(
                            (e) => t?.unlockedPowerups?.[e] != null,
                        )
                      ? Array.from(s.Q0[s.QS.GUILD_TAG_BADGE_PACKS_WAVE_ONE]).some(
                            (e) => t?.unlockedPowerups?.[e] != null,
                        )
                          ? 0
                          : s.QS.GUILD_TAG_BADGE_PACKS_WAVE_ONE
                      : s.QS.GUILD_TAG_BADGE_PACKS_WAVE_TWO;
            }, [t, e, l]);
        },
    },
);
