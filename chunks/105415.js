(n.d(t, { Er: () => j, Ay: () => _, Ip: () => R }), n(321073));
var l = n(582128),
    i = n(855986),
    r = n(964486),
    s = n(931991),
    a = n(734057),
    o = n(71393),
    u = n(576705),
    c = n(309010),
    d = n(287809),
    h = n(473145),
    f = n(927578),
    m = n(209932),
    p = n(807348),
    g = n(620632),
    x = n(73153),
    S = n(463347),
    E = n(125831),
    y = n(652215),
    A = n(805143),
    C = n(194567),
    I = n(980504),
    b = n(682901);
function v(e, t) {
    return (null != t && (e = t(e)), e.map((e, t) => ({ type: p.uq.SOUND, sound: e, index: t })));
}
function N(e) {
    let {
            sections: t,
            guildIds: n,
            allSounds: l,
            potentialSoundIdsForSection: i,
            sectionType: r,
            sortSoundsFn: s,
            additionalSounds: a = I.pD,
        } = e,
        o = {};
    for (let e of [...[...n, "0"].map((e) => l.get(e) ?? []), a])
        for (let t of e) null != i.find((e) => e === t.soundId) && (o[t.soundId] = t);
    let u = [];
    for (let e of i) {
        let t = o[e];
        null != t && u.push(t);
    }
    let c = v(u, s);
    c.length > 0 && t.push({ key: r, categoryInfo: { type: r }, items: c });
}
function k(e, t) {
    let n = t.get("0") ?? I.pD;
    e.push({ key: p.Cx.DEFAULTS, categoryInfo: { type: p.Cx.DEFAULTS }, items: v(n, C.U9) });
}
function T(e, t) {
    return e.find((e) => {
        let { categoryInfo: n } = e;
        return n.type === t;
    });
}
function j(e, t, n) {
    if (0 === t.length) return e;
    let l = { key: p.Cx.NITRO_PREMIUM, categoryInfo: { type: p.Cx.NITRO_PREMIUM, isNitroLocked: !n }, items: v(t) },
        i = n ? (T(e, p.Cx.FREQUENTLY_USED) ?? T(e, p.Cx.FAVORITES)) : T(e, p.Cx.DEFAULTS);
    if (null == i) return n ? [l, ...e] : e;
    let r = e.indexOf(i) + 1;
    return [...e.slice(0, r), l, ...e.slice(r)];
}
function _(e) {
    let { filterOutEmptyCurrentGuild: t = !1, favoritableNitroPremiumSounds: n = I.pD } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        T = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        j = (0, i.bG)([d.default], () => d.default.getCurrentUser()),
        _ = f.Ay.isPremium(j, b.PremiumTypes.TIER_2),
        [R, P, O, w] = (0, i.yK)([m.A], () => [
            m.A.getSounds(),
            m.A.getFavorites(),
            m.A.getFrequentlyUsedSoundIds(),
            m.A.isFetching(),
        ]),
        L = (0, C.IJ)(),
        D = (0, A.Y)(e, !1),
        M = (0, i.yK)([o.A], () => {
            let e = [];
            return (
                D.forEach((t) => {
                    let n = o.A.getGuild(t);
                    null != n && e.push(n);
                }),
                e
            );
        }),
        U = f.Ay.canUseSoundboardEverywhere(j),
        V = (0, i.bG)([o.A], () => o.A.getGuild(e?.guild_id)),
        W = (0, i.bG)(
            [u.A],
            () => {
                let { canCreateExpressions: e } = (0, s.ie)(V);
                return e;
            },
            [V],
        ),
        F = l.useMemo(() => {
            let e = new Set([
                ...[...D, "0"].flatMap((e) => (R.get(e) ?? I.pD).map((e) => e.soundId)),
                ...n.map((e) => e.soundId),
            ]);
            return O.filter((t) => !P.has(t) && e.has(t)).slice(0, 3);
        }, [O, P, R, D, n]),
        B = (0, i.bG)([c.Ay, a.A, o.A], () => {
            let e = c.Ay.getVoiceChannelId(),
                t = null != e ? a.A.getChannel(e) : null;
            return t?.guild_id != null ? o.A.getGuild(t.guild_id) : void 0;
        });
    (0, r.Ay)(() => {
        !(function (e) {
            var t;
            if (null == e || null == d.default.getCurrentUser()) return;
            let n = m.A.getTopSoundboardSoundsMetadata(e);
            if (null != n) {
                let { topSoundsTTL: e } = n;
                if (null == e || Date.now() < e) return;
            }
            E.A.getIsFetching(e) ||
                ((t = e),
                (0, S.tZ)(t) ||
                    (x.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH", guildId: t }),
                    g.Bo.get({
                        url: y.Rsh.TOP_SOUNDBOARD_SOUNDS_FOR_GUILD(t),
                        oldFormErrors: !0,
                        rejectWithError: !0,
                    }).then(
                        (e) =>
                            x.h.dispatch({
                                type: "TOP_SOUNDBOARD_SOUNDS_FETCH_SUCCESS",
                                guildId: t,
                                topSoundsMetadata: e.body.items
                                    .map((e) => ({ soundId: e.sound_id, rank: e.sound_rank }))
                                    .sort((e, t) => e.rank - t.rank),
                            }),
                        () => x.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH_FAILURE", guildId: t }),
                    )));
        })(B?.id);
    });
    let G = (0, i.yK)([m.A], () => m.A.getTopSoundboardSoundIds(B?.id)),
        K = l.useMemo(() => G.slice(0, 3), [G]);
    return l.useMemo(() => {
        let e = 0,
            l = 0,
            i = [];
        return T
            ? (k(i, R),
              {
                  categories: i,
                  availableSounds: R.get("0") ?? I.pD,
                  isFetching: w,
                  soundCounts: { favoriteSoundCount: 0, unlockedCustomSoundCount: 0, lockedCustomSoundCount: 0 },
              })
            : (null != B &&
                  (function (e, t, n) {
                      let { allSounds: l, topSoundIds: i } = n,
                          r = {};
                      for (let e of l.get(t.id) ?? []) r[e.soundId] = e;
                      let s = [];
                      for (let e of i) {
                          let t = r[e];
                          null != t && s.push(t);
                      }
                      0 !== s.length &&
                          e.push({
                              key: p.Cx.TOP_SOUNDS,
                              categoryInfo: { type: p.Cx.TOP_SOUNDS, guild: t },
                              items: v(s),
                          });
                  })(i, B, { allSounds: R, topSoundIds: K }),
              N({
                  sections: i,
                  guildIds: D,
                  allSounds: R,
                  potentialSoundIdsForSection: Array.from(P),
                  sectionType: p.Cx.FAVORITES,
                  sortSoundsFn: C.XP,
                  additionalSounds: n,
              }),
              F.length > 0 &&
                  N({
                      sections: i,
                      guildIds: D,
                      allSounds: R,
                      potentialSoundIdsForSection: F,
                      sectionType: p.Cx.FREQUENTLY_USED,
                      additionalSounds: n,
                  }),
              void 0 !== V &&
                  (function (e, t, n) {
                      let {
                              currentGuildHasAddPermissions: l,
                              allSounds: i,
                              filterOutEmptyCurrentGuild: r,
                              sortSoundsFn: s,
                          } = n,
                          a = i.get(t.id) ?? [],
                          o = v(a, s),
                          u = a.length < (0, h.fA)(t) && l,
                          c = 0 === o.length;
                      ((u || c) && !r && o.push({ type: p.uq.ADD_SOUND, guild: t }),
                          (r && c) ||
                              e.push({
                                  categoryInfo: { type: p.Cx.GUILD, guild: t, isNitroLocked: !1 },
                                  key: t.id,
                                  items: o,
                              }));
                  })(i, V, {
                      currentGuildHasAddPermissions: W,
                      allSounds: R,
                      filterOutEmptyCurrentGuild: t,
                      sortSoundsFn: L,
                  }),
              U || k(i, R),
              !(function (e) {
                  let { sections: t, guilds: n, currentGuildId: l, allSounds: i, hasNitro: r, sortSoundsFn: s } = e;
                  for (let e of n) {
                      if (e.id === l) continue;
                      let n = v(i.get(e.id) ?? [], s);
                      n.length > 0 &&
                          t.push({
                              categoryInfo: { type: p.Cx.GUILD, guild: e, isNitroLocked: !r },
                              key: e.id,
                              items: n,
                          });
                  }
              })({ sections: i, guilds: M, currentGuildId: V?.id, allSounds: R, hasNitro: _, sortSoundsFn: L }),
              U && k(i, R),
              i.forEach((t) => {
                  t.categoryInfo.type === p.Cx.GUILD &&
                      (t.categoryInfo.isNitroLocked ? (l += t.items.length) : (e += t.items.length));
              }),
              {
                  categories: i,
                  availableSounds: Array.from(R.values()).flat(),
                  isFetching: w,
                  soundCounts: { favoriteSoundCount: P.size, unlockedCustomSoundCount: e, lockedCustomSoundCount: l },
              });
    }, [D, R, P, !0, V, W, t, U, M, T, w, _, L, F, B, K, n]);
}
function R(e, t, n) {
    return l.useMemo(
        () => (n.length > 0 ? [{ key: p.Cx.SEARCH, categoryInfo: { type: p.Cx.SEARCH }, items: v(t) }] : e),
        [e, n.length, t],
    );
}
