(l.d(n, { bI: () => B, t8: () => O, Ay: () => X, zZ: () => H, KL: () => J, vL: () => q, FZ: () => z, T3: () => W }),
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
    A = l(153207),
    b = l(260498),
    m = l(951178),
    _ = l(426035),
    S = l(890698),
    P = l(385081),
    E = l(519325),
    I = l(246338),
    w = l(401549),
    y = l(664619),
    v = l(722701),
    C = l(811587),
    M = l(238490),
    N = l(814662),
    T = l(258576),
    U = l(146587);
function D(t) {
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
                !!(0, C.lE)(l.publishState) &&
                (!1 === a || ("activity" === l.surface && i && null == e && !0 !== u))
            );
        })({ ...t, status: u }),
        a = (function (t) {
            let { installScope: n, guildName: l, canManageGuild: e } = t;
            return "guild" !== n || !1 !== e ? null : U.intl.format(T.default.N4NkyR, { server: l ?? "" });
        })(t),
        r =
            !(0, N.Qq)(l) &&
            (0, M.Qg)({
                installScope: n,
                previewReady: l?.preview_ready === !0,
                integrationInstalled: l?.integration_installed ?? null,
                botPermissionsChanged: l?.bot_permissions_changed === !0,
            }),
        s = i || ("user" === n && t.ownerInstallMissing),
        o = (0, C.lE)(u.publishState) && !s;
    return {
        label: o
            ? U.intl.string(T.default["120EFN"])
            : U.intl.string("guild" === n ? T.default.eayJhs : T.default.HC4Z7C),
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
                          ? U.intl.format(T.default.eHYXFg, { server: l ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: i ? ("activity" === u.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === n ? t.allowableBotPermissions : null,
    };
}
var j = l(516288),
    L = l(962998),
    G = l(868193),
    R = l(615839);
let x = {
    preparing: T.default.GQeas1,
    approval: T.default["TkHHD+"],
    approved_by_grant: T.default["9+kNt8"],
    setup: T.default["F+AxgM"],
    build: T.default.oQeMIy,
    deploy: T.default.LqZvZ2,
    discord: T.default.LFcGAT,
    activating: T.default.ff1Fq1,
};
var k = l(652215);
let B = e.createContext(null);
function J(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function O(t) {
    if (null == v.A.getPublishApprovalUrl(t)) return !1;
    let n = v.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function H(t) {
    return !O(t) && (v.A.isProjectPublishing(t) || v.A.getPublishStatus(t)?.publishing === !0);
}
function F(t, n) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        e = b.Ay.getProject(t);
    if (null == e) return null;
    let u = J(e, n),
        i = null == u ? null : (0, I.i8)(u, e.application_id),
        a = null == u ? null : f.A.getGuild(u),
        r = v.A.getPublishStatus(t),
        o = l ? (r ?? w.A.getPublishStatus(t)) : r,
        c = b.Ay.getIntegrationStatus(t),
        p = l ? (c ?? A.A.getIntegrationStatus(t)) : c;
    return {
        project: e,
        guildId: u,
        appChannelId: i,
        input: {
            installScope: e.install_scope,
            status: o,
            integrationStatus: p,
            guildName: a?.name ?? null,
            appChannelName: null == i ? null : (d.A.getChannel(i)?.name ?? null),
            appChannelPending: v.A.isAppChannelPending(t),
            canManageGuild: null == a ? null : h.A.can(k.xBc.MANAGE_GUILD, a),
            allowableBotPermissions: (0, _.P8)(e, a, p),
            canManageChannels: null == a ? null : h.A.can(k.xBc.MANAGE_CHANNELS, a),
            usesAppChannels: (0, m.Hv)(e),
            botInGuild: (0, _.AS)(e, u),
            liveNameOutdated: (function (t) {
                if (!(0, m._7)(t)) return !1;
                let n = s.A.getApplication(t.application_id)?.name;
                return null != n && n !== t.name;
            })(e),
            ownerInstallMissing: "user" === e.install_scope && (0, b.PV)(e) && p?.owner_authorization_revoked === !0,
        },
    };
}
async function q(t, n) {
    let l,
        e = b.Ay.getProject(t),
        u = e?.preview_application_id;
    if (null == e || null == u) return "failed";
    let i = e?.install_scope === "guild" && null != e.guild_id ? e.guild_id : n;
    try {
        await (async function (t, n) {
            "guild" === t.install_scope && null == t.guild_id && (await (0, g.CW)(t.id, { guild_id: n }));
        })(e, i);
    } catch {
        return "failed";
    }
    let a = [];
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
            (l = await c));
    } catch {
        return "failed";
    }
    return (await (async function (t, n) {
        "guild" === t.install_scope && t.preview_guild_id !== n && (await (0, g.CW)(t.id, { preview_guild_id: n }));
    })(e, i).catch(o),
    await (0, g.U1)(t).catch(o),
    l)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function V(t, n) {
    i.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function W(t, n) {
    let l = Date.now() + 5e3,
        e = F(t, n)?.appChannelId ?? null;
    for (; null == e && Date.now() < l;)
        (await new Promise((t) => setTimeout(t, 250)), (e = F(t, n)?.appChannelId ?? null));
    return e;
}
function Z(t) {
    (0, a.eO)((0, _.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let Y = new Set();
async function z(t, n, e) {
    let u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: i, platform: a } = e;
    if (!0 === e.busy || Y.has(t)) return;
    let r = F(t, i),
        s = r?.input.status?.publishState;
    if (r?.input.ownerInstallMissing === !0) {
        Y.add(t);
        try {
            await (0, g.qQ)(t);
        } catch {
            a.showError(U.intl.string(T.default.gMWZeG));
            return;
        } finally {
            Y.delete(t);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    if (r.input.status?.safetyHold === !0) return void a.showSafetyHold(t);
    let o = O(t) ? v.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, b.PV)(r.project)) {
        let { promptPublishApproval: n } = await Promise.all([l.e(241989), l.e(574246)]).then(l.bind(l, 200389));
        n(o, v.A.getPublishApprovalCopy(t) ?? void 0);
        return;
    }
    if (v.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = D(r.input);
    ((0, P.yJ)(t, {
        entryPoint: n,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(j.k.MISSING_MANAGE_SERVER, { body: d.disabledReason })
        : ((0, L.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(j.k.MISSING_MANAGE_CHANNELS, { body: d.confirmReason }, () => {
                Q(t, d, e, u).catch(() => {});
            })
          : await Q(t, d, e, u);
}
async function Q(t, n, l, e) {
    let { guildId: u, platform: a } = l;
    if (v.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            l = a.requestConsent ?? ((t) => q(t, u));
        Y.add(t);
        try {
            n = await l(t);
        } catch {
            n = "failed";
        } finally {
            Y.delete(t);
        }
        if ("failed" === n) return void a.showError(U.intl.string(T.default.gMWZeG));
        if ("cancelled" === n || v.A.isProjectPublishing(t)) return;
    }
    let r = F(t, u);
    null != r &&
        (await (async function (t, n, l, e) {
            let u,
                { project: a } = t,
                { platform: r, guildId: s } = l,
                o = a.id;
            Y.add(o);
            try {
                let t = await (0, L.xQ)(o);
                u =
                    1 === t.destinations.length
                        ? { destinationId: t.selected_destination_id }
                        : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : U.intl.string(T.default.gMWZeG));
                return;
            } finally {
                Y.delete(o);
            }
            if (null == u) return;
            let { destinationId: d } = u,
                c = null == u.externalAppName ? e : { ...e, externalAppName: u.externalAppName };
            if (v.A.isProjectPublishing(o) || v.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(U.intl.string(T.default["TD/ze/"]));
            let p =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (p && V(o, !0),
                (0, L.TV)(o, d, c, { adds: n.adds })
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, g.U1)(o).catch(() => {}), Error((0, G.A)(t)));
                    })
                    .then(
                        (l) => {
                            (r.showConfirmation(U.intl.string(n.adds ? T.default.HskzlW : T.default.S6Px3n)),
                                (0, S.$w)(o),
                                null != t.guildId && Z(a),
                                (0, y.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (p && !0 !== l.channel_skipped ? W(o, s) : void 0))
                                    .finally(() => V(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            V(o, !1);
                            let n = t instanceof Error ? t.message : U.intl.string(T.default.gMWZeG);
                            (i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: n }),
                                r.showError(n));
                        },
                    ));
        })(r, n, l, e));
}
function X(t, n) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = e.useContext(B),
        a = n ?? i,
        g = a?.guildId ?? null,
        {
            viewerCanPublish: m,
            publishing: _,
            publishAdds: S,
            failure: P,
            approvalUrl: E,
            project: I,
            guildId: y,
            appChannelId: M,
            installScope: N,
            liveStatus: j,
            cachedStatus: L,
            integrationStatus: G,
            guildName: k,
            appChannelName: J,
            appChannelPending: q,
            canManageGuild: V,
            allowableBotPermissions: W,
            canManageChannels: Y,
            usesAppChannels: Q,
            botInGuild: X,
            liveNameOutdated: $,
            ownerInstallMissing: K,
        } = (0, u.cf)(
            [b.Ay, A.A, v.A, w.A, f.A, c.A, d.A, h.A, p.A, o.A, s.A],
            () => {
                let n = null == t || null == g ? null : F(t, g, l);
                return {
                    viewerCanPublish: null != n && (0, b.jf)(n.project),
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing: null != t && H(t),
                    publishAdds: null == t ? null : v.A.getPublishAdds(t),
                    failure: null == t ? null : v.A.getPublishFailure(t),
                    approvalUrl: null != t && O(t) ? v.A.getPublishApprovalUrl(t) : null,
                    installScope: n?.input.installScope ?? null,
                    liveStatus: null == t ? null : v.A.getPublishStatus(t),
                    cachedStatus: l && null != t ? w.A.getPublishStatus(t) : null,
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
            [t, g, l],
        ),
        tt = e.useMemo(
            () =>
                null == I
                    ? null
                    : {
                          installScope: N,
                          status: l ? (0, C.YF)(j, L, I, G) : j,
                          integrationStatus: G,
                          guildName: k,
                          appChannelName: J,
                          appChannelPending: q,
                          canManageGuild: V,
                          allowableBotPermissions: W,
                          canManageChannels: Y,
                          usesAppChannels: Q,
                          botInGuild: X,
                          liveNameOutdated: $,
                          ownerInstallMissing: K,
                      },
            [I, N, l, j, L, G, k, J, q, V, W, Y, Q, X, $, K],
        ),
        tn = tt?.status?.publishState ?? null,
        tl = tt?.installScope === "guild" && tt.status?.surface === "bot";
    e.useEffect(() => {
        null != I && null != y && tl && null != tn && (0, C.lE)(tn) && Z(I);
    }, [I?.id, y, tl, tn]);
    let te = I?.application_id ?? null,
        tu = null != tn && (0, C.lE)(tn);
    e.useEffect(() => {
        null != te &&
            tu &&
            null == s.A.getApplication(te) &&
            !s.A.isFetchingApplication(te) &&
            (0, r.TA)(te).catch(() => {});
    }, [te, tu]);
    let ti = e.useMemo(() => (null == tt ? null : D(tt)), [tt]),
        ta = (function (t) {
            let n = (0, u.bG)([v.A], () => (null == t ? null : v.A.getPublishProgress(t))),
                [l, i] = e.useState(() => Date.now());
            return (e.useEffect(() => {
                if (null == n) return;
                i(Date.now());
                let t = setInterval(() => i(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : U.intl.formatToPlainString(T.default["ndkR+x"], {
                      action: U.intl.string(x[n.stage]),
                      detail: (0, R.C7)(l - n.stageStartedAt),
                  });
        })(_ ? t : null),
        tr = e.useCallback(
            (n, l) => {
                null != t &&
                    null != a &&
                    z(t, n, a, l).catch((n) => {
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
        let { upToDate: e, permissionsChanged: u, pendingBotPermissions: i } = D(t);
        return !e || u || null != i || n.awaitingApproval
            ? "action_needed"
            : "live_auto_synced" === l
              ? "auto_synced"
              : "up_to_date";
    })(tt, { canPublish: m, publishing: _, awaitingApproval: null != E });
    if ("hidden" === ts) return null;
    let to = null == E ? ti.label : U.intl.string(T.default.qru9M5);
    return {
        ...ti,
        state: ts,
        status: tt.status,
        guildId: y,
        appChannelId: M,
        failure: _ ? null : P,
        showsProgress: null != ta,
        label: _ ? (ta ?? U.intl.string((S ?? ti.adds) ? T.default.ygxMYI : T.default.Rhx0rn)) : to,
        disabled: _ || !0 === a.busy || null == j,
        run: tr,
    };
}
