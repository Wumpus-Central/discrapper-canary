(n.d(e, { bI: () => k, t8: () => J, Ay: () => z, zZ: () => O, KL: () => B, vL: () => H, FZ: () => W, T3: () => q }),
    n(321073));
var l = n(582128),
    u = n(855986),
    i = n(73153),
    a = n(803306),
    r = n(627363),
    s = n(587895),
    o = n(851767),
    d = n(734057),
    c = n(808728),
    p = n(317525),
    f = n(71393),
    g = n(576705),
    h = n(233470),
    A = n(260498),
    b = n(951178),
    _ = n(426035),
    I = n(890698),
    E = n(385081),
    S = n(519325),
    w = n(246338),
    m = n(664619),
    P = n(722701),
    y = n(811587),
    v = n(238490),
    C = n(814662),
    N = n(258576),
    M = n(792996);
function U(t) {
    let { installScope: e, integrationStatus: n } = t,
        l = t.status ?? { publishState: "not_live", surface: null, previewAppChannels: [] },
        u = "live_current" === l.publishState && t.liveNameOutdated ? { ...l, publishState: "live_outdated" } : l,
        i = (function (t) {
            let {
                installScope: e,
                status: n,
                appChannelName: l,
                appChannelPending: u,
                usesAppChannels: i,
                botInGuild: a,
            } = t;
            return (
                "guild" === e &&
                null != n &&
                !!(0, y.l)(n.publishState) &&
                (!1 === a || ("activity" === n.surface && i && null == l && !0 !== u))
            );
        })({ ...t, status: u }),
        a = (function (t) {
            let { installScope: e, guildName: n, canManageGuild: l } = t;
            return "guild" !== e || !1 !== l ? null : M.intl.format(N.default.N4NkyR, { server: n ?? "" });
        })(t),
        r =
            !(0, C.Qq)(n) &&
            (0, v.Qg)({
                installScope: e,
                previewReady: n?.preview_ready === !0,
                integrationInstalled: n?.integration_installed ?? null,
                botPermissionsChanged: n?.bot_permissions_changed === !0,
            });
    return {
        label: M.intl.string(N.default["120EFN"]),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && n?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === u.publishState && !i,
        upToDate: ("live_current" === u.publishState || "live_auto_synced" === u.publishState) && !i,
        disabledReason: a,
        confirmReason:
            null == a
                ? (function (t) {
                      let { installScope: e, guildName: n, canManageChannels: l, usesAppChannels: u } = t;
                      return "guild" === e && u && !1 === l
                          ? M.intl.format(N.default.eHYXFg, { server: n ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: i ? ("activity" === u.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === e ? t.allowableBotPermissions : null,
    };
}
var j = n(516288),
    D = n(962998),
    L = n(868193),
    T = n(615839);
let G = {
    preparing: N.default.GQeas1,
    approval: N.default["TkHHD+"],
    approved_by_grant: N.default["9+kNt8"],
    setup: N.default["F+AxgM"],
    build: N.default.oQeMIy,
    deploy: N.default.LqZvZ2,
    discord: N.default.LFcGAT,
    activating: N.default.ff1Fq1,
};
var R = n(652215);
let k = 221552 == n.j ? l.createContext(null) : null;
function B(t, e) {
    return "guild" === t.install_scope ? (t.guild_id ?? e) : null;
}
function J(t) {
    if (null == P.A.getPublishApprovalUrl(t)) return !1;
    let e = P.A.getPublishProgress(t)?.stage;
    return null == e || "preparing" === e || "approval" === e;
}
function O(t) {
    return !J(t) && (P.A.isProjectPublishing(t) || P.A.getPublishStatus(t)?.publishing === !0);
}
function x(t, e) {
    let n = A.Ay.getProject(t);
    if (null == n) return null;
    let l = B(n, e),
        u = null == l ? null : (0, w.i8)(l, n.application_id),
        i = null == l ? null : f.A.getGuild(l);
    return {
        project: n,
        guildId: l,
        appChannelId: u,
        ownerInstallMissing:
            "user" === n.install_scope &&
            (0, A.PV)(n) &&
            A.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0,
        input: {
            installScope: n.install_scope,
            status: P.A.getPublishStatus(t),
            integrationStatus: A.Ay.getIntegrationStatus(t),
            guildName: i?.name ?? null,
            appChannelName: null == u ? null : (d.A.getChannel(u)?.name ?? null),
            appChannelPending: P.A.isAppChannelPending(t),
            canManageGuild: null == i ? null : g.A.can(R.xBc.MANAGE_GUILD, i),
            allowableBotPermissions: (0, _.P8)(n, i, A.Ay.getIntegrationStatus(t)),
            canManageChannels: null == i ? null : g.A.can(R.xBc.MANAGE_CHANNELS, i),
            usesAppChannels: (0, b.Hv)(n),
            botInGuild: (0, _.AS)(n, l),
            liveNameOutdated: (function (t) {
                if (!(0, b._7)(t)) return !1;
                let e = s.A.getApplication(t.application_id)?.name;
                return null != e && e !== t.name;
            })(n),
        },
    };
}
async function H(t, e) {
    let n,
        l = A.Ay.getProject(t),
        u = l?.preview_application_id;
    if (null == l || null == u) return "failed";
    let i = l?.install_scope === "guild" && null != l.guild_id ? l.guild_id : e,
        a = [];
    function o(t) {
        a.push(t);
    }
    await (0, r.TA)(u).catch(o);
    let d = () => {},
        c = new Promise((t) => {
            d = t;
        });
    try {
        (await S.A.openConjureAppInstallModal({
            applicationId: u,
            application: s.A.getApplication(u) ?? null,
            guildId: i,
            onClose: d,
        }),
            (n = await c));
    } catch {
        return "failed";
    }
    return (await (async function (t, e) {
        "guild" === t.install_scope &&
            (null == t.guild_id
                ? await (0, h.xo)(t.id, e)
                : t.preview_guild_id !== e && (await (0, h.CW)(t.id, { preview_guild_id: e })));
    })(l, i).catch(o),
    await (0, h.U1)(t).catch(o),
    n)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function F(t, e) {
    i.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: e });
}
async function q(t, e) {
    let n = Date.now() + 5e3,
        l = x(t, e)?.appChannelId ?? null;
    for (; null == l && Date.now() < n;)
        (await new Promise((t) => setTimeout(t, 250)), (l = x(t, e)?.appChannelId ?? null));
    return l;
}
function V(t) {
    (0, a.eO)((0, _.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let Z = new Set();
async function W(t, e, l) {
    let u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: i, platform: a } = l;
    if (!0 === l.busy || Z.has(t)) return;
    let r = x(t, i),
        s = r?.input.status?.publishState;
    if (r?.ownerInstallMissing === !0) {
        Z.add(t);
        try {
            await (0, h.qQ)(t);
        } catch {
            a.showError(M.intl.string(N.default.gMWZeG));
            return;
        } finally {
            Z.delete(t);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    if (r.input.status?.safetyHold === !0) return void a.showSafetyHold(t);
    let o = J(t) ? P.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, A.PV)(r.project)) {
        let { promptPublishApproval: t } = await Promise.all([n.e(241989), n.e(574246)]).then(n.bind(n, 200389));
        t(o);
        return;
    }
    if (P.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = U(r.input);
    ((0, E.yJ)(t, {
        entryPoint: e,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(j.k.MISSING_MANAGE_SERVER, d.disabledReason)
        : ((0, D.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(j.k.MISSING_MANAGE_CHANNELS, d.confirmReason, () => {
                Q(t, d, l, u).catch(() => {});
            })
          : await Q(t, d, l, u);
}
async function Q(t, e, n, l) {
    let { guildId: u, platform: a } = n;
    if (P.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === e.intent) {
        let e,
            n = a.requestConsent ?? ((t) => H(t, u));
        Z.add(t);
        try {
            e = await n(t);
        } catch {
            e = "failed";
        } finally {
            Z.delete(t);
        }
        if ("failed" === e) return void a.showError(M.intl.string(N.default.gMWZeG));
        if ("cancelled" === e || P.A.isProjectPublishing(t)) return;
    }
    let r = x(t, u);
    null != r &&
        (await (async function (t, e, n, l) {
            let u,
                { project: a } = t,
                { platform: r, guildId: s } = n,
                o = a.id;
            Z.add(o);
            try {
                let t = await (0, D.xQ)(o);
                u = 1 === t.destinations.length ? t.selected_destination_id : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : M.intl.string(N.default.gMWZeG));
                return;
            } finally {
                Z.delete(o);
            }
            if (null == u) return;
            if (P.A.isProjectPublishing(o) || P.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(M.intl.string(N.default["TD/ze/"]));
            let d =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !e.isUpdate;
            (d && F(o, !0),
                (0, D.TV)(o, u, l)
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, h.U1)(o).catch(() => {}), Error((0, L.A)(t)));
                    })
                    .then(
                        (e) => {
                            (r.showConfirmation(M.intl.string(N.default.S6Px3n)),
                                (0, I.$w)(o),
                                null != t.guildId && V(a),
                                (0, m.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (d && !0 !== e.channel_skipped ? q(o, s) : void 0))
                                    .finally(() => F(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            F(o, !1);
                            let e = t instanceof Error ? t.message : M.intl.string(N.default.gMWZeG);
                            (i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: e }),
                                r.showError(e));
                        },
                    ));
        })(r, e, n, l));
}
function z(t, e) {
    let n = l.useContext(k),
        i = e ?? n,
        a = i?.guildId ?? null,
        {
            viewerCanPublish: h,
            ownerInstallMissing: b,
            publishing: _,
            failure: I,
            approvalUrl: E,
            project: S,
            guildId: w,
            appChannelId: m,
            installScope: v,
            status: C,
            integrationStatus: j,
            guildName: D,
            appChannelName: L,
            appChannelPending: R,
            canManageGuild: B,
            allowableBotPermissions: H,
            canManageChannels: F,
            usesAppChannels: q,
            botInGuild: Z,
            liveNameOutdated: Q,
        } = (0, u.cf)(
            [A.Ay, P.A, f.A, c.A, d.A, g.A, p.A, o.A, s.A],
            () => {
                let e = null == t || null == a ? null : x(t, a);
                return {
                    viewerCanPublish: null != e && (0, A.jf)(e.project),
                    ownerInstallMissing: e?.ownerInstallMissing === !0,
                    project: e?.project ?? null,
                    guildId: e?.guildId ?? null,
                    appChannelId: e?.appChannelId ?? null,
                    publishing: null != t && O(t),
                    failure: null == t ? null : P.A.getPublishFailure(t),
                    approvalUrl: null != t && J(t) ? P.A.getPublishApprovalUrl(t) : null,
                    installScope: e?.input.installScope ?? null,
                    status: e?.input.status ?? null,
                    integrationStatus: e?.input.integrationStatus ?? null,
                    guildName: e?.input.guildName ?? null,
                    appChannelName: e?.input.appChannelName ?? null,
                    appChannelPending: e?.input.appChannelPending ?? !1,
                    canManageGuild: e?.input.canManageGuild ?? null,
                    allowableBotPermissions: e?.input.allowableBotPermissions ?? null,
                    canManageChannels: e?.input.canManageChannels ?? null,
                    usesAppChannels: e?.input.usesAppChannels ?? !1,
                    botInGuild: e?.input.botInGuild ?? null,
                    liveNameOutdated: e?.input.liveNameOutdated ?? !1,
                };
            },
            [t, a],
        ),
        z = l.useMemo(
            () =>
                null == S
                    ? null
                    : {
                          installScope: v,
                          status: C,
                          integrationStatus: j,
                          guildName: D,
                          appChannelName: L,
                          appChannelPending: R,
                          canManageGuild: B,
                          allowableBotPermissions: H,
                          canManageChannels: F,
                          usesAppChannels: q,
                          botInGuild: Z,
                          liveNameOutdated: Q,
                      },
            [S, v, C, j, D, L, R, B, H, F, q, Z, Q],
        ),
        $ = z?.status?.publishState ?? null,
        Y = z?.installScope === "guild" && z.status?.surface === "bot";
    l.useEffect(() => {
        null != S && null != w && Y && null != $ && (0, y.l)($) && V(S);
    }, [S?.id, w, Y, $]);
    let K = S?.application_id ?? null,
        X = null != $ && (0, y.l)($);
    l.useEffect(() => {
        null != K &&
            X &&
            null == s.A.getApplication(K) &&
            !s.A.isFetchingApplication(K) &&
            (0, r.TA)(K).catch(() => {});
    }, [K, X]);
    let tt = l.useMemo(() => (null == z ? null : U(z)), [z]),
        te = (function (t) {
            let e = (0, u.bG)([P.A], () => (null == t ? null : P.A.getPublishProgress(t))),
                [n, i] = l.useState(() => Date.now());
            return (l.useEffect(() => {
                if (null == e) return;
                i(Date.now());
                let t = setInterval(() => i(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [e]),
            null == e)
                ? null
                : M.intl.formatToPlainString(N.default["ndkR+x"], {
                      action: M.intl.string(G[e.stage]),
                      detail: (0, T.C7)(n - e.stageStartedAt),
                  });
        })(_ ? t : null),
        tn = l.useCallback(
            (e, n) => {
                null != t &&
                    null != i &&
                    W(t, e, i, n).catch((e) => {
                        console.error("[conjure] publish action failed", t, e);
                    });
            },
            [t, i],
        );
    if (null == i || null == z || null == tt) return null;
    let tl = (function (t, e) {
        let n = t.status?.publishState;
        if (!e.canPublish || null == t.installScope || null == n || "nothing_built" === n) return "hidden";
        if (e.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: u, pendingBotPermissions: i } = U(t);
        return !l || u || null != i || e.awaitingApproval || e.ownerInstallMissing
            ? "action_needed"
            : "live_auto_synced" === n
              ? "auto_synced"
              : "up_to_date";
    })(z, { canPublish: h, publishing: _, awaitingApproval: null != E, ownerInstallMissing: b });
    if ("hidden" === tl) return null;
    let tu = null == E ? tt.label : M.intl.string(N.default.qru9M5);
    return {
        ...tt,
        state: tl,
        status: z.status,
        guildId: w,
        appChannelId: m,
        failure: _ ? null : I,
        showsProgress: null != te,
        label: _ ? (te ?? M.intl.string(N.default.Rhx0rn)) : tu,
        disabled: _ || !0 === i.busy,
        run: tn,
    };
}
