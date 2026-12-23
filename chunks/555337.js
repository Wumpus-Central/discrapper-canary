let t, i, r, u, o, a, s, I, d, E;
(l(321073), l(938796));
var _ = l(435558),
    T = l.n(_),
    S = l(536637),
    c = l.n(S),
    G = l(855986),
    f = l(620632),
    L = l(506774),
    D = l(73153),
    U = l(867051),
    A = l(837011),
    g = l(95701),
    N = l(260509),
    h = l(671759),
    C = l(619019),
    p = l(71393),
    y = l(287809),
    O = l(537975),
    R = l(661191),
    P = l(794967),
    b = l(162113),
    m = l(310527),
    v = l(595818),
    F = l(652215);
l(324580);
var M = l(124759);
let B = [
        "name",
        "description",
        "icon",
        "splash",
        "banner",
        "homeHeader",
        "afkChannelId",
        "afkTimeout",
        "systemChannelId",
        "verificationLevel",
        "defaultMessageNotifications",
        "explicitContentFilter",
        "features",
        "systemChannelFlags",
        "preferredLocale",
        "rulesChannelId",
        "safetyAlertsChannelId",
        "ownerConfiguredContentLevel",
        "discoverySplash",
        "publicUpdatesChannelId",
        "premiumProgressBarEnabled",
        "officialMessageColor",
        "verificationRoleId",
    ],
    V = [
        "brandColorPrimary",
        "description",
        "icon",
        "name",
        "traits",
        "visibility",
        "gameApplicationIds",
        "customBanner",
        "tag",
        "badge",
        "badgeColorPrimary",
        "badgeColorSecondary",
    ],
    Y = new Set(["icon", "splash", "banner", "discoverySplash", "homeHeader"]),
    w = {
        icon: "iconOriginalMd5",
        banner: "bannerOriginalMd5",
        splash: "splashOriginalMd5",
        discoverySplash: "discoverySplashOriginalMd5",
    },
    H = null,
    k = !1,
    X = F.XlH.CLOSED,
    W = {},
    x = null,
    j = !1,
    J = !1,
    Z = !1,
    q = null,
    z = null,
    K = null,
    Q = null,
    $ = {},
    ee = null,
    en = 0,
    el = F.EkJ.NONE,
    et = null,
    ei = {
        primaryCategoryId: 0,
        secondaryCategoryIds: [],
        keywords: [],
        emojiDiscoverabilityEnabled: !0,
        partnerActionedTimestamp: null,
        partnerApplicationTimestamp: null,
        isPublished: !1,
        automaticPages: !1,
        reasonsToJoin: [],
        socialLinks: [],
        about: "",
    },
    er = !1,
    eu = ei,
    eo = ei,
    ea = null,
    es = 0,
    eI = null,
    ed = null,
    eE = null;
function e_(e) {
    if (null == o || null == u || u.id !== e) return !1;
    let n = p.A.getGuild(e);
    return null != n && (u === o ? (o = u = n) : (u = n), !0);
}
function eT(e) {
    let { guildId: n, section: l, subsection: i, sectionParams: r } = e,
        d = "GUILD_SETTINGS_INIT" === e.type ? e.location : void 0,
        _ = p.A.getGuild(n);
    if (null == _) return eS();
    let T = A.A.getProfile(n);
    ((u = o = _),
        (a = s = T),
        (Z = J),
        (z = q),
        (K = Q = _.guildSpaceSettings),
        (X = F.XlH.OPEN),
        (W = {}),
        (x = null),
        (I = R.default.castGuildIdAsEveryoneGuildRoleId(n)),
        (el = o.mfaLevel),
        (eo = eu),
        (E = null),
        ($ = {}),
        (et = d),
        (H = null),
        ec({ section: l ?? t ?? (0, v.x)(), subsection: i ?? null }));
}
function eS() {
    ((k = !1),
        (X = F.XlH.CLOSED),
        (u = o = null),
        (j = !1),
        (Z = !1),
        (z = null),
        (K = null),
        (Q = null),
        (ee = null),
        (en = 0),
        (ea = null),
        (ed = null),
        (eE = null),
        (t = null),
        (i = null),
        (H = null),
        (r = null),
        (el = F.EkJ.NONE),
        ($ = {}),
        (d = void 0));
}
function ec(e) {
    if (null == o) return !1;
    let n = t;
    if (
        ((t = e.section),
        (i = e.subsection),
        (H = e.options ?? null),
        t === F.BEX.INSTANT_INVITES || t === F.BEX.INVITES)
    )
        f.Bo.get({ url: F.Rsh.GUILD_INSTANT_INVITES(o.id), oldFormErrors: !0, rejectWithError: !0 }).then((e) => {
            D.h.dispatch({ type: "GUILD_SETTINGS_LOADED_INVITES", invites: e.body });
        });
    else if (t === F.BEX.INTEGRATIONS || t === F.BEX.INTEGRATION_APPLICATION || t === F.BEX.ROLES) {
        if (((I = null), n !== e.section)) return ef(e);
    } else
        t === F.BEX.MEMBERS
            ? (I = (0, N.af)(o))
            : t === F.BEX.VANITY_URL
              ? (0, m.Je)(o.id)
              : t === F.BEX.SAFETY &&
                D.h.dispatch({
                    type: "GUILD_SETTINGS_SAFETY_SET_SUBSECTION",
                    subsection: null == i ? F.nd0.SAFETY_OVERVIEW : i,
                });
}
function eG(e) {
    return new h.A({
        code: e.code,
        temporary: e.temporary,
        revoked: e.revoked,
        inviter: null != e.inviter ? new C.A(e.inviter) : null,
        channel: (0, g.OY)(e.channel),
        guild: null != e.guild ? (0, O.DY)(e.guild) : null,
        uses: e.uses,
        maxUses: e.max_uses,
        maxAge: e.max_age,
        createdAt: c()(e.created_at ?? void 0),
        flags: e.flags,
        roles: e.roles,
    });
}
function ef(e) {
    if (null == o || X !== F.XlH.OPEN || ("GUILD_INTEGRATIONS_UPDATE" === e.type && e.guildId !== o.id)) return !1;
    (0, P.c)(o.id);
}
function eL(e) {
    let { guildId: n } = e;
    if (null == o || o.id !== n) return !1;
    x = null;
}
function eD(e) {
    let { guildId: n, error: l } = e;
    if (null == o || o.id !== n) return !1;
    x = l;
}
class eU extends G.Ay.Store {
    static displayName = "GuildSettingsStore";
    initialize() {
        this.waitFor(p.A, A.A, y.default);
    }
    getMetadata() {
        return eo;
    }
    widgetHasChanges() {
        return !1 !== j && (Z !== J || z !== q);
    }
    guildSpaceSettingsHasChanges() {
        return Q?.enabled !== K?.enabled;
    }
    hasChanges() {
        return (
            !T().isEqual(o, u) ||
            !T().isEqual(eo, eu) ||
            !T().isEqual(s, a) ||
            this.widgetHasChanges() ||
            this.guildSpaceSettingsHasChanges()
        );
    }
    isOpen() {
        return k;
    }
    getSavedRouteState() {
        return d;
    }
    getReturnToOptions() {
        return H;
    }
    getSection() {
        return t;
    }
    showNotice() {
        return this.hasChanges();
    }
    getGuildId() {
        return null != o ? o.id : null;
    }
    showPublicSuccessModal() {
        return !L.w.get(M.wX);
    }
    getGuild() {
        return o;
    }
    getPendingOriginalMd5s() {
        return $;
    }
    getGuildProfile() {
        return s;
    }
    getWidget() {
        return { enabled: Z, channelId: z };
    }
    getGuildSpaceSettings() {
        return Q;
    }
    isSubmitting() {
        return X === F.XlH.SUBMITTING;
    }
    isGuildMetadataLoaded() {
        return er;
    }
    getErrors() {
        return W;
    }
    getError(e) {
        return W[e] ?? null;
    }
    getProfileError() {
        return x;
    }
    getSelectedRoleId() {
        return I;
    }
    getSlug() {
        return E;
    }
    getBans() {
        return [ea, es];
    }
    getProps() {
        return {
            submitting: this.isSubmitting(),
            integrations: eE,
            section: t,
            subsection: i,
            errors: W,
            guild: o,
            bans: ea,
            bansVersion: es,
            invites: ed,
            selectedRoleId: I,
            fetchedEmbed: j,
            embedEnabled: Z,
            embedChannelId: z,
            guildSpaceSettings: Q,
            mfaLevel: el,
            searchQuery: r,
            vanityURLCode: ee,
            vanityURLUses: en,
            originalGuild: u,
            hasChanges: this.hasChanges(),
            guildMetadata: eo,
            analyticsLocation: et,
            isGuildMetadataLoaded: er,
            originalProfile: a,
            profile: s,
        };
    }
}
let eA = new eU(
    D.h,
    __OVERLAY__
        ? {}
        : {
              GUILD_SETTINGS_INIT: eT,
              GUILD_SETTINGS_OPEN: function (e) {
                  ((k = !0), eT(e));
              },
              GUILD_SETTINGS_CLOSE: eS,
              GUILD_SETTINGS_UPDATE: function (e) {
                  let n;
                  if (null == o) return !1;
                  for (let n of (B.forEach((n) => {
                      null != o && e.hasOwnProperty(n) && (o = (0, U.hZ)(o, n, e[n] ?? null));
                  }),
                  Object.keys(w))) {
                      if (!e.hasOwnProperty(n)) continue;
                      let l = e[w[n]];
                      null != l ? ($[n] = l) : delete $[n];
                  }
                  null == (n = o) || B.some((e) => n[e] !== u[e]) || (o = u);
              },
              GUILD_SETTINGS_PROFILE_UPDATE: function (e) {
                  let { guildId: n } = e;
                  if (null == s || null == o || o.id !== n) return !1;
                  V.forEach((n) => {
                      if (null != s && e.hasOwnProperty(n)) {
                          let l = e[n];
                          void 0 !== l && (s = { ...s, [n]: l });
                      }
                  });
              },
              GUILD_SETTINGS_CANCEL_CHANGES: function (e) {
                  let { guildId: n } = e;
                  ((W = {}), ($ = {}));
                  let l = p.A.getGuild(n);
                  null != l && ((u = o = l), (Q = K));
              },
              GUILD_SETTINGS_SAVE_ROUTE_STACK: function (e) {
                  let { state: n } = e;
                  return ((d = n), !1);
              },
              GUILD_SETTINGS_SUBMIT: function () {
                  ((X = F.XlH.SUBMITTING), (W = {}));
              },
              GUILD_SETTINGS_SUBMIT_SUCCESS: function (e) {
                  ((X = F.XlH.OPEN),
                      ($ = {}),
                      null != e.guild && null != o && o.id === e.guild.id && (u = o = (0, O.Y1)(e.guild, u)));
              },
              GUILD_SETTINGS_SUBMIT_FAILURE: function (e) {
                  ((X = F.XlH.OPEN), (t = t ?? (0, v.x)()), (i = null), (W = e.errors ?? {}));
              },
              GUILD_SETTINGS_SET_SECTION: ec,
              GUILD_SETTINGS_CLEAR_RETURN_TO: function (e) {
                  if (null == H) return !1;
                  H = null;
              },
              GUILD_SETTINGS_SET_SEARCH_QUERY: function (e) {
                  r = e.searchQuery;
              },
              GUILD_SETTINGS_LOADED_BANS: function (e) {
                  ((ea = e.bans.reduce(
                      (e, n) => (null != n.user && null != n.user.id && e.set(n.user.id, n), e),
                      new Map(),
                  )),
                      es++);
              },
              GUILD_SETTINGS_LOADED_BANS_BATCH: function (e) {
                  let { bans: n, guildId: l } = e;
                  ((eI !== l || null == ea) && ((eI = l), (ea = new Map())),
                      (ea = n.reduce((e, n) => (null != n.user && null != n.user.id && e.set(n.user.id, n), e), ea)),
                      es++);
              },
              GUILD_SETTINGS_LOADED_INVITES: function (e) {
                  ed = e.invites.reduce((e, n) => ((e[n.code] = eG(n)), e), {});
              },
              GUILD_SETTINGS_SET_WIDGET: function (e) {
                  ((j = !0), (J = Z = e.enabled), (q = z = e.channelId));
              },
              GUILD_SETTINGS_SET_VANITY_URL: function (e) {
                  ((ee = e.code ?? null), (en = e.uses));
              },
              GUILD_SETTINGS_SET_MFA_SUCCESS: function (e) {
                  let { level: n } = e;
                  el = n;
              },
              GUILD_SETTINGS_ROLE_SELECT: function (e) {
                  let { roleId: n } = e;
                  I = n ?? null;
              },
              GUILD_SETTINGS_LOADED_INTEGRATIONS: function (e) {
                  eE = e.integrations;
              },
              GUILD_SETTINGS_PIN_PERMISSION_MIGRATED: function (e) {
                  let { guildId: n } = e;
                  if (null == o || n !== o.id) return !1;
                  o = (0, U.hZ)(
                      o,
                      "features",
                      new Set([...o.features, F.GuildFeatures.PIN_PERMISSION_MIGRATION_COMPLETE]),
                  );
              },
              GUILD_SETTINGS_SLOWMODE_PERMISSION_MIGRATED: function (e) {
                  let { guildId: n } = e;
                  if (null == o || n !== o.id) return !1;
                  o = (0, U.hZ)(
                      o,
                      "features",
                      new Set([...o.features, F.GuildFeatures.BYPASS_SLOWMODE_PERMISSION_MIGRATION_COMPLETE]),
                  );
              },
              GUILD_BAN_ADD: function (e) {
                  let { user: n, guildId: l } = e;
                  if (null == ea || null == o || o.id !== l) return !1;
                  (ea.set(n.id, { user: n, reason: null }), es++);
              },
              GUILD_BAN_REMOVE: function (e) {
                  let { user: n, guildId: l } = e;
                  if (null == ea || null == o || o.id !== l) return !1;
                  (ea.delete(n.id), es++);
              },
              GUILD_ROLE_CREATE: function (e) {
                  let { guildId: n } = e;
                  if (!e_(n)) return !1;
              },
              GUILD_ROLE_UPDATE: function (e) {
                  let { guildId: n } = e;
                  if (!e_(n)) return !1;
              },
              GUILD_ROLE_DELETE: function (e) {
                  let { guildId: n, roleId: l } = e;
                  if (!e_(n)) return !1;
                  I === l && (I = null);
              },
              GUILD_UPDATE: function (e) {
                  if (null == o || o.id !== e.guild.id) return !1;
                  {
                      let e = p.A.getGuild(o.id);
                      if (null == e) return !1;
                      if (
                          ((a = A.A.getProfile(o.id)),
                          t === F.BEX.PROFILE || t === F.BEX.TAG || (0, b.HU)(s, a) || (s = a),
                          t === F.BEX.PROFILE)
                      ) {
                          ((u = e), (o = e));
                          return;
                      }
                      let n = (u = e),
                          l = { ...o };
                      (B.forEach((t) => {
                          if (
                              !Y.has(t) &&
                              (("rulesChannelId" !== t && "publicUpdatesChannelId" !== t) || "1" !== l[t]) &&
                              "features" !== t
                          ) {
                              if ("ownerConfiguredContentLevel" === t) {
                                  n = (0, U.hZ)(n, t, e[t]);
                                  return;
                              }
                              n = (0, U.hZ)(n, t, l[t]);
                          }
                      }),
                          (o = n));
                  }
              },
              GUILD_DELETE: function (e) {
                  if (null == o || o.id !== e.guild.id) return !1;
                  eS();
              },
              GUILD_PROFILE_FETCH_SUCCESS: function (e) {
                  let { profile: n } = e;
                  if (n.id !== o?.id || (0, b.HU)(s, a)) return !1;
                  a = s = n;
              },
              GUILD_PROFILE_UPDATE: eL,
              GUILD_PROFILE_UPDATE_SUCCESS: function (e) {
                  let { profile: n } = e;
                  if (s?.id == null || !e_(s.id)) return !1;
                  n.id === o?.id && ((a = s = n), (x = null));
              },
              GUILD_PROFILE_UPDATE_FAILURE: eD,
              GUILD_PROFILE_UPDATE_VISIBILITY: eL,
              GUILD_PROFILE_UPDATE_VISIBILITY_SUCCESS: function (e) {
                  let { guildId: n } = e;
                  if (s?.id == null || !e_(s.id)) return !1;
                  n === o?.id && ((a = s = A.A.getProfile(n)), (x = null));
              },
              GUILD_PROFILE_UPDATE_VISIBILITY_FAILURE: eD,
              USER_CONNECTIONS_UPDATE: ef,
              GUILD_INTEGRATIONS_UPDATE: ef,
              INSTANT_INVITE_REVOKE_SUCCESS: function (e) {
                  ((ed = { ...ed }), delete ed[e.code]);
              },
              INSTANT_INVITE_CREATE_SUCCESS: function (e) {
                  ed = { ...ed, [e.invite.code]: eG(e.invite) };
              },
              GUILD_UPDATE_DISCOVERY_METADATA_FROM_SERVER: function (e) {
                  let { guildId: n, metadata: l } = e;
                  null != o &&
                      n === o.id &&
                      (!1 === er && (er = !0),
                      (eo = eu =
                          {
                              primaryCategoryId: l.primaryCategoryId ?? 0,
                              secondaryCategoryIds: l.secondaryCategoryIds ?? [],
                              keywords: l.keywords ?? [],
                              emojiDiscoverabilityEnabled: l.emojiDiscoverabilityEnabled ?? !0,
                              partnerActionedTimestamp: l.partnerActionedTimestamp ?? null,
                              partnerApplicationTimestamp: l.partnerApplicationTimestamp ?? null,
                              isPublished: l.isPublished ?? !1,
                              automaticPages: l.automaticPages ?? !1,
                              reasonsToJoin: l.reasonsToJoin ?? [],
                              socialLinks: l.socialLinks ?? [],
                              about: l.about ?? "",
                          }),
                      (W = {}));
              },
              GUILD_DISCOVERY_METADATA_FETCH_FAIL: function () {
                  eu = eo = ei;
              },
              GUILD_DISCOVERY_CATEGORY_ADD: function (e) {
                  let { guildId: n, categoryId: l } = e;
                  null != o &&
                      n === o.id &&
                      ((eo = { ...eo, secondaryCategoryIds: [...eo.secondaryCategoryIds, l] }),
                      (eu = { ...eu, secondaryCategoryIds: [...eu.secondaryCategoryIds, l] }));
              },
              GUILD_DISCOVERY_CATEGORY_DELETE: function (e) {
                  let n,
                      { guildId: l, categoryId: t } = e;
                  if (null == o || l !== o.id) return;
                  let i = eo.secondaryCategoryIds.indexOf(t);
                  (-1 !== i &&
                      ((n = [...eo.secondaryCategoryIds]).splice(i, 1), (eo = { ...eo, secondaryCategoryIds: n })),
                      -1 !== (i = eu.secondaryCategoryIds.indexOf(t)) &&
                          ((n = [...eu.secondaryCategoryIds]).splice(i, 1), (eu = { ...eu, secondaryCategoryIds: n })));
              },
              GUILD_DISCOVERY_CATEGORY_UPDATE_FAIL: function (e) {
                  let { guildId: n, errors: l } = e;
                  null != o && n === o.id && (W = l ?? {});
              },
              GUILD_UPDATE_DISCOVERY_METADATA: function (e) {
                  let {
                      guildId: n,
                      primaryCategoryId: l,
                      keywords: t,
                      emojiDiscoverabilityEnabled: i,
                      isPublished: r,
                      reasonsToJoin: u,
                      socialLinks: a,
                      about: s,
                  } = e;
                  null != o &&
                      n === o.id &&
                      (eo = {
                          ...eo,
                          primaryCategoryId: null != l ? l : eo.primaryCategoryId,
                          keywords: null != t ? t : eo.keywords,
                          emojiDiscoverabilityEnabled: i ?? eo.emojiDiscoverabilityEnabled,
                          isPublished: r ?? eo.isPublished,
                          reasonsToJoin: null != u ? u : eo.reasonsToJoin,
                          socialLinks: null != a ? a : eo.socialLinks,
                          about: null != s ? s : eo.about,
                      });
              },
              GUILD_UPDATE_DISCOVERY_METADATA_FAIL: function (e) {
                  let { guildId: n, errors: l } = e;
                  null != o && n === o.id && (W = l ?? {});
              },
              GUILD_DISCOVERY_SLUG_FETCH_SUCCESS: function (e) {
                  let { slug: n } = e;
                  E = n;
              },
              GUILD_DISCOVERY_SLUG_FETCH_FAIL: function (e) {
                  let {} = e;
                  E = null;
              },
              GUILD_SETTINGS_WIDGET_UPDATE: function (e) {
                  let { guildId: n, enabled: l, channelId: t } = e;
                  if (null == o || o.id !== n) return !1;
                  ((Z = l), (z = t));
              },
              GUILD_SETTINGS_GUILD_SPACE_SETTINGS_UPDATE: function (e) {
                  let { guildId: n, settings: l } = e;
                  if (null == o || o.id !== n || null == Q) return !1;
                  Q = { ...Q, ...l };
              },
              GUILD_SETTINGS_SET_GUILD_SPACE_SETTINGS: function (e) {
                  let { guildId: n, settings: l } = e;
                  if (null == o || o.id !== n) return !1;
                  K = Q = l;
              },
          },
);
l.d(n, {}, { A: eA });
