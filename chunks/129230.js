(n.d(t, {
    lG: () => O,
    Ig: () => m,
    addExtraAnalyticsDecorator: () => C,
    Qe: () => D,
    default: () => w,
    kk: () => b,
    gL: () => U,
    Jt: () => P,
    OY: () => S,
    M$: () => M,
}),
    n(321073));
var i = n(582128),
    r = n(115560),
    a = n(613412),
    s = n(613345),
    l = n(306173),
    o = n(73153),
    d = n(686757),
    u = n(53943);
let c = [
    "notification_clicked",
    "experiment_user_triggered",
    "experiment_dm_triggered",
    "experiment_guild_triggered",
    "device_event",
    "react_soft_exception",
    "network_capabilities_changed",
    "foreground_service",
    "app_lifecycle",
    "ui_lifecycle",
    "touch_event",
    "http_request",
    "websocket_message_received",
];
var _ = n(111162),
    E = n(321034),
    f = n(856383),
    A = n(652215),
    h = n(53298),
    I = n(705751),
    p = n(146587);
let m = i.createContext({ location: {} }),
    g = {},
    T = performance.now(),
    S = (0, l.isLibdiscoreInitialized)() ? (0, l.xy)((0, s.V)()) : null;
a.extendSuperProperties({ launch_signature: S });
let N = [];
function C(e) {
    N.push(e);
}
let O = {
        [A.HAw.APP_OPENED]: { throttlePeriod: 3e5, throttleKeys: () => [] },
        [A.HAw.APP_BACKGROUND]: { throttlePeriod: 12e4, throttleKeys: () => [] },
        [A.HAw.ACK_MESSAGES]: (e) =>
            e.location_object_type === A.btD.ACK_MANUAL
                ? void 0
                : { throttlePeriod: 9e5, throttleKeys: (e) => [e.guild_id, e.channel_id, e.location_section] },
        [A.HAw.GUILD_VIEWED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.guild_id, e.is_pending] },
        [A.HAw.FRIENDS_LIST_VIEWED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.tab_opened] },
        [A.HAw.NOW_PLAYING_CARD_HOVERED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.tab_opened] },
        [A.HAw.START_SPEAKING]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.server] },
        [A.HAw.START_LISTENING]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.server] },
        [A.HAw.ACTIVITY_UPDATED]: { throttlePeriod: 6e4, throttleKeys: (e) => [e.application_id], deduplicate: !0 },
        [A.HAw.CHANNEL_OPENED]: {
            throttlePeriod: 9e5,
            throttleKeys: (e) =>
                null != e.channel_static_route
                    ? [e.guild_id, e.channel_static_route, e.channel_view]
                    : [e.channel_id, e.channel_view],
        },
        [A.HAw.TEXT_IN_VOICE_OPENED]: { throttlePeriod: 864e5, throttleKeys: (e) => [e.channel_id] },
        [A.HAw.NOTIFICATION_VIEWED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.notif_type] },
        [A.HAw.MEMBER_LIST_VIEWED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.channel_id] },
        [A.HAw.DM_LIST_VIEWED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.channel_id] },
        [A.HAw.NAV_DRAWER_OPENED]: { throttlePeriod: 9e5, throttleKeys: () => [] },
        [A.HAw.KEYBOARD_SHORTCUT_USED]: {
            throttlePeriod: 12e4,
            throttleKeys: (e) => [e.shortcut_name, e.location_object, ...(e.source_class_list ?? [])],
        },
        [A.HAw.QUICKSWITCHER_OPENED]: { throttlePeriod: 1e4, throttleKeys: () => [] },
        [A.HAw.CHAT_INPUT_COMPONENT_VIEWED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.type] },
        [A.HAw.ROLE_PAGE_VIEWED]: { throttlePeriod: 12e4, throttleKeys: (e) => [e.role_id, e.tab_opened] },
        [A.HAw.VIDEO_INPUT_INITIALIZED]: { throttlePeriod: 3e5, throttleKeys: () => [] },
        [A.HAw.AUDIO_INPUT_INITIALIZED]: { throttlePeriod: 3e5, throttleKeys: () => [] },
        [A.HAw.HUB_ONBOARDING_CAROUSEL_SCROLLED]: { throttlePeriod: 9e5, throttleKeys: () => [] },
        [A.HAw.HUB_STUDENT_PROMPT_CLICKED]: { throttlePeriod: 9e5, throttleKeys: () => [] },
        [A.HAw.RPC_SERVER_ERROR_CAUGHT]: { throttlePeriod: 864e5, throttleKeys: () => [] },
        [A.HAw.RPC_COMMAND_SENT]: {
            throttlePeriod: 864e5,
            throttleKeys: (e) => [e.application_id, e.command],
            throttlePercent: 0.001,
        },
        [A.HAw.RPC_SUBSCRIPTION_REQUESTED]: {
            throttlePeriod: 864e5,
            throttleKeys: (e) => [e.application_id, e.event],
            throttlePercent: 0.001,
        },
        [A.HAw.ACTIVITY_HANDSHAKE]: { throttlePeriod: 864e5, throttleKeys: (e) => [e.application_id] },
        [A.HAw.CHANNEL_BANNER_VIEWED]: { throttlePeriod: 864e5, throttleKeys: (e) => [e.banner_type, e.channel_id] },
        [a.ImpressionNames.GUILD_HANGOUT_WINDOW]: {
            throttlePeriod: 864e5,
            throttleKeys: (e) => [e.channel_id, e.banner_hash],
        },
        [a.ImpressionNames.GUILD_HANGOUT_WINDOW_ENTRY_POINT]: {
            throttlePeriod: 864e5,
            throttleKeys: (e) => [e.channel_id, e.media_session_id],
        },
        [A.HAw.PREMIUM_UPSELL_VIEWED]: { throttlePeriod: 6e4, throttleKeys: (e) => [e.type] },
        [A.HAw.FORUM_CHANNEL_SEARCHED]: { throttlePeriod: 6e4, throttleKeys: (e) => [e.guild_id, e.channel_id] },
        [A.HAw.FORUM_CHANNEL_SCROLLED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.guild_id, e.channel_id] },
        [A.HAw.VOICE_CHANNEL_GAME_ACTIVITY_INDICATOR_VIEWED]: { throttlePeriod: 6e4, throttleKeys: (e) => [e.user_id] },
        [A.HAw.MEDIA_VIEWER_SESSION_COMPLETED]: { throttlePeriod: 6e4, throttleKeys: () => [] },
        [A.HAw.SUMMARIES_UNREAD_BAR_VIEWED]: { throttlePeriod: 3e5, throttleKeys: (e) => [e.channel_id] },
        [A.HAw.ACTIVITY_CARDS_VIEWED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.context, e.guild_id] },
        [A.HAw.GUILD_TOOLTIP_SHOWN]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.guild_id] },
        [A.HAw.ACK_COMMUNITY_MESSAGES]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.channel_id] },
        [A.HAw.REDESIGN_NAV_BAR_CLICKED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.tab] },
        [A.HAw.NAV_BUTTON_CLICKED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.button, e.gesture] },
        [A.HAw.CHANNEL_LIST_END_REACHED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.guild_id] },
        [A.HAw.EXPLICIT_MEDIA_REDACTABLE_MESSAGES_LOADED]: {
            throttlePeriod: 6e4,
            throttleKeys: (e) => [e.guild_id, e.channel_id],
        },
        [A.HAw.LIVE_ACTIVITY_SETTINGS_UPDATED]: { throttlePeriod: 36e5, throttleKeys: () => [] },
        [A.HAw.MEDIA_INPUT_VOLUME_CHANGED]: { throttlePeriod: 3e5, throttleKeys: (e) => [e.location_stack] },
        [A.HAw.MEDIA_OUTPUT_VOLUME_CHANGED]: { throttlePeriod: 3e5, throttleKeys: (e) => [e.location_stack] },
        [A.HAw.APP_DMS_QUICK_LAUNCHER_IMPRESSION]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.channel_id] },
        [A.HAw.USER_VOICE_ACTIVITY_VIEWED]: {
            throttlePeriod: 3e5,
            throttleKeys: (e) => [e.activity_user_id, e.surface],
            deduplicate: !0,
        },
        [A.HAw.PARTY_VOICE_ACTIVITY_VIEWED]: {
            throttlePeriod: 3e5,
            throttleKeys: (e) => [e.voice_channel_id],
            deduplicate: !0,
        },
        [A.HAw.MEMBER_LIST_SWIPE_PEEK]: { throttlePeriod: 1e3, throttleKeys: (e) => [e.channel_id] },
        [A.HAw.REDACTABLE_MESSAGE_LOADED]: { throttlePeriod: 9e5, throttleKeys: (e) => [e.channel_id, e.message_id] },
        [A.HAw.OPEN_MODAL]: (e) =>
            e.type === A.JJy.MEDIA_VIEWER ? { throttlePeriod: 6e4, throttleKeys: (e) => [e.type] } : void 0,
        [A.HAw.MODERATOR_QUEUE_ACTION]: { throttlePeriod: 1e4, throttleKeys: (e) => [e.guild_id] },
        [A.HAw.NOTIFICATION_PERMISSION_STATUS]: {
            throttlePeriod: 432e5,
            throttleKeys: (e) => [
                e.os_enabled,
                e.notification_authorization_status,
                e.foreground_app_enabled,
                e.background_app_enabled,
            ],
        },
        [A.HAw.SEARCH_BAR_VIEWED]: { throttlePeriod: 36e5, throttleKeys: (e) => [e.search_type] },
        [A.HAw.AD_IDENTIFIER_FETCHED]: { throttlePeriod: 864e5, throttleKeys: () => [] },
        [A.HAw.ACTIVITY_PANEL_SDK_LINK_VIEWED]: { throttlePeriod: 864e5, throttleKeys: (e) => [e.application_id] },
        [A.HAw.LIBDISCORE_SLOW_TIMERS]: { throttlePeriod: 36e5, throttleKeys: () => [] },
        [A.HAw.VIDEO_STREAM_ZOOM_CHANGED]: { throttlePeriod: 1e3, throttleKeys: () => [] },
        [A.HAw.CACHE_STATS_RECORDED]: { throttlePeriod: 9e5, throttleKeys: () => [] },
        [A.HAw.TYPING_INDICATOR_STYLE_SEEN]: { throttlePeriod: 864e5, throttleKeys: () => [] },
    },
    R = () => h.O.NONE;
function y(e) {
    c.includes(e) || f.A.addBreadcrumb({ category: "analytics", message: e });
}
let L = (0, a.trackMaker)({ addBreadcrumb: y, analyticEventConfigs: O, dispatcher: o.h, TRACK_ACTION_NAME: "TRACK" });
function b(e) {
    let t = e ?? {};
    if (null != t.location) {
        let { location: e, ...n } = t;
        t = {
            ...n,
            ...("string" == typeof e
                ? { location: e }
                : {
                      location: e.page,
                      location_page: e.page,
                      location_section: e.section,
                      location_object: e.object,
                      location_object_type: e.objectType,
                  }),
        };
    }
    if (null != t.source) {
        let { source: e, ...n } = t;
        t = {
            ...n,
            ...("string" == typeof e
                ? { source: e }
                : {
                      source_page: e.page,
                      source_section: e.section,
                      source_object: e.object,
                      source_object_type: e.objectType,
                      source_promotion_id: e.promotionId,
                  }),
        };
    }
    ((t.client_performance_cpu = E.A.getCurrentCPUUsagePercent()),
        (t.client_performance_memory = E.A.getCurrentMemoryUsageKB()),
        (t.cpu_core_count = E.A.getCPUCoreCount()),
        (t.accessibility_features = R()),
        (t.rendered_locale = p.intl.currentLocale),
        (t.uptime_app = Math.floor((performance.now() - T) / 1e3)));
    let n = E.A.getProcessUptime();
    null != n && (t.uptime_process_renderer = Math.floor(n));
    let { utmSource: i, utmMedium: r, utmCampaign: a, utmContent: s } = g;
    return (
        (t.utm_source = t.utm_source ?? i),
        (t.utm_medium = t.utm_medium ?? r),
        (t.utm_campaign = t.utm_campaign ?? a),
        (t.utm_content = t.utm_content ?? s),
        (t.launch_signature = S),
        N.forEach((e) => e(t)),
        t
    );
}
function D(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    (_.default.isLoggingAnalyticsEvents && console.info("AnalyticsUtils.track(...):", e, t),
        n ? u.z8("Analytics", e, t) : u.z8("Analytics", e));
}
let v = (0, a.trackMaker)({ addBreadcrumb: y, analyticEventConfigs: O, dispatcher: o.h, TRACK_ACTION_NAME: "TRACK" });
function P(e) {
    return e === I.S7.GAME || e === I.S7.DEPRECATED_GAME;
}
function M(e, t) {
    let n = b({ location: (0, d.g$)(), ...t });
    ((0, d.eE)(e, { type: "action", ...t }), D(e, n), v(e, n));
}
function U() {
    return (0, r.A)();
}
let w = {
    ...a,
    getCampaignParams: a.getCampaignParams,
    setSystemAccessibilityFeatures: function (e) {
        R = e;
    },
    expandEventProperties: b,
    track: function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            i = String(e);
        if (null != n.throttlePercent && Math.random() > n.throttlePercent) return Promise.resolve();
        let r = b(t);
        return (D(i, r, n.logEventProperties), L(e, r, { flush: n.flush, fingerprint: n.fingerprint }));
    },
};
