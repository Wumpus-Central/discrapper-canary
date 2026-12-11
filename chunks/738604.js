(n.d(e, { bI: () => k, t8: () => B, Ay: () => Q, zZ: () => x, KL: () => J, vL: () => H, FZ: () => W, T3: () => q }),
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
    E = n(890698),
    I = n(385081),
    S = n(519325),
    w = n(246338),
    m = n(664619),
    P = n(722701),
    y = n(811587),
    v = n(238490),
    C = n(814662),
    N = n(258576),
    M = n(146587);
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
                !!(0, y.lE)(n.publishState) &&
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
            }),
        s = i || ("user" === e && t.ownerInstallMissing),
        o = (0, y.lE)(u.publishState) && !s;
    return {
        label: o
            ? M.intl.string(N.default["120EFN"])
            : M.intl.string("guild" === e ? N.default.eayJhs : N.default.HC4Z7C),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && n?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === u.publishState && !s,
        adds: !o,
        upToDate: ("live_current" === u.publishState || "live_auto_synced" === u.publishState) && !s,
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
function J(t, e) {
    return "guild" === t.install_scope ? (t.guild_id ?? e) : null;
}
function B(t) {
    if (null == P.A.getPublishApprovalUrl(t)) return !1;
    let e = P.A.getPublishProgress(t)?.stage;
    return null == e || "preparing" === e || "approval" === e;
}
function x(t) {
    return !B(t) && (P.A.isProjectPublishing(t) || P.A.getPublishStatus(t)?.publishing === !0);
}
function O(t, e) {
    let n = A.Ay.getProject(t);
    if (null == n) return null;
    let l = J(n, e),
        u = null == l ? null : (0, w.i8)(l, n.application_id),
        i = null == l ? null : f.A.getGuild(l);
    return {
        project: n,
        guildId: l,
        appChannelId: u,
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
            ownerInstallMissing:
                "user" === n.install_scope &&
                (0, A.PV)(n) &&
                A.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0,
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
        l = O(t, e)?.appChannelId ?? null;
    for (; null == l && Date.now() < n;)
        (await new Promise((t) => setTimeout(t, 250)), (l = O(t, e)?.appChannelId ?? null));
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
    let r = O(t, i),
        s = r?.input.status?.publishState;
    if (r?.input.ownerInstallMissing === !0) {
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
    let o = B(t) ? P.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, A.PV)(r.project)) {
        let { promptPublishApproval: t } = await Promise.all([n.e(241989), n.e(574246)]).then(n.bind(n, 200389));
        t(o);
        return;
    }
    if (P.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = U(r.input);
    ((0, I.yJ)(t, {
        entryPoint: e,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(j.k.MISSING_MANAGE_SERVER, d.disabledReason)
        : ((0, D.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(j.k.MISSING_MANAGE_CHANNELS, d.confirmReason, () => {
                z(t, d, l, u).catch(() => {});
            })
          : await z(t, d, l, u);
}
async function z(t, e, n, l) {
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
    let r = O(t, u);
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
                (0, D.TV)(o, u, l, { adds: e.adds })
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, h.U1)(o).catch(() => {}), Error((0, L.A)(t)));
                    })
                    .then(
                        (n) => {
                            (r.showConfirmation(M.intl.string(e.adds ? N.default.HskzlW : N.default.S6Px3n)),
                                (0, E.$w)(o),
                                null != t.guildId && V(a),
                                (0, m.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (d && !0 !== n.channel_skipped ? q(o, s) : void 0))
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
function Q(t, e) {
    let n = l.useContext(k),
        i = e ?? n,
        a = i?.guildId ?? null,
        {
            viewerCanPublish: h,
            publishing: b,
            publishAdds: _,
            failure: E,
            approvalUrl: I,
            project: S,
            guildId: w,
            appChannelId: m,
            installScope: v,
            status: C,
            integrationStatus: j,
            guildName: D,
            appChannelName: L,
            appChannelPending: R,
            canManageGuild: J,
            allowableBotPermissions: H,
            canManageChannels: F,
            usesAppChannels: q,
            botInGuild: Z,
            liveNameOutdated: z,
            ownerInstallMissing: Q,
        } = (0, u.cf)(
            [A.Ay, P.A, f.A, c.A, d.A, g.A, p.A, o.A, s.A],
            () => {
                let e = null == t || null == a ? null : O(t, a);
                return {
                    viewerCanPublish: null != e && (0, A.jf)(e.project),
                    project: e?.project ?? null,
                    guildId: e?.guildId ?? null,
                    appChannelId: e?.appChannelId ?? null,
                    publishing: null != t && x(t),
                    publishAdds: null == t ? null : P.A.getPublishAdds(t),
                    failure: null == t ? null : P.A.getPublishFailure(t),
                    approvalUrl: null != t && B(t) ? P.A.getPublishApprovalUrl(t) : null,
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
                    ownerInstallMissing: e?.input.ownerInstallMissing ?? !1,
                };
            },
            [t, a],
        ),
        Y = l.useMemo(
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
                          canManageGuild: J,
                          allowableBotPermissions: H,
                          canManageChannels: F,
                          usesAppChannels: q,
                          botInGuild: Z,
                          liveNameOutdated: z,
                          ownerInstallMissing: Q,
                      },
            [S, v, C, j, D, L, R, J, H, F, q, Z, z, Q],
        ),
        $ = Y?.status?.publishState ?? null,
        K = Y?.installScope === "guild" && Y.status?.surface === "bot";
    l.useEffect(() => {
        null != S && null != w && K && null != $ && (0, y.lE)($) && V(S);
    }, [S?.id, w, K, $]);
    let X = S?.application_id ?? null,
        tt = null != $ && (0, y.lE)($);
    l.useEffect(() => {
        null != X &&
            tt &&
            null == s.A.getApplication(X) &&
            !s.A.isFetchingApplication(X) &&
            (0, r.TA)(X).catch(() => {});
    }, [X, tt]);
    let te = l.useMemo(() => (null == Y ? null : U(Y)), [Y]),
        tn = (function (t) {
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
        })(b ? t : null),
        tl = l.useCallback(
            (e, n) => {
                null != t &&
                    null != i &&
                    W(t, e, i, n).catch((e) => {
                        console.error("[conjure] publish action failed", t, e);
                    });
            },
            [t, i],
        );
    if (null == i || null == Y || null == te) return null;
    let tu = (function (t, e) {
        let n = t.status?.publishState;
        if (!e.canPublish || null == t.installScope || null == n || "nothing_built" === n) return "hidden";
        if (e.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: u, pendingBotPermissions: i } = U(t);
        return !l || u || null != i || e.awaitingApproval
            ? "action_needed"
            : "live_auto_synced" === n
              ? "auto_synced"
              : "up_to_date";
    })(Y, { canPublish: h, publishing: b, awaitingApproval: null != I });
    if ("hidden" === tu) return null;
    let ti = null == I ? te.label : M.intl.string(N.default.qru9M5);
    return {
        ...te,
        state: tu,
        status: Y.status,
        guildId: w,
        appChannelId: m,
        failure: b ? null : E,
        showsProgress: null != tn,
        label: b ? (tn ?? M.intl.string((_ ?? te.adds) ? N.default.ygxMYI : N.default.Rhx0rn)) : ti,
        disabled: b || !0 === i.busy,
        run: tl,
    };
}
