(e.d(n, { bI: () => k, t8: () => x, Ay: () => z, zZ: () => J, KL: () => B, vL: () => H, FZ: () => W, T3: () => F }),
    e(321073));
var l = e(582128),
    u = e(855986),
    i = e(73153),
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
    E = e(519325),
    I = e(246338),
    P = e(664619),
    w = e(722701),
    y = e(811587),
    v = e(238490),
    C = e(814662),
    M = e(258576),
    N = e(146587);
function T(t) {
    let { installScope: n, integrationStatus: e } = t,
        l = t.status ?? { publishState: "not_live", surface: null, previewAppChannels: [] },
        u = "live_current" === l.publishState && t.liveNameOutdated ? { ...l, publishState: "live_outdated" } : l,
        i = (function (t) {
            let {
                installScope: n,
                status: e,
                appChannelName: l,
                appChannelPending: u,
                usesAppChannels: i,
                botInGuild: a,
            } = t;
            return (
                "guild" === n &&
                null != e &&
                !!(0, y.lE)(e.publishState) &&
                (!1 === a || ("activity" === e.surface && i && null == l && !0 !== u))
            );
        })({ ...t, status: u }),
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
            }),
        s = i || ("user" === n && t.ownerInstallMissing),
        o = (0, y.lE)(u.publishState) && !s;
    return {
        label: o
            ? N.intl.string(M.default["120EFN"])
            : N.intl.string("guild" === n ? M.default.eayJhs : M.default.HC4Z7C),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && e?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === u.publishState && !s,
        adds: !o,
        upToDate: ("live_current" === u.publishState || "live_auto_synced" === u.publishState) && !s,
        disabledReason: a,
        confirmReason:
            null == a
                ? (function (t) {
                      let { installScope: n, guildName: e, canManageChannels: l, usesAppChannels: u } = t;
                      return "guild" === n && u && !1 === l
                          ? N.intl.format(M.default.eHYXFg, { server: e ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: i ? ("activity" === u.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === n ? t.allowableBotPermissions : null,
    };
}
var U = e(516288),
    D = e(962998),
    j = e(868193),
    L = e(615839);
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
let k = 221552 == e.j ? l.createContext(null) : null;
function B(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function x(t) {
    if (null == w.A.getPublishApprovalUrl(t)) return !1;
    let n = w.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function J(t) {
    return !x(t) && (w.A.isProjectPublishing(t) || w.A.getPublishStatus(t)?.publishing === !0);
}
function O(t, n) {
    let e = b.Ay.getProject(t);
    if (null == e) return null;
    let l = B(e, n),
        u = null == l ? null : (0, I.i8)(l, e.application_id),
        i = null == l ? null : f.A.getGuild(l);
    return {
        project: e,
        guildId: l,
        appChannelId: u,
        input: {
            installScope: e.install_scope,
            status: w.A.getPublishStatus(t),
            integrationStatus: b.Ay.getIntegrationStatus(t),
            guildName: i?.name ?? null,
            appChannelName: null == u ? null : (d.A.getChannel(u)?.name ?? null),
            appChannelPending: w.A.isAppChannelPending(t),
            canManageGuild: null == i ? null : g.A.can(R.xBc.MANAGE_GUILD, i),
            allowableBotPermissions: (0, _.P8)(e, i, b.Ay.getIntegrationStatus(t)),
            canManageChannels: null == i ? null : g.A.can(R.xBc.MANAGE_CHANNELS, i),
            usesAppChannels: (0, A.Hv)(e),
            botInGuild: (0, _.AS)(e, l),
            liveNameOutdated: (function (t) {
                if (!(0, A._7)(t)) return !1;
                let n = s.A.getApplication(t.application_id)?.name;
                return null != n && n !== t.name;
            })(e),
            ownerInstallMissing:
                "user" === e.install_scope &&
                (0, b.PV)(e) &&
                b.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0,
        },
    };
}
async function H(t, n) {
    let e,
        l = b.Ay.getProject(t),
        u = l?.preview_application_id;
    if (null == l || null == u) return "failed";
    let i = l?.install_scope === "guild" && null != l.guild_id ? l.guild_id : n,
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
        (await E.A.openConjureAppInstallModal({
            applicationId: u,
            application: s.A.getApplication(u) ?? null,
            guildId: i,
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
    })(l, i).catch(o),
    await (0, h.U1)(t).catch(o),
    e)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function q(t, n) {
    i.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function F(t, n) {
    let e = Date.now() + 5e3,
        l = O(t, n)?.appChannelId ?? null;
    for (; null == l && Date.now() < e;)
        (await new Promise((t) => setTimeout(t, 250)), (l = O(t, n)?.appChannelId ?? null));
    return l;
}
function V(t) {
    (0, a.eO)((0, _.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let Z = new Set();
async function W(t, n, l) {
    let u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: i, platform: a } = l;
    if (!0 === l.busy || Z.has(t)) return;
    let r = O(t, i),
        s = r?.input.status?.publishState;
    if (r?.input.ownerInstallMissing === !0) {
        Z.add(t);
        try {
            await (0, h.qQ)(t);
        } catch {
            a.showError(N.intl.string(M.default.gMWZeG));
            return;
        } finally {
            Z.delete(t);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    if (r.input.status?.safetyHold === !0) return void a.showSafetyHold(t);
    let o = x(t) ? w.A.getPublishApprovalUrl(t) : null;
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
                Y(t, d, l, u).catch(() => {});
            })
          : await Y(t, d, l, u);
}
async function Y(t, n, e, l) {
    let { guildId: u, platform: a } = e;
    if (w.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            e = a.requestConsent ?? ((t) => H(t, u));
        Z.add(t);
        try {
            n = await e(t);
        } catch {
            n = "failed";
        } finally {
            Z.delete(t);
        }
        if ("failed" === n) return void a.showError(N.intl.string(M.default.gMWZeG));
        if ("cancelled" === n || w.A.isProjectPublishing(t)) return;
    }
    let r = O(t, u);
    null != r &&
        (await (async function (t, n, e, l) {
            let u,
                { project: a } = t,
                { platform: r, guildId: s } = e,
                o = a.id;
            Z.add(o);
            try {
                let t = await (0, D.xQ)(o);
                u = 1 === t.destinations.length ? t.selected_destination_id : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : N.intl.string(M.default.gMWZeG));
                return;
            } finally {
                Z.delete(o);
            }
            if (null == u) return;
            if (w.A.isProjectPublishing(o) || w.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(N.intl.string(M.default["TD/ze/"]));
            let d =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (d && q(o, !0),
                (0, D.TV)(o, u, l, { adds: n.adds })
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, h.U1)(o).catch(() => {}), Error((0, j.A)(t)));
                    })
                    .then(
                        (e) => {
                            (r.showConfirmation(N.intl.string(n.adds ? M.default.HskzlW : M.default.S6Px3n)),
                                (0, m.$w)(o),
                                null != t.guildId && V(a),
                                (0, P.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (d && !0 !== e.channel_skipped ? F(o, s) : void 0))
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
        })(r, n, e, l));
}
function z(t, n) {
    let e = l.useContext(k),
        i = n ?? e,
        a = i?.guildId ?? null,
        {
            viewerCanPublish: h,
            publishing: A,
            publishAdds: _,
            failure: m,
            approvalUrl: S,
            project: E,
            guildId: I,
            appChannelId: P,
            installScope: v,
            status: C,
            integrationStatus: U,
            guildName: D,
            appChannelName: j,
            appChannelPending: R,
            canManageGuild: B,
            allowableBotPermissions: H,
            canManageChannels: q,
            usesAppChannels: F,
            botInGuild: Z,
            liveNameOutdated: Y,
            ownerInstallMissing: z,
        } = (0, u.cf)(
            [b.Ay, w.A, f.A, c.A, d.A, g.A, p.A, o.A, s.A],
            () => {
                let n = null == t || null == a ? null : O(t, a);
                return {
                    viewerCanPublish: null != n && (0, b.jf)(n.project),
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing: null != t && J(t),
                    publishAdds: null == t ? null : w.A.getPublishAdds(t),
                    failure: null == t ? null : w.A.getPublishFailure(t),
                    approvalUrl: null != t && x(t) ? w.A.getPublishApprovalUrl(t) : null,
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
                    ownerInstallMissing: n?.input.ownerInstallMissing ?? !1,
                };
            },
            [t, a],
        ),
        Q = l.useMemo(
            () =>
                null == E
                    ? null
                    : {
                          installScope: v,
                          status: C,
                          integrationStatus: U,
                          guildName: D,
                          appChannelName: j,
                          appChannelPending: R,
                          canManageGuild: B,
                          allowableBotPermissions: H,
                          canManageChannels: q,
                          usesAppChannels: F,
                          botInGuild: Z,
                          liveNameOutdated: Y,
                          ownerInstallMissing: z,
                      },
            [E, v, C, U, D, j, R, B, H, q, F, Z, Y, z],
        ),
        X = Q?.status?.publishState ?? null,
        $ = Q?.installScope === "guild" && Q.status?.surface === "bot";
    l.useEffect(() => {
        null != E && null != I && $ && null != X && (0, y.lE)(X) && V(E);
    }, [E?.id, I, $, X]);
    let K = E?.application_id ?? null,
        tt = null != X && (0, y.lE)(X);
    l.useEffect(() => {
        null != K &&
            tt &&
            null == s.A.getApplication(K) &&
            !s.A.isFetchingApplication(K) &&
            (0, r.TA)(K).catch(() => {});
    }, [K, tt]);
    let tn = l.useMemo(() => (null == Q ? null : T(Q)), [Q]),
        te = (function (t) {
            let n = (0, u.bG)([w.A], () => (null == t ? null : w.A.getPublishProgress(t))),
                [e, i] = l.useState(() => Date.now());
            return (l.useEffect(() => {
                if (null == n) return;
                i(Date.now());
                let t = setInterval(() => i(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : N.intl.formatToPlainString(M.default["ndkR+x"], {
                      action: N.intl.string(G[n.stage]),
                      detail: (0, L.C7)(e - n.stageStartedAt),
                  });
        })(A ? t : null),
        tl = l.useCallback(
            (n, e) => {
                null != t &&
                    null != i &&
                    W(t, n, i, e).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, i],
        );
    if (null == i || null == Q || null == tn) return null;
    let tu = (function (t, n) {
        let e = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == e || "nothing_built" === e) return "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: u, pendingBotPermissions: i } = T(t);
        return !l || u || null != i || n.awaitingApproval
            ? "action_needed"
            : "live_auto_synced" === e
              ? "auto_synced"
              : "up_to_date";
    })(Q, { canPublish: h, publishing: A, awaitingApproval: null != S });
    if ("hidden" === tu) return null;
    let ti = null == S ? tn.label : N.intl.string(M.default.qru9M5);
    return {
        ...tn,
        state: tu,
        status: Q.status,
        guildId: I,
        appChannelId: P,
        failure: A ? null : m,
        showsProgress: null != te,
        label: A ? (te ?? N.intl.string((_ ?? tn.adds) ? M.default.ygxMYI : M.default.Rhx0rn)) : ti,
        disabled: A || !0 === i.busy,
        run: tl,
    };
}
