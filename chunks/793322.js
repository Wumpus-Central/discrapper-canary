var i = n(192308),
    r = n(73153),
    a = n(308528),
    s = n(367513),
    l = n(951001),
    o = n(287912),
    d = n(398590),
    c = n(597798),
    u = n(793574),
    _ = n(662090),
    E = n(329308),
    f = n(969935),
    A = n(790271),
    h = n(60465),
    I = n(409626),
    p = n(362280),
    m = n(890946),
    g = n(976860),
    T = n(378570),
    S = n(345942),
    N = n(431725),
    C = n(20517),
    O = n(114129),
    R = n(442325),
    y = n(858760),
    L = n(254838),
    b = n(718446),
    D = n(95701),
    v = n(734057),
    P = n(189081),
    M = n(309010),
    U = n(967198),
    w = n(129230),
    G = n(988102),
    x = n(174768),
    k = n(652215),
    F = n(746080),
    B = n(758836);
let V = () => Promise.resolve();
V = n(35083).playApplication;
let H = Object.freeze({
        [_.AT.USER]: _.rD.USER,
        [_.AT.TEXT_CHANNEL]: _.rD.TEXT_CHANNEL,
        [_.AT.VOICE_CHANNEL]: _.rD.VOICE_CHANNEL,
        [_.AT.GUILD]: _.rD.GUILD,
        [_.AT.GAME_PROFILE]: _.rD.GAME_PROFILE,
    }),
    j = RegExp(`^${_.AT.USER}|${_.AT.TEXT_CHANNEL}|${_.AT.VOICE_CHANNEL}|\\${_.AT.GUILD}|\\${_.AT.GAME_PROFILE}`);
function W(e) {
    let [t, n] = (function (e) {
        let t = e.charAt(0);
        if (t === _.AT.USER && e.charAt(1) === _.AT.USER) return [e.slice(2), _.rD.USER_GLOBAL];
        let n = H[t] ?? null;
        return [e.replace(j, ""), n];
    })(e);
    return { query: t, queryMode: n };
}
function Y(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        { results: i, queryMode: r, query: a, maxQueryLength: s } = x.A.getProps(),
        l = U.A.getGuildId(),
        o = M.Ay.getChannelId(l),
        d = i[(0, _.Vv)(_.vB.DOWN, -1, i)],
        c = G.A.isEmail(a),
        u = G.A.isPhoneNumber(a),
        E = G.A.isUserTagLike(a),
        f = null != o && (0, F.jq)(o);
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
        is_email_like: c,
        is_phone_like: u,
        is_username_like: E,
        query: c || u || E ? null : a,
        top_result_type: A(d),
        top_result_score: null != d ? d.score : null,
        num_results_total: x.A.getResultTotals(),
        num_results_users: x.A.getResultTotals(_.rD.USER),
        num_results_text_channels: x.A.getResultTotals(_.rD.TEXT_CHANNEL),
        num_results_voice_channels: x.A.getResultTotals(_.rD.VOICE_CHANNEL),
        num_results_guilds: x.A.getResultTotals(_.rD.GUILD),
        num_results_group_dms: x.A.getResultTotals(_.rD.GROUP_DM),
    };
    if (null != o) {
        let e = v.A.getChannel(o);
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
                (r instanceof D.YB && (h.selected_guild_id = null != r.guild_id ? r.guild_id : null),
                    (h.selected_channel_id = r.id));
                break;
            case _.rD.GROUP_DM:
                h.selected_channel_id = r.id;
                break;
            case _.rD.USER:
                h.selected_user_id = r.id;
        }
    }
    w.default.track(e, h);
}
function K() {
    r.h.dispatch({ type: "QUICKSWITCHER_HIDE" });
}
function $() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "KEYBIND",
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        { isTabPicker: n } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    (!(function (e) {
        let t;
        if (x.A.isOpen()) return;
        let n = U.A.getGuildId(),
            i = M.Ay.getChannelId(n);
        if (null != i) {
            let e = v.A.getChannel(i);
            t = null != e ? e.type : null;
        }
        w.default.track(k.HAw.QUICKSWITCHER_OPENED, {
            source: e,
            current_guild_id: n,
            current_channel_id: i,
            current_channel_type: t,
        });
    })(e),
        r.h.dispatch({ type: "QUICKSWITCHER_SHOW", ...W(t), isTabPicker: n }));
}
function z() {
    (Y(k.HAw.QUICKSWITCHER_CLOSED, void 0, x.A.isTabPicker()), K());
}
let X = new Set([E.t1.SETTINGS, E.t1.PLAYGROUND, E.t1.SHOP_ORBS_TAB]);
function q(e) {
    (Y(k.HAw.QUICKSWITCHER_RESULT_SELECTED, e, x.A.isTabPicker()), K(), (0, i.s7)());
}
function Q(e) {
    let t,
        i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    q(e);
    let { type: m, record: C } = e,
        y = { page: k.liQ.QUICK_SWITCHER };
    function L(e, t) {
        if (!(0, O.KV)(e, "quick_switcher", t)) return (0, T.HL)(e, t);
        let n = R.A.getActiveTab();
        return n?.kind === "channel" ? n.guildId : void 0;
    }
    switch (m) {
        case _.rD.GUILD:
            (0, S.u)(C.id, { navigationReplace: !0 });
            break;
        case _.rD.TEXT_CHANNEL:
            null != (t = v.A.getChannel(C.id)) && L(t.id, { state: { analyticsSource: y }, navigationReplace: !0 });
            break;
        case _.rD.VOICE_CHANNEL:
            if (null == (t = v.A.getChannel(C.id))) break;
            (i ? s.A.updateChatOpen(C.id, !0) : (c.default.selectVoiceChannel(C.id), (0, O.oZ)(C.id)),
                L(t.id, { state: { analyticsSource: y }, navigationReplace: !0 }));
            break;
        case _.rD.USER: {
            let e = v.A.getDMFromUserId(C.id);
            if (null != e && (0, O.KV)(e, "quick_switcher")) break;
            let t = v.A.getChannel(e),
                n = null != t && (0, N.Bs)(t, "QuickSwitcher");
            (n
                ? (0, g.pX)(k.BVt.CHANNEL(k.YYv, t.id), { openChannel: !0, navigationReplace: !0 })
                : a.default.openPrivateChannel({ recipientIds: [C.id], location: "Quickswitcher" }),
                l.A.channelListScrollTo(n ? k.YYv : k.ME, v.A.getDMFromUserId(C.id)));
            break;
        }
        case _.rD.GROUP_DM: {
            let e = L(C.id, { navigationReplace: !0 });
            l.A.channelListScrollTo(e ?? k.ME, C.id);
            break;
        }
        case _.rD.APPLICATION:
            let D = P.A.getActiveLibraryApplication(C.id);
            V(C.id, D, { analyticsParams: { source: k.ThZ.QUICK_SWITCHER, location: k.ThZ.QUICK_SWITCHER } });
            break;
        case _.rD.GAME_PROFILE:
            h.default.openGameProfileModal({
                gameId: C.id,
                gameProfileModalChecks: { shouldOpenGameProfile: !0, gameId: C.id },
                source: I.GameProfileSources.QuickSwitcher,
            });
            break;
        case _.rD.LINK:
            null != C.inviteCode
                ? (async function (e) {
                      let { invite: t } = await o.Ay.resolveInvite(e, "Quick Switcher");
                      null != t && r.h.dispatch({ type: "INVITE_MODAL_OPEN", invite: t, code: e, context: k.BRT.APP });
                  })(C.inviteCode)
                : (0, p.Q)(C.path, { navigationReplace: !0 });
            break;
        case _.rD.IN_APP_NAVIGATION:
            if (e.record.type === E.t1.SETTINGS) {
                let { openUserSettings: t } = n(766075),
                    i = (0, b.parseSettingsUrl)({ path: e.record.path });
                ((0, b.trackParseSettingsUrl)(i, "quickswitcher"), t(i.target, { path: i.path }));
            } else if (e.record.type === E.t1.PLAYGROUND) {
                if (!(0, A.mz)("quickswitcher_action")) return;
                {
                    let { PlaygroundStore: t } = n(995199),
                        i = e.record.collectionId ?? null;
                    (t.setState({ selectedCollection: i, selectedStory: null }), (0, d.id)(k.zgK.COMPONENT_PLAYGROUND));
                }
            } else
                e.record.type === E.t1.SHOP_ORBS_TAB
                    ? (0, f.Cz)({
                          tab: B.G2.ORBS,
                          analyticsLocations: [u.A.QUICK_SWITCHER],
                          analyticsSource: u.A.QUICK_SWITCHER,
                      })
                    : (0, p.A)(C.path, { navigationReplace: !0 });
    }
    r.h.dispatch({ type: "QUICKSWITCHER_SWITCH_TO", result: e });
}
n.d(
    t,
    {},
    {
        $P: function (e) {
            r.h.dispatch({ type: "QUICKSWITCHER_SEARCH", ...W(e) });
        },
        $U: function (e) {
            let { source: t = "quick_switcher", newTabPickerSelection: n = null } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { type: i } = e;
            function s() {
                (q(e), r.h.dispatch({ type: "QUICKSWITCHER_SWITCH_TO", result: e }));
            }
            function l(i, r) {
                if (!(0, y.Z6)("switchToResultInNewTab")) return void Q(e);
                if ((s(), !(0, L.H)())) return;
                if (0 === R.A.getTabs().length) return void r();
                let a = (0, C.dR)(i) ?? (0, C.C2)();
                (0, O.kx)(a, t, n) && r();
            }
            switch (i) {
                case _.rD.TEXT_CHANNEL:
                case _.rD.VOICE_CHANNEL:
                case _.rD.GROUP_DM:
                case _.rD.DM: {
                    var o, d;
                    let i = v.A.getChannel(e.record.id);
                    if (null == i) return void Q(e);
                    ((o = i.id),
                        (d = i.getGuildId() ?? null),
                        s(),
                        (0, L.H)() && (0, O.D5)(o, d, t, { newTabPickerSelection: n }));
                    return;
                }
                case _.rD.USER: {
                    if ((s(), !(0, L.H)())) return;
                    let i = R.A.getActiveTabId();
                    (async () => {
                        let r = await a.default.openPrivateChannel({
                            recipientIds: [e.record.id],
                            location: "Quickswitcher",
                            navigateToChannel: !1,
                        });
                        (0, O.D5)(r, null, t, { sourceTabId: i, newTabPickerSelection: n });
                    })().catch(() => {});
                    return;
                }
                case _.rD.GUILD:
                    l(k.BVt.CHANNEL(e.record.id, ...(0, m.q)(e.record.id)), () =>
                        (0, S.u)(e.record.id, { navigationReplace: !0 }),
                    );
                    return;
                case _.rD.LINK: {
                    let t = e.record;
                    if (null != t.inviteCode) return void Q(e);
                    l(t.path, () => (0, p.Q)(t.path, { navigationReplace: !0 }));
                    return;
                }
                case _.rD.IN_APP_NAVIGATION: {
                    if (X.has(e.record.type)) return void Q(e);
                    let { path: t } = e.record;
                    l(t, () => (0, p.A)(t, { navigationReplace: !0 }));
                    return;
                }
                default:
                    Q(e);
            }
        },
        F6: Q,
        L$: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "KEYBIND";
            x.A.isTabPicker() ? (z(), $(e)) : x.A.isOpen() ? z() : $(e);
        },
        LV: W,
        Pc: X,
        WU: $,
        jD: z,
        wf: function (e) {
            r.h.dispatch({ type: "QUICKSWITCHER_SELECT", selectedIndex: e });
        },
    },
);
