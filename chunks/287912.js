(n.d(t, { Ay: () => eT, he: () => em, Pq: () => eg, rq: () => ep }), n(938796));
var i = n(481613),
    r = n.n(i),
    a = n(613412),
    s = n(607399),
    l = n(821418),
    o = n(294630),
    d = n(665260),
    c = n(400253),
    u = n(869733),
    _ = n(80703),
    E = n(620632),
    f = n(205693),
    A = n(933681),
    h = n(73153),
    I = n(181658),
    p = n(178253),
    m = n(811024);
function g(e) {
    let { channelId: t, applicationId: n, intent: i, inviterUserId: r, analyticsLocations: a, commandOrigin: s } = e;
    h.h.dispatch({
        type: "EMBEDDED_ACTIVITY_DEFERRED_OPEN",
        channelId: t,
        applicationId: n,
        intent: i,
        inviterUserId: r,
        analyticsLocations: a,
        commandOrigin: s,
    });
}
var T = n(612200),
    S = n(323073),
    N = n(45645),
    C = n(392054),
    O = n(295562),
    R = n(197111),
    y = n(507263),
    L = n(202384),
    b = n(51758),
    D = n(473529),
    v = n(707592),
    P = n(698441),
    M = n(610101),
    U = n(224536),
    w = n(517846),
    G = n(778858),
    x = n(669700),
    k = n(696451),
    F = n(287809),
    B = n(652215),
    V = n(21599),
    H = n(970163),
    j = n(700241),
    W = n(824865),
    Y = n(976860),
    K = n(129095),
    $ = n(95701),
    z = n(46653),
    X = n(734057),
    q = n(808728),
    Q = n(71393),
    J = n(958590),
    Z = n(299091),
    ee = n(576705),
    et = n(994500),
    en = n(967198),
    ei = n(129230),
    er = n(927813),
    ea = n(4274),
    es = n(499785),
    el = n(877062),
    eo = n(401843),
    ed = n(204925),
    ec = n(746080),
    eu = n(55010),
    e_ = n(516607);
let eE = "invite",
    ef = null;
class eA extends Error {}
function eh(e) {
    let t = {};
    switch (e.target_type) {
        case o.y.STREAM:
            ((t.targetType = e.target_type), (t.targetUserId = e.target_user?.id));
            break;
        case o.y.EMBEDDED_APPLICATION:
            ((t.targetType = e.target_type), (t.targetApplicationId = e.target_application?.id));
            break;
        case o.y.ROLE_SUBSCRIPTIONS_PURCHASE:
            t.targetType = e.target_type;
    }
    let n = null == Q.A.getGuild(e.guild?.id) || e.new_member;
    return (
        n && null != e.channel && (0, $.ke)(e.channel.type) && (t.welcomeModalChannelId = e.channel.id),
        null != e.guild_scheduled_event && (t.guildScheduledEvent = e.guild_scheduled_event),
        (t.isGuestInvite = (0, d.Lt)(e.flags ?? 0, l.Q.IS_GUEST_INVITE)),
        (t.isApplicationBypassInvite = (0, d.Lt)(e.flags ?? 0, l.Q.IS_APPLICATION_BYPASS)),
        (t.inviterUserId = e.inviter?.id),
        n || (t.forceTransition = !0),
        null != e.target_channel_id &&
            ((t.targetChannelId = e.target_channel_id),
            null != e.target_message_id && (t.targetMessageId = e.target_message_id)),
        t
    );
}
function eI(e, t) {
    let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
    X.A.addConditionalChangeListener(() => {
        let r = X.A.getChannel(e),
            a = F.default.getCurrentUser();
        return (
            null == r ||
            null == a ||
            (!(r.isGuildVocalOrThread() && (0, S.Tv)(e)) &&
                (!r.nsfw || !!a.nsfwAllowed) &&
                (t?.guildScheduledEvent != null
                    ? !(function (e) {
                          let { guildScheduledEvent: t, welcomeModalChannelId: n } = e;
                          null != t &&
                              (0, y.B)(() => {
                                  let e = { guildScheduledEventId: t.id };
                                  (null != n && (e.welcomeModalChannelId = n), (0, v.Ul)(t, e));
                              });
                      })(t)
                    : !(function (e) {
                          let { guildId: t, channel: i, options: r, analyticsLocations: a = [] } = e,
                              s = Q.A.getGuild(t),
                              l = s?.features.has(B.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL),
                              {
                                  targetUserId: d,
                                  targetType: c,
                                  targetApplicationId: u,
                                  isGuestInvite: _,
                                  isApplicationBypassInvite: E,
                              } = r ?? {};
                          if (!_ && !E && !r?.forceTransition && l && en.A.getGuildId() !== t) return;
                          let { type: A } = i,
                              h = X.A.getChannel(i.id),
                              I = (function (e, t, n) {
                                  if (n?.targetType === o.y.ROLE_SUBSCRIPTIONS_PURCHASE)
                                      return ec.VV.ROLE_SUBSCRIPTIONS;
                                  let i = n?.targetChannelId;
                                  if (null != i) {
                                      let e = X.A.getChannel(i);
                                      if (null != e && ee.A.can((0, $.TA)(e.type), e)) return i;
                                  }
                                  if (n?.targetType == null && !(0, $.QE)(t.type) && (0, D.K)(e))
                                      return ec.VV.GUILD_HOME;
                                  let r = X.A.getChannel(t.id),
                                      a = (0, $.TA)(t.type);
                                  return ee.A.can(a, r)
                                      ? t.id
                                      : (q.A.getDefaultChannel(e, !0, B.xBc.CREATE_INSTANT_INVITE)?.id ?? t.id);
                              })(t, i, r),
                              p = A === B.rbe.GUILD_STAGE_VOICE,
                              T = r?.targetChannelId != null && I === r.targetChannelId,
                              S = T ? r?.targetMessageId : void 0,
                              N = B.BVt.CHANNEL(t, I, S);
                          (I === i.id && (0, $.QE)(A) && r?.autoJoin !== !1
                              ? (0, y.B)(() => {
                                    Promise.all([
                                        Promise.resolve().then(n.bind(n, 597798)),
                                        Promise.resolve().then(n.bind(n, 827343)),
                                    ]).then((e) => {
                                        let [{ default: n }, { default: s }] = e,
                                            l = () => {
                                                if (p) {
                                                    ((0, K.av)(i instanceof $.YB ? i : (0, $.createChannelRecord)(i)),
                                                        (0, Y.pX)(N));
                                                    return;
                                                }
                                                (r?.muteOnJoinVoiceChannel && s.setSelfMute(f.x.DEFAULT, !0),
                                                    n.selectVoiceChannel(I),
                                                    c === o.y.STREAM &&
                                                        null != d &&
                                                        eo.Nl({
                                                            streamType: eu.U4.GUILD,
                                                            ownerId: d,
                                                            guildId: t,
                                                            channelId: I,
                                                        }),
                                                    c === o.y.EMBEDDED_APPLICATION &&
                                                        null != u &&
                                                        ((0, Y.pX)(B.BVt.CHANNEL(t ?? B.ME, I)),
                                                        g({
                                                            channelId: I,
                                                            applicationId: u,
                                                            intent: r?.intent,
                                                            inviterUserId: r?.inviterUserId,
                                                            analyticsLocations: a,
                                                            commandOrigin: C.iw.CHAT,
                                                        })));
                                            };
                                        !_ && (0, b.V)(t, [Q.A, F.default, k.Ay]) ? (0, L.Ze)(t, l) : l();
                                    });
                                })
                              : (0, m.AX)(h) &&
                                c === o.y.EMBEDDED_APPLICATION &&
                                null != u &&
                                ((0, Y.pX)(B.BVt.CHANNEL(t ?? B.ME, I)),
                                g({
                                    channelId: I,
                                    applicationId: u,
                                    intent: r?.intent,
                                    inviterUserId: r?.inviterUserId,
                                    analyticsLocations: a,
                                    commandOrigin: C.iw.CHAT,
                                })),
                              (function (e, t) {
                                  let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                      { type: i } = e,
                                      { transitionTo: r, welcomeModalChannelId: a, guildScheduledEvent: s } = t ?? {},
                                      l = i === B.rbe.GUILD_STAGE_VOICE,
                                      o = { source: W.A.INVITE_ACCEPT, navigationReplace: !0 };
                                  return (
                                      n && (o.openChannel = !0),
                                      null != a && (o.welcomeModalChannelId = a),
                                      l && (o.state = { stageInviteKey: e_.J2 }),
                                      null != s && (o.guildScheduledEventId = s.id),
                                      (e) => (null != r ? r(e, o) : (0, Y.pX)(e, o))
                                  );
                              })(
                                  i,
                                  r,
                                  T,
                              )(N));
                      })({ guildId: r.getGuildId() ?? B.ME, channel: r, options: t, analyticsLocations: i }),
                !1))
        );
    });
}
async function ep(e) {
    let { guild_id: t, channel_id: n } = e;
    (0, P.Fd)(e) && null != n ? eI(n) : await G.A.transitionToGuildSync(t);
}
function em(e, t) {
    let {
        invite: n,
        action: i,
        inviter_id: r,
        invite_message_id: a,
        invite_instance_id: s,
        application_id: l,
        stream_key: o,
        number_of_users_in_channel: d,
    } = e;
    ei.default.track(B.HAw.INVITE_EMBED_ACTIONED, {
        action: i,
        invite_code: n.code,
        invite_type: n.type?.toString(),
        inviter_id: r ?? null,
        invite_message_id: a ?? null,
        invite_instance_id: s ?? null,
        application_id: l ?? null,
        stream_key: o ?? null,
        number_of_users_in_channel: d ?? null,
        location_stack: t ?? null,
    });
}
function eg(e, t, n) {
    ei.default.track(B.HAw.INVITE_SERVER_CLICKED, { guild_id: e, action: t, location_stack: n ?? null });
}
let eT = {
    resolveInvite: function e(t, n, i) {
        if (h.h.isDispatching()) return Promise.resolve().then(() => e(t, n, i));
        h.h.dispatch({ type: "INVITE_RESOLVE", code: t });
        let r = Z.A.getInvite(t);
        return (0, H.A)(t, n, i).then((e) => {
            let { invite: t, code: n, banned: i, transient: a, status: s, rateLimitedLocally: l, cancelled: o } = e;
            return (
                o
                    ? Z.A.getInvite(n) === r && h.h.dispatch({ type: "INVITE_RESOLVE_FAILURE", code: n, cancelled: !0 })
                    : null != t
                      ? h.h.dispatch({ type: "INVITE_RESOLVE_SUCCESS", invite: t, code: n })
                      : h.h.dispatch({ type: "INVITE_RESOLVE_FAILURE", code: n, banned: i, transient: a }),
                { invite: t, code: n, status: s, rateLimitedLocally: l, cancelled: o }
            );
        });
    },
    getInviteContext: (e, t) => ({
        location: e,
        location_guild_id: t?.guild != null ? t.guild.id : void 0,
        location_channel_id: t?.channel != null ? t.channel.id : void 0,
        location_channel_type: t?.channel != null ? t.channel.type : void 0,
    }),
    async createInvite(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            n = arguments.length > 2 ? arguments[2] : void 0;
        try {
            let i = { ...t };
            i.role_ids?.length === 0 && delete i.role_ids;
            let { body: r } = await E.Bo.post({
                url: B.Rsh.INSTANT_INVITES(e),
                body: i,
                context: { location: n },
                rejectWithError: !0,
            });
            return (h.h.dispatch({ type: "INSTANT_INVITE_CREATE_SUCCESS", channelId: e, invite: r }), r);
        } catch (t) {
            throw (h.h.dispatch({ type: "INSTANT_INVITE_CREATE_FAILURE", channelId: e }), new I.A(t));
        }
    },
    async mobileCreateInvite(e, t) {
        let n = J.A.getInvite(e.id);
        if (null != n && !n.isExpired()) return n.code;
        let i = { max_age: er.A.Seconds.DAY },
            r = await this.createInvite(e.id, i, t).catch(() =>
                h.h.dispatch({ type: "NATIVE_APP_INSTANT_INVITE_GDM_SHARE_FAILED" }),
            );
        return r?.code;
    },
    async getAllFriendInvites(e) {
        if (J.A.getFriendInvitesFetching())
            return null != ef ? ef.then((e) => e.body) : Promise.reject(Error("Invalid friend invite fetch request"));
        ((ef = E.Bo.get({ url: B.Rsh.FRIEND_INVITES, context: { location: e }, rejectWithError: (0, E.fT)() })),
            h.h.dispatch({ type: "FRIEND_INVITES_FETCH_REQUEST", requestedAt: new Date() }));
        let { body: t } = await ef;
        return (
            (ef = null), h.h.dispatch({ type: "FRIEND_INVITES_FETCH_RESPONSE", receivedAt: new Date(), invites: t }), t
        );
    },
    createFriendInvite: (e, t) => (
        h.h.dispatch({ type: "FRIEND_INVITE_CREATE_REQUEST" }),
        E.Bo.post({
            url: B.Rsh.FRIEND_INVITES,
            body: e ?? {},
            context: { location: t },
            rejectWithError: (0, E.fT)(),
        }).then(
            (e) => {
                let { body: t } = e;
                return (h.h.dispatch({ type: "FRIEND_INVITE_CREATE_SUCCESS", invite: t }), t);
            },
            (e) => {
                throw (h.h.dispatch({ type: "FRIEND_INVITE_CREATE_FAILURE", error: e }), e);
            },
        )
    ),
    revokeFriendInvites: () => (
        h.h.dispatch({ type: "FRIEND_INVITE_REVOKE_REQUEST" }),
        E.Bo.del({ url: B.Rsh.FRIEND_INVITES, context: { location }, rejectWithError: (0, E.fT)() }).then((e) => {
            let { body: t } = e;
            h.h.dispatch({ type: "FRIEND_INVITE_REVOKE_SUCCESS", invites: t });
        })
    ),
    revokeFriendInvite: (e) => E.Bo.del({ url: B.Rsh.INVITE(e), rejectWithError: (0, E.fT)() }),
    async fetchFriendMembers(e) {
        try {
            let { body: t } = await es.A.get({
                url: B.Rsh.INVITE_FRIEND_MEMBERS(e),
                trackedActionData: {
                    event: a.NetworkActionNames.INVITE_FRIEND_MEMBERS_FETCH,
                    properties: (t) => (0, A.e0)({ code: e, friend_count: t?.body?.friend_member_ids?.length ?? 0 }),
                },
                rejectWithError: !0,
            });
            h.h.dispatch({
                type: "INVITE_FRIEND_MEMBERS_FETCH_SUCCESS",
                code: e,
                friendMemberIds: t.friend_member_ids,
            });
        } catch (t) {
            h.h.dispatch({ type: "INVITE_FRIEND_MEMBERS_FETCH_FAILURE", code: e });
        }
    },
    clearInviteFromStore(e) {
        h.h.dispatch({ type: "INSTANT_INVITE_CLEAR", channelId: e });
    },
    revokeInvite(e) {
        let { code: t, channel: n } = e;
        return es.A.delete({
            url: B.Rsh.INVITE(t),
            oldFormErrors: !0,
            trackedActionData: {
                event: a.NetworkActionNames.INVITE_REVOKE,
                properties: { uses: e.uses, max_uses: e.maxUses, max_age: e.maxAge, invite_type: e.type },
            },
            rejectWithError: (0, E.fT)(),
        }).then(() => {
            h.h.dispatch({ type: "INSTANT_INVITE_REVOKE_SUCCESS", code: t, channelId: n.id });
        });
    },
    acceptInvite(e) {
        var t;
        let i,
            r,
            a,
            s,
            {
                inviteKey: o,
                context: c,
                callback: u,
                skipOnboarding: _,
                preserveResolvedInviteOnTransientFailure: f,
            } = e,
            A = (0, V.m0)(o),
            I = z.default.getSessionId(),
            m = J.A.getReceivedInstallationIdForInviteCode(A),
            g = Z.A.getInvite(o);
        if (null != g)
            ((i = g.guild_scheduled_event),
                (s = i?.id),
                (r = g.target_channel_id ?? void 0),
                (a = g.target_message_id ?? void 0));
        else {
            let e = (0, V.y$)(o);
            ((s = e.guildScheduledEventId), (r = e.targetChannelId), (a = e.targetMessageId));
        }
        let { invite_instance_id: S, ...C } = c,
            R = ((t = s), { ...C, invite_guild_scheduled_event_id: t }),
            y = F.default.getCurrentUser();
        return y?.hasFlag(B.nhx.QUARANTINED)
            ? ((0, j.default)(), Promise.reject(new eA()))
            : (h.h.dispatch({ type: "INVITE_ACCEPT", code: o }),
              E.Bo.post({
                  url: B.Rsh.INVITE(A),
                  context: R,
                  oldFormErrors: !0,
                  body: { session_id: I, invite_instance_id: S, received_installation_id: m },
                  rejectWithError: (0, E.fT)(),
              }).then(
                  async (e) => {
                      (null != m && this.clearReceivedInstallationIdForInviteCode(A),
                          h.h.dispatch({ type: "INVITE_ACCEPT_SUCCESS", invite: e.body, code: o }));
                      let t = i ?? P.Ay.getGuildScheduledEvent(s),
                          c = {
                              ...e.body,
                              guild_scheduled_event: t,
                              target_channel_id: e.body.target_channel_id ?? r,
                              target_message_id: e.body.target_message_id ?? a,
                          },
                          E = c?.guild_id ?? c?.guild?.id,
                          f = (0, d.Lt)(c.flags ?? 0, l.Q.IS_GUEST_INVITE);
                      if (
                          (!(async function (e) {
                              let t,
                                  { isMobile: n, guildId: i, userId: r, invite: a } = e;
                              if (
                                  !(
                                      n ||
                                      null == i ||
                                      null == r ||
                                      !0 !== a.new_member ||
                                      (0, d.Lt)(a.flags ?? 0, l.Q.IS_GUEST_INVITE)
                                  ) &&
                                  !a.show_verification_form
                              )
                                  try {
                                      let e = await Promise.race([
                                          (0, G.k)(i),
                                          new Promise((e) => {
                                              t = setTimeout(() => e(null), 6e4);
                                          }),
                                      ]);
                                      if (null == e || F.default.getCurrentUser()?.id !== r) return;
                                      let n = k.Ay.getMember(i, r);
                                      e.features.has(B.GuildFeatures.GUILD_ONBOARDING) ||
                                          null == n ||
                                          !0 === n.isPending ||
                                          (await (0, x.hs)(w.w.GUILD_INVITE_ACCEPTED));
                                  } catch {
                                  } finally {
                                      clearTimeout(t);
                                  }
                          })({ isMobile: !1, guildId: E, invite: c, userId: y?.id }),
                          !_ && !f && null != E && c.new_member && !c.show_verification_form)
                      ) {
                          let { default: e } = await Promise.resolve().then(n.bind(n, 197463));
                          await e({ guildId: E });
                      }
                      return (u?.(c), e.body);
                  },
                  (e) => {
                      (e.body?.code === B.t02.USER_GUILD_JOIN_LARGE_GUILD_UNDERAGE_DISALLOWED &&
                          (0, T.yO)(ed.w_.JOIN_LARGE_GUILD_UNDERAGE),
                          e.body?.code === B.t02.USER_GUILD_JOIN_AGE_RESTRICTED_IOS_DISALLOWED &&
                              (0, N.e)(g?.guild?.id));
                      let t = !0 === f && g?.state === B.elq.RESOLVED,
                          n = t && e instanceof O.CaptchaCancelError,
                          i = t && !n && (0, ea.MU)(e.status);
                      throw (
                          h.h.dispatch({
                              type: "INVITE_ACCEPT_FAILURE",
                              code: o,
                              ...(n ? { cancelled: n } : {}),
                              error: { message: e.body?.message, code: e.body?.code, ...(i ? { transient: i } : {}) },
                          }),
                          new p.A(e)
                      );
                  },
              ));
    },
    acceptInviteAndTransitionToInviteChannel(e) {
        let { inviteKey: t, context: n, analyticsLocations: i, callback: r, skipOnboarding: a, autoJoin: s } = e;
        return this.acceptInvite({
            inviteKey: t,
            context: n,
            skipOnboarding: a,
            callback: (e) => {
                if (null != e.channel) {
                    let t = { ...eh(e), autoJoin: s };
                    eI(e.channel.id, t, i ?? []);
                }
                null != r && r(e);
            },
        });
    },
    transitionToInvite(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            { transitionTo: n, muteOnJoinVoiceChannel: i, intent: r, forceTransition: a } = t,
            { channel: s, guild: o, inviter: c } = e;
        if (null == s && null == o && null != c) {
            let e = et.A.isFriend(c.id) ? X.A.getDMFromUserId(c.id) : null;
            null != e && eI(e, t);
            return;
        }
        if (null != o && o.features?.includes(B.GuildFeatures.HUB)) return void U.A.onOpenHubInvite(e);
        let u = e.flags ?? 0,
            _ = (0, d.Lt)(u, l.Q.IS_GUEST_INVITE) || (0, d.Lt)(u, l.Q.IS_APPLICATION_BYPASS);
        if (null != o && !_ && e.new_member && (0, M.h)(o)) return void (0, M.W)(o.id);
        if (null == s) return;
        let E = eh(e);
        (null != n && (E.transitionTo = n),
            null != r && (E.intent = r),
            null != i && (E.muteOnJoinVoiceChannel = i),
            null != a && (E.forceTransition = a),
            eI(s.id, E));
    },
    openNativeAppModal(e) {
        let t = (0, V.y$)(e),
            n = {
                installationId: z.default.getInstallationForTracking(),
                targetChannelId: t.targetChannelId,
                targetMessageId: t.targetMessageId,
                guildScheduledEventId: t.guildScheduledEventId,
            };
        R.A.openNativeAppModal(t.baseCode, B.e$_.INVITE_BROWSER, n);
    },
    transitionToInviteOnboarding(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            { transitionTo: n = Y.pX } = t,
            i = (0, V.WU)({
                baseCode: e.code,
                targetChannelId: e.target_channel_id ?? void 0,
                targetMessageId: e.target_message_id ?? void 0,
                guildScheduledEventId: e.guild_scheduled_event?.id,
            });
        n(B.BVt.APP_WITH_INVITE_AND_GUILD_ONBOARDING(e.code), { search: (0, V.ys)(i) });
    },
    openApp(e, t, n, i, a) {
        let l,
            o = null != e ? (0, V.y$)(e) : null,
            d = o?.baseCode,
            E = o?.targetMessageId,
            f = o?.targetChannelId;
        if (
            (h.h.dispatch({ type: "INVITE_APP_OPENING", code: e }),
            null != r().ua && r().ua.toLowerCase().indexOf("googlebot") > -1)
        )
            return void h.h.dispatch({ type: "INVITE_APP_NOT_OPENED", code: e });
        if (r().os?.family === "Android" || r().os?.family === "iOS" || s.v1) {
            let e = null != d ? (0, c.jN)(d) : (0, c.BH)(),
                t = (0, u.I_)();
            ((l = (0, u.Ay)(e, {
                utmSource: a?.inviteType === 2 ? "friend_invite" : eE,
                fingerprint: n,
                installationId: z.default.getInstallationForTracking(),
                username: i,
                attemptId: t,
                event: o?.guildScheduledEventId,
                channel: f,
                message: E,
                didRegister: a?.didRegister === !0 ? "true" : void 0,
                iosFallbackLink: `https://discord.com/api/download/mobile?invite_code=${d}`,
            })),
                ei.default.track(B.HAw.DEEP_LINK_CLICKED, {
                    fingerprint: (0, _.v)(n),
                    attempt_id: t,
                    source: eE,
                    invite_code: d,
                }));
        } else {
            let e = t ?? f;
            ("#" === (l = null != e ? B.BVt.INVITE_PROXY(e, E) : "")[0] && (l = l.slice(1)), (l = `discord://${l}`));
        }
        el.A.launch(l, (t) => {
            h.h.dispatch(t ? { type: "INVITE_APP_OPENED", code: e } : { type: "INVITE_APP_NOT_OPENED", code: e });
        });
    },
    setReceivedInstallationIdForInviteCode(e, t) {
        h.h.dispatch({ type: "INSTANT_INVITE_RECEIVED_INSTALLATION_ID_SET", inviteCode: e, receivedInstallationId: t });
    },
    clearReceivedInstallationIdForInviteCode(e) {
        h.h.dispatch({ type: "INSTANT_INVITE_RECEIVED_INSTALLATION_ID_CLEAR", inviteCode: e });
    },
    trackInviteServerClicked: eg,
};
