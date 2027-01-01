var i = n(192308),
    r = n(73153),
    a = n(308528),
    s = n(367513),
    l = n(951001),
    o = n(287912),
    d = n(398590),
    u = n(597798),
    c = n(793574),
    _ = n(662090),
    E = n(329308),
    f = n(969935),
    A = n(313537),
    h = n(790271),
    I = n(60465),
    p = n(409626),
    m = n(362280),
    g = n(890946),
    T = n(976860),
    S = n(378570),
    N = n(345942),
    C = n(431725),
    O = n(20517),
    R = n(114129),
    y = n(442325),
    L = n(858760),
    b = n(254838),
    D = n(718446),
    v = n(95701),
    P = n(734057),
    M = n(189081),
    U = n(309010),
    w = n(967198),
    G = n(129230),
    x = n(988102),
    k = n(174768),
    F = n(652215),
    B = n(746080),
    V = n(758836);
let H = () => Promise.resolve();
H = n(35083).playApplication;
let j = Object.freeze({
        [_.AT.USER]: _.rD.USER,
        [_.AT.TEXT_CHANNEL]: _.rD.TEXT_CHANNEL,
        [_.AT.VOICE_CHANNEL]: _.rD.VOICE_CHANNEL,
        [_.AT.GUILD]: _.rD.GUILD,
        [_.AT.GAME_PROFILE]: _.rD.GAME_PROFILE,
    }),
    W = RegExp(`^${_.AT.USER}|${_.AT.TEXT_CHANNEL}|${_.AT.VOICE_CHANNEL}|\\${_.AT.GUILD}|\\${_.AT.GAME_PROFILE}`);
function Y(e) {
    let [t, n] = (function (e) {
        let t = e.charAt(0);
        if (t === _.AT.USER && e.charAt(1) === _.AT.USER) return [e.slice(2), _.rD.USER_GLOBAL];
        let n = j[t] ?? null;
        return [e.replace(W, ""), n];
    })(e);
    return { query: t, queryMode: n };
}
function K(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        { results: i, queryMode: r, query: a, maxQueryLength: s } = k.A.getProps(),
        l = w.A.getGuildId(),
        o = U.Ay.getChannelId(l),
        d = i[(0, _.Vv)(_.vB.DOWN, -1, i)],
        u = x.A.isEmail(a),
        c = x.A.isPhoneNumber(a),
        E = x.A.isUserTagLike(a),
        f = null != o && (0, B.jq)(o);
    function A(e) {
        return null == e ? null : e.type === _.rD.IN_APP_NAVIGATION ? e.type + "_" + e.record.type : e.type;
    }
    let h = {
        current_channel_id: f ? void 0 : o,
        current_channel_static_route: f ? o : void 0,
        current_guild_id: l,
        is_tab_picker: n,
        query_mode: r ?? "GENERAL",
        query_length: a.length,
        max_query_length: s,
        is_email_like: u,
        is_phone_like: c,
        is_username_like: E,
        query: u || c || E ? null : a,
        top_result_type: A(d),
        top_result_score: null != d ? d.score : null,
        num_results_total: k.A.getResultTotals(),
        num_results_users: k.A.getResultTotals(_.rD.USER),
        num_results_text_channels: k.A.getResultTotals(_.rD.TEXT_CHANNEL),
        num_results_voice_channels: k.A.getResultTotals(_.rD.VOICE_CHANNEL),
        num_results_guilds: k.A.getResultTotals(_.rD.GUILD),
        num_results_group_dms: k.A.getResultTotals(_.rD.GROUP_DM),
    };
    if (null != o) {
        let e = P.A.getChannel(o);
        h.current_channel_type = null != e ? e.type : null;
    }
    if (null != t) {
        let { type: e, score: n, record: r } = t;
        switch (((h.selected_type = A(t)), (h.selected_score = n), (h.selected_index = i.indexOf(t)), e)) {
            case _.rD.GUILD:
                h.selected_guild_id = r.id;
                break;
            case _.rD.TEXT_CHANNEL:
            case _.rD.VOICE_CHANNEL:
                (r instanceof v.YB && (h.selected_guild_id = null != r.guild_id ? r.guild_id : null),
                    (h.selected_channel_id = r.id));
                break;
            case _.rD.GROUP_DM:
                h.selected_channel_id = r.id;
                break;
            case _.rD.USER:
                h.selected_user_id = r.id;
        }
    }
    G.default.track(e, h);
}
function $() {
    r.h.dispatch({ type: "QUICKSWITCHER_HIDE" });
}
function z() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "KEYBIND",
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        { isTabPicker: n } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    (!(function (e) {
        let t;
        if (k.A.isOpen()) return;
        let n = w.A.getGuildId(),
            i = U.Ay.getChannelId(n);
        if (null != i) {
            let e = P.A.getChannel(i);
            t = null != e ? e.type : null;
        }
        G.default.track(F.HAw.QUICKSWITCHER_OPENED, {
            source: e,
            current_guild_id: n,
            current_channel_id: i,
            current_channel_type: t,
        });
    })(e),
        r.h.dispatch({ type: "QUICKSWITCHER_SHOW", ...Y(t), isTabPicker: n }));
}
function X() {
    (K(F.HAw.QUICKSWITCHER_CLOSED, void 0, k.A.isTabPicker()), $());
}
let q = new Set([E.t1.SETTINGS, E.t1.PLAYGROUND, E.t1.SHOP_ORBS_TAB]);
function Q(e) {
    (K(F.HAw.QUICKSWITCHER_RESULT_SELECTED, e, k.A.isTabPicker()), $(), (0, i.s7)());
}
function J(e) {
    let t,
        i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    Q(e);
    let { type: g, record: O } = e,
        L = { page: F.liQ.QUICK_SWITCHER };
    function b(e, t) {
        if (!(0, R.KV)(e, "quick_switcher", t)) return (0, S.HL)(e, t);
        let n = y.A.getActiveTab();
        return n?.kind === "channel" ? n.guildId : void 0;
    }
    switch (g) {
        case _.rD.GUILD:
            (0, N.u)(O.id, { navigationReplace: !0 });
            break;
        case _.rD.TEXT_CHANNEL:
            null != (t = P.A.getChannel(O.id)) && b(t.id, { state: { analyticsSource: L }, navigationReplace: !0 });
            break;
        case _.rD.VOICE_CHANNEL:
            if (null == (t = P.A.getChannel(O.id))) break;
            (i ? s.A.updateChatOpen(O.id, !0) : (u.default.selectVoiceChannel(O.id), (0, R.oZ)(O.id)),
                b(t.id, { state: { analyticsSource: L }, navigationReplace: !0 }));
            break;
        case _.rD.USER: {
            let e = P.A.getDMFromUserId(O.id);
            if (null != e && (0, R.KV)(e, "quick_switcher")) break;
            let t = P.A.getChannel(e),
                n = null != t && (0, C.Bs)(t, "QuickSwitcher");
            (n
                ? (0, T.pX)(F.BVt.CHANNEL(F.YYv, t.id), { openChannel: !0, navigationReplace: !0 })
                : a.default.openPrivateChannel({ recipientIds: [O.id], location: "Quickswitcher" }),
                l.A.channelListScrollTo(n ? F.YYv : F.ME, P.A.getDMFromUserId(O.id)));
            break;
        }
        case _.rD.GROUP_DM: {
            let e = b(O.id, { navigationReplace: !0 });
            l.A.channelListScrollTo(e ?? F.ME, O.id);
            break;
        }
        case _.rD.APPLICATION:
            let v = M.A.getActiveLibraryApplication(O.id);
            H(O.id, v, { analyticsParams: { source: F.ThZ.QUICK_SWITCHER, location: F.ThZ.QUICK_SWITCHER } });
            break;
        case _.rD.GAME_PROFILE:
            I.default.openGameProfileModal({
                gameId: O.id,
                gameProfileModalChecks: { shouldOpenGameProfile: !0, gameId: O.id },
                source: p.GameProfileSources.QuickSwitcher,
            });
            break;
        case _.rD.LINK:
            null != O.inviteCode
                ? (async function (e) {
                      let { invite: t } = await o.Ay.resolveInvite(e, "Quick Switcher");
                      null != t && r.h.dispatch({ type: "INVITE_MODAL_OPEN", invite: t, code: e, context: F.BRT.APP });
                  })(O.inviteCode)
                : (0, m.Q)(O.path, { navigationReplace: !0 });
            break;
        case _.rD.IN_APP_NAVIGATION:
            if (e.record.type === E.t1.SETTINGS) {
                let { openUserSettings: t } = n(766075),
                    i = (0, D.parseSettingsUrl)({ path: e.record.path });
                ((0, D.trackParseSettingsUrl)(i, "quickswitcher"), t(i.target, { path: i.path }));
            } else if (e.record.type === E.t1.PLAYGROUND) {
                if (!(0, h.mz)("quickswitcher_action")) return;
                {
                    let { PlaygroundStore: t } = n(995199),
                        i = e.record.collectionId ?? null;
                    (t.setState({ selectedCollection: i, selectedStory: null }), (0, d.id)(F.zgK.COMPONENT_PLAYGROUND));
                }
            } else if (e.record.type === E.t1.SHOP_ORBS_TAB)
                (0, f.Cz)({
                    tab: V.G2.ORBS,
                    analyticsLocations: [c.A.QUICK_SWITCHER],
                    analyticsSource: c.A.QUICK_SWITCHER,
                });
            else if (e.record.type === E.t1.CONJURE_PROJECT || e.record.type === E.t1.CONJURE_HOME) {
                let t =
                    e.record.type === E.t1.CONJURE_PROJECT && null != e.record.projectId
                        ? (0, A.z$)(e.record.projectId)
                        : e.record.path;
                (0, T.pX)(t, { navigationReplace: !0 });
            } else (0, m.A)(O.path, { navigationReplace: !0 });
    }
    r.h.dispatch({ type: "QUICKSWITCHER_SWITCH_TO", result: e });
}
n.d(
    t,
    {},
    {
        $P: function (e) {
            r.h.dispatch({ type: "QUICKSWITCHER_SEARCH", ...Y(e) });
        },
        $U: function (e) {
            let { source: t = "quick_switcher", newTabPickerSelection: n = null } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { type: i } = e;
            function s() {
                (Q(e), r.h.dispatch({ type: "QUICKSWITCHER_SWITCH_TO", result: e }));
            }
            function l(i, r) {
                if (!(0, L.Z6)("switchToResultInNewTab")) return void J(e);
                if ((s(), !(0, b.H)())) return;
                if (0 === y.A.getTabs().length) return void r();
                let a = (0, O.dR)(i) ?? (0, O.C2)();
                (0, R.kx)(a, t, n) && r();
            }
            switch (i) {
                case _.rD.TEXT_CHANNEL:
                case _.rD.VOICE_CHANNEL:
                case _.rD.GROUP_DM:
                case _.rD.DM: {
                    var o, d;
                    let i = P.A.getChannel(e.record.id);
                    if (null == i) return void J(e);
                    ((o = i.id),
                        (d = i.getGuildId() ?? null),
                        s(),
                        (0, b.H)() && (0, R.D5)(o, d, t, { newTabPickerSelection: n }));
                    return;
                }
                case _.rD.USER: {
                    if ((s(), !(0, b.H)())) return;
                    let i = y.A.getActiveTabId();
                    (async () => {
                        let r = await a.default.openPrivateChannel({
                            recipientIds: [e.record.id],
                            location: "Quickswitcher",
                            navigateToChannel: !1,
                        });
                        (0, R.D5)(r, null, t, { sourceTabId: i, newTabPickerSelection: n });
                    })().catch(() => {});
                    return;
                }
                case _.rD.GUILD:
                    l(F.BVt.CHANNEL(e.record.id, ...(0, g.q)(e.record.id)), () =>
                        (0, N.u)(e.record.id, { navigationReplace: !0 }),
                    );
                    return;
                case _.rD.LINK: {
                    let t = e.record;
                    if (null != t.inviteCode) return void J(e);
                    l(t.path, () => (0, m.Q)(t.path, { navigationReplace: !0 }));
                    return;
                }
                case _.rD.IN_APP_NAVIGATION: {
                    if (q.has(e.record.type)) return void J(e);
                    let t = e.record,
                        n = t.type === E.t1.CONJURE_PROJECT || t.type === E.t1.CONJURE_HOME,
                        i = t.type === E.t1.CONJURE_PROJECT && null != t.projectId ? (0, A.z$)(t.projectId) : t.path;
                    l(i, () => (n ? (0, T.pX)(i, { navigationReplace: !0 }) : (0, m.A)(i, { navigationReplace: !0 })));
                    return;
                }
                default:
                    J(e);
            }
        },
        F6: J,
        L$: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "KEYBIND";
            k.A.isTabPicker() ? (X(), z(e)) : k.A.isOpen() ? X() : z(e);
        },
        LV: Y,
        Pc: q,
        WU: z,
        jD: X,
        wf: function (e) {
            r.h.dispatch({ type: "QUICKSWITCHER_SELECT", selectedIndex: e });
        },
    },
);
