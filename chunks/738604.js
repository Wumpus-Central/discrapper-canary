(e.d(n, { bI: () => B, t8: () => O, Ay: () => Y, qF: () => x, KL: () => k, vL: () => H, FZ: () => Z, T3: () => F }),
    e(321073));
var l = e(582128),
    i = e(855986),
    u = e(73153),
    a = e(803306),
    r = e(627363),
    s = e(587895),
    o = e(851767),
    d = e(734057),
    c = e(808728),
    p = e(317525),
    f = e(71393),
    g = e(576705),
    h = e(233470),
    b = e(260498),
    A = e(951178),
    _ = e(426035),
    m = e(890698),
    S = e(385081),
    I = e(519325),
    P = e(246338),
    E = e(664619),
    w = e(722701),
    y = e(811587),
    v = e(238490),
    C = e(814662),
    M = e(258576),
    N = e(792996);
function T(t) {
    let { installScope: n, integrationStatus: e } = t,
        l = t.status ?? { publishState: "not_live", surface: null, previewAppChannels: [] },
        i = "live_current" === l.publishState && t.liveNameOutdated ? { ...l, publishState: "live_outdated" } : l,
        u = (function (t) {
            let {
                installScope: n,
                status: e,
                appChannelName: l,
                appChannelPending: i,
                usesAppChannels: u,
                botInGuild: a,
            } = t;
            return (
                "guild" === n &&
                null != e &&
                !!(0, y.l)(e.publishState) &&
                (!1 === a || ("activity" === e.surface && u && null == l && !0 !== i))
            );
        })({ ...t, status: i }),
        a = (function (t) {
            let { installScope: n, guildName: e, canManageGuild: l } = t;
            return "guild" !== n || !1 !== l ? null : N.intl.format(M.default.N4NkyR, { server: e ?? "" });
        })(t),
        r =
            !(0, C.Qq)(e) &&
            (0, v.Qg)({
                installScope: n,
                previewReady: e?.preview_ready === !0,
                integrationInstalled: e?.integration_installed ?? null,
                botPermissionsChanged: e?.bot_permissions_changed === !0,
            });
    return {
        label: N.intl.string(M.default["120EFN"]),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && e?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === i.publishState && !u,
        upToDate: ("live_current" === i.publishState || "live_auto_synced" === i.publishState) && !u,
        disabledReason: a,
        confirmReason:
            null == a
                ? (function (t) {
                      let { installScope: n, guildName: e, canManageChannels: l, usesAppChannels: i } = t;
                      return "guild" === n && i && !1 === l
                          ? N.intl.format(M.default.eHYXFg, { server: e ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: u ? ("activity" === i.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === n ? t.allowableBotPermissions : null,
    };
}
var U = e(516288),
    D = e(962998),
    L = e(868193),
    j = e(615839);
let G = {
    preparing: M.default.GQeas1,
    approval: M.default["TkHHD+"],
    approved_by_grant: M.default["9+kNt8"],
    setup: M.default["F+AxgM"],
    build: M.default.oQeMIy,
    deploy: M.default.LqZvZ2,
    discord: M.default.LFcGAT,
    activating: M.default.ff1Fq1,
};
var R = e(652215);
let B = l.createContext(null);
function k(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function x(t) {
    if (!(0, A._7)(t)) return !1;
    let n = s.A.getApplication(t.application_id)?.name;
    return null != n && n !== t.name;
}
function O(t) {
    if (null == w.A.getPublishApprovalUrl(t)) return !1;
    let n = w.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function J(t, n) {
    let e = b.Ay.getProject(t);
    if (null == e) return null;
    let l = k(e, n),
        i = null == l ? null : (0, P.i8)(l, e.application_id),
        u = null == l ? null : f.A.getGuild(l);
    return {
        project: e,
        guildId: l,
        appChannelId: i,
        ownerInstallMissing:
            "user" === e.install_scope &&
            (0, b.PV)(e) &&
            b.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0,
        input: {
            installScope: e.install_scope,
            status: w.A.getPublishStatus(t),
            integrationStatus: b.Ay.getIntegrationStatus(t),
            guildName: u?.name ?? null,
            appChannelName: null == i ? null : (d.A.getChannel(i)?.name ?? null),
            appChannelPending: w.A.isAppChannelPending(t),
            canManageGuild: null == u ? null : g.A.can(R.xBc.MANAGE_GUILD, u),
            allowableBotPermissions: (0, _.P8)(e, u, b.Ay.getIntegrationStatus(t)),
            canManageChannels: null == u ? null : g.A.can(R.xBc.MANAGE_CHANNELS, u),
            usesAppChannels: (0, A.Hv)(e),
            botInGuild: (0, _.AS)(e, l),
            liveNameOutdated: x(e),
        },
    };
}
async function H(t, n) {
    let e,
        l = b.Ay.getProject(t),
        i = l?.preview_application_id;
    if (null == l || null == i) return "failed";
    let u = l?.install_scope === "guild" && null != l.guild_id ? l.guild_id : n,
        a = [];
    function o(t) {
        a.push(t);
    }
    await (0, r.TA)(i).catch(o);
    let d = () => {},
        c = new Promise((t) => {
            d = t;
        });
    try {
        (await I.A.openConjureAppInstallModal({
            applicationId: i,
            application: s.A.getApplication(i) ?? null,
            guildId: u,
            onClose: d,
        }),
            (e = await c));
    } catch {
        return "failed";
    }
    return (await (async function (t, n) {
        "guild" === t.install_scope &&
            (null == t.guild_id
                ? await (0, h.xo)(t.id, n)
                : t.preview_guild_id !== n && (await (0, h.CW)(t.id, { preview_guild_id: n })));
    })(l, u).catch(o),
    await (0, h.U1)(t).catch(o),
    e)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function q(t, n) {
    u.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function F(t, n) {
    let e = Date.now() + 5e3,
        l = J(t, n)?.appChannelId ?? null;
    for (; null == l && Date.now() < e;)
        (await new Promise((t) => setTimeout(t, 250)), (l = J(t, n)?.appChannelId ?? null));
    return l;
}
function V(t) {
    (0, a.eO)((0, _.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let W = new Set();
async function Z(t, n, l) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: u, platform: a } = l;
    if (!0 === l.busy || W.has(t)) return;
    let r = J(t, u),
        s = r?.input.status?.publishState;
    if (r?.ownerInstallMissing === !0) {
        W.add(t);
        try {
            await (0, h.qQ)(t);
        } catch {
            a.showError(N.intl.string(M.default.gMWZeG));
            return;
        } finally {
            W.delete(t);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    if (r.input.status?.safetyHold === !0) return void a.showSafetyHold(t);
    let o = O(t) ? w.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, b.PV)(r.project)) {
        let { promptPublishApproval: t } = await Promise.all([e.e(241989), e.e(574246)]).then(e.bind(e, 200389));
        t(o);
        return;
    }
    if (w.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = T(r.input);
    ((0, S.yJ)(t, {
        entryPoint: n,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(U.k.MISSING_MANAGE_SERVER, d.disabledReason)
        : ((0, D.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(U.k.MISSING_MANAGE_CHANNELS, d.confirmReason, () => {
                Q(t, d, l, i).catch(() => {});
            })
          : await Q(t, d, l, i);
}
async function Q(t, n, e, l) {
    let { guildId: i, platform: a } = e;
    if (w.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            e = a.requestConsent ?? ((t) => H(t, i));
        W.add(t);
        try {
            n = await e(t);
        } catch {
            n = "failed";
        } finally {
            W.delete(t);
        }
        if ("failed" === n) return void a.showError(N.intl.string(M.default.gMWZeG));
        if ("cancelled" === n || w.A.isProjectPublishing(t)) return;
    }
    let r = J(t, i);
    null != r &&
        (await (async function (t, n, e, l) {
            let i,
                { project: a } = t,
                { platform: r, guildId: s } = e,
                o = a.id;
            W.add(o);
            try {
                let t = await (0, D.xQ)(o);
                i = 1 === t.destinations.length ? t.selected_destination_id : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : N.intl.string(M.default.gMWZeG));
                return;
            } finally {
                W.delete(o);
            }
            if (null == i) return;
            if (w.A.isProjectPublishing(o) || w.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(N.intl.string(M.default["TD/ze/"]));
            let d =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (d && q(o, !0),
                (0, D.TV)(o, i, l)
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, h.U1)(o).catch(() => {}), Error((0, L.A)(t)));
                    })
                    .then(
                        (n) => {
                            (r.showConfirmation(N.intl.string(M.default.S6Px3n)),
                                (0, m.$w)(o),
                                null != t.guildId && V(a),
                                (0, E.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (d && !0 !== n.channel_skipped ? F(o, s) : void 0))
                                    .finally(() => q(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            q(o, !1);
                            let n = t instanceof Error ? t.message : N.intl.string(M.default.gMWZeG);
                            (u.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: n }),
                                r.showError(n));
                        },
                    ));
        })(r, n, e, l));
}
function Y(t, n) {
    let e = l.useContext(B),
        u = n ?? e,
        a = u?.guildId ?? null,
        {
            viewerCanPublish: h,
            ownerInstallMissing: A,
            publishing: _,
            failure: m,
            approvalUrl: S,
            project: I,
            guildId: P,
            appChannelId: E,
            installScope: v,
            status: C,
            integrationStatus: U,
            guildName: D,
            appChannelName: L,
            appChannelPending: R,
            canManageGuild: k,
            allowableBotPermissions: x,
            canManageChannels: H,
            usesAppChannels: q,
            botInGuild: F,
            liveNameOutdated: W,
        } = (0, i.cf)(
            [b.Ay, w.A, f.A, c.A, d.A, g.A, p.A, o.A, s.A],
            () => {
                let n = null == t || null == a ? null : J(t, a);
                return {
                    viewerCanPublish: null != n && (0, b.jf)(n.project),
                    ownerInstallMissing: n?.ownerInstallMissing === !0,
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing:
                        null != t &&
                        !1 === O(t) &&
                        (w.A.isProjectPublishing(t) || w.A.getPublishStatus(t)?.publishing === !0),
                    failure: null == t ? null : w.A.getPublishFailure(t),
                    approvalUrl: null != t && O(t) ? w.A.getPublishApprovalUrl(t) : null,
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
        Q = l.useMemo(
            () =>
                null == I
                    ? null
                    : {
                          installScope: v,
                          status: C,
                          integrationStatus: U,
                          guildName: D,
                          appChannelName: L,
                          appChannelPending: R,
                          canManageGuild: k,
                          allowableBotPermissions: x,
                          canManageChannels: H,
                          usesAppChannels: q,
                          botInGuild: F,
                          liveNameOutdated: W,
                      },
            [I, v, C, U, D, L, R, k, x, H, q, F, W],
        ),
        Y = Q?.status?.publishState ?? null,
        X = Q?.installScope === "guild" && Q.status?.surface === "bot";
    l.useEffect(() => {
        null != I && null != P && X && null != Y && (0, y.l)(Y) && V(I);
    }, [I?.id, P, X, Y]);
    let $ = I?.application_id ?? null,
        z = null != Y && (0, y.l)(Y);
    l.useEffect(() => {
        null != $ &&
            z &&
            null == s.A.getApplication($) &&
            !s.A.isFetchingApplication($) &&
            (0, r.TA)($).catch(() => {});
    }, [$, z]);
    let K = l.useMemo(() => (null == Q ? null : T(Q)), [Q]),
        tt = (function (t) {
            let n = (0, i.bG)([w.A], () => (null == t ? null : w.A.getPublishProgress(t))),
                [e, u] = l.useState(() => Date.now());
            return (l.useEffect(() => {
                if (null == n) return;
                u(Date.now());
                let t = setInterval(() => u(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : N.intl.formatToPlainString(M.default["ndkR+x"], {
                      action: N.intl.string(G[n.stage]),
                      detail: (0, j.C7)(e - n.stageStartedAt),
                  });
        })(_ ? t : null),
        tn = l.useCallback(
            (n, e) => {
                null != t &&
                    null != u &&
                    Z(t, n, u, e).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, u],
        );
    if (null == u || null == Q || null == K) return null;
    let te = (function (t, n) {
        let e = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == e || "nothing_built" === e) return "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: i, pendingBotPermissions: u } = T(t);
        return !l || i || null != u || n.awaitingApproval || n.ownerInstallMissing
            ? "action_needed"
            : "live_auto_synced" === e
              ? "auto_synced"
              : "up_to_date";
    })(Q, { canPublish: h, publishing: _, awaitingApproval: null != S, ownerInstallMissing: A });
    if ("hidden" === te) return null;
    let tl = null == S ? K.label : N.intl.string(M.default.qru9M5);
    return {
        ...K,
        state: te,
        status: Q.status,
        guildId: P,
        appChannelId: E,
        failure: _ ? null : m,
        showsProgress: null != tt,
        label: _ ? (tt ?? N.intl.string(M.default.Rhx0rn)) : tl,
        disabled: _ || !0 === u.busy,
        run: tn,
    };
}
