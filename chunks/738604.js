(l.d(n, { bI: () => B, t8: () => J, Ay: () => Y, qF: () => x, KL: () => k, vL: () => H, FZ: () => Z, T3: () => V }),
    l(321073));
var e = l(582128),
    u = l(855986),
    i = l(73153),
    a = l(803306),
    r = l(627363),
    s = l(587895),
    o = l(851767),
    d = l(734057),
    c = l(808728),
    p = l(317525),
    f = l(71393),
    h = l(576705),
    g = l(233470),
    A = l(260498),
    b = l(951178),
    _ = l(426035),
    S = l(890698),
    m = l(385081),
    P = l(519325),
    I = l(246338),
    E = l(664619),
    w = l(722701),
    v = l(811587),
    C = l(238490),
    y = l(814662),
    M = l(258576),
    N = l(792996);
function T(t) {
    let { installScope: n, integrationStatus: l } = t,
        e = t.status ?? { publishState: "not_live", surface: null, previewAppChannels: [] },
        u = "live_current" === e.publishState && t.liveNameOutdated ? { ...e, publishState: "live_outdated" } : e,
        i = (function (t) {
            let {
                installScope: n,
                status: l,
                appChannelName: e,
                appChannelPending: u,
                usesAppChannels: i,
                botInGuild: a,
            } = t;
            return (
                "guild" === n &&
                null != l &&
                !!(0, v.l)(l.publishState) &&
                (!1 === a || ("activity" === l.surface && i && null == e && !0 !== u))
            );
        })({ ...t, status: u }),
        a = (function (t) {
            let { installScope: n, guildName: l, canManageGuild: e } = t;
            return "guild" !== n || !1 !== e ? null : N.intl.format(M.default.N4NkyR, { server: l ?? "" });
        })(t),
        r =
            !(0, y.Qq)(l) &&
            (0, C.Qg)({
                installScope: n,
                previewReady: l?.preview_ready === !0,
                integrationInstalled: l?.integration_installed ?? null,
                botPermissionsChanged: l?.bot_permissions_changed === !0,
            });
    return {
        label: N.intl.string(M.default["120EFN"]),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && l?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === u.publishState && !i,
        upToDate: ("live_current" === u.publishState || "live_auto_synced" === u.publishState) && !i,
        disabledReason: a,
        confirmReason:
            null == a
                ? (function (t) {
                      let { installScope: n, guildName: l, canManageChannels: e, usesAppChannels: u } = t;
                      return "guild" === n && u && !1 === e
                          ? N.intl.format(M.default.eHYXFg, { server: l ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: i ? ("activity" === u.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === n ? t.allowableBotPermissions : null,
    };
}
var U = l(516288),
    D = l(962998),
    G = l(868193),
    L = l(615839);
let j = {
    preparing: M.default.GQeas1,
    approval: M.default["TkHHD+"],
    approved_by_grant: M.default["9+kNt8"],
    setup: M.default["F+AxgM"],
    build: M.default.oQeMIy,
    deploy: M.default.LqZvZ2,
    discord: M.default.LFcGAT,
    activating: M.default.ff1Fq1,
};
var R = l(652215);
let B = e.createContext(null);
function k(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function x(t) {
    if (!(0, b._7)(t)) return !1;
    let n = s.A.getApplication(t.application_id)?.name;
    return null != n && n !== t.name;
}
function J(t) {
    if (null == w.A.getPublishApprovalUrl(t)) return !1;
    let n = w.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function O(t, n) {
    let l = A.Ay.getProject(t);
    if (null == l) return null;
    let e = k(l, n),
        u = null == e ? null : (0, I.i8)(e, l.application_id),
        i = null == e ? null : f.A.getGuild(e);
    return {
        project: l,
        guildId: e,
        appChannelId: u,
        ownerInstallMissing:
            "user" === l.install_scope &&
            (0, A.PV)(l) &&
            A.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0,
        input: {
            installScope: l.install_scope,
            status: w.A.getPublishStatus(t),
            integrationStatus: A.Ay.getIntegrationStatus(t),
            guildName: i?.name ?? null,
            appChannelName: null == u ? null : (d.A.getChannel(u)?.name ?? null),
            appChannelPending: w.A.isAppChannelPending(t),
            canManageGuild:
                null == i
                    ? null
                    : !!h.A.can(R.xBc.MANAGE_GUILD, i) ||
                      (!!(0, A.PV)(l) &&
                          (0, b.Jr)(l).some((t) => {
                              let n = f.A.getGuild(t);
                              return null != n && h.A.can(R.xBc.MANAGE_GUILD, n);
                          })),
            allowableBotPermissions: (0, _.P8)(l, i, A.Ay.getIntegrationStatus(t)),
            canManageChannels: null == i ? null : h.A.can(R.xBc.MANAGE_CHANNELS, i),
            usesAppChannels: (0, b.Hv)(l),
            botInGuild: (0, _.AS)(l, e),
            liveNameOutdated: x(l),
        },
    };
}
async function H(t, n) {
    let l,
        e = A.Ay.getProject(t),
        u = e?.preview_application_id;
    if (null == e || null == u) return "failed";
    let i = e?.install_scope === "guild" && null != e.guild_id ? e.guild_id : n,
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
        (await P.A.openConjureAppInstallModal({
            applicationId: u,
            application: s.A.getApplication(u) ?? null,
            guildId: i,
            onClose: d,
        }),
            (l = await c));
    } catch {
        return "failed";
    }
    return (await (async function (t, n) {
        "guild" === t.install_scope &&
            (null == t.guild_id
                ? await (0, g.xo)(t.id, n)
                : t.preview_guild_id !== n && (await (0, g.CW)(t.id, { preview_guild_id: n })));
    })(e, i).catch(o),
    await (0, g.U1)(t).catch(o),
    l)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function q(t, n) {
    i.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function V(t, n) {
    let l = Date.now() + 5e3,
        e = O(t, n)?.appChannelId ?? null;
    for (; null == e && Date.now() < l;)
        (await new Promise((t) => setTimeout(t, 250)), (e = O(t, n)?.appChannelId ?? null));
    return e;
}
function F(t) {
    (0, a.eO)((0, _.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let W = new Set();
async function Z(t, n, e) {
    let u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: i, platform: a } = e;
    if (!0 === e.busy || W.has(t)) return;
    let r = O(t, i),
        s = r?.input.status?.publishState;
    if (r?.ownerInstallMissing === !0) {
        W.add(t);
        try {
            await (0, g.qQ)(t);
        } catch {
            a.showError(N.intl.string(M.default.gMWZeG));
            return;
        } finally {
            W.delete(t);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    if (r.input.status?.safetyHold === !0) return void a.showSafetyHold(t);
    let o = J(t) ? w.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, A.PV)(r.project)) {
        let { promptPublishApproval: t } = await Promise.all([l.e(241989), l.e(574246)]).then(l.bind(l, 200389));
        t(o);
        return;
    }
    if (w.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = T(r.input);
    ((0, m.yJ)(t, {
        entryPoint: n,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(U.k.MISSING_MANAGE_SERVER, d.disabledReason)
        : ((0, D.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(U.k.MISSING_MANAGE_CHANNELS, d.confirmReason, () => {
                Q(t, d, e, u).catch(() => {});
            })
          : await Q(t, d, e, u);
}
async function Q(t, n, l, e) {
    let { guildId: u, platform: a } = l;
    if (w.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            l = a.requestConsent ?? ((t) => H(t, u));
        W.add(t);
        try {
            n = await l(t);
        } catch {
            n = "failed";
        } finally {
            W.delete(t);
        }
        if ("failed" === n) return void a.showError(N.intl.string(M.default.gMWZeG));
        if ("cancelled" === n || w.A.isProjectPublishing(t)) return;
    }
    let r = O(t, u);
    null != r &&
        (await (async function (t, n, l, e) {
            let u,
                { project: a } = t,
                { platform: r, guildId: s } = l,
                o = a.id;
            W.add(o);
            try {
                let t = await (0, D.xQ)(o);
                u = 1 === t.destinations.length ? t.selected_destination_id : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : N.intl.string(M.default.gMWZeG));
                return;
            } finally {
                W.delete(o);
            }
            if (null == u) return;
            if (w.A.isProjectPublishing(o) || w.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(N.intl.string(M.default["TD/ze/"]));
            let d =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (d && q(o, !0),
                (0, D.TV)(o, u, e)
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, g.U1)(o).catch(() => {}), Error((0, G.A)(t)));
                    })
                    .then(
                        (n) => {
                            (r.showConfirmation(N.intl.string(M.default.S6Px3n)),
                                (0, S.$w)(o),
                                null != t.guildId && F(a),
                                (0, E.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (d && !0 !== n.channel_skipped ? V(o, s) : void 0))
                                    .finally(() => q(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            q(o, !1);
                            let n = t instanceof Error ? t.message : N.intl.string(M.default.gMWZeG);
                            (i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: n }),
                                r.showError(n));
                        },
                    ));
        })(r, n, l, e));
}
function Y(t, n) {
    let l = e.useContext(B),
        i = n ?? l,
        a = i?.guildId ?? null,
        {
            viewerCanPublish: g,
            ownerInstallMissing: b,
            publishing: _,
            failure: S,
            approvalUrl: m,
            project: P,
            guildId: I,
            appChannelId: E,
            installScope: C,
            status: y,
            integrationStatus: U,
            guildName: D,
            appChannelName: G,
            appChannelPending: R,
            canManageGuild: k,
            allowableBotPermissions: x,
            canManageChannels: H,
            usesAppChannels: q,
            botInGuild: V,
            liveNameOutdated: W,
        } = (0, u.cf)(
            [A.Ay, w.A, f.A, c.A, d.A, h.A, p.A, o.A, s.A],
            () => {
                let n = null == t || null == a ? null : O(t, a);
                return {
                    viewerCanPublish: null != n && (0, A.jf)(n.project),
                    ownerInstallMissing: n?.ownerInstallMissing === !0,
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing:
                        null != t &&
                        !1 === J(t) &&
                        (w.A.isProjectPublishing(t) || w.A.getPublishStatus(t)?.publishing === !0),
                    failure: null == t ? null : w.A.getPublishFailure(t),
                    approvalUrl: null != t && J(t) ? w.A.getPublishApprovalUrl(t) : null,
                    installScope: n?.input.installScope ?? null,
                    status: n?.input.status ?? null,
                    integrationStatus: n?.input.integrationStatus ?? null,
                    guildName: n?.input.guildName ?? null,
                    appChannelName: n?.input.appChannelName ?? null,
                    appChannelPending: n?.input.appChannelPending ?? !1,
                    canManageGuild: n?.input.canManageGuild ?? null,
                    allowableBotPermissions: n?.input.allowableBotPermissions ?? null,
                    canManageChannels: n?.input.canManageChannels ?? null,
                    usesAppChannels: n?.input.usesAppChannels ?? !1,
                    botInGuild: n?.input.botInGuild ?? null,
                    liveNameOutdated: n?.input.liveNameOutdated ?? !1,
                };
            },
            [t, a],
        ),
        Q = e.useMemo(
            () =>
                null == P
                    ? null
                    : {
                          installScope: C,
                          status: y,
                          integrationStatus: U,
                          guildName: D,
                          appChannelName: G,
                          appChannelPending: R,
                          canManageGuild: k,
                          allowableBotPermissions: x,
                          canManageChannels: H,
                          usesAppChannels: q,
                          botInGuild: V,
                          liveNameOutdated: W,
                      },
            [P, C, y, U, D, G, R, k, x, H, q, V, W],
        ),
        Y = Q?.status?.publishState ?? null,
        X = Q?.installScope === "guild" && Q.status?.surface === "bot";
    e.useEffect(() => {
        null != P && null != I && X && null != Y && (0, v.l)(Y) && F(P);
    }, [P?.id, I, X, Y]);
    let $ = P?.application_id ?? null,
        z = null != Y && (0, v.l)(Y);
    e.useEffect(() => {
        null != $ &&
            z &&
            null == s.A.getApplication($) &&
            !s.A.isFetchingApplication($) &&
            (0, r.TA)($).catch(() => {});
    }, [$, z]);
    let K = e.useMemo(() => (null == Q ? null : T(Q)), [Q]),
        tt = (function (t) {
            let n = (0, u.bG)([w.A], () => (null == t ? null : w.A.getPublishProgress(t))),
                [l, i] = e.useState(() => Date.now());
            return (e.useEffect(() => {
                if (null == n) return;
                i(Date.now());
                let t = setInterval(() => i(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : N.intl.formatToPlainString(M.default["ndkR+x"], {
                      action: N.intl.string(j[n.stage]),
                      detail: (0, L.C7)(l - n.stageStartedAt),
                  });
        })(_ ? t : null),
        tn = e.useCallback(
            (n, l) => {
                null != t &&
                    null != i &&
                    Z(t, n, i, l).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, i],
        );
    if (null == i || null == Q || null == K) return null;
    let tl = (function (t, n) {
        let l = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == l || "nothing_built" === l) return "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: e, permissionsChanged: u, pendingBotPermissions: i } = T(t);
        return !e || u || null != i || n.awaitingApproval || n.ownerInstallMissing
            ? "action_needed"
            : "live_auto_synced" === l
              ? "auto_synced"
              : "up_to_date";
    })(Q, { canPublish: g, publishing: _, awaitingApproval: null != m, ownerInstallMissing: b });
    if ("hidden" === tl) return null;
    let te = null == m ? K.label : N.intl.string(M.default.qru9M5);
    return {
        ...K,
        state: tl,
        status: Q.status,
        guildId: I,
        appChannelId: E,
        failure: _ ? null : S,
        showsProgress: null != tt,
        label: _ ? (tt ?? N.intl.string(M.default.Rhx0rn)) : te,
        disabled: _ || !0 === i.busy,
        run: tn,
    };
}
