(e.d(n, { bI: () => j, t8: () => x, Ay: () => Z, qF: () => k, KL: () => R, vL: () => O, FZ: () => F, T3: () => H }),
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
    _ = e(426035),
    b = e(890698),
    S = e(385081),
    I = e(519325),
    m = e(246338),
    E = e(664619),
    P = e(722701),
    w = e(811587),
    v = e(238490),
    C = e(258576),
    y = e(792996);
function M(t) {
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
                !!(0, w.l)(e.publishState) &&
                (!1 === a || ("activity" === e.surface && i && null == l && !0 !== u))
            );
        })({ ...t, status: u }),
        a = (function (t) {
            let { installScope: n, guildName: e, canManageGuild: l } = t;
            return "guild" !== n || !1 !== l ? null : y.intl.format(C.default.N4NkyR, { server: e ?? "" });
        })(t),
        r = (0, v.Qg)({
            installScope: n,
            previewReady: e?.preview_ready === !0,
            integrationInstalled: e?.integration_installed ?? null,
            botPermissionsChanged: e?.bot_permissions_changed === !0,
        });
    return {
        label: y.intl.string(C.default["120EFN"]),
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
                          ? y.intl.format(C.default.eHYXFg, { server: e ?? "" })
                          : null;
                  })(t)
                : null,
        missingSurface: i ? ("activity" === u.surface && !1 !== t.botInGuild ? "channel" : "bot") : null,
    };
}
var N = e(516288),
    T = e(962998),
    U = e(868193),
    D = e(615839);
let G = {
    preparing: C.default.GQeas1,
    approval: C.default["TkHHD+"],
    approved_by_grant: C.default["9+kNt8"],
    setup: C.default["F+AxgM"],
    build: C.default.oQeMIy,
    deploy: C.default.LqZvZ2,
    discord: C.default.LFcGAT,
    activating: C.default.ff1Fq1,
};
var L = e(652215);
let j = l.createContext(null);
function R(t, n) {
    return "guild" === t.install_scope ? (t.guild_id ?? n) : null;
}
function k(t) {
    if (!(0, A._7)(t)) return !1;
    let n = s.A.getApplication(t.application_id)?.name;
    return null != n && n !== t.name;
}
function x(t) {
    if (null == P.A.getPublishApprovalUrl(t)) return !1;
    let n = P.A.getPublishProgress(t)?.stage;
    return null == n || "preparing" === n || "approval" === n;
}
function J(t, n) {
    let e = g.Ay.getProject(t);
    if (null == e) return null;
    let l = R(e, n),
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
            status: P.A.getPublishStatus(t),
            integrationStatus: g.Ay.getIntegrationStatus(t),
            guildName: i?.name ?? null,
            appChannelName: null == u ? null : (d.A.getChannel(u)?.name ?? null),
            appChannelPending: P.A.isAppChannelPending(t),
            canManageGuild:
                null == i
                    ? null
                    : !!f.A.can(L.xBc.MANAGE_GUILD, i) ||
                      (!!(0, g.PV)(e) &&
                          (0, A.Jr)(e).some((t) => {
                              let n = p.A.getGuild(t);
                              return null != n && f.A.can(L.xBc.MANAGE_GUILD, n);
                          })),
            canManageChannels: null == i ? null : f.A.can(L.xBc.MANAGE_CHANNELS, i),
            usesAppChannels: (0, A.Hv)(e),
            botInGuild: (0, _.AS)(e, l),
            liveNameOutdated: k(e),
        },
    };
}
async function O(t, n) {
    let e,
        l = g.Ay.getProject(t),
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
function B(t, n) {
    i.h.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: t, pending: n });
}
async function H(t, n) {
    let e = Date.now() + 5e3,
        l = J(t, n)?.appChannelId ?? null;
    for (; null == l && Date.now() < e;)
        (await new Promise((t) => setTimeout(t, 250)), (l = J(t, n)?.appChannelId ?? null));
    return l;
}
function q(t) {
    (0, a.eO)((0, _.Du)(t), { withMutualGuilds: !0 }).catch(() => {});
}
let V = new Set();
async function F(t, n, l) {
    let u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        { guildId: i, platform: a } = l;
    if (!0 === l.busy || V.has(t)) return;
    let r = J(t, i),
        s = r?.input.status?.publishState;
    if (r?.ownerInstallMissing === !0) {
        V.add(t);
        try {
            await (0, h.qQ)(t);
        } catch {
            a.showError(y.intl.string(C.default.gMWZeG));
            return;
        } finally {
            V.delete(t);
        }
    }
    if (null == r || null == s || "nothing_built" === s) return;
    if (r.input.status?.safetyHold === !0) return void a.showSafetyHold(t);
    let o = x(t) ? P.A.getPublishApprovalUrl(t) : null;
    if (null != o && (0, g.PV)(r.project)) {
        let { promptPublishApproval: t } = await Promise.all([e.e(241989), e.e(574246)]).then(e.bind(e, 200389));
        t(o);
        return;
    }
    if (P.A.isProjectPublishing(t) || r.input.status?.publishing === !0) return;
    let d = M(r.input);
    ((0, S.yJ)(t, {
        entryPoint: n,
        publishState: s,
        surface: r.input.status?.surface ?? null,
        installScope: r.project.install_scope,
    }),
    null != d.disabledReason)
        ? a.showPublishBlocked(N.k.MISSING_MANAGE_SERVER, d.disabledReason)
        : ((0, T.dx)(t), null != d.confirmReason)
          ? a.showPublishBlocked(N.k.MISSING_MANAGE_CHANNELS, d.confirmReason, () => {
                W(t, d, l, u).catch(() => {});
            })
          : await W(t, d, l, u);
}
async function W(t, n, e, l) {
    let { guildId: u, platform: a } = e;
    if (P.A.isProjectPublishing(t)) return;
    if ("consent_then_publish" === n.intent) {
        let n,
            e = a.requestConsent ?? ((t) => O(t, u));
        V.add(t);
        try {
            n = await e(t);
        } catch {
            n = "failed";
        } finally {
            V.delete(t);
        }
        if ("failed" === n) return void a.showError(y.intl.string(C.default.gMWZeG));
        if ("cancelled" === n || P.A.isProjectPublishing(t)) return;
    }
    let r = J(t, u);
    null != r &&
        (await (async function (t, n, e, l) {
            let u,
                { project: a } = t,
                { platform: r, guildId: s } = e,
                o = a.id;
            V.add(o);
            try {
                let t = await (0, T.xQ)(o);
                u = 1 === t.destinations.length ? t.selected_destination_id : await r.promptPublishDestination(t);
            } catch (t) {
                r.showError(t instanceof Error ? t.message : y.intl.string(C.default.gMWZeG));
                return;
            } finally {
                V.delete(o);
            }
            if (null == u) return;
            if (P.A.isProjectPublishing(o) || P.A.getPublishStatus(o)?.publishing === !0)
                return void r.showError(y.intl.string(C.default["TD/ze/"]));
            let d =
                null != t.guildId && t.input.status?.surface === "activity" && null == t.appChannelId && !n.isUpdate;
            (d && B(o, !0),
                (0, T.TV)(o, u, l)
                    .then((t) => {
                        if (!0 === t.ok) return t;
                        throw (20088 === t.code && (0, h.U1)(o).catch(() => {}), Error((0, U.A)(t)));
                    })
                    .then(
                        (n) => {
                            (r.showConfirmation(y.intl.string(C.default.S6Px3n)),
                                (0, b.$w)(o),
                                null != t.guildId && q(a),
                                (0, E.tZ)(o, { isPreview: !1 })
                                    .catch((t) => {
                                        console.error("[conjure] post-publish refresh failed", o, t);
                                    })
                                    .then(() => (d && !0 !== n.channel_skipped ? H(o, s) : void 0))
                                    .finally(() => B(o, !1))
                                    .catch(() => {}));
                        },
                        (t) => {
                            B(o, !1);
                            let n = t instanceof Error ? t.message : y.intl.string(C.default.gMWZeG);
                            (i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: o, message: n }),
                                r.showError(n));
                        },
                    ));
        })(r, n, e, l));
}
function Z(t, n) {
    let e = l.useContext(j),
        i = n ?? e,
        a = i?.guildId ?? null,
        {
            viewerCanPublish: h,
            ownerInstallMissing: A,
            publishing: _,
            failure: b,
            approvalUrl: S,
            project: I,
            guildId: m,
            appChannelId: E,
            installScope: v,
            status: N,
            integrationStatus: T,
            guildName: U,
            appChannelName: L,
            appChannelPending: R,
            canManageGuild: k,
            canManageChannels: O,
            usesAppChannels: B,
            botInGuild: H,
            liveNameOutdated: V,
        } = (0, u.cf)(
            [g.Ay, P.A, p.A, c.A, d.A, f.A, o.A, s.A],
            () => {
                let n = null == t || null == a ? null : J(t, a);
                return {
                    viewerCanPublish: null != n && (0, g.jf)(n.project),
                    ownerInstallMissing: n?.ownerInstallMissing === !0,
                    project: n?.project ?? null,
                    guildId: n?.guildId ?? null,
                    appChannelId: n?.appChannelId ?? null,
                    publishing:
                        null != t &&
                        !1 === x(t) &&
                        (P.A.isProjectPublishing(t) || P.A.getPublishStatus(t)?.publishing === !0),
                    failure: null == t ? null : P.A.getPublishFailure(t),
                    approvalUrl: null != t && x(t) ? P.A.getPublishApprovalUrl(t) : null,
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
        W = l.useMemo(
            () =>
                null == I
                    ? null
                    : {
                          installScope: v,
                          status: N,
                          integrationStatus: T,
                          guildName: U,
                          appChannelName: L,
                          appChannelPending: R,
                          canManageGuild: k,
                          canManageChannels: O,
                          usesAppChannels: B,
                          botInGuild: H,
                          liveNameOutdated: V,
                      },
            [I, v, N, T, U, L, R, k, O, B, H, V],
        ),
        Z = W?.status?.publishState ?? null,
        Y = W?.installScope === "guild" && W.status?.surface === "bot";
    l.useEffect(() => {
        null != I && null != m && Y && null != Z && (0, w.l)(Z) && q(I);
    }, [I?.id, m, Y, Z]);
    let Q = I?.application_id ?? null,
        X = null != Z && (0, w.l)(Z);
    l.useEffect(() => {
        null != Q &&
            X &&
            null == s.A.getApplication(Q) &&
            !s.A.isFetchingApplication(Q) &&
            (0, r.TA)(Q).catch(() => {});
    }, [Q, X]);
    let $ = l.useMemo(() => (null == W ? null : M(W)), [W]),
        z = (function (t) {
            let n = (0, u.bG)([P.A], () => (null == t ? null : P.A.getPublishProgress(t))),
                [e, i] = l.useState(() => Date.now());
            return (l.useEffect(() => {
                if (null == n) return;
                i(Date.now());
                let t = setInterval(() => i(Date.now()), 1e3);
                return () => clearInterval(t);
            }, [n]),
            null == n)
                ? null
                : y.intl.formatToPlainString(C.default["ndkR+x"], {
                      action: y.intl.string(G[n.stage]),
                      detail: (0, D.C7)(e - n.stageStartedAt),
                  });
        })(_ ? t : null),
        K = l.useCallback(
            (n, e) => {
                null != t &&
                    null != i &&
                    F(t, n, i, e).catch((n) => {
                        console.error("[conjure] publish action failed", t, n);
                    });
            },
            [t, i],
        );
    if (null == i || null == W || null == $) return null;
    let tt = (function (t, n) {
        let e = t.status?.publishState;
        if (!n.canPublish || null == t.installScope || null == e || "nothing_built" === e) return "hidden";
        if (n.publishing) return "publishing";
        let { upToDate: l, permissionsChanged: u } = M(t);
        return !l || u || n.awaitingApproval || n.ownerInstallMissing
            ? "action_needed"
            : "live_auto_synced" === e
              ? "auto_synced"
              : "up_to_date";
    })(W, { canPublish: h, publishing: _, awaitingApproval: null != S, ownerInstallMissing: A });
    if ("hidden" === tt) return null;
    let tn = null == S ? $.label : y.intl.string(C.default.qru9M5);
    return {
        ...$,
        state: tt,
        status: W.status,
        guildId: m,
        appChannelId: E,
        failure: _ ? null : b,
        showsProgress: null != z,
        label: _ ? (z ?? y.intl.string(C.default.Rhx0rn)) : tn,
        disabled: _ || !0 === i.busy,
        run: K,
    };
}
