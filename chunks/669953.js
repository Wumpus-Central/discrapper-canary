n(938796);
var i = n(435558),
    r = n.n(i),
    a = n(517846),
    s = n(665260),
    l = n(620632),
    o = n(73153),
    d = n(334738),
    c = n(149468),
    u = n(445077),
    _ = n(529942),
    E = n(164956),
    f = n(816662),
    A = n(669700),
    h = n(734057),
    I = n(696451),
    p = n(287809),
    m = n(129230),
    g = n(403362),
    T = n(856383),
    S = n(661191),
    N = n(591552),
    C = n(961973),
    O = n(487626),
    R = n(652215),
    y = n(340837),
    L = n(790782);
let b = new Set();
function D(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if (E.A.isFullServerPreview(e)) return;
    let n = t ? N.A.getOnboardingPromptsForOnboarding(e) : N.A.getOnboardingPrompts(e),
        i = N.A.getOnboardingResponses(e),
        r = n.map((e) => e.options.filter((e) => i.includes(e.id))).flat(),
        s = {},
        d = {};
    return (n.forEach((e) => {
        ((s[e.id] = Date.now()), e.options.forEach((e) => (d[e.id] = Date.now())));
    }),
    t)
        ? l.Bo.post({
              url: R.Rsh.GUILD_ONBOARDING_RESPONSES(e),
              body: {
                  onboarding_responses: r.map((e) => e.id),
                  onboarding_prompts_seen: s,
                  onboarding_responses_seen: d,
              },
              rejectWithError: !0,
          })
              .then((t) => {
                  null != t.body &&
                      (o.h.dispatch({
                          type: "GUILD_ONBOARDING_UPDATE_RESPONSES_SUCCESS",
                          guildId: e,
                          options: t.body.onboarding_responses,
                          prompts_seen: t.body.onboarding_prompts_seen,
                          options_seen: t.body.onboarding_responses_seen,
                      }),
                      E.A.isViewingRoles(e) || b.has(e) || (b.add(e), (0, A.hs)(a.w.ONBOARDING_RESPONSES_SAVED)));
              })
              .catch((e) => T.A.captureException(e))
        : l.Bo.put({
              url: R.Rsh.GUILD_ONBOARDING_RESPONSES(e),
              body: {
                  onboarding_responses: r.map((e) => e.id),
                  onboarding_prompts_seen: s,
                  onboarding_responses_seen: d,
              },
              rejectWithError: !1,
          })
              .then((t) => {
                  null != t.body &&
                      o.h.dispatch({
                          type: "GUILD_ONBOARDING_UPDATE_RESPONSES_SUCCESS",
                          guildId: e,
                          options: t.body.onboarding_responses,
                          prompts_seen: t.body.onboarding_prompts_seen,
                          options_seen: t.body.onboarding_responses_seen,
                      });
              })
              .catch((t) => {
                  T.A.captureException(
                      Error(`Failed to update onboarding responses for guild ${e}: ${t.statusCode}`, { cause: t }),
                  );
              });
}
let v = {
    selectOption(e, t, n, i) {
        let a = N.A.getOnboardingPrompt(t);
        if (null == a) return;
        let s = a.singleSelect ? r().without(r().map(a.options, "id"), n) : [];
        o.h.dispatch({
            type: "GUILD_ONBOARDING_SELECT_OPTION",
            guildId: e,
            promptId: t,
            optionId: n,
            selected: i,
            removedOptionIds: s,
        });
    },
    updateOnboardingResponses: r().debounce(D, 1e3),
    updateRolesLocal: function (e, t, n) {
        let i = I.Ay.getSelfMember(e)?.roles ?? [];
        E.A.isViewingRoles(e)
            ? (0, _.ID)(e, r().difference(r().union(i, t), n))
            : (t.length > 0 || n.length > 0) &&
              o.h.dispatch({
                  type: "GUILD_MEMBER_UPDATE_LOCAL",
                  guildId: e,
                  roles: r().difference(r().union(i, t), n),
                  addedRoleIds: t,
                  removedRoleIds: n,
              });
    },
    completeOnboarding(e, t) {
        let n = t.length > 0 ? t[t.length - 1] : null,
            i = N.A.getSelectedOptions(e),
            r = (0, C.a)(i),
            a = (0, C.vV)(i),
            l = N.A.getEnabled(e) ? N.A.getDefaultChannelIds(e) : [],
            [o, u] = (0, C._N)(e, t, l),
            f = [...a, ...l],
            A = f.map((e) => h.A.getChannel(e)).filter(g.Vq),
            T = (0, O.w)(e, new Set(f), A, !0).length,
            b = null == n ? [] : n.options.map((e) => e.id),
            v = N.A.getConnections(e),
            P = (0, C.H_)(v),
            M = (0, C.OG)(v);
        if (
            (m.default.track(R.HAw.GUILD_ONBOARDING_STEP_COMPLETED, {
                ...(0, c.H$)(e),
                step: t.length - 1,
                options_selected: null == n ? 0 : i.filter((e) => b.includes(e.id)).length,
                skipped: b.length > 0,
                back: !1,
                in_onboarding: !0,
                is_final_step: !0,
                roles_granted: r.size,
                channels_granted: T,
                guild_onboarding_covered_channel_ids: o.map((e) => e.id),
                guild_onboarding_uncovered_channel_ids: u.map((e) => e.id),
                provider_connections_connected: P.connected,
                provider_connections_not_connected: P.notConnected,
                application_connections_connected: M.connected,
                application_connections_not_connected: M.notConnected,
            }),
            (0, d.hK)(e, L.P.GUILD_ONBOARDING_QUESTION, S.default.fromTimestamp(Date.now())),
            D(e, !0),
            E.A.isFullServerPreview(e))
        ) {
            ((0, _.$u)(e, f, []), (0, _.Z$)(e, { optInEnabled: l.length > 0 }), (0, _.ID)(e, Array.from(r)));
            let t = p.default.getCurrentUser();
            if (null != t) {
                let n = I.Ay.getMember(e, t.id)?.flags ?? 0;
                (0, _.Z$)(e, { memberOptions: { flags: (0, s.lA)(n, y.D.COMPLETED_ONBOARDING, !0) } });
            }
        }
    },
    onboardExistingMember(e, t) {
        let n = new Set(t);
        ((N.A.getEnabled(e) ? N.A.getDefaultChannelIds(e) : []).forEach((e) => n.add(e)),
            n.size > 0 && (0, f.Hb)(e, Array.from(n), !0, { page: R.liQ.GUILD_ONBOARDING }));
    },
    finishOnboarding(e) {
        o.h.dispatch({ type: "GUILD_ONBOARDING_COMPLETE", guildId: e });
    },
    setUserOnboardingStep(e, t) {
        o.h.dispatch({ type: "GUILD_ONBOARDING_SET_STEP", guildId: e, step: t });
    },
    async resetOnboarding(e) {
        let t = p.default.getCurrentUser();
        if (null != t) {
            let n = I.Ay.getMember(e, t.id)?.flags ?? 0;
            await (0, u.T)(e, { flags: (0, s.lA)(n, y.D.COMPLETED_ONBOARDING, !1) });
        }
    },
};
n.d(t, {}, { A: v });
