(e.d(n, { bI: () => x, t8: () => B, Ay: () => z, zZ: () => J, KL: () => k, vL: () => H, FZ: () => Z, T3: () => F }),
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
    A = e(260498),
    b = e(951178),
    m = e(426035),
    _ = e(890698),
    S = e(385081),
    I = e(519325),
    E = e(246338),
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
                !!(0, y.lE)(e.publishState) &&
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
            }),
        s = u || ("user" === n && t.ownerInstallMissing),
        o = (0, y.lE)(i.publishState) && !s;
    return {
        label: o
            ? N.intl.string(M.default["120EFN"])
            : N.intl.string("guild" === n ? M.default.eayJhs : M.default.HC4Z7C),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && e?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === i.publishState && !s,
        adds: !o,
        upToDate: ("live_current" === i.publishState || "live_auto_synced" === i.publishState) && !s,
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
let x = 221552 == e.j ? l.createContext(null) : null;
function k(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function B(t) {
    if (null == w.A.getPublishApprovalUrl(t)) return !1;
    let n = w.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function J(t) {
    return !B(t) && (w.A.isProjectPublishing(t) || w.A.getPublishStatus(t)?.publishing === !0);
}
function O(t, n) {
    let e = A.Ay.getProject(t);
    if (null == e) return null;
    let l = k(e, n),
        i = null == l ? null : (0, E.i8)(l, e.application_id),
        u = null == l ? null : f.A.getGuild(l);
    return {
        project: e,
        guildId: l,
        appChannelId: i,
        input: {
            installScope: e.install_scope,
            status: w.A.getPublishStatus(t),
            integrationStatus: A.Ay.getIntegrationStatus(t),
            guildName: u?.name ?? null,
            appChannelName: null == i ? null : (d.A.getChannel(i)?.name ?? null),
            appChannelPending: w.A.isAppChannelPending(t),
            canManageGuild: null == u ? null : g.A.can(R.xBc.MANAGE_GUILD, u),
            allowableBotPermissions: (0, m.P8)(e, u, A.Ay.getIntegrationStatus(t)),
            canManageChannels: null == u ? null : g.A.can(R.xBc.MANAGE_CHANNELS, u),
            usesAppChannels: (0, b.Hv)(e),
            botInGuild: (0, m.AS)(e, l),
            liveNameOutdated: (function (t) {
                if (!(0, b._7)(t)) return !1;
                let n = s.A.getApplication(t.application_id)?.name;
                return null != n && n !== t.name;
            })(e),
            ownerInstallMissing:
                "user" === e.install_scope &&
                (0, A.PV)(e) &&
                A.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0,
        },
    };
}
async function H(t, n) {
    let e,
        l = A.Ay.getProject(t),
        i = l?.preview_application_id;
    if (null == l || null == i) return "failed";
    let u = l?.install_scope === "guild" && null != l.guild_id ? l.guild_id : n;
    try {
        await (async function (t, n) {
            "guild" === t.install_scope && null == t.guild_id && (await (0, h.CW)(t.id, { guild_id: n }));
        })(l, u);
    } catch {
        return "failed";
    }
    let a = [];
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
        "guild" === t.install_scope && t.preview_guild_id !== n && (await (0, h.CW)(t.id, { preview_guild_id: n }));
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
        l = O(t, n)?.appChannelId ?? null;
    for (; null == l && Date.now() < e;)
        (await new Promise((t) => setTimeout(t, 250)), (l = O(t, n)?.appChannelId ?? null));
    return l;
}
function V(t) {
    (0, a.eO)((0, m.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let W = new Set();
async function Z(t, n, l) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: u, platform: a } = l;
    if (!0 === l.busy || W.has(t)) return;
    let r = O(t, u),
        s = r?.input.status?.publishState;
    if (r?.input.ownerInstallMissing === !0) {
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
    let o = B(t) ? w.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, A.PV)(r.project)) {
        let { promptPublishApproval: n } = await Promise.all([e.e(241989), e.e(574246)]).then(e.bind(e, 200389));
        n(o, w.A.getPublishApprovalCopy(t) ?? void 0);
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
        ? a.showPublishBlocked(U.k.MISSING_MANAGE_SERVER, { body: d.disabledReason })
        : ((0, D.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(U.k.MISSING_MANAGE_CHANNELS, { body: d.confirmReason }, () => {
                Y(t, d, l, i).catch(() => {});
            })
          : await Y(t, d, l, i);
}
async function Y(t, n, e, l) {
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
    let r = O(t, i);
    null != r &&
        (await (async function (t, n, e, l) {
            let i,
                { project: a } = t,
                { platform: r, guildId: s } = e,
                o = a.id;
            W.add(o);
            try {
                let t = await (0, D.xQ)(o);
                i =
                    1 === t.destinations.length
                        ? { destinationId: t.selected_destination_id }
                        : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : N.intl.string(M.default.gMWZeG));
                return;
            } finally {
                W.delete(o);
            }
            if (null == i) return;
            let { destinationId: d } = i,
                c = null == i.externalAppName ? l : { ...l, externalAppName: i.externalAppName };
            if (w.A.isProjectPublishing(o) || w.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(N.intl.string(M.default["TD/ze/"]));
            let p =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (p && q(o, !0),
                (0, D.TV)(o, d, c, { adds: n.adds })
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, h.U1)(o).catch(() => {}), Error((0, j.A)(t)));
                    })
                    .then(
                        (e) => {
                            (r.showConfirmation(N.intl.string(n.adds ? M.default.HskzlW : M.default.S6Px3n)),
                                (0, _.$w)(o),
                                null != t.guildId && V(a),
                                (0, P.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (p && !0 !== e.channel_skipped ? F(o, s) : void 0))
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
function z(t, n) {
    let e = l.useContext(x),
        u = n ?? e,
        a = u?.guildId ?? null,
        {
            viewerCanPublish: h,
            publishing: b,
            publishAdds: m,
            failure: _,
            approvalUrl: S,
            project: I,
            guildId: E,
            appChannelId: P,
            installScope: v,
            status: C,
            integrationStatus: U,
            guildName: D,
            appChannelName: j,
            appChannelPending: R,
            canManageGuild: k,
            allowableBotPermissions: H,
            canManageChannels: q,
            usesAppChannels: F,
            botInGuild: W,
            liveNameOutdated: Y,
            ownerInstallMissing: z,
        } = (0, i.cf)(
            [A.Ay, w.A, f.A, c.A, d.A, g.A, p.A, o.A, s.A],
            () => {
                let n = null == t || null == a ? null : O(t, a);
                return {
                    viewerCanPublish: null != n && (0, A.jf)(n.project),
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing: null != t && J(t),
                    publishAdds: null == t ? null : w.A.getPublishAdds(t),
                    failure: null == t ? null : w.A.getPublishFailure(t),
                    approvalUrl: null != t && B(t) ? w.A.getPublishApprovalUrl(t) : null,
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
                null == I
                    ? null
                    : {
                          installScope: v,
                          status: C,
                          integrationStatus: U,
                          guildName: D,
                          appChannelName: j,
                          appChannelPending: R,
                          canManageGuild: k,
                          allowableBotPermissions: H,
                          canManageChannels: q,
                          usesAppChannels: F,
                          botInGuild: W,
                          liveNameOutdated: Y,
                          ownerInstallMissing: z,
                      },
            [I, v, C, U, D, j, R, k, H, q, F, W, Y, z],
        ),
        X = Q?.status?.publishState ?? null,
        $ = Q?.installScope === "guild" && Q.status?.surface === "bot";
    l.useEffect(() => {
        null != I && null != E && $ && null != X && (0, y.lE)(X) && V(I);
    }, [I?.id, E, $, X]);
    let K = I?.application_id ?? null,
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
                      detail: (0, L.C7)(e - n.stageStartedAt),
                  });
        })(b ? t : null),
        tl = l.useCallback(
            (n, e) => {
                null != t &&
                    null != u &&
                    Z(t, n, u, e).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, u],
        );
    if (null == u || null == Q || null == tn) return null;
    let ti = (function (t, n) {
        let e = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == e || "nothing_built" === e) return "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: i, pendingBotPermissions: u } = T(t);
        return !l || i || null != u || n.awaitingApproval
            ? "action_needed"
            : "live_auto_synced" === e
              ? "auto_synced"
              : "up_to_date";
    })(Q, { canPublish: h, publishing: b, awaitingApproval: null != S });
    if ("hidden" === ti) return null;
    let tu = null == S ? tn.label : N.intl.string(M.default.qru9M5);
    return {
        ...tn,
        state: ti,
        status: Q.status,
        guildId: E,
        appChannelId: P,
        failure: b ? null : _,
        showsProgress: null != te,
        label: b ? (te ?? N.intl.string((m ?? tn.adds) ? M.default.ygxMYI : M.default.Rhx0rn)) : tu,
        disabled: b || !0 === u.busy,
        run: tl,
    };
}
