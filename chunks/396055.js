var n = a(73153),
    s = a(661191);
function i(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { context: "", channelId: null },
        a = arguments.length > 2 ? arguments[2] : void 0,
        i = s.default.fromTimestamp(Date.now());
    return (
        n.h.dispatch({ type: "CAP_PROJECT_CREATE", id: i, name: e.trim().slice(0, 100), defaults: t, threadId: a }), i
    );
}
a.d(
    t,
    {},
    {
        $A: function (e) {
            n.h.dispatch({ type: "CAP_LIST_DENSITY_SET", density: e });
        },
        AH: i,
        AJ: function (e, t) {
            null != e && n.h.dispatch({ type: "CAP_PROJECT_DEFAULTS_SET", projectId: e, defaults: t });
        },
        BA: function (e) {
            n.h.dispatch({ type: "CAP_STACK_MEMBERS_OBSERVE", stacks: e });
        },
        E4: function (e, t) {
            n.h.dispatch({ type: "CAP_DERIVED_MESSAGES_OBSERVE", threadId: e, messages: t });
        },
        Hm: function (e) {
            n.h.dispatch({ type: "CAP_LAST_USED_CHANNEL_SET", channelId: e });
        },
        Hw: function (e) {
            n.h.dispatch({ type: "CAP_CHANNEL_ADD", channel: e });
        },
        IF: function (e) {
            n.h.dispatch({ type: "CAP_LAST_PLACE_SET", lastPlace: e });
        },
        IJ: function (e) {
            n.h.dispatch({ type: "CAP_THREAD_IMPORT", thread: e });
        },
        Iy: function (e) {
            n.h.dispatch({ type: "CAP_PROJECTS_SECTION_COLLAPSE", collapsed: e });
        },
        J3: function (e, t) {
            n.h.dispatch({ type: "CAP_CLIENT_REQUEST_SET", id: e, request: t });
        },
        J9: function (e) {
            n.h.dispatch({ type: "CAP_THREAD_REMOVE", threadId: e });
        },
        Jd: function (e) {
            n.h.dispatch({ type: "CAP_PROJECT_STYLE_SET", projectStyle: e });
        },
        LW: function (e, t, a) {
            n.h.dispatch({ type: "CAP_PULL_REQUEST_TRACK", threadId: e, pullRequest: t, tracked: a });
        },
        Lq: function (e) {
            n.h.dispatch({ type: "CAP_SUBCONVERSATIONS_OBSERVE", relationships: e });
        },
        MR: function (e, t, a) {
            n.h.dispatch({ type: "CAP_STACK_NAME_SET", stackId: e, name: t, memberKeys: a });
        },
        Ot: function (e, t, a, s) {
            n.h.dispatch({ type: "CAP_STACK_NAME_PROPOSE", stackId: e, name: t, requestId: a, proposedAt: s });
        },
        QL: function (e) {
            n.h.dispatch({ type: "CAP_CHANNEL_SEND_MODE_CLEAR", channelId: e });
        },
        Rt: function (e) {
            e.length > 0 && n.h.dispatch({ type: "CAP_THREADS_REMEMBER", threads: e });
        },
        SV: function (e, t, a) {
            n.h.dispatch({ type: "CAP_DETAILS_LINK_DISMISS", threadId: e, url: t, dismissed: a });
        },
        Sh: function (e) {
            n.h.dispatch({ type: "CAP_HISTORY_FILTERS_SET", filters: e });
        },
        Tn: function (e) {
            n.h.dispatch({ type: "CAP_HOME_DRAFT_SET", draft: e });
        },
        Ug: function (e) {
            n.h.dispatch({ type: "CAP_BOARD_PROJECT_FILTER_SET", projectIds: e });
        },
        V7: function (e) {
            n.h.dispatch({ type: "CAP_CONFIG_SET", config: e });
        },
        VI: function (e) {
            n.h.dispatch({ type: "CAP_CODE_REFERENCE_SORT_SET", sort: e });
        },
        VT: function (e, t) {
            n.h.dispatch({ type: "CAP_HISTORY_SECTION_COLLAPSE", section: e, collapsed: t });
        },
        Vw: function (e, t) {
            n.h.dispatch({ type: "CAP_THREAD_DETAILS_OBSERVE", threadId: e, observation: t });
        },
        XD: function (e, t) {
            n.h.dispatch({ type: "CAP_PROJECT_REORDER", projectId: e, beforeProjectId: t });
        },
        YP: function (e, t, a) {
            return i(t, a, e);
        },
        YR: function (e, t, a) {
            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
            n.h.dispatch({
                type: "CAP_THREAD_MOVE",
                threadId: e,
                projectId: t,
                beforeThreadId: a,
                currentThreadOrder: s,
            });
        },
        YS: function (e) {
            n.h.dispatch({ type: "CAP_DETAILS_HISTORY_SETTINGS", settings: e });
        },
        Z8: function (e, t) {
            n.h.dispatch({ type: "CAP_PROJECT_MUTE", projectId: e, mutedUntil: t });
        },
        aQ: function (e, t) {
            n.h.dispatch({ type: "CAP_SEND_MODE_SET", mode: e, channelId: t });
        },
        c4: function (e, t) {
            n.h.dispatch({ type: "CAP_THREAD_PROJECT_SET", threadId: e, projectId: t });
        },
        cO: function (e, t, a) {
            n.h.dispatch({ type: "CAP_DETAILS_EARLIER_SET", threadId: e, link: t, earlier: a });
        },
        ci: function (e, t, a) {
            n.h.dispatch({ type: "CAP_DETAILS_EARLIER_EXPAND", threadId: e, section: t, expanded: a });
        },
        gS: function (e) {
            n.h.dispatch({ type: "CAP_AUTO_JUMP_SET", enabled: e });
        },
        k_: function (e, t, a) {
            n.h.dispatch({ type: "CAP_STACK_PLACEMENT_SET", stackId: e, placement: t, mergeState: a });
        },
        ll: function (e, t) {
            n.h.dispatch({ type: "CAP_AUTOMATIONS_SET", enabled: e, nameStacks: t });
        },
        nA: function (e, t) {
            n.h.dispatch({ type: "CAP_PROJECT_COLLAPSE", projectId: e, collapsed: t });
        },
        oh: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            n.h.dispatch({ type: "CAP_PROJECT_ARCHIVE", projectId: e, archived: t });
        },
        pb: function (e, t) {
            n.h.dispatch({ type: "CAP_DERIVED_MESSAGES_DELETE", threadId: e, messageIds: t });
        },
        pc: function (e, t, a) {
            n.h.dispatch({ type: "CAP_PROJECT_UPDATE", projectId: e, name: t.trim().slice(0, 100), defaults: a });
        },
        qD: function (e) {
            n.h.dispatch({ type: "CAP_CHANNEL_REMOVE", channelId: e });
        },
        rA: function (e) {
            n.h.dispatch({ type: "CAP_DETAILS_HISTORY_PREFERENCES", preferences: e });
        },
        tu: function (e, t, a) {
            n.h.dispatch({ type: "CAP_DETAILS_SECTION_EXPAND", threadId: e, section: t, expanded: a });
        },
        u0: function (e, t) {
            n.h.dispatch({ type: "CAP_SUBCONVERSATIONS_COLLAPSE", threadId: e, collapsed: t });
        },
        uD: function (e) {
            n.h.dispatch({ type: "CAP_THREAD_DETAILS_TOUCH", threadId: e });
        },
        x3: function (e) {
            n.h.dispatch({ type: "CAP_PROJECT_DELETE", projectId: e });
        },
        zW: function (e) {
            n.h.dispatch({ type: "CAP_PIN_SET", pinned: e });
        },
    },
);
