(e.d(n, { bI: () => R, t8: () => J, Ay: () => Y, qF: () => x, KL: () => k, vL: () => B, FZ: () => Z, T3: () => q }),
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
    p = e(71393),
    f = e(576705),
    h = e(233470),
    g = e(260498),
    A = e(951178),
    b = e(426035),
    S = e(890698),
    _ = e(385081),
    I = e(519325),
    m = e(246338),
    E = e(803101),
    P = e(664619),
    w = e(722701),
    v = e(811587),
    C = e(238490),
    y = e(258576),
    M = e(792996);
function N(t) {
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
                !!(0, v.l)(e.publishState) &&
                (!1 === a || ("activity" === e.surface && i && null == l && !0 !== u))
            );
        })({ ...t, status: u }),
        a = (function (t) {
            let { installScope: n, guildName: e, canManageGuild: l } = t;
            return "guild" !== n || !1 !== l ? null : M.intl.format(y.default.N4NkyR, { server: e ?? "" });
        })(t),
        r = (0, C.Qg)({
            installScope: n,
            previewReady: e?.preview_ready === !0,
            integrationInstalled: e?.integration_installed ?? null,
            botPermissionsChanged: e?.bot_permissions_changed === !0,
        });
    return {
        label: M.intl.string(y.default["120EFN"]),
        intent: r ? "consent_then_publish" : "publish",
        permissionsChanged: r && e?.bot_permissions_changed === !0,
        isUpdate: "live_outdated" === u.publishState && !i,
        upToDate: ("live_current" === u.publishState || "live_auto_synced" === u.publishState) && !i,
        disabledReason: a,
        confirmReason:
            null == a
                ? (function (t) {
                      let { installScope: n, guildName: e, canManageChannels: l, usesAppChannels: u } = t;
                      return "guild" === n && u && !1 === l
                          ? M.intl.format(y.default.eHYXFg, { server: e ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: i ? ("activity" === u.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
    };
}
var T = e(516288),
    U = e(962998),
    D = e(868193),
    G = e(615839);
let L = {
    preparing: y.default.GQeas1,
    approval: y.default["TkHHD+"],
    approved_by_grant: y.default["9+kNt8"],
    setup: y.default["F+AxgM"],
    build: y.default.oQeMIy,
    deploy: y.default.LqZvZ2,
    discord: y.default.LFcGAT,
    activating: y.default.ff1Fq1,
};
var j = e(652215);
let R = l.createContext(null);
function k(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function x(t) {
    if (!(0, A._7)(t)) return !1;
    let n = s.A.getApplication(t.application_id)?.name;
    return null != n && n !== t.name;
}
function J(t) {
    if (null == w.A.getPublishApprovalUrl(t)) return !1;
    let n = w.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function O(t, n) {
    let e = g.Ay.getProject(t);
    if (null == e) return null;
    let l = k(e, n),
        u = null == l ? null : (0, m.i8)(l, e.application_id),
        i = null == l ? null : p.A.getGuild(l);
    return {
        project: e,
        guildId: l,
        appChannelId: u,
        ownerInstallMissing:
            "user" === e.install_scope &&
            (0, g.PV)(e) &&
            g.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0,
        input: {
            installScope: e.install_scope,
            status: w.A.getPublishStatus(t),
            integrationStatus: g.Ay.getIntegrationStatus(t),
            guildName: i?.name ?? null,
            appChannelName: null == u ? null : (d.A.getChannel(u)?.name ?? null),
            appChannelPending: w.A.isAppChannelPending(t),
            canManageGuild:
                null == i
                    ? null
                    : !!f.A.can(j.xBc.MANAGE_GUILD, i) ||
                      (!!(0, g.PV)(e) &&
                          (0, A.Jr)(e).some((t) => {
                              let n = p.A.getGuild(t);
                              return null != n && f.A.can(j.xBc.MANAGE_GUILD, n);
                          })),
            canManageChannels: null == i ? null : f.A.can(j.xBc.MANAGE_CHANNELS, i),
            usesAppChannels: (0, A.Hv)(e),
            botInGuild: (0, b.AS)(e, l),
            liveNameOutdated: x(e),
        },
    };
}
async function B(t, n) {
    let e,
        l = g.Ay.getProject(t),
        u = l?.preview_application_id;
    if (null == l || null == u) return "failed";
    let i = (0, E.a)(l, n),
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
        (await I.A.openConjureAppInstallModal({
            applicationId: u,
            application: s.A.getApplication(u) ?? null,
            guildId: i,
            onClose: d,
        }),
            (e = await c));
    } catch {
        return "failed";
    }
    return (await (0, E.$)(l, i).catch(o), await (0, h.U1)(t).catch(o), e)
        ? a.length > 0
            ? "failed"
            : "approved"
        : "cancelled";
}
function H(t, n) {
    i.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function q(t, n) {
    let e = Date.now() + 5e3,
        l = O(t, n)?.appChannelId ?? null;
    for (; null == l && Date.now() < e;)
        (await new Promise((t) => setTimeout(t, 250)), (l = O(t, n)?.appChannelId ?? null));
    return l;
}
function V(t) {
    (0, a.eO)((0, b.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let F = new Set();
async function Z(t, n, l) {
    let u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: i, platform: a } = l;
    if (!0 === l.busy || F.has(t)) return;
    let r = O(t, i),
        s = r?.input.status?.publishState;
    if (r?.ownerInstallMissing === !0) {
        F.add(t);
        try {
            await (0, h.qQ)(t);
        } catch {
            a.showError(M.intl.string(y.default.gMWZeG));
            return;
        } finally {
            F.delete(t);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    if (r.input.status?.safetyHold === !0) return void a.showSafetyHold(t);
    let o = J(t) ? w.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, g.PV)(r.project)) {
        let { promptPublishApproval: t } = await Promise.all([e.e(241989), e.e(574246)]).then(e.bind(e, 200389));
        t(o);
        return;
    }
    if (w.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = N(r.input);
    ((0, _.yJ)(t, {
        entryPoint: n,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(T.k.MISSING_MANAGE_SERVER, d.disabledReason)
        : ((0, U.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(T.k.MISSING_MANAGE_CHANNELS, d.confirmReason, () => {
                W(t, d, l, u).catch(() => {});
            })
          : await W(t, d, l, u);
}
async function W(t, n, e, l) {
    let { guildId: u, platform: a } = e;
    if (w.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            e = a.requestConsent ?? ((t) => B(t, u));
        F.add(t);
        try {
            n = await e(t);
        } catch {
            n = "failed";
        } finally {
            F.delete(t);
        }
        if ("failed" === n) return void a.showError(M.intl.string(y.default.gMWZeG));
        if ("cancelled" === n || w.A.isProjectPublishing(t)) return;
    }
    let r = O(t, u);
    null != r &&
        (await (async function (t, n, e, l) {
            let u,
                { project: a } = t,
                { platform: r, guildId: s } = e,
                o = a.id;
            F.add(o);
            try {
                let t = await (0, U.xQ)(o);
                u = 1 === t.destinations.length ? t.selected_destination_id : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : M.intl.string(y.default.gMWZeG));
                return;
            } finally {
                F.delete(o);
            }
            if (null == u) return;
            if (w.A.isProjectPublishing(o) || w.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(M.intl.string(y.default["TD/ze/"]));
            let d =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (d && H(o, !0),
                (0, U.TV)(o, u, l)
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, h.U1)(o).catch(() => {}), Error((0, D.A)(t)));
                    })
                    .then(
                        (n) => {
                            (r.showConfirmation(M.intl.string(y.default.S6Px3n)),
                                (0, S.$w)(o),
                                null != t.guildId && V(a),
                                (0, P.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (d && !0 !== n.channel_skipped ? q(o, s) : void 0))
                                    .finally(() => H(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            H(o, !1);
                            let n = t instanceof Error ? t.message : M.intl.string(y.default.gMWZeG);
                            (i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: n }),
                                r.showError(n));
                        },
                    ));
        })(r, n, e, l));
}
function Y(t, n) {
    let e = l.useContext(R),
        i = n ?? e,
        a = i?.guildId ?? null,
        {
            viewerCanPublish: h,
            ownerInstallMissing: A,
            publishing: b,
            failure: S,
            approvalUrl: _,
            project: I,
            guildId: m,
            appChannelId: E,
            installScope: P,
            status: C,
            integrationStatus: T,
            guildName: U,
            appChannelName: D,
            appChannelPending: j,
            canManageGuild: k,
            canManageChannels: x,
            usesAppChannels: B,
            botInGuild: H,
            liveNameOutdated: q,
        } = (0, u.cf)(
            [g.Ay, w.A, p.A, c.A, d.A, f.A, o.A, s.A],
            () => {
                let n = null == t || null == a ? null : O(t, a);
                return {
                    viewerCanPublish: null != n && (0, g.jf)(n.project),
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
                    canManageChannels: n?.input.canManageChannels ?? null,
                    usesAppChannels: n?.input.usesAppChannels ?? !1,
                    botInGuild: n?.input.botInGuild ?? null,
                    liveNameOutdated: n?.input.liveNameOutdated ?? !1,
                };
            },
            [t, a],
        ),
        F = l.useMemo(
            () =>
                null == I
                    ? null
                    : {
                          installScope: P,
                          status: C,
                          integrationStatus: T,
                          guildName: U,
                          appChannelName: D,
                          appChannelPending: j,
                          canManageGuild: k,
                          canManageChannels: x,
                          usesAppChannels: B,
                          botInGuild: H,
                          liveNameOutdated: q,
                      },
            [I, P, C, T, U, D, j, k, x, B, H, q],
        ),
        W = F?.status?.publishState ?? null,
        Y = F?.installScope === "guild" && F.status?.surface === "bot";
    l.useEffect(() => {
        null != I && null != m && Y && null != W && (0, v.l)(W) && V(I);
    }, [I?.id, m, Y, W]);
    let $ = I?.application_id ?? null,
        Q = null != W && (0, v.l)(W);
    l.useEffect(() => {
        null != $ &&
            Q &&
            null == s.A.getApplication($) &&
            !s.A.isFetchingApplication($) &&
            (0, r.TA)($).catch(() => {});
    }, [$, Q]);
    let X = l.useMemo(() => (null == F ? null : N(F)), [F]),
        z = (function (t) {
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
                : M.intl.formatToPlainString(y.default["ndkR+x"], {
                      action: M.intl.string(L[n.stage]),
                      detail: (0, G.C7)(e - n.stageStartedAt),
                  });
        })(b ? t : null),
        K = l.useCallback(
            (n, e) => {
                null != t &&
                    null != i &&
                    Z(t, n, i, e).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, i],
        );
    if (null == i || null == F || null == X) return null;
    let tt = (function (t, n) {
        let e = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == e || "nothing_built" === e) return "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: u } = N(t);
        return !l || u || n.awaitingApproval || n.ownerInstallMissing
            ? "action_needed"
            : "live_auto_synced" === e
              ? "auto_synced"
              : "up_to_date";
    })(F, { canPublish: h, publishing: b, awaitingApproval: null != _, ownerInstallMissing: A });
    if ("hidden" === tt) return null;
    let tn = null == _ ? X.label : M.intl.string(y.default.qru9M5);
    return {
        ...X,
        state: tt,
        status: F.status,
        guildId: m,
        appChannelId: E,
        failure: b ? null : S,
        showsProgress: null != z,
        label: b ? (z ?? M.intl.string(y.default.Rhx0rn)) : tn,
        disabled: b || !0 === i.busy,
        run: K,
    };
}
