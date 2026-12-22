(l.d(n, { bI: () => H, t8: () => F, Ay: () => tt, zZ: () => q, KL: () => J, vL: () => W, FZ: () => $, T3: () => Z }),
    l(321073));
var e = l(582128),
    i = l(196765),
    u = l(855986),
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
    _ = l(260498),
    m = l(951178),
    S = l(426035),
    P = l(890698),
    I = l(385081),
    w = l(519325),
    E = l(246338),
    v = l(401549),
    y = l(664619),
    C = l(722701),
    M = l(811587),
    N = l(238490),
    T = l(814662),
    U = l(215380),
    D = l(146587);
function L(t) {
    let { installScope: n, integrationStatus: l } = t,
        e = t.status ?? { publishState: "not_live", surface: null, previewAppChannels: [] },
        i = "live_current" === e.publishState && t.liveNameOutdated ? { ...e, publishState: "live_outdated" } : e,
        u = (function (t) {
            let {
                installScope: n,
                status: l,
                appChannelName: e,
                appChannelPending: i,
                usesAppChannels: u,
                botInGuild: a,
            } = t;
            return (
                "guild" === n &&
                null != l &&
                !!(0, M.lE)(l.publishState) &&
                (!1 === a || ("activity" === l.surface && u && null == e && !0 !== i))
            );
        })({ ...t, status: i }),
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
        s = u || ("user" === n && t.ownerInstallMissing),
        o = (0, M.lE)(i.publishState) && !s;
    return {
        label: o
            ? D.intl.string(U.default["120EFN"])
            : D.intl.string("guild" === n ? U.default.eayJhs : U.default.HC4Z7C),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && l?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === i.publishState && !s,
        adds: !o,
        upToDate: ("live_current" === i.publishState || "live_auto_synced" === i.publishState) && !s,
        disabledReason: a,
        confirmReason:
            null == a
                ? (function (t) {
                      let { installScope: n, guildName: l, canManageChannels: e, usesAppChannels: i } = t;
                      return "guild" === n && i && !1 === e
                          ? D.intl.format(U.default.eHYXFg, { server: l ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: u ? ("activity" === i.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === n ? t.allowableBotPermissions : null,
    };
}
var j = l(516288),
    G = l(962998),
    R = l(865430),
    x = l(868193),
    k = l(615839);
let B = {
    preparing: U.default.GQeas1,
    approval: U.default["TkHHD+"],
    approved_by_grant: U.default["9+kNt8"],
    setup: U.default["F+AxgM"],
    build: U.default.oQeMIy,
    deploy: U.default.LqZvZ2,
    discord: U.default.LFcGAT,
    activating: U.default.ff1Fq1,
};
var O = l(652215);
let H = e.createContext(null);
function J(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function F(t) {
    if (null == C.A.getPublishApprovalUrl(t)) return !1;
    let n = C.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function q(t) {
    return !F(t) && (C.A.isProjectPublishing(t) || C.A.getPublishStatus(t)?.publishing === !0);
}
function V(t, n) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        e = _.Ay.getProject(t);
    if (null == e) return null;
    let i = J(e, n),
        u = null == i ? null : (0, E.i8)(i, e.application_id),
        a = null == i ? null : g.A.getGuild(i),
        r = C.A.getPublishStatus(t),
        s = l ? (r ?? v.A.getPublishStatus(t)) : r,
        d = _.Ay.getIntegrationStatus(t),
        p = l ? (d ?? b.A.getIntegrationStatus(t)) : d;
    return {
        project: e,
        guildId: i,
        appChannelId: u,
        input: {
            installScope: e.install_scope,
            status: s,
            integrationStatus: p,
            guildName: a?.name ?? null,
            appChannelName: null == u ? null : (c.A.getChannel(u)?.name ?? null),
            appChannelPending: C.A.isAppChannelPending(t),
            canManageGuild: null == a ? null : h.A.can(O.xBc.MANAGE_GUILD, a),
            allowableBotPermissions: (0, S.P8)(e, a, p),
            canManageChannels: null == a ? null : h.A.can(O.xBc.MANAGE_CHANNELS, a),
            usesAppChannels: (0, m.Hv)(e),
            botInGuild: (0, S.AS)(e, i),
            liveNameOutdated: (function (t) {
                if (!(0, m._7)(t)) return !1;
                let n = o.A.getApplication(t.application_id)?.name;
                return null != n && n !== t.name;
            })(e),
            ownerInstallMissing: "user" === e.install_scope && (0, _.PV)(e) && p?.owner_authorization_revoked === !0,
        },
    };
}
async function W(t, n) {
    let l,
        e = _.Ay.getProject(t),
        i = e?.preview_application_id;
    if (null == e || null == i) return "failed";
    let u = e?.install_scope === "guild" && null != e.guild_id ? e.guild_id : n;
    try {
        await (async function (t, n) {
            "guild" === t.install_scope && null == t.guild_id && (await (0, A.CW)(t.id, { guild_id: n }));
        })(e, u);
    } catch {
        return "failed";
    }
    let a = [];
    function r(t) {
        a.push(t);
    }
    await (0, s.TA)(i).catch(r);
    let d = () => {},
        c = new Promise((t) => {
            d = t;
        });
    try {
        (await w.A.openConjureAppInstallModal({
            applicationId: i,
            application: o.A.getApplication(i) ?? null,
            guildId: u,
            onClose: d,
        }),
            (l = await c));
    } catch {
        return "failed";
    }
    return (await (async function (t, n) {
        "guild" === t.install_scope && t.preview_guild_id !== n && (await (0, A.CW)(t.id, { preview_guild_id: n }));
    })(e, u).catch(r),
    await (0, A.U1)(t).catch(r),
    l)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function Y(t, n) {
    a.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function Z(t, n) {
    let l = Date.now() + 5e3,
        e = V(t, n)?.appChannelId ?? null;
    for (; null == e && Date.now() < l;)
        (await new Promise((t) => setTimeout(t, 250)), (e = V(t, n)?.appChannelId ?? null));
    return e;
}
function z(t) {
    (0, r.eO)((0, S.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let Q = (0, i.v)(() => new Set());
function X(t, n) {
    let l = new Set(Q.getState());
    (n ? l.add(t) : l.delete(t), Q.setState(l, !0));
}
async function $(t, n, e) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: u, platform: a } = e;
    if (!0 === e.busy || Q.getState().has(t)) return;
    let r = V(t, u),
        s = r?.input.status?.publishState;
    if (r?.input.status?.safetyHold === !0 && null != s && "nothing_built" !== s) return void a.showSafetyHold(t);
    if (r?.input.ownerInstallMissing === !0) {
        X(t, !0);
        try {
            await (0, A.qQ)(t);
        } catch {
            a.showError(D.intl.string(U.default.gMWZeG));
            return;
        } finally {
            X(t, !1);
        }
    }
    if (null == r || null == s) return;
    let o = F(t) ? C.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, _.PV)(r.project)) {
        let { promptPublishApproval: n } = await Promise.all([l.e(241989), l.e(574246)]).then(l.bind(l, 200389));
        n(o, C.A.getPublishApprovalCopy(t) ?? void 0);
        return;
    }
    if ("nothing_built" === s || C.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = L(r.input);
    ((0, I.yJ)(t, {
        entryPoint: n,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(j.k.MISSING_MANAGE_SERVER, { body: d.disabledReason })
        : ((0, G.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(j.k.MISSING_MANAGE_CHANNELS, { body: d.confirmReason }, () => {
                K(t, d, e, i).catch(() => {});
            })
          : await K(t, d, e, i);
}
async function K(t, n, l, e) {
    let { guildId: i, platform: u } = l;
    if (C.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            l = u.requestConsent ?? ((t) => W(t, i));
        X(t, !0);
        try {
            n = await l(t);
        } catch {
            n = "failed";
        } finally {
            X(t, !1);
        }
        if ("failed" === n) return void u.showError(D.intl.string(U.default.gMWZeG));
        if ("cancelled" === n || C.A.isProjectPublishing(t)) return;
    }
    let r = V(t, i);
    null != r &&
        (await (async function (t, n, l, e) {
            let i,
                { project: u } = t,
                { platform: r, guildId: s } = l,
                o = u.id;
            X(o, !0);
            try {
                let t = await (0, G.xQ)(o);
                i =
                    1 === t.destinations.length
                        ? { destinationId: t.selected_destination_id }
                        : await r.promptPublishDestination(t);
            } catch (t) {
                (0, R.z)(r, t);
                return;
            } finally {
                X(o, !1);
            }
            if (null == i) return;
            let { destinationId: d } = i,
                c = null == i.externalAppName ? e : { ...e, externalAppName: i.externalAppName };
            if (C.A.isProjectPublishing(o) || C.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(D.intl.string(U.default["TD/ze/"]));
            let p =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (p && Y(o, !0),
                (0, G.TV)(o, d, c, { adds: n.adds })
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, A.U1)(o).catch(() => {}), new R.M((0, x.A)(t)));
                    })
                    .then(
                        (l) => {
                            (r.showConfirmation(D.intl.string(n.adds ? U.default.HskzlW : U.default.S6Px3n)),
                                (0, P.$w)(o),
                                null != t.guildId && z(u),
                                (0, y.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (p && !0 !== l.channel_skipped ? Z(o, s) : void 0))
                                    .finally(() => Y(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            Y(o, !1);
                            let n = t instanceof Error ? t.message : D.intl.string(U.default.gMWZeG);
                            (a.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: n }),
                                (0, R.z)(r, t));
                        },
                    ));
        })(r, n, l, e));
}
function tt(t, n) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = e.useContext(H),
        a = n ?? i,
        r = a?.guildId ?? null,
        {
            viewerCanPublish: A,
            publishing: m,
            publishAdds: S,
            failure: P,
            approvalUrl: I,
            project: w,
            guildId: E,
            appChannelId: y,
            installScope: N,
            liveStatus: T,
            cachedStatus: j,
            integrationStatus: G,
            guildName: R,
            appChannelName: x,
            appChannelPending: O,
            canManageGuild: J,
            allowableBotPermissions: W,
            canManageChannels: Y,
            usesAppChannels: Z,
            botInGuild: Q,
            liveNameOutdated: X,
            ownerInstallMissing: K,
        } = (0, u.cf)(
            [_.Ay, b.A, C.A, v.A, g.A, p.A, c.A, h.A, f.A, d.A, o.A],
            () => {
                let n = null == t || null == r ? null : V(t, r, l);
                return {
                    viewerCanPublish: null != n && (0, _.jf)(n.project),
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing: null != t && q(t),
                    publishAdds: null == t ? null : C.A.getPublishAdds(t),
                    failure: null == t ? null : C.A.getPublishFailure(t),
                    approvalUrl: null != t && F(t) ? C.A.getPublishApprovalUrl(t) : null,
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
                null == w
                    ? null
                    : {
                          installScope: N,
                          status: l ? (0, M.YF)(T, j, w, G) : T,
                          integrationStatus: G,
                          guildName: R,
                          appChannelName: x,
                          appChannelPending: O,
                          canManageGuild: J,
                          allowableBotPermissions: W,
                          canManageChannels: Y,
                          usesAppChannels: Z,
                          botInGuild: Q,
                          liveNameOutdated: X,
                          ownerInstallMissing: K,
                      },
            [w, N, l, T, j, G, R, x, O, J, W, Y, Z, Q, X, K],
        ),
        tn = tt?.status?.publishState ?? null,
        tl =
            tt?.installScope === "guild" &&
            (tt.status?.surface === "bot" ||
                (null == tt.appChannelName && tt.status?.views != null && !tt.status.views.placed));
    e.useEffect(() => {
        null != w && null != E && tl && null != tn && (0, M.lE)(tn) && z(w);
    }, [w?.id, E, tl, tn]);
    let te = w?.application_id ?? null,
        ti = null != tn && (0, M.lE)(tn);
    e.useEffect(() => {
        null != te &&
            ti &&
            null == o.A.getApplication(te) &&
            !o.A.isFetchingApplication(te) &&
            (0, s.TA)(te).catch(() => {});
    }, [te, ti]);
    let tu = e.useMemo(() => (null == tt ? null : L(tt)), [tt]),
        ta = (function (t) {
            let n = (0, u.bG)([C.A], () => (null == t ? null : C.A.getPublishProgress(t))),
                [l, i] = e.useState(() => Date.now());
            return (e.useEffect(() => {
                if (null == n) return;
                i(Date.now());
                let t = setInterval(() => i(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : D.intl.formatToPlainString(U.default["ndkR+x"], {
                      action: D.intl.string(B[n.stage]),
                      detail: (0, k.C7)(l - n.stageStartedAt),
                  });
        })(m ? t : null),
        tr = e.useCallback(
            (n, l) => {
                null != t &&
                    null != a &&
                    $(t, n, a, l).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, a],
        );
    if (null == a || null == tt || null == tu) return null;
    let ts = (function (t, n) {
        let l = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == l) return "hidden";
        if ("nothing_built" === l) return n.awaitingApproval ? "action_needed" : "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: e, permissionsChanged: i, pendingBotPermissions: u } = L(t);
        return !e || i || null != u || n.awaitingApproval
            ? "action_needed"
            : "live_auto_synced" === l
              ? "auto_synced"
              : "up_to_date";
    })(tt, { canPublish: A, publishing: m, awaitingApproval: null != I });
    if ("hidden" === ts) return null;
    let to =
        tt.status?.safetyHold === !0
            ? D.intl.string(U.default["nmwy0/"])
            : null == I
              ? tu.label
              : D.intl.string(U.default.qru9M5);
    return {
        ...tu,
        state: ts,
        status: tt.status,
        guildId: E,
        appChannelId: y,
        failure: m ? null : P,
        showsProgress: null != ta,
        awaitingApproval: null != I,
        label: m ? (ta ?? D.intl.string((S ?? tu.adds) ? U.default.ygxMYI : U.default.Rhx0rn)) : to,
        disabled: m || !0 === a.busy || null == T,
        run: tr,
    };
}
