(e.d(n, { bI: () => H, t8: () => F, Ay: () => tt, zZ: () => q, KL: () => J, vL: () => W, FZ: () => $, T3: () => Z }),
    e(321073));
var l = e(582128),
    i = e(196765),
    u = e(855986),
    a = e(73153),
    r = e(803306),
    s = e(627363),
    o = e(587895),
    d = e(851767),
    c = e(734057),
    p = e(808728),
    f = e(317525),
    g = e(71393),
    h = e(576705),
    A = e(233470),
    b = e(153207),
    _ = e(260498),
    m = e(951178),
    S = e(426035),
    P = e(890698),
    I = e(385081),
    w = e(290798),
    E = e(246338),
    v = e(401549),
    y = e(664619),
    C = e(722701),
    M = e(811587),
    N = e(238490),
    T = e(814662),
    U = e(215380),
    D = e(146587);
function L(t) {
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
                !!(0, M.lE)(e.publishState) &&
                (!1 === a || ("activity" === e.surface && u && null == l && !0 !== i))
            );
        })({ ...t, status: i }),
        a = (function (t) {
            let { installScope: n, guildName: e, canManageGuild: l } = t;
            return "guild" !== n || !1 !== l ? null : D.intl.format(U.default.N4NkyR, { server: e ?? "" });
        })(t),
        r =
            !(0, T.Qq)(e) &&
            (0, N.Qg)({
                installScope: n,
                previewReady: e?.preview_ready === !0,
                integrationInstalled: e?.integration_installed ?? null,
                botPermissionsChanged: e?.bot_permissions_changed === !0,
            }),
        s = u || ("user" === n && t.ownerInstallMissing),
        o = (0, M.lE)(i.publishState) && !s;
    return {
        label: o
            ? D.intl.string(U.default["120EFN"])
            : D.intl.string("guild" === n ? U.default.eayJhs : U.default.HC4Z7C),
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
                          ? D.intl.format(U.default.eHYXFg, { server: e ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: u ? ("activity" === i.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
        pendingBotPermissions: "guild" === n ? t.allowableBotPermissions : null,
    };
}
var G = e(516288),
    j = e(962998),
    R = e(865430),
    x = e(868193),
    k = e(615839);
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
var O = e(652215);
let H = l.createContext(null);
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
    let e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        l = _.Ay.getProject(t);
    if (null == l) return null;
    let i = J(l, n),
        u = null == i ? null : (0, E.i8)(i, l.application_id),
        a = null == i ? null : g.A.getGuild(i),
        r = C.A.getPublishStatus(t),
        s = e ? (r ?? v.A.getPublishStatus(t)) : r,
        d = _.Ay.getIntegrationStatus(t),
        p = e ? (d ?? b.A.getIntegrationStatus(t)) : d;
    return {
        project: l,
        guildId: i,
        appChannelId: u,
        input: {
            installScope: l.install_scope,
            status: s,
            integrationStatus: p,
            guildName: a?.name ?? null,
            appChannelName: null == u ? null : (c.A.getChannel(u)?.name ?? null),
            appChannelPending: C.A.isAppChannelPending(t),
            canManageGuild: null == a ? null : h.A.can(O.xBc.MANAGE_GUILD, a),
            allowableBotPermissions: (0, S.P8)(l, a, p),
            canManageChannels: null == a ? null : h.A.can(O.xBc.MANAGE_CHANNELS, a),
            usesAppChannels: (0, m.Hv)(l),
            botInGuild: (0, S.AS)(l, i),
            liveNameOutdated: (function (t) {
                if (!(0, m._7)(t)) return !1;
                let n = o.A.getApplication(t.application_id)?.name;
                return null != n && n !== t.name;
            })(l),
            ownerInstallMissing: "user" === l.install_scope && (0, _.PV)(l) && p?.owner_authorization_revoked === !0,
        },
    };
}
async function W(t, n) {
    let e,
        l = _.Ay.getProject(t),
        i = l?.preview_application_id;
    if (null == l || null == i) return "failed";
    let u = l?.install_scope === "guild" && null != l.guild_id ? l.guild_id : n;
    try {
        await (async function (t, n) {
            "guild" === t.install_scope && null == t.guild_id && (await (0, A.CW)(t.id, { guild_id: n }));
        })(l, u);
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
            (e = await c));
    } catch {
        return "failed";
    }
    return (await (async function (t, n) {
        "guild" === t.install_scope && t.preview_guild_id !== n && (await (0, A.CW)(t.id, { preview_guild_id: n }));
    })(l, u).catch(r),
    await (0, A.U1)(t).catch(r),
    e)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function Y(t, n) {
    a.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function Z(t, n) {
    let e = Date.now() + 5e3,
        l = V(t, n)?.appChannelId ?? null;
    for (; null == l && Date.now() < e;)
        (await new Promise((t) => setTimeout(t, 250)), (l = V(t, n)?.appChannelId ?? null));
    return l;
}
function z(t) {
    (0, r.eO)((0, S.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let Q = (0, i.v)(() => new Set());
function X(t, n) {
    let e = new Set(Q.getState());
    (n ? e.add(t) : e.delete(t), Q.setState(e, !0));
}
async function $(t, n, l) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: u, platform: a } = l;
    if (!0 === l.busy || Q.getState().has(t)) return;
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
        let { promptPublishApproval: n } = await Promise.all([e.e(241989), e.e(574246)]).then(e.bind(e, 200389));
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
        ? a.showPublishBlocked(G.k.MISSING_MANAGE_SERVER, { body: d.disabledReason })
        : ((0, j.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(G.k.MISSING_MANAGE_CHANNELS, { body: d.confirmReason }, () => {
                K(t, d, l, i).catch(() => {});
            })
          : await K(t, d, l, i);
}
async function K(t, n, e, l) {
    let { guildId: i, platform: u } = e;
    if (C.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            e = u.requestConsent ?? ((t) => W(t, i));
        X(t, !0);
        try {
            n = await e(t);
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
        (await (async function (t, n, e, l) {
            let i,
                { project: u } = t,
                { platform: r, guildId: s } = e,
                o = u.id;
            X(o, !0);
            try {
                let t = await (0, j.xQ)(o);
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
                c = null == i.externalAppName ? l : { ...l, externalAppName: i.externalAppName };
            if (C.A.isProjectPublishing(o) || C.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(D.intl.string(U.default["TD/ze/"]));
            let p =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (p && Y(o, !0),
                (0, j.TV)(o, d, c, { adds: n.adds })
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, A.U1)(o).catch(() => {}), new R.M((0, x.A)(t)));
                    })
                    .then(
                        (e) => {
                            (r.showConfirmation(D.intl.string(n.adds ? U.default.HskzlW : U.default.S6Px3n)),
                                (0, P.$w)(o),
                                null != t.guildId && z(u),
                                (0, y.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (p && !0 !== e.channel_skipped ? Z(o, s) : void 0))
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
        })(r, n, e, l));
}
function tt(t, n) {
    let e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = l.useContext(H),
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
            cachedStatus: G,
            integrationStatus: j,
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
                let n = null == t || null == r ? null : V(t, r, e);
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
                    cachedStatus: e && null != t ? v.A.getPublishStatus(t) : null,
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
            [t, r, e],
        ),
        tt = l.useMemo(
            () =>
                null == w
                    ? null
                    : {
                          installScope: N,
                          status: e ? (0, M.YF)(T, G, w, j) : T,
                          integrationStatus: j,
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
            [w, N, e, T, G, j, R, x, O, J, W, Y, Z, Q, X, K],
        ),
        tn = tt?.status?.publishState ?? null,
        te =
            tt?.installScope === "guild" &&
            (tt.status?.surface === "bot" ||
                (null == tt.appChannelName && tt.status?.views != null && !tt.status.views.placed));
    l.useEffect(() => {
        null != w && null != E && te && null != tn && (0, M.lE)(tn) && z(w);
    }, [w?.id, E, te, tn]);
    let tl = w?.application_id ?? null,
        ti = null != tn && (0, M.lE)(tn);
    l.useEffect(() => {
        null != tl &&
            ti &&
            null == o.A.getApplication(tl) &&
            !o.A.isFetchingApplication(tl) &&
            (0, s.TA)(tl).catch(() => {});
    }, [tl, ti]);
    let tu = l.useMemo(() => (null == tt ? null : L(tt)), [tt]),
        ta = (function (t) {
            let n = (0, u.bG)([C.A], () => (null == t ? null : C.A.getPublishProgress(t))),
                [e, i] = l.useState(() => Date.now());
            return (l.useEffect(() => {
                if (null == n) return;
                i(Date.now());
                let t = setInterval(() => i(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : D.intl.formatToPlainString(U.default["ndkR+x"], {
                      action: D.intl.string(B[n.stage]),
                      detail: (0, k.C7)(e - n.stageStartedAt),
                  });
        })(m ? t : null),
        tr = l.useCallback(
            (n, e) => {
                null != t &&
                    null != a &&
                    $(t, n, a, e).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, a],
        );
    if (null == a || null == tt || null == tu) return null;
    let ts = (function (t, n) {
        let e = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == e) return "hidden";
        if ("nothing_built" === e) return n.awaitingApproval ? "action_needed" : "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: i, pendingBotPermissions: u } = L(t);
        return !l || i || null != u || n.awaitingApproval
            ? "action_needed"
            : "live_auto_synced" === e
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
