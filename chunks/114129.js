(n(323874), n(14289), n(35956));
var i,
    r = n(73153),
    a = n(367513),
    s = n(149468),
    l = n(5180),
    o = n(976860),
    d = n(378570),
    c = n(734057),
    u = n(217366),
    _ = n(994500),
    E = n(309010),
    A = n(741961),
    f = n(543465),
    h = n(287809),
    I = n(20517),
    p = n(442325),
    m = n(858760),
    g = n(652215);
let T = { isTabSwitch: !0 };
function S(e, t) {
    let {
            openVoiceChat: n = !0,
            isTabSwitch: i = !1,
            transitionExtras: r,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        s = c.A.getChannel(e);
    n && !i && null != s && s.isGuildVocal() && a.A.updateChatOpen(e, !0);
    let l = i ? { ...r, state: { ...r?.state, restoreSavedScroll: !0 } } : r;
    null != t ? (0, o.pX)(g.BVt.CHANNEL(t, e), { openChannel: !0, ...l }) : (0, d.iN)(e, l);
}
function N(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if ("route" === e.kind) {
        let { isTabSwitch: n = !1, transitionExtras: i } = t;
        (0, o.pX)(e.routePath, n ? { ...i, state: { ...i?.state, restoreSavedScroll: !0 } } : i);
    } else S(e.channelId, e.guildId, t);
}
function C(e) {
    let t = p.A.getTabs();
    return {
        tab_kind: e.kind,
        tab_route: "route" === e.kind ? (0, I.nd)(e.routePath) : null,
        channel_id: "channel" === e.kind ? e.channelId : null,
        guild_id: "channel" !== e.kind || (0, l.ai)(e.guildId) ? null : e.guildId,
        tab_count: t.length,
        pinned_tab_count: t.filter((e) => e.pinned).length,
    };
}
function O(e, t) {
    let { method: n, isNewTab: i, focused: r, newTabPickerSelection: a = null } = t,
        l = p.A.getTabs(),
        o = { friends: 0, shop: 0, quests: 0, nitro: 0, conjure: 0, other: 0 };
    for (let e of l) "route" === e.kind && o[(0, I.nd)(e.routePath)]++;
    s.Ay.trackWithMetadata(g.HAw.CHANNEL_TAB_OPENED, {
        ...C(e),
        method: n,
        is_new_tab: i,
        focused: r,
        tab_index: l.findIndex((t) => t.id === e.id),
        is_pinned: e.pinned,
        friends_tab_count: o.friends,
        shop_tab_count: o.shop,
        quests_tab_count: o.quests,
        nitro_tab_count: o.nitro,
        conjure_tab_count: o.conjure,
        other_page_tab_count: o.other,
        new_tab_section: a?.section ?? null,
        new_tab_result_index: a?.resultIndex ?? null,
        ...("tab_click" === n
            ? (function (e) {
                  if ("channel" !== e.kind) return { mention_count: 0, had_unread_dot: !1, had_typing_indicator: !1 };
                  let t = u.Ay.getMentionCount(e.channelId),
                      n = f.Ay.isGuildOrCategoryOrChannelMuted(e.guildId, e.channelId),
                      i =
                          0 === t &&
                          (function (e) {
                              let t = h.default.getCurrentUser()?.id;
                              for (let n in A.A.getTypingUsers(e)) {
                                  let e = h.default.getUser(n);
                                  if (null != e && e.id !== t && !_.A.isBlockedOrIgnored(e.id)) return !0;
                              }
                              return !1;
                          })(e.channelId);
                  return {
                      mention_count: t,
                      had_unread_dot: 0 === t && !i && !n && u.Ay.hasUnread(e.channelId),
                      had_typing_indicator: i,
                  };
              })(e)
            : { mention_count: null, had_unread_dot: null, had_typing_indicator: null }),
    });
}
function R(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (null == p.A.getActiveTab()) return (N(e.location), null);
    let i = p.A.getTabs();
    r.h.dispatch(e);
    let a = p.A.getTabs().find((e) => !i.includes(e));
    return null == a
        ? null
        : (O(a, { method: t, isNewTab: !0, focused: p.A.getActiveTabId() === a.id, newTabPickerSelection: n }), a);
}
function y(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : p.A.getActiveTabId();
    R({ type: "CHANNEL_TABS_OPEN", location: e, background: !0, sourceTabId: n }, t);
}
var L = (((i = {}).Passthrough = "passthrough"), (i.Noop = "noop"), (i.Navigated = "navigated"), i);
function b(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : T,
        i = p.A.getTabs().find((t) => t.id === e);
    null == i ||
        (p.A.getActiveTabId() !== e &&
            (r.h.dispatch({ type: "CHANNEL_TABS_SET_ACTIVE", tabId: i.id }),
            O(i, { method: t, isNewTab: !1, focused: !0 }),
            N(i, n)));
}
function D(e, t) {
    s.Ay.trackWithMetadata(g.HAw.CHANNEL_TAB_PIN_TOGGLED, { ...C(e), source: t, pinned: e.pinned });
}
n.d(
    t,
    {},
    {
        Aq: function (e, t) {
            let n = p.A.getTabs().findIndex((t) => t.id === e);
            r.h.dispatch({ type: "CHANNEL_TABS_MOVE", tabId: e, toIndex: t });
            let i = p.A.getTabs(),
                a = i.findIndex((t) => t.id === e);
            -1 !== n &&
                -1 !== a &&
                a !== n &&
                s.Ay.trackWithMetadata(g.HAw.CHANNEL_TAB_REORDERED, {
                    ...C(i[a]),
                    from_index: n,
                    to_index: a,
                    is_pinned: i[a].pinned,
                });
        },
        Bd: function (e, t, n) {
            let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : p.A.getActiveTabId();
            y({ kind: "channel", channelId: e, guildId: t }, n, i);
        },
        D5: function (e, t, n) {
            let { sourceTabId: i = p.A.getActiveTabId(), newTabPickerSelection: r = null } =
                arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
            null !=
                R(
                    {
                        type: "CHANNEL_TABS_OPEN",
                        location: { kind: "channel", channelId: e, guildId: t },
                        sourceTabId: i,
                    },
                    n,
                    r,
                ) &&
                E.Ay.getCurrentlySelectedChannelId() !== e &&
                S(e, t);
        },
        FP: O,
        G1: function () {
            let e = p.A.getRecentlyClosed()[0];
            null == e ||
                (null !=
                    R(
                        {
                            type: "CHANNEL_TABS_OPEN",
                            location: e.location,
                            index: e.index,
                            pinned: e.pinned,
                            sourceTabId: null,
                        },
                        "reopen_closed_tab",
                    ) &&
                    N(e.location));
        },
        KV: function (e, t, n) {
            if (!(0, m.Z6)("switchToOpenChannelTab")) return !1;
            let i = p.A.getActiveTab();
            if (i?.kind === "channel" && i.channelId === e) return !1;
            let r = p.A.getTabs().find((t) => "channel" === t.kind && t.channelId === e);
            return null != r && (b(r.id, t, { openVoiceChat: !1, transitionExtras: n }), !0);
        },
        Qg: function (e, t) {
            let n = p.A.getOtherTabsToClose(e, t);
            if (0 === n.length) return;
            let i = p.A.getActiveTabId();
            for (let a of (r.h.dispatch({ type: "CHANNEL_TABS_CLOSE_OTHERS", tabId: e, mode: t }), n))
                s.Ay.trackWithMetadata(g.HAw.CHANNEL_TAB_CLOSED, {
                    ...C(a),
                    source: "all" === t ? "close_others" : "close_right",
                    was_active: a.id === i,
                    was_pinned: a.pinned,
                    closed_count: n.length,
                });
            let a = p.A.getActiveTab();
            null != a && a.id !== i && (O(a, { method: "close", isNewTab: !1, focused: !0 }), N(a, T));
        },
        RL: function (e, t, n) {
            let i = p.A.getTabs().find((t) => t.id === e)?.pinned;
            r.h.dispatch({ type: "CHANNEL_TABS_SET_PINNED", tabId: e, pinned: t });
            let a = p.A.getTabs().find((t) => t.id === e);
            null != a && i !== a.pinned && D(a, n);
        },
        TC: function (e) {
            let t = p.A.getTabs();
            if (t.length <= 1) return;
            let n = t.findIndex((e) => e.id === p.A.getActiveTabId());
            if (-1 === n) return;
            let i = (n + e + t.length) % t.length;
            b(t[i].id, "keyboard_cycle");
        },
        ZD: b,
        ZW: function (e) {
            let t;
            if (!(0, m.Z6)("navigateActiveTabHistory")) return "passthrough";
            let n = p.A.getActiveTab();
            if (null == n) return "passthrough";
            let i = n.index + e;
            if (i < 0 || i >= n.entries.length) return "noop";
            let a = n.entries[i];
            if ("route" === a.kind) t = () => N(a, T);
            else if (null != c.A.getChannel(a.channelId)) t = () => S(a.channelId, a.guildId, T);
            else {
                if (null == a.guildId) return "noop";
                let { guildId: e, channelId: n } = a;
                t = () => (0, o.pX)(g.BVt.CHANNEL(e, n));
            }
            return (
                (function (e, t) {
                    if (!("navigation" in window)) return !1;
                    let n = window.navigation,
                        i = n.currentEntry?.index,
                        r = null != i ? n.entries()[i + e]?.url : null;
                    if (null == r) return !1;
                    let { pathname: a, search: s, hash: l } = new URL(r),
                        o = (0, I.dR)(`${a}${s}${l}`);
                    return null != o && (0, I.Pp)(o, t);
                })(e, a) && (t = -1 === e ? o.aX : o.sY),
                r.h.dispatch({ type: -1 === e ? "CHANNEL_TABS_BACK" : "CHANNEL_TABS_FORWARD" }),
                t(),
                "navigated"
            );
        },
        _U: function (e, t, n) {
            let i = p.A.getActiveTabId(),
                a = p.A.getTabs();
            r.h.dispatch({ type: "CHANNEL_TABS_NAVIGATE_ROUTE", routePath: e, routeLabel: t, replace: n });
            let s = p.A.getActiveTab();
            null == i ||
                null == s ||
                a.some((e) => e.id === s.id) ||
                O(s, { method: "page_navigation", isNewTab: !0, focused: !0 });
        },
        bi: D,
        f5: function (e, t) {
            let n = p.A.getTabs().find((t) => t.id === e);
            if (null == n) return;
            let i = p.A.getActiveTabId() === e;
            r.h.dispatch({ type: "CHANNEL_TABS_CLOSE", tabId: e });
            let a = !p.A.getTabs().some((t) => t.id === e);
            if (
                (a &&
                    s.Ay.trackWithMetadata(g.HAw.CHANNEL_TAB_CLOSED, {
                        ...C(n),
                        source: t,
                        was_active: i,
                        was_pinned: n.pinned,
                        closed_count: 1,
                    }),
                !i)
            )
                return;
            let l = p.A.getActiveTab();
            null != l && (a && O(l, { method: "close", isNewTab: !1, focused: !0 }), N(l, T));
        },
        jq: y,
        kx: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return null != R({ type: "CHANNEL_TABS_OPEN", location: e, sourceTabId: null }, t, n);
        },
        l7: function (e) {
            null != R({ type: "CHANNEL_TABS_OPEN", location: (0, I.C2)() }, e) &&
                (0, o.JK)().location.pathname !== g.BVt.FRIENDS &&
                (0, o.pX)(g.BVt.FRIENDS);
        },
        lm: function (e, t) {
            r.h.dispatch({ type: "CHANNEL_TABS_SAVE_SCROLL_POSITION", key: e, scrollTop: t });
        },
        oZ: function (e) {
            (0, m.Z6)("showCallViewOnJoin") && c.A.getChannel(e)?.isGuildVocal() === !0 && a.A.updateChatOpen(e, !1);
        },
        ug: L,
    },
);
