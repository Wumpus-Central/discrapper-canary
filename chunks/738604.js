(l.d(n, { bI: () => H, t8: () => O, Ay: () => K, zZ: () => F, KL: () => J, vL: () => V, FZ: () => X, T3: () => Z }),
    l(321073));
var e = l(582128),
    u = l(196765),
    i = l(855986),
    a = l(73153),
    r = l(803306),
    s = l(627363),
    o = l(587895),
    d = l(851767),
    c = l(734057),
    p = l(808728),
    f = l(317525),
    g = l(71393),
    h = l(576705),
    A = l(233470),
    b = l(153207),
    m = l(260498),
    S = l(951178),
    _ = l(426035),
    P = l(890698),
    E = l(385081),
    I = l(519325),
    w = l(246338),
    v = l(401549),
    y = l(664619),
    C = l(722701),
    M = l(811587),
    N = l(238490),
    T = l(814662),
    U = l(817784),
    D = l(146587);
function j(t) {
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
                !!(0, M.lE)(l.publishState) &&
                (!1 === a || ("activity" === l.surface && i && null == e && !0 !== u))
            );
        })({ ...t, status: u }),
        a = (function (t) {
            let { installScope: n, guildName: l, canManageGuild: e } = t;
            return "guild" !== n || !1 !== e ? null : D.intl.format(U.default.N4NkyR, { server: l ?? "" });
        })(t),
        r =
            !(0, T.Qq)(l) &&
            (0, N.Qg)({
                installScope: n,
                previewReady: l?.preview_ready === !0,
                integrationInstalled: l?.integration_installed ?? null,
                botPermissionsChanged: l?.bot_permissions_changed === !0,
            }),
        s = i || ("user" === n && t.ownerInstallMissing),
        o = (0, M.lE)(u.publishState) && !s;
    return {
        label: o
            ? D.intl.string(U.default["120EFN"])
            : D.intl.string("guild" === n ? U.default.eayJhs : U.default.HC4Z7C),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && l?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === u.publishState && !s,
        adds: !o,
        upToDate: ("live_current" === u.publishState || "live_auto_synced" === u.publishState) && !s,
        disabledReason: a,
        confirmReason:
            null == a
                ? (function (t) {
                      let { installScope: n, guildName: l, canManageChannels: e, usesAppChannels: u } = t;
                      return "guild" === n && u && !1 === e
                          ? D.intl.format(U.default.eHYXFg, { server: l ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: i ? ("activity" === u.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === n ? t.allowableBotPermissions : null,
    };
}
var L = l(516288),
    G = l(962998),
    R = l(868193),
    x = l(615839);
let k = {
    preparing: U.default.GQeas1,
    approval: U.default["TkHHD+"],
    approved_by_grant: U.default["9+kNt8"],
    setup: U.default["F+AxgM"],
    build: U.default.oQeMIy,
    deploy: U.default.LqZvZ2,
    discord: U.default.LFcGAT,
    activating: U.default.ff1Fq1,
};
var B = l(652215);
let H = e.createContext(null);
function J(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function O(t) {
    if (null == C.A.getPublishApprovalUrl(t)) return !1;
    let n = C.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function F(t) {
    return !O(t) && (C.A.isProjectPublishing(t) || C.A.getPublishStatus(t)?.publishing === !0);
}
function q(t, n) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        e = m.Ay.getProject(t);
    if (null == e) return null;
    let u = J(e, n),
        i = null == u ? null : (0, w.i8)(u, e.application_id),
        a = null == u ? null : g.A.getGuild(u),
        r = C.A.getPublishStatus(t),
        s = l ? (r ?? v.A.getPublishStatus(t)) : r,
        d = m.Ay.getIntegrationStatus(t),
        p = l ? (d ?? b.A.getIntegrationStatus(t)) : d;
    return {
        project: e,
        guildId: u,
        appChannelId: i,
        input: {
            installScope: e.install_scope,
            status: s,
            integrationStatus: p,
            guildName: a?.name ?? null,
            appChannelName: null == i ? null : (c.A.getChannel(i)?.name ?? null),
            appChannelPending: C.A.isAppChannelPending(t),
            canManageGuild: null == a ? null : h.A.can(B.xBc.MANAGE_GUILD, a),
            allowableBotPermissions: (0, _.P8)(e, a, p),
            canManageChannels: null == a ? null : h.A.can(B.xBc.MANAGE_CHANNELS, a),
            usesAppChannels: (0, S.Hv)(e),
            botInGuild: (0, _.AS)(e, u),
            liveNameOutdated: (function (t) {
                if (!(0, S._7)(t)) return !1;
                let n = o.A.getApplication(t.application_id)?.name;
                return null != n && n !== t.name;
            })(e),
            ownerInstallMissing: "user" === e.install_scope && (0, m.PV)(e) && p?.owner_authorization_revoked === !0,
        },
    };
}
async function V(t, n) {
    let l,
        e = m.Ay.getProject(t),
        u = e?.preview_application_id;
    if (null == e || null == u) return "failed";
    let i = e?.install_scope === "guild" && null != e.guild_id ? e.guild_id : n;
    try {
        await (async function (t, n) {
            "guild" === t.install_scope && null == t.guild_id && (await (0, A.CW)(t.id, { guild_id: n }));
        })(e, i);
    } catch {
        return "failed";
    }
    let a = [];
    function r(t) {
        a.push(t);
    }
    await (0, s.TA)(u).catch(r);
    let d = () => {},
        c = new Promise((t) => {
            d = t;
        });
    try {
        (await I.A.openConjureAppInstallModal({
            applicationId: u,
            application: o.A.getApplication(u) ?? null,
            guildId: i,
            onClose: d,
        }),
            (l = await c));
    } catch {
        return "failed";
    }
    return (await (async function (t, n) {
        "guild" === t.install_scope && t.preview_guild_id !== n && (await (0, A.CW)(t.id, { preview_guild_id: n }));
    })(e, i).catch(r),
    await (0, A.U1)(t).catch(r),
    l)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function W(t, n) {
    a.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function Z(t, n) {
    let l = Date.now() + 5e3,
        e = q(t, n)?.appChannelId ?? null;
    for (; null == e && Date.now() < l;)
        (await new Promise((t) => setTimeout(t, 250)), (e = q(t, n)?.appChannelId ?? null));
    return e;
}
function Y(t) {
    (0, r.eO)((0, _.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let z = (0, u.v)(() => new Set());
function Q(t, n) {
    let l = new Set(z.getState());
    (n ? l.add(t) : l.delete(t), z.setState(l, !0));
}
async function X(t, n, e) {
    let u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: i, platform: a } = e;
    if (!0 === e.busy || z.getState().has(t)) return;
    let r = q(t, i),
        s = r?.input.status?.publishState;
    if (r?.input.status?.safetyHold === !0 && null != s && "nothing_built" !== s) return void a.showSafetyHold(t);
    if (r?.input.ownerInstallMissing === !0) {
        Q(t, !0);
        try {
            await (0, A.qQ)(t);
        } catch {
            a.showError(D.intl.string(U.default.gMWZeG));
            return;
        } finally {
            Q(t, !1);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    let o = O(t) ? C.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, m.PV)(r.project)) {
        let { promptPublishApproval: n } = await Promise.all([l.e(241989), l.e(574246)]).then(l.bind(l, 200389));
        n(o, C.A.getPublishApprovalCopy(t) ?? void 0);
        return;
    }
    if (C.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = j(r.input);
    ((0, E.yJ)(t, {
        entryPoint: n,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(L.k.MISSING_MANAGE_SERVER, { body: d.disabledReason })
        : ((0, G.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(L.k.MISSING_MANAGE_CHANNELS, { body: d.confirmReason }, () => {
                $(t, d, e, u).catch(() => {});
            })
          : await $(t, d, e, u);
}
async function $(t, n, l, e) {
    let { guildId: u, platform: i } = l;
    if (C.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            l = i.requestConsent ?? ((t) => V(t, u));
        Q(t, !0);
        try {
            n = await l(t);
        } catch {
            n = "failed";
        } finally {
            Q(t, !1);
        }
        if ("failed" === n) return void i.showError(D.intl.string(U.default.gMWZeG));
        if ("cancelled" === n || C.A.isProjectPublishing(t)) return;
    }
    let r = q(t, u);
    null != r &&
        (await (async function (t, n, l, e) {
            let u,
                { project: i } = t,
                { platform: r, guildId: s } = l,
                o = i.id;
            Q(o, !0);
            try {
                let t = await (0, G.xQ)(o);
                u =
                    1 === t.destinations.length
                        ? { destinationId: t.selected_destination_id }
                        : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : D.intl.string(U.default.gMWZeG));
                return;
            } finally {
                Q(o, !1);
            }
            if (null == u) return;
            let { destinationId: d } = u,
                c = null == u.externalAppName ? e : { ...e, externalAppName: u.externalAppName };
            if (C.A.isProjectPublishing(o) || C.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(D.intl.string(U.default["TD/ze/"]));
            let p =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (p && W(o, !0),
                (0, G.TV)(o, d, c, { adds: n.adds })
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, A.U1)(o).catch(() => {}), Error((0, R.A)(t)));
                    })
                    .then(
                        (l) => {
                            (r.showConfirmation(D.intl.string(n.adds ? U.default.HskzlW : U.default.S6Px3n)),
                                (0, P.$w)(o),
                                null != t.guildId && Y(i),
                                (0, y.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (p && !0 !== l.channel_skipped ? Z(o, s) : void 0))
                                    .finally(() => W(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            W(o, !1);
                            let n = t instanceof Error ? t.message : D.intl.string(U.default.gMWZeG);
                            (a.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: n }),
                                r.showError(n));
                        },
                    ));
        })(r, n, l, e));
}
function K(t, n) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        u = e.useContext(H),
        a = n ?? u,
        r = a?.guildId ?? null,
        {
            viewerCanPublish: A,
            publishing: S,
            publishAdds: _,
            failure: P,
            approvalUrl: E,
            project: I,
            guildId: w,
            appChannelId: y,
            installScope: N,
            liveStatus: T,
            cachedStatus: L,
            integrationStatus: G,
            guildName: R,
            appChannelName: B,
            appChannelPending: J,
            canManageGuild: V,
            allowableBotPermissions: W,
            canManageChannels: Z,
            usesAppChannels: z,
            botInGuild: Q,
            liveNameOutdated: $,
            ownerInstallMissing: K,
        } = (0, i.cf)(
            [m.Ay, b.A, C.A, v.A, g.A, p.A, c.A, h.A, f.A, d.A, o.A],
            () => {
                let n = null == t || null == r ? null : q(t, r, l);
                return {
                    viewerCanPublish: null != n && (0, m.jf)(n.project),
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing: null != t && F(t),
                    publishAdds: null == t ? null : C.A.getPublishAdds(t),
                    failure: null == t ? null : C.A.getPublishFailure(t),
                    approvalUrl: null != t && O(t) ? C.A.getPublishApprovalUrl(t) : null,
                    installScope: n?.input.installScope ?? null,
                    liveStatus: null == t ? null : C.A.getPublishStatus(t),
                    cachedStatus: l && null != t ? v.A.getPublishStatus(t) : null,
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
            [t, r, l],
        ),
        tt = e.useMemo(
            () =>
                null == I
                    ? null
                    : {
                          installScope: N,
                          status: l ? (0, M.YF)(T, L, I, G) : T,
                          integrationStatus: G,
                          guildName: R,
                          appChannelName: B,
                          appChannelPending: J,
                          canManageGuild: V,
                          allowableBotPermissions: W,
                          canManageChannels: Z,
                          usesAppChannels: z,
                          botInGuild: Q,
                          liveNameOutdated: $,
                          ownerInstallMissing: K,
                      },
            [I, N, l, T, L, G, R, B, J, V, W, Z, z, Q, $, K],
        ),
        tn = tt?.status?.publishState ?? null,
        tl =
            tt?.installScope === "guild" &&
            (tt.status?.surface === "bot" ||
                (null == tt.appChannelName && tt.status?.views != null && !tt.status.views.placed));
    e.useEffect(() => {
        null != I && null != w && tl && null != tn && (0, M.lE)(tn) && Y(I);
    }, [I?.id, w, tl, tn]);
    let te = I?.application_id ?? null,
        tu = null != tn && (0, M.lE)(tn);
    e.useEffect(() => {
        null != te &&
            tu &&
            null == o.A.getApplication(te) &&
            !o.A.isFetchingApplication(te) &&
            (0, s.TA)(te).catch(() => {});
    }, [te, tu]);
    let ti = e.useMemo(() => (null == tt ? null : j(tt)), [tt]),
        ta = (function (t) {
            let n = (0, i.bG)([C.A], () => (null == t ? null : C.A.getPublishProgress(t))),
                [l, u] = e.useState(() => Date.now());
            return (e.useEffect(() => {
                if (null == n) return;
                u(Date.now());
                let t = setInterval(() => u(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : D.intl.formatToPlainString(U.default["ndkR+x"], {
                      action: D.intl.string(k[n.stage]),
                      detail: (0, x.C7)(l - n.stageStartedAt),
                  });
        })(S ? t : null),
        tr = e.useCallback(
            (n, l) => {
                null != t &&
                    null != a &&
                    X(t, n, a, l).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, a],
        );
    if (null == a || null == tt || null == ti) return null;
    let ts = (function (t, n) {
        let l = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == l || "nothing_built" === l) return "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: e, permissionsChanged: u, pendingBotPermissions: i } = j(t);
        return !e || u || null != i || n.awaitingApproval
            ? "action_needed"
            : "live_auto_synced" === l
              ? "auto_synced"
              : "up_to_date";
    })(tt, { canPublish: A, publishing: S, awaitingApproval: null != E });
    if ("hidden" === ts) return null;
    let to =
        tt.status?.safetyHold === !0
            ? D.intl.string(U.default["nmwy0/"])
            : null == E
              ? ti.label
              : D.intl.string(U.default.qru9M5);
    return {
        ...ti,
        state: ts,
        status: tt.status,
        guildId: w,
        appChannelId: y,
        failure: S ? null : P,
        showsProgress: null != ta,
        label: S ? (ta ?? D.intl.string((_ ?? ti.adds) ? U.default.ygxMYI : U.default.Rhx0rn)) : to,
        disabled: S || !0 === a.busy || null == T,
        run: tr,
    };
}
