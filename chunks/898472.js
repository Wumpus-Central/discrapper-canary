(n.r(t),
    n.d(t, {
        ACTION_FILTER_ITEMS: () => z,
        checkChangesToRender: () => K,
        findChangeByKey: () => J,
        getChangeStrings: () => w,
        getChangeTitle: () => en,
        getSimpleAuditLogChangeDetails: () => ee,
        getSimpleAuditLogTitleContextFromChange: () => $,
        getSimpleAuditLogTitleFromChange: () => q,
        getStringForAddedChannelFlag: () => el,
        getStringForPermission: () => ea,
        getStringForRemovedChannelFlag: () => er,
        shouldNotRenderChangeDetail: () => Y,
        transformAppliedForumTagChange: () => eo,
        transformAvailableForumTagChange: () => ec,
        transformLogs: () => ei,
    }),
    n(321073));
var l,
    r = n(824120),
    a = n.n(r),
    s = n(536637),
    i = n.n(s),
    E =
        (((l = {}).MESSAGE = "message"),
        (l.FORUM_POST = "forum_post"),
        (l.MESSAGE_BUNDLE = "message_bundle"),
        (l.CONVERSATION = "conversation"),
        l),
    u = n(821418),
    o = n(136722),
    c = n(317097),
    _ = n(665260),
    d = n(499979),
    A = n(155718),
    g = n(47167),
    I = n(143133),
    T = n(626584),
    N = n(121681),
    G = n(627794),
    O = n(591552),
    S = n(701785),
    m = n(446600),
    D = n(898578),
    R = n(411153),
    h = n(734057),
    L = n(317525),
    C = n(994500),
    M = n(287809),
    U = n(5377),
    f = n(735547),
    x = n(661191),
    p = n(427262),
    k = n(523599),
    F = n(652215),
    P = n(746080),
    b = n(890634),
    j = n(539916),
    y = n(988794),
    v = n(146587),
    X = n(664490);
let B = new T.A("AuditLogUtils"),
    V = [d.pJ.DAYS, d.pJ.HOURS, d.pJ.MINUTES, d.pJ.SECONDS];
function H() {
    return { [F.gGk.REASON]: () => v.t["2IW3C5"] };
}
function w(e) {
    switch (e.targetType) {
        case F.GaG.GUILD:
            return {
                [F.gGk.NAME]: () => v.t.CkDiNH,
                [F.gGk.DESCRIPTION]: eI(v.t.RP3Ey3, v.t.QAVj1Y),
                [F.gGk.ICON_HASH]: () => v.t.iLZ8Q9,
                [F.gGk.SPLASH_HASH]: () => v.t["4VV6dn"],
                [F.gGk.DISCOVERY_SPLASH_HASH]: () => v.t["2pds6p"],
                [F.gGk.BANNER_HASH]: eI(v.t.Cxq4zO, v.t["H7eE/9"]),
                [F.gGk.OWNER_ID]: () => v.t["8ltsLT"],
                [F.gGk.REGION]: () => v.t.X9r5Kf,
                [F.gGk.PREFERRED_LOCALE]: () => v.t.UnXuDS,
                [F.gGk.AFK_CHANNEL_ID]: eI(v.t.ClBuA4, v.t["ms+xtL"]),
                [F.gGk.AFK_TIMEOUT]: () => v.t.q21fHa,
                [F.gGk.SYSTEM_CHANNEL_ID]: eI(v.t.H1VXaa, v.t.XhtmxJ),
                [F.gGk.RULES_CHANNEL_ID]: eI(v.t.OI6MG2, v.t.lik3tI),
                [F.gGk.PUBLIC_UPDATES_CHANNEL_ID]: eI(v.t.YxBKrY, v.t.Ehsnij),
                [F.gGk.MFA_LEVEL]: eG({ [F.EkJ.NONE]: v.t.voaCCQ, [F.EkJ.ELEVATED]: v.t.pRNVwz }),
                [F.gGk.WIDGET_ENABLED]: eN(v.t.ADIty8, v.t.nf58VY),
                [F.gGk.WIDGET_CHANNEL_ID]: eI(v.t["6SBsDc"], v.t.deQ5wO),
                [F.gGk.VERIFICATION_LEVEL]: eG({
                    [F.PvD.NONE]: v.t.W27rsc,
                    [F.PvD.LOW]: v.t["V8P+Pw"],
                    [F.PvD.MEDIUM]: v.t.ERQFau,
                    [F.PvD.HIGH]: v.t["83fN0j"],
                    [F.PvD.VERY_HIGH]: v.t.PnkQJE,
                }),
                [F.gGk.DEFAULT_MESSAGE_NOTIFICATIONS]: eG({
                    [F.orn.ALL_MESSAGES]: v.t.LDi76A,
                    [F.orn.ONLY_MENTIONS]: v.t["6K83ba"],
                }),
                [F.gGk.VANITY_URL_CODE]: eI(v.t.Zplsov, v.t.u6cArh),
                [F.gGk.EXPLICIT_CONTENT_FILTER]: eG({
                    [F.gh6.DISABLED]: v.t.fmOeL3,
                    [F.gh6.MEMBERS_WITHOUT_ROLES]: v.t["4FghYw"],
                    [F.gh6.ALL_MEMBERS]: v.t.olyrSm,
                }),
                [F.gGk.PREMIUM_PROGRESS_BAR_ENABLED]: eN(v.t.rBT0sn, v.t["gc+te5"]),
                [F.gGk.AUTO_MODERATION_TRIGGERED_RULE_NAME]: () => v.t.YbouFH,
                [F.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATIONS]: () => v.t.g3DMjB,
                [F.gGk.SYSTEM_CHANNEL_FLAG_PREMIUM_SUBSCRIPTIONS]: () => v.t["+fQAel"],
                [F.gGk.SYSTEM_CHANNEL_FLAG_REMINDER_NOTIFICATIONS]: () => v.t.E1fc4v,
                [F.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATION_REPLIES]: () => v.t.XbwtSA,
                ...H(),
            };
        case F.GaG.CHANNEL:
        case F.GaG.CHANNEL_OVERWRITE:
            return {
                [F.gGk.NAME]: eg(v.t.f8Rh0U, v.t.ebD4Qp),
                [F.gGk.POSITION]: eg(v.t.isS8te, v.t.t5uBis),
                [F.gGk.PARENT_ID]: eT(v.t.UzQe83, v.t["XbS++5"], v.t.JmRY4R),
                [F.gGk.TOPIC]: eT(v.t.esQcxn, v.t["m+veAn"], v.t["ws/1FA"]),
                [F.gGk.BITRATE]: eg(v.t.fw81ak, v.t.MFNlgZ),
                [F.gGk.RTC_REGION_OVERRIDE]: eT(v.t["6kajxx"], v.t.eGOlmU, v.t["0JMZdz"]),
                [F.gGk.USER_LIMIT]: eg(v.t.wk5t7p, v.t.XgjCEh),
                [F.gGk.RATE_LIMIT_PER_USER]: eg(v.t["7lirhF"], v.t.j4CCJR),
                [F.gGk.APPLICATION_ID]: eg(v.t.fnhin8, v.t.mcNs5B),
                [F.gGk.PERMISSIONS_RESET]: () => v.t["+vSBFY"],
                [F.gGk.PERMISSIONS_GRANTED]: () => v.t.EKLJv8,
                [F.gGk.PERMISSIONS_DENIED]: () => v.t.U3rO5X,
                [F.gGk.REASON]: () => v.t["2IW3C5"],
                [F.gGk.NSFW]: eN(v.t.H8Ri2Y, v.t.WW6cJw),
                [F.gGk.TYPE]: eg(v.t.Vn5zn2, v.t.aq4uWI),
                [F.gGk.VIDEO_QUALITY_MODE]: eg(v.t.e68fAU, v.t.djbES0),
                [F.gGk.DEFAULT_AUTO_ARCHIVE_DURATION]: eg(v.t.nYz2mg, v.t.oczvRI),
                [F.gGk.DEFAULT_THREAD_RATE_LIMIT_PER_USER]: eT(v.t.tOJ8h7, v.t.WaSgzk, v.t["lj+A4u"]),
                [F.gGk.FLAGS]: () => v.t.ImCQko,
                [F.gGk.AVAILABLE_TAG_ADD]: () => v.t.H86QQU,
                [F.gGk.AVAILABLE_TAG_EDIT]: () => v.t.YtUzls,
                [F.gGk.AVAILABLE_TAG_DELETE]: () => v.t["8QOseg"],
                [F.gGk.LINKED_LOBBY]: eI(v.t["+/3TkD"], v.t["5kDYS3"]),
            };
        case F.GaG.USER:
            return {
                [F.gGk.NICK]: eT(v.t.qXDsHv, v.t["m+qury"], v.t.DvLvjF),
                [F.gGk.DEAF]: eN(v.t.mArLlW, v.t.ddvVYG),
                [F.gGk.MUTE]: eN(v.t["bxs/lS"], v.t.FjecQM),
                [F.gGk.ROLES_REMOVE]: () => v.t["+2SDWV"],
                [F.gGk.ROLES_ADD]: () => v.t["B3/3IJ"],
                [F.gGk.PRUNE_DELETE_DAYS]: () => v.t["+Cvc+D"],
                [F.gGk.COMMUNICATION_DISABLED_UNTIL]: eT(v.t.LXTQr5, v.t.LXTQr5, v.t.ULSdnE),
                [F.gGk.BYPASSES_VERIFICATION]: eN(v.t.NBPBui, v.t.zATost),
                [F.gGk.AUTO_MODERATION_TRIGGERED_RULE_NAME]: () => v.t.YbouFH,
                ...H(),
            };
        case F.GaG.ROLE:
            return {
                [F.gGk.NAME]: eg(v.t.QBmlaD, v.t["Lfs4r+"]),
                [F.gGk.DESCRIPTION]: eg(v.t.XeYKWJ, v.t.PSfeIj),
                [F.gGk.PERMISSIONS_GRANTED]: () => v.t["9i/DvE"],
                [F.gGk.PERMISSIONS_DENIED]: () => v.t.pa1ZVh,
                [F.gGk.COLOR]: eO({ "#000000": v.t.TK6E1H }, v.t["2FQFiw"]),
                [F.gGk.COLORS]: (e) => (null == e.newValue.secondary_color ? v.t.U44ttm : v.t["WnSwL/"]),
                [F.gGk.HOIST]: eN(v.t.gWfe24, v.t["+tb8kN"]),
                [F.gGk.MENTIONABLE]: eN(v.t.LL8VFF, v.t.Z7xzmC),
                [F.gGk.ICON_HASH]: () => v.t["iEE79/"],
                [F.gGk.UNICODE_EMOJI]: () => v.t.KiLMM0,
                ...H(),
            };
        case F.GaG.ONBOARDING_PROMPT:
            return {
                ...H(),
                [F.gGk.TITLE]: eg(v.t["sNpuy/"], v.t["3Ukc/g"]),
                [F.gGk.DESCRIPTION]: eg(v.t.PP1q0x, v.t.z7pYLg),
                [F.gGk.OPTIONS]: () => v.t["3G5C9+"],
                [F.gGk.SINGLE_SELECT]: eN(v.t.v4WnR3, v.t["6Qg3uC"]),
                [F.gGk.REQUIRED]: eN(v.t["0MPAM6"], v.t.pwsXir),
            };
        case F.GaG.GUILD_ONBOARDING:
            return {
                ...H(),
                [F.gGk.DEFAULT_CHANNEL_IDS]: () => v.t["8M+D2s"],
                [F.gGk.ENABLE_DEFAULT_CHANNELS]: eN(v.t["EYd/ls"], v.t["36OZeQ"]),
                [F.gGk.ENABLE_ONBOARDING_PROMPTS]: eN(v.t.V3u8PV, v.t["r66lc/"]),
                [F.gGk.ENABLED]: eN(v.t.SODVIs, v.t.u8HY5U),
                [F.gGk.MODE]: eG({ [j.SD.ONBOARDING_ADVANCED]: v.t.JbzVsh, [j.SD.ONBOARDING_DEFAULT]: v.t.aCgU0S }),
            };
        case F.GaG.HOME_SETTINGS:
            return {
                ...H(),
                [F.gGk.WELCOME_MESSAGE]: () => v.t.dKQ1xd,
                [F.gGk.NEW_MEMBER_ACTIONS]: () => v.t.jDUIno,
                [F.gGk.RESOURCE_CHANNELS]: () => v.t.SIX0mr,
            };
        case F.GaG.INVITE:
            return {
                [F.gGk.CODE]: () => v.t.rrRHgb,
                [F.gGk.CHANNEL_ID]: () => v.t.Q1vd5q,
                [F.gGk.MAX_USES]: eO({ 0: v.t.Yx8LNm }, v.t["3ygnwU"]),
                [F.gGk.MAX_AGE]: eO({ [v.intl.string(v.t.PqEzn8)]: v.t.uWrLvw }, v.t["Q+5kcO"]),
                [F.gGk.TEMPORARY]: eN(v.t.MWp6H7, v.t.omiqTH),
                [F.gGk.FLAGS]: eG({ [u.Q.IS_GUEST_INVITE]: v.t.XYZMbL }),
                [F.gGk.ROLE_IDS]: () => v.t.gb1Owj,
                ...H(),
            };
        case F.GaG.WEBHOOK:
            return {
                [F.gGk.CHANNEL_ID]: eg(v.t.jhPprR, v.t.ar4qYO),
                [F.gGk.NAME]: eg(v.t.ZVGrzU, v.t.tywdZR),
                [F.gGk.AVATAR_HASH]: () => v.t.KB52Uj,
                [F.gGk.REASON]: () => v.t["2IW3C5"],
            };
        case F.GaG.EMOJI:
            return { [F.gGk.NAME]: eg(v.t.ahU1o5, v.t["wxs+vZ"]), ...H() };
        case F.GaG.STICKER:
            return {
                [F.gGk.NAME]: eg(v.t.cdl0Yo, v.t.o3W2ly),
                [F.gGk.TAGS]: eg(v.t["zwL+S2"], v.t["VYfKA+"]),
                [F.gGk.DESCRIPTION]: eg(v.t.XeYKWJ, v.t.PSfeIj),
                ...H(),
            };
        case F.GaG.INTEGRATION:
            return {
                [F.gGk.ENABLE_EMOTICONS]: eN(v.t.FI0m5x, v.t.olpKC6),
                [F.gGk.EXPIRE_BEHAVIOR]: eG({ 0: v.t["1Bb1+u"], 1: v.t.vjlW6m }),
                [F.gGk.EXPIRE_GRACE_PERIOD]: () => v.t.iovXMa,
                ...H(),
            };
        case F.GaG.STAGE_INSTANCE:
            return {
                [F.gGk.TOPIC]: eg(v.t["m+veAn"], v.t.esQcxn),
                [F.gGk.PRIVACY_LEVEL]: eG({ [y.dD.GUILD_ONLY]: v.t["EC+CDt"], [y.dD.PUBLIC]: v.t["pK/WG0"] }),
                ...H(),
            };
        case F.GaG.GUILD_SCHEDULED_EVENT:
            return {
                [F.gGk.NAME]: () => v.t["21EXHW"],
                [F.gGk.DESCRIPTION]: () => v.t.Vm1ofw,
                [F.gGk.PRIVACY_LEVEL]: eG({ [y.dD.GUILD_ONLY]: v.t["EC+CDt"], [y.dD.PUBLIC]: v.t["pK/WG0"] }),
                [F.gGk.STATUS]: eG({
                    [y.XG.SCHEDULED]: v.t.hXKDgq,
                    [y.XG.ACTIVE]: v.t.lRX1nz,
                    [y.XG.COMPLETED]: v.t["/eFIhq"],
                    [y.XG.CANCELED]: v.t.NWIYhj,
                }),
                [F.gGk.ENTITY_TYPE]: eG({
                    [y.Ps.NONE]: v.t["6sO3Ss"],
                    [y.Ps.STAGE_INSTANCE]: v.t["Wo+s1y"],
                    [y.Ps.VOICE]: v.t.XCVaIL,
                    [y.Ps.EXTERNAL]: v.t.IvhAj2,
                }),
                [F.gGk.CHANNEL_ID]: eI(v.t.yJBIcX, v.t["+PqSsi"]),
                [F.gGk.LOCATION]: eI(v.t.GaMBHy, v.t.PsICk0),
                [F.gGk.IMAGE_HASH]: eI(v.t.S3vcRK, v.t.KQu47I),
                ...H(),
            };
        case F.GaG.GUILD_SCHEDULED_EVENT_EXCEPTION:
            return {
                [F.gGk.SCHEDULED_START_TIME]: eI(v.t.zMIYVg, v.t.fzF8Gd),
                [F.gGk.SCHEDULED_END_TIME]: eI(v.t.vONSQA, v.t.IlIti3),
                [F.gGk.IS_CANCELED]: (e) => {
                    if (null != e.oldValue || !0 === e.newValue) {
                        if (!e.oldValue && e.newValue) return v.t["7RkicW"];
                        else if (e.oldValue && !e.newValue) return v.t.dRNTWW;
                    }
                },
                ...H(),
            };
        case F.GaG.THREAD:
            return {
                [F.gGk.PARENT_ID]: eI(v.t.NeUd53, v.t["p/Rd4u"]),
                [F.gGk.NAME]: eg(v.t.tUKRzX, v.t.kPCHON),
                [F.gGk.ARCHIVED]: eN(v.t.jDi9FK, v.t.F6dvbT),
                [F.gGk.LOCKED]: eN(v.t.JSy1QW, v.t.C7Jgo8),
                [F.gGk.INVITABLE]: eN(v.t.dxNUs9, v.t.biJvYG),
                [F.gGk.AUTO_ARCHIVE_DURATION]: eg(v.t.LuaG3y, v.t["18d9qr"]),
                [F.gGk.RATE_LIMIT_PER_USER]: eg(v.t["7lirhF"], v.t.j4CCJR),
                [F.gGk.FLAGS]: () => v.t.sSAQtj,
                [F.gGk.AVAILABLE_TAG_ADD]: () => v.t.H86QQU,
                [F.gGk.AVAILABLE_TAG_DELETE]: () => v.t["8QOseg"],
                ...H(),
            };
        case F.GaG.APPLICATION_COMMAND:
            var t;
            let n;
            return (
                (t = e.changes),
                (n = { ...H() }),
                t?.forEach((e) => {
                    e.newValue
                        ? e.newValue.permission
                            ? (n[e.key] = () => v.t["JH+89C"])
                            : (n[e.key] = () => v.t.HUrFDu)
                        : (n[e.key] = () => v.t.vynxnV);
                }),
                n
            );
        case F.GaG.AUTO_MODERATION_RULE:
            return {
                [F.gGk.NAME]: () => v.t.XwxAJT,
                [F.gGk.AUTO_MODERATION_TRIGGER_TYPE]: () => v.t.fx0pyl,
                [F.gGk.AUTO_MODERATION_EVENT_TYPE]: () => v.t["46Y+L5"],
                [F.gGk.AUTO_MODERATION_ACTIONS]: () => v.t["8efxfv"],
                [F.gGk.AUTO_MODERATION_ENABLED]: (e) => (!0 === (e.newValue ?? e.oldValue) ? v.t.fCmxC2 : v.t.Wrg9Jn),
                [F.gGk.AUTO_MODERATION_EXEMPT_ROLES]: () => v.t.TRb7Nx,
                [F.gGk.AUTO_MODERATION_EXEMPT_CHANNELS]: () => v.t.mzitLE,
                [F.gGk.AUTO_MODERATION_TRIGGER_METADATA]: () => v.t["h/lM65"],
                [F.gGk.AUTO_MODERATION_ADD_KEYWORDS]: () => v.t["9V2yaC"],
                [F.gGk.AUTO_MODERATION_REMOVE_KEYWORDS]: () => v.t["4Qe9ny"],
                [F.gGk.AUTO_MODERATION_ADD_REGEX_PATTERNS]: () => v.t.GyZtxp,
                [F.gGk.AUTO_MODERATION_REMOVE_REGEX_PATTERNS]: () => v.t.OQDadc,
                [F.gGk.AUTO_MODERATION_ADD_ALLOW_LIST]: () => v.t["FvvR+K"],
                [F.gGk.AUTO_MODERATION_REMOVE_ALLOW_LIST]: () => v.t.p5nSvy,
                ...H(),
            };
        case F.GaG.GUILD_SOUNDBOARD:
            return {
                [F.gGk.NAME]: eg(v.t.VOtRSO, v.t.OK7B8E),
                [F.gGk.VOLUME]: eg(v.t.igrDB9, v.t.L5lDFJ),
                [F.gGk.EMOJI_NAME]: eT(v.t.IIanaY, v.t["z4w4U/"], v.t.V8TfyU),
                [F.gGk.EMOJI_ID]: eT(v.t.ainxMB, v.t["2NPsYu"], v.t["8crtns"]),
                ...H(),
            };
        case F.GaG.VOICE_CHANNEL_STATUS:
            return { [F.gGk.STATUS]: () => v.t.HyCSnI, ...H() };
        case F.GaG.GUILD_MEMBER_VERIFICATION:
            return {
                [F.gGk.VERIFICATION_ENABLED]: (e) => (!0 === e.newValue ? v.t.fnkzDY : v.t.WYT6ka),
                [F.gGk.MANUAL_APPROVAL_ENABLED]: (e) => (!0 === e.newValue ? v.t.jzSvVd : v.t.WxyOtj),
                ...H(),
            };
        case F.GaG.GUILD_PROFILE:
            return {
                [F.gGk.DESCRIPTION]: () => v.t.nsUZKY,
                [F.gGk.BRAND_COLOR_PRIMARY]: () => v.t.qe9mgN,
                [F.gGk.CUSTOM_BANNER_HASH]: () => v.t["04b5KC"],
                [F.gGk.TRAITS]: () => v.t.dEy9WO,
                [F.gGk.GAME_APPLICATION_IDS]: () => v.t["8BOT3x"],
                [F.gGk.VISIBILITY]: () => v.t.bCl1Ep,
                [F.gGk.SERVER_TAG]: eI(v.t.ix1dnX, v.t["4LKpKb"]),
            };
        default:
            return H();
    }
}
let W = {
    [F.GaG.CHANNEL]: { [F.gGk.ID]: !0, [F.gGk.PERMISSION_OVERWRITES]: !0 },
    [F.GaG.CHANNEL_OVERWRITE]: { [F.gGk.TYPE]: !0, [F.gGk.ID]: !0, [F.gGk.PERMISSION_OVERWRITES]: !0 },
    [F.GaG.INVITE]: { [F.gGk.INVITER_ID]: !0, [F.gGk.USES]: !0 },
    [F.GaG.WEBHOOK]: { [F.gGk.TYPE]: !0, [F.gGk.APPLICATION_ID]: !0 },
    [F.GaG.INTEGRATION]: { [F.gGk.TYPE]: !0, [F.gGk.NAME]: !0 },
    [F.GaG.THREAD]: { [F.gGk.ID]: !0, [F.gGk.TYPE]: !0 },
    [F.GaG.STICKER]: {
        [F.gGk.ID]: !0,
        [F.gGk.TYPE]: !0,
        [F.gGk.ASSET]: !0,
        [F.gGk.FORMAT_TYPE]: !0,
        [F.gGk.AVAILABLE]: !0,
        [F.gGk.GUILD_ID]: !0,
    },
    [F.GaG.GUILD_HOME]: { [F.gGk.ENTITY_TYPE]: !0 },
    [F.GaG.GUILD_ONBOARDING]: { [F.gGk.PROMPTS]: !0 },
    [F.GaG.GUILD_SOUNDBOARD]: { [F.gGk.ID]: !0, [F.gGk.SOUND_ID]: !0 },
};
function Y(e, t) {
    if (t.key === F.gGk.PARENT_ID && (e.action === F.F_X.CHANNEL_DELETE || e.action === F.F_X.THREAD_DELETE)) return !1;
    if (
        e.actionType === F.RWi.DELETE &&
        e.action !== F.F_X.MEMBER_BAN_ADD &&
        e.action !== F.F_X.MEMBER_KICK &&
        e.action !== F.F_X.MEMBER_PRUNE
    )
        return t.key !== F.gGk.REASON;
    let n = W[e.targetType];
    return null != n && !0 === n[t.key];
}
function K(e) {
    let { changes: t } = e;
    return null != t && t.some((t) => !Y(e, t));
}
let z = () => [
    { value: F.F_X.ALL, label: v.intl.string(v.t.QxEVcv), valueLabel: v.intl.string(v.t.an9Ry3) },
    { value: F.F_X.GUILD_UPDATE, label: v.intl.string(v.t["5INZa3"]) },
    { value: F.F_X.CHANNEL_CREATE, label: v.intl.string(v.t["2uh4vJ"]) },
    { value: F.F_X.CHANNEL_UPDATE, label: v.intl.string(v.t.mGsBLV) },
    { value: F.F_X.CHANNEL_DELETE, label: v.intl.string(v.t.hCHzAr) },
    { value: F.F_X.CHANNEL_OVERWRITE_CREATE, label: v.intl.string(v.t["8TnAMP"]) },
    { value: F.F_X.CHANNEL_OVERWRITE_UPDATE, label: v.intl.string(v.t.Jqx0Bi) },
    { value: F.F_X.CHANNEL_OVERWRITE_DELETE, label: v.intl.string(v.t.gBXOr4) },
    { value: F.F_X.CHANNEL_POSITION_UPDATE, label: v.intl.string(v.t.hKfSwp) },
    { value: F.F_X.MEMBER_KICK, label: v.intl.string(v.t["Q1/hN8"]) },
    { value: F.F_X.MEMBER_PRUNE, label: v.intl.string(v.t.tOTTja) },
    { value: F.F_X.MEMBER_BAN_ADD, label: v.intl.string(v.t["NfPn+e"]) },
    { value: F.F_X.MEMBER_BAN_REMOVE, label: v.intl.string(v.t.XCsGfI) },
    { value: F.F_X.MEMBER_UPDATE, label: v.intl.string(v.t["F/jmNJ"]) },
    { value: F.F_X.MEMBER_ROLE_UPDATE, label: v.intl.string(v.t.zAveSI) },
    { value: F.F_X.MEMBER_MOVE, label: v.intl.string(v.t.QshteR) },
    { value: F.F_X.MEMBER_DISCONNECT, label: v.intl.string(v.t.Z45os7) },
    { value: F.F_X.BOT_ADD, label: v.intl.string(v.t.vuH24Z) },
    { value: F.F_X.THREAD_CREATE, label: v.intl.string(v.t["+zl0DG"]) },
    { value: F.F_X.THREAD_UPDATE, label: v.intl.string(v.t.rbIry3) },
    { value: F.F_X.THREAD_DELETE, label: v.intl.string(v.t.hFjNEA) },
    { value: F.F_X.ROLE_CREATE, label: v.intl.string((0, I.dU)(v.t.AbxKtv, X.default["Cqw/LE"])) },
    { value: F.F_X.ROLE_UPDATE, label: v.intl.string(v.t.t3Z6sU) },
    { value: F.F_X.ROLE_DELETE, label: v.intl.string(v.t.YsFpa4) },
    { value: F.F_X.ROLE_POSITION_UPDATE, label: v.intl.string(v.t["g+lLUV"]) },
    { value: F.F_X.ONBOARDING_PROMPT_CREATE, label: v.intl.string(v.t.ZV9tqc) },
    { value: F.F_X.ONBOARDING_PROMPT_UPDATE, label: v.intl.string(v.t.PcOdvX) },
    { value: F.F_X.ONBOARDING_PROMPT_DELETE, label: v.intl.string(v.t["+r33Na"]) },
    { value: F.F_X.ONBOARDING_CREATE, label: v.intl.string(v.t.uDADde) },
    { value: F.F_X.ONBOARDING_UPDATE, label: v.intl.string(v.t.J1H1wg) },
    { value: F.F_X.HOME_SETTINGS_CREATE, label: v.intl.string(v.t.Di4cvI) },
    { value: F.F_X.HOME_SETTINGS_UPDATE, label: v.intl.string(v.t.tzyrJH) },
    { value: F.F_X.INVITE_CREATE, label: v.intl.string(v.t["0BNJdX"]) },
    { value: F.F_X.INVITE_UPDATE, label: v.intl.string(v.t["o++obV"]) },
    { value: F.F_X.INVITE_DELETE, label: v.intl.string(v.t.iP40Az) },
    { value: F.F_X.WEBHOOK_CREATE, label: v.intl.string(v.t["tBF4+S"]) },
    { value: F.F_X.WEBHOOK_UPDATE, label: v.intl.string(v.t.eV3McO) },
    { value: F.F_X.WEBHOOK_DELETE, label: v.intl.string(v.t.AAL3K1) },
    { value: F.F_X.EMOJI_CREATE, label: v.intl.string(v.t.RuWm0V) },
    { value: F.F_X.EMOJI_UPDATE, label: v.intl.string(v.t.WzdUY7) },
    { value: F.F_X.EMOJI_DELETE, label: v.intl.string(v.t.c3dK2L) },
    { value: F.F_X.MESSAGE_DELETE, label: v.intl.string(v.t.daTfXh) },
    { value: F.F_X.MESSAGE_BULK_DELETE, label: v.intl.string(v.t.nrBxeh) },
    { value: F.F_X.MESSAGE_PIN, label: v.intl.string(v.t.MUldyN) },
    { value: F.F_X.MESSAGE_UNPIN, label: v.intl.string(v.t.n4zKhA) },
    { value: F.F_X.INTEGRATION_CREATE, label: v.intl.string(v.t.deNm8x) },
    { value: F.F_X.INTEGRATION_UPDATE, label: v.intl.string(v.t.HT7Sfg) },
    { value: F.F_X.INTEGRATION_DELETE, label: v.intl.string(v.t["+kJ09q"]) },
    { value: F.F_X.STICKER_CREATE, label: v.intl.string(v.t["3DzNjU"]) },
    { value: F.F_X.STICKER_UPDATE, label: v.intl.string(v.t.tdhW5b) },
    { value: F.F_X.STICKER_DELETE, label: v.intl.string(v.t["+ZhGOk"]) },
    { value: F.F_X.STAGE_INSTANCE_CREATE, label: v.intl.string(v.t.sPbjA6) },
    { value: F.F_X.STAGE_INSTANCE_UPDATE, label: v.intl.string(v.t.cW9LfJ) },
    { value: F.F_X.STAGE_INSTANCE_DELETE, label: v.intl.string(v.t["U1r+yD"]) },
    { value: F.F_X.GUILD_SCHEDULED_EVENT_CREATE, label: v.intl.string(v.t.H81Zyy) },
    { value: F.F_X.GUILD_SCHEDULED_EVENT_UPDATE, label: v.intl.string(v.t["FM69l+"]) },
    { value: F.F_X.GUILD_SCHEDULED_EVENT_DELETE, label: v.intl.string(v.t.Rq28Bh) },
    { value: F.F_X.APPLICATION_COMMAND_PERMISSION_UPDATE, label: v.intl.string(v.t.iPdFOt) },
    { value: F.F_X.AUTO_MODERATION_BLOCK_MESSAGE, label: v.intl.string(v.t.gNq5z6) },
    { value: F.F_X.AUTO_MODERATION_RULE_CREATE, label: v.intl.string((0, I.dU)(v.t.f72Zqb, X.default.SrKhaY)) },
    { value: F.F_X.AUTO_MODERATION_RULE_UPDATE, label: v.intl.string(v.t.XeqIiv) },
    { value: F.F_X.AUTO_MODERATION_RULE_DELETE, label: v.intl.string(v.t.syAApU) },
    { value: F.F_X.GUILD_HOME_FEATURE_ITEM, label: v.intl.string(v.t.lhG5KN) },
    { value: F.F_X.GUILD_HOME_REMOVE_ITEM, label: v.intl.string(v.t.lRPRwS) },
    { value: F.F_X.SOUNDBOARD_SOUND_CREATE, label: v.intl.string(v.t.yoRi5r) },
    { value: F.F_X.SOUNDBOARD_SOUND_UPDATE, label: v.intl.string(v.t.uKlG0Z) },
    { value: F.F_X.SOUNDBOARD_SOUND_DELETE, label: v.intl.string(v.t.gq0iCT) },
    { value: F.F_X.VOICE_CHANNEL_STATUS_CREATE, label: v.intl.string(v.t.rGr0YM) },
    { value: F.F_X.VOICE_CHANNEL_STATUS_DELETE, label: v.intl.string(v.t.V9PEQ4) },
];
function J(e, t) {
    return null != t.changes ? t.changes.find((t) => t.key === e) : null;
}
function Q(e, t) {
    return null != t.changes ? t.changes.filter((t) => t.key === e) : [];
}
function q(e) {
    let t = z().find((t) => t.value === e.action);
    return null != J(F.gGk.COMMUNICATION_DISABLED_UNTIL, e) ? v.intl.string(v.t.z3wbj8) : (t?.label ?? null);
}
let Z = {
    [d.pJ.SECONDS]: (e) => v.intl.formatToPlainString(v.t.geSp4K, { seconds: e }),
    [d.pJ.MINUTES]: (e) => v.intl.formatToPlainString(v.t.iXLF9W, { minutes: e }),
    [d.pJ.HOURS]: (e) => v.intl.formatToPlainString(v.t.xCjYxK, { hours: e }),
    [d.pJ.DAYS]: (e) => v.intl.formatToPlainString(v.t["k2UNz+"], { days: e }),
};
function $(e) {
    let t = J(F.gGk.COMMUNICATION_DISABLED_UNTIL, e),
        n = Q(F.gGk.ROLES_ADD, e).length > 0,
        l = Q(F.gGk.ROLES_REMOVE, e).length > 0;
    if (null != t) {
        if (t?.newValue != null) {
            let n = new Date(t?.newValue).getTime() - x.default.extractTimestamp(e.id),
                l = Math.round(n / 1e3 / 60),
                r = (0, d.$l)(l, V);
            if (null == r.unit || null == r.time) return null;
            if (r.unit in Z) {
                let e = r.unit,
                    t = r.unit === d.pJ.SECONDS ? Math.round(n / 1e3) : r.time;
                return Z[e](t);
            }
        } else if (t?.oldValue != null) return v.intl.string(v.t.MA1ltr);
    } else if (n && l) return v.intl.string(v.t.RdMMew);
    else if (n) return v.intl.string(v.t["4GQqs8"]);
    else if (l) return v.intl.string(v.t["8mQ6x0"]);
    return null;
}
function ee(e) {
    let t = Q(F.gGk.ROLES_ADD, e),
        n = Q(F.gGk.ROLES_REMOVE, e),
        l = t
            ?.map((e) => {
                let { newValue: t } = e;
                return t
                    ?.map((e) => {
                        let { name: t } = e;
                        return t;
                    })
                    .join(", ");
            })
            .join(", "),
        r = n
            ?.map((e) => {
                let { newValue: t } = e;
                return t
                    ?.map((e) => {
                        let { name: t } = e;
                        return t;
                    })
                    .join(", ");
            })
            .join(", ");
    return t.length > 0 && n.length > 0
        ? v.intl.formatToPlainString(v.t.tZw1EW, { roleNamesAdded: l, roleNamesRemoved: r })
        : t.length > 0
          ? v.intl.formatToPlainString(v.t["/mTqt5"], { roleNames: l })
          : n.length > 0
            ? v.intl.formatToPlainString(v.t.Wk4pAJ, { roleNames: r })
            : null;
}
function et(e, t) {
    let { unique_count: n, unique_overflow: l, member: r } = e.options,
        a = null != n ? Number(n) : null;
    return null == a || Number.isNaN(a) || a < 1
        ? t.legacy
        : "1" === l
          ? t.usersOverflow
          : 1 === a && null != r
            ? t.named
            : t.users;
}
function en(e) {
    switch (e.action) {
        case F.F_X.GUILD_UPDATE:
            return v.t.LjZO31;
        case F.F_X.CHANNEL_CREATE:
            let t = null != e.changes ? e.changes.find((e) => e.key === F.gGk.TYPE) : null;
            if (null == t) throw Error("[AuditLog] Could not find type change for channel create");
            switch (t.newValue) {
                case F.rbe.GUILD_STAGE_VOICE:
                    return v.t["OKp4+o"];
                case F.rbe.GUILD_VOICE:
                    return v.t.NPOy4G;
                case F.rbe.GUILD_CATEGORY:
                    return v.t.T3KIjz;
                case F.rbe.GUILD_FORUM:
                    return v.t.VvNgHX;
                case F.rbe.GUILD_MEDIA:
                    return v.t["4NWSxa"];
                case F.rbe.GUILD_ANNOUNCEMENT:
                    return v.t.eYP6UV;
                default:
                    return v.t.wrYNG2;
            }
        case F.F_X.CHANNEL_UPDATE:
            return v.t.nTYk6B;
        case F.F_X.CHANNEL_DELETE:
            return v.t.ynfvkm;
        case F.F_X.CHANNEL_OVERWRITE_CREATE:
            return v.t.l5Cu1a;
        case F.F_X.CHANNEL_OVERWRITE_UPDATE:
            return v.t.uhtbNU;
        case F.F_X.CHANNEL_OVERWRITE_DELETE:
            return v.t["HASt/3"];
        case F.F_X.CHANNEL_POSITION_UPDATE:
            return v.t.d3aX5b;
        case F.F_X.MEMBER_KICK:
            return v.t.B5hDZX;
        case F.F_X.MEMBER_PRUNE:
            return v.t.qKOZTP;
        case F.F_X.MEMBER_BAN_ADD:
            return v.t["XklUm/"];
        case F.F_X.MEMBER_BAN_REMOVE:
            return v.t.o3Y6HD;
        case F.F_X.MEMBER_UPDATE:
            return v.t.pznhLN;
        case F.F_X.MEMBER_ROLE_UPDATE:
            return v.t.Vngfia;
        case F.F_X.MEMBER_MOVE:
            return et(e, { legacy: v.t.Yt6NkU, named: v.t.VW2XVd, users: v.t.hEqea3, usersOverflow: v.t.qXazAb });
        case F.F_X.MEMBER_DISCONNECT:
            return et(e, { legacy: v.t.K4eCZw, named: v.t.tTwGD8, users: v.t.lODaeu, usersOverflow: v.t.xuGjhY });
        case F.F_X.BOT_ADD:
            return v.t.fWvX0G;
        case F.F_X.ROLE_CREATE:
            return v.t.UTLTx6;
        case F.F_X.ROLE_UPDATE:
            return v.t.NRbN18;
        case F.F_X.ROLE_DELETE:
            return v.t["4s63tb"];
        case F.F_X.ROLE_POSITION_UPDATE:
            return v.t.jZeaoW;
        case F.F_X.INVITE_CREATE:
            return v.t.YHOXWy;
        case F.F_X.INVITE_UPDATE:
            return v.t.ja3kGS;
        case F.F_X.INVITE_DELETE:
            return v.t["3n/iWk"];
        case F.F_X.WEBHOOK_CREATE:
            return v.t.MhYhil;
        case F.F_X.WEBHOOK_UPDATE:
            return v.t["6GTlWB"];
        case F.F_X.WEBHOOK_DELETE:
            return v.t.in0VjZ;
        case F.F_X.EMOJI_CREATE:
            return v.t["7vekRO"];
        case F.F_X.EMOJI_UPDATE:
            return v.t.IsCKfh;
        case F.F_X.EMOJI_DELETE:
            return v.t.JnUaVG;
        case F.F_X.STICKER_CREATE:
            return v.t.DRZifq;
        case F.F_X.STICKER_UPDATE:
            return v.t.bhujGc;
        case F.F_X.STICKER_DELETE:
            return v.t.rGEP9U;
        case F.F_X.MESSAGE_DELETE:
            return v.t["HPkD+M"];
        case F.F_X.MESSAGE_BULK_DELETE:
            return v.t["3RIvLE"];
        case F.F_X.MESSAGE_PIN:
            return v.t.Yna7E7;
        case F.F_X.MESSAGE_UNPIN:
            return v.t.NCxXUW;
        case F.F_X.INTEGRATION_CREATE:
            return v.t.HYvCb3;
        case F.F_X.INTEGRATION_UPDATE:
            return v.t.ibCCOS;
        case F.F_X.INTEGRATION_DELETE:
            return v.t["8zScWY"];
        case F.F_X.STAGE_INSTANCE_CREATE:
            return v.t["n7x/DF"];
        case F.F_X.STAGE_INSTANCE_UPDATE:
            return v.t["0hQYU4"];
        case F.F_X.STAGE_INSTANCE_DELETE:
            if (null != e.userId) return v.t["Oi/in9"];
            return v.t["7ZIFm9"];
        case F.F_X.GUILD_SCHEDULED_EVENT_CREATE:
            return v.t.S7k52p;
        case F.F_X.GUILD_SCHEDULED_EVENT_UPDATE:
            return v.t.ebTK11;
        case F.F_X.GUILD_SCHEDULED_EVENT_DELETE:
            return v.t["/ARPKQ"];
        case F.F_X.GUILD_SCHEDULED_EVENT_EXCEPTION_CREATE:
        case F.F_X.GUILD_SCHEDULED_EVENT_EXCEPTION_UPDATE:
            return v.t["8qCI36"];
        case F.F_X.GUILD_SCHEDULED_EVENT_EXCEPTION_DELETE:
            return v.t.zYb2da;
        case F.F_X.THREAD_CREATE:
            let n = null != e.changes ? e.changes.find((e) => e.key === F.gGk.TYPE) : null;
            if (null == n) throw Error("[AuditLog] Could not find type change for thread create");
            switch (n.newValue) {
                case F.rbe.PRIVATE_THREAD:
                    return v.t.Br0y5w;
                case F.rbe.ANNOUNCEMENT_THREAD:
                    return v.t["6uaMmO"];
                default:
                    return v.t["2cxQ7G"];
            }
        case F.F_X.THREAD_UPDATE:
            return v.t.PSsy4t;
        case F.F_X.THREAD_DELETE:
            return v.t.s3Khn8;
        case F.F_X.APPLICATION_COMMAND_PERMISSION_UPDATE:
            return v.t.uzCqBm;
        case F.F_X.AUTO_MODERATION_BLOCK_MESSAGE:
            return v.t.NqWv2K;
        case F.F_X.AUTO_MODERATION_FLAG_TO_CHANNEL:
            if (e.options?.auto_moderation_rule_trigger_type === b.uh.USER_PROFILE.toString()) return v.t.YQsjej;
            return v.t.SD0PwJ;
        case F.F_X.AUTO_MODERATION_USER_COMMUNICATION_DISABLED:
            return v.t.Vk4TwX;
        case F.F_X.AUTO_MODERATION_QUARANTINE_USER:
            return v.t["/W5u5o"];
        case F.F_X.CREATOR_MONETIZATION_REQUEST_CREATED:
            return v.t.ONvWyr;
        case F.F_X.CREATOR_MONETIZATION_TERMS_ACCEPTED:
            return v.t["ryGLk+"];
        case F.F_X.AUTO_MODERATION_RULE_CREATE:
            return v.t["NKljj+"];
        case F.F_X.AUTO_MODERATION_RULE_UPDATE:
            return v.t["3wEA9u"];
        case F.F_X.AUTO_MODERATION_RULE_DELETE:
            return v.t.umua3n;
        case F.F_X.ONBOARDING_PROMPT_CREATE:
            return v.t["/8A1g2"];
        case F.F_X.ONBOARDING_PROMPT_UPDATE:
            return v.t.ArIrWI;
        case F.F_X.ONBOARDING_PROMPT_DELETE:
            return v.t.IuBTao;
        case F.F_X.ONBOARDING_CREATE:
            return v.t["wDaq3/"];
        case F.F_X.ONBOARDING_UPDATE:
            return v.t["yONu/l"];
        case F.F_X.HOME_SETTINGS_CREATE:
            return v.t.dSdCjG;
        case F.F_X.HOME_SETTINGS_UPDATE:
            return v.t.XHE8qv;
        case F.F_X.GUILD_HOME_FEATURE_ITEM:
            let l = null != e.changes ? e.changes.find((e) => e.key === F.gGk.ENTITY_TYPE) : null;
            if (null == l) return v.t["UZ+U3A"];
            switch (l.newValue) {
                case E.MESSAGE:
                    return v.t["PyEa+J"];
                case E.FORUM_POST:
                    return v.t.hCuAb1;
                default:
                    return v.t["UZ+U3A"];
            }
        case F.F_X.GUILD_HOME_REMOVE_ITEM:
            return v.t.kPReun;
        case F.F_X.SOUNDBOARD_SOUND_CREATE:
            return v.t["0PD83V"];
        case F.F_X.SOUNDBOARD_SOUND_UPDATE:
            return v.t.CM8n1w;
        case F.F_X.SOUNDBOARD_SOUND_DELETE:
            return v.t["kVz4/0"];
        case F.F_X.VOICE_CHANNEL_STATUS_CREATE:
            return v.t.MWjnU7;
        case F.F_X.VOICE_CHANNEL_STATUS_DELETE:
            return v.t.aS8Krq;
        case F.F_X.GUILD_MEMBER_VERIFICATION_UPDATE:
            return v.t["NUKUb+"];
        case F.F_X.GUILD_PROFILE_UPDATE:
            return v.t.Ed6hF1;
        case F.F_X.GUILD_MIGRATE_PIN_PERMISSION:
            return v.t["3Ne7MA"];
        case F.F_X.GUILD_MIGRATE_BYPASS_SLOWMODE_PERMISSION:
            return v.t["naflH+"];
        default:
            return null;
    }
}
function el(e) {
    switch (e) {
        case P.lx.GUILD_FEED_REMOVED:
            return v.intl.string(v.t["5G8ZD4"]);
        case P.lx.ACTIVE_CHANNELS_REMOVED:
            return v.intl.string(v.t["4YLtzC"]);
        case P.lx.PINNED:
            return v.intl.string(v.t["1QLRYb"]);
    }
    return null;
}
function er(e) {
    switch (e) {
        case P.lx.GUILD_FEED_REMOVED:
            return v.intl.string(v.t.S5kuWQ);
        case P.lx.ACTIVE_CHANNELS_REMOVED:
            return v.intl.string(v.t["8qpgcz"]);
        case P.lx.PINNED:
            return v.intl.string(v.t.CMweGA);
    }
    return null;
}
function ea(e, t) {
    switch (e) {
        case F.xBc.CREATE_INSTANT_INVITE:
            return v.intl.string(v.t.zJrgTG);
        case F.xBc.KICK_MEMBERS:
            return v.intl.string(v.t.pBNv6i);
        case F.xBc.BAN_MEMBERS:
            return v.intl.string(v.t.oTBA7N);
        case F.xBc.ADMINISTRATOR:
            return v.intl.string(v.t.PGvZqX);
        case F.xBc.MANAGE_CHANNELS:
            if (t.targetType === F.GaG.CHANNEL || t.targetType === F.GaG.CHANNEL_OVERWRITE)
                return v.intl.string(v.t.nAw15L);
            return v.intl.string(v.t["9qLtWs"]);
        case F.xBc.MANAGE_GUILD:
            return v.intl.string(v.t.QZRcfO);
        case F.xBc.VIEW_GUILD_ANALYTICS:
            return v.intl.string(v.t["rQJBE/"]);
        case F.xBc.VIEW_CREATOR_MONETIZATION_ANALYTICS:
            return v.intl.string(v.t["0lTLTv"]);
        case F.xBc.CHANGE_NICKNAME:
            return v.intl.string(v.t.dilOF6);
        case F.xBc.MANAGE_NICKNAMES:
            return v.intl.string(v.t["t+Ct5x"]);
        case F.xBc.MANAGE_ROLES:
            return v.intl.string(v.t["C8d+oG"]);
        case F.xBc.MANAGE_WEBHOOKS:
            return v.intl.string(v.t["/ADKmM"]);
        case F.xBc.CREATE_GUILD_EXPRESSIONS:
            return v.intl.string(v.t.HarVuP);
        case F.xBc.MANAGE_GUILD_EXPRESSIONS:
            return v.intl.string(v.t.bbuXIn);
        case F.xBc.VIEW_AUDIT_LOG:
            return v.intl.string(v.t.fZgLpA);
        case F.xBc.VIEW_CHANNEL:
            if (t.targetType === F.GaG.CHANNEL || t.targetType === F.GaG.CHANNEL_OVERWRITE)
                return v.intl.string(v.t["W/A4Qp"]);
            return v.intl.string(v.t.uV83yi);
        case F.xBc.SEND_MESSAGES:
            return v.intl.string(v.t.T32rkC);
        case F.xBc.SEND_TTS_MESSAGES:
            return v.intl.string(v.t.Mg7bku);
        case F.xBc.USE_APPLICATION_COMMANDS:
            return v.intl.string(v.t.shbR1a);
        case F.xBc.MANAGE_MESSAGES:
            return v.intl.string(v.t["6lU9xM"]);
        case F.xBc.EMBED_LINKS:
            return v.intl.string(v.t["969dEL"]);
        case F.xBc.ATTACH_FILES:
            return v.intl.string(v.t["3AS4UM"]);
        case F.xBc.READ_MESSAGE_HISTORY:
            return v.intl.string(v.t.l9ufaR);
        case F.xBc.MENTION_EVERYONE:
            return v.intl.string(v.t.Y78KGC);
        case F.xBc.USE_EXTERNAL_EMOJIS:
            return v.intl.string(v.t.BpBGZU);
        case F.xBc.USE_EXTERNAL_STICKERS:
            return v.intl.string(v.t["UeRs+b"]);
        case F.xBc.ADD_REACTIONS:
            return v.intl.string(v.t.yEoJAr);
        case F.xBc.CONNECT:
            return v.intl.string(v.t.S0W8Z5);
        case F.xBc.SPEAK:
            return v.intl.string(v.t["8w1tIR"]);
        case F.xBc.MUTE_MEMBERS:
            return v.intl.string(v.t["8EI30/"]);
        case F.xBc.DEAFEN_MEMBERS:
            return v.intl.string(v.t["9L47Fr"]);
        case F.xBc.MOVE_MEMBERS:
            return v.intl.string(v.t.YtjJPQ);
        case F.xBc.USE_VAD:
            return v.intl.string(v.t["08zAV7"]);
        case F.xBc.PRIORITY_SPEAKER:
            return v.intl.string(v.t.BVK71i);
        case F.xBc.STREAM:
            return v.intl.string(v.t.FlNoSV);
        case F.xBc.USE_SOUNDBOARD:
            return v.intl.string(v.t.Bco7NG);
        case F.xBc.USE_EXTERNAL_SOUNDS:
            return v.intl.string(v.t.pwaVJ6);
        case F.xBc.REQUEST_TO_SPEAK:
            return v.intl.string(v.t["5kicT2"]);
        case F.xBc.USE_EMBEDDED_ACTIVITIES:
            return v.intl.string(v.t.rLSGeh);
        case F.xBc.CREATE_EVENTS:
            return v.intl.string(v.t.qyjZua);
        case F.xBc.MANAGE_EVENTS:
            return v.intl.string(v.t.HIgA5a);
        case F.xBc.CREATE_PUBLIC_THREADS:
            return v.intl.string(v.t["25rKnX"]);
        case F.xBc.CREATE_PRIVATE_THREADS:
            return v.intl.string(v.t.QwbTSa);
        case F.xBc.SEND_MESSAGES_IN_THREADS:
            return v.intl.string(v.t.fTE74g);
        case F.xBc.MANAGE_THREADS:
            return v.intl.string(v.t.kEqgr7);
        case F.xBc.MODERATE_MEMBERS:
            return v.intl.string(v.t["+RL6pz"]);
        case F.xBc.SET_VOICE_CHANNEL_STATUS:
            return v.intl.string(v.t.VBwkUf);
        case F.xBc.SEND_POLLS:
            return v.intl.string(v.t.UMQ7Ww);
        case F.xBc.SEND_VOICE_MESSAGES:
            return v.intl.string(v.t.WlWSBT);
        case F.xBc.USE_EXTERNAL_APPS:
            return v.intl.string(v.t.TtA5rK);
        case F.xBc.PIN_MESSAGES:
            return v.intl.string(v.t.Y5BI39);
        case F.xBc.BYPASS_SLOWMODE:
            return v.intl.string(v.t.kqcjeV);
        case F.xBc.MANAGE_OFFICIAL_MESSAGES:
            return v.intl.string(v.t.Aj9ruN);
    }
    return null;
}
let es = [
    F.F_X.MEMBER_PRUNE,
    F.F_X.MEMBER_DISCONNECT,
    F.F_X.MEMBER_MOVE,
    F.F_X.CHANNEL_POSITION_UPDATE,
    F.F_X.ROLE_POSITION_UPDATE,
    F.F_X.CREATOR_MONETIZATION_REQUEST_CREATED,
    F.F_X.CREATOR_MONETIZATION_TERMS_ACCEPTED,
];
function ei(e, t) {
    let n = [];
    return (
        e.forEach((e) => {
            let l = (function (e, t) {
                    switch (e.targetType) {
                        case F.GaG.GUILD:
                        case F.GaG.GUILD_HOME:
                        case F.GaG.GUILD_PROFILE:
                            return t;
                        case F.GaG.CHANNEL:
                        case F.GaG.CHANNEL_OVERWRITE:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => h.A.getChannel(e),
                                (e) => (0, g.m1)(e, M.default, C.A, !0),
                            );
                        case F.GaG.USER:
                            return ed(
                                e,
                                F.gGk.NICK,
                                (e) => M.default.getUser(e),
                                (e) => e,
                            );
                        case F.GaG.ROLE:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => L.A.getRole(t.id, e),
                                (e) => e.name,
                            );
                        case F.GaG.ONBOARDING_PROMPT:
                            let n = ed(
                                e,
                                F.gGk.ID,
                                (e) => O.A.getOnboardingPrompt(e),
                                (e) => e.title,
                            );
                            return null == n || "" === n ? v.intl.string(v.t.ZNQyiR) : n;
                        case F.GaG.GUILD_ONBOARDING:
                        case F.GaG.GUILD_MEMBER_VERIFICATION:
                            return t;
                        case F.GaG.INVITE:
                            return ed(e, F.gGk.CODE, F.FXj);
                        case F.GaG.INTEGRATION:
                            return ed(
                                e,
                                F.gGk.TYPE,
                                (e) => k.A.integrations.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case F.GaG.WEBHOOK:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => k.A.webhooks.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case F.GaG.EMOJI:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => N.Ay.getGuildEmoji(t.id).find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case F.GaG.STICKER:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => D.A.getStickerById(e),
                                (e) => e.name,
                            );
                        case F.GaG.STAGE_INSTANCE:
                            return ed(
                                e,
                                F.gGk.TOPIC,
                                (e) => Object.values(m.A.getStageInstancesByGuild(t.id))?.find((t) => t.id === e),
                                (e) => e.topic,
                            );
                        case F.GaG.GUILD_SCHEDULED_EVENT:
                        case F.GaG.GUILD_SCHEDULED_EVENT_EXCEPTION:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => k.A.guildScheduledEvents.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case F.GaG.THREAD:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => k.A.threads.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case F.GaG.APPLICATION_COMMAND:
                            if (e.targetId === e.options.application_id) {
                                let t = k.A.integrations.find((t) => t.application?.id === e.targetId);
                                if (null != t) return t.name;
                                return e.targetId;
                            }
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => k.A.applicationCommands.find((t) => t.id === e),
                                (e) => {
                                    let t =
                                        null != e.name_localized && "" !== e.name_localized ? e.name_localized : e.name;
                                    return e.type === A.kc.CHAT ? `/\u2060${t}` : t;
                                },
                            );
                        case F.GaG.AUTO_MODERATION_RULE:
                            return ed(
                                e,
                                F.gGk.NAME,
                                (e) => k.A.automodRules.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case F.GaG.GUILD_SOUNDBOARD:
                            return ed(e, F.gGk.NAME, F.FXj);
                        case F.GaG.HOME_SETTINGS:
                            return ed(
                                e,
                                F.gGk.GUILD_ID,
                                (e) => S.h.getSettings(e),
                                () => v.intl.string(v.t.VbpLyU),
                                t.id,
                            );
                        case F.GaG.VOICE_CHANNEL_STATUS:
                            return ed(
                                e,
                                F.gGk.STATUS,
                                (e) => h.A.getChannel(e),
                                (e) => (0, g.m1)(e, M.default, C.A, !0),
                            );
                        default:
                            return (B.warn("Unknown targetType for log", e), null);
                    }
                })(e, t),
                r = M.default.getUser(e.userId);
            if (null != l || es.includes(e.action)) {
                if (
                    null !=
                    (e = (e = (e = e.set("user", r)).set("target", l)).set(
                        "options",
                        (function (e) {
                            if (null != e.options) {
                                let t = { ...e.options };
                                switch (e.options.type) {
                                    case F.AO_.USER:
                                        t.subtarget = eA(
                                            e.options.id,
                                            (e) => M.default.getUser(e),
                                            (e) => p.Ay.getUserTag(e),
                                        );
                                        break;
                                    case F.AO_.ROLE:
                                        t.subtarget = eA(e.options.role_name, F.FXj);
                                }
                                if (
                                    (null != e.options.channel_id &&
                                        (t.channel = ed(
                                            e,
                                            "",
                                            (e) => h.A.getChannel(e),
                                            (e) => e,
                                            e.options.channel_id,
                                        )),
                                    null != e.options.members_removed &&
                                        0 !== e.options.members_removed &&
                                        (t.count = e.options.members_removed),
                                    null != e.options.event_exception_id)
                                ) {
                                    let n = k.A.guildScheduledEvents.find((t) => t.id === e.targetId),
                                        l = n?.guild_scheduled_event_exceptions.find(
                                            (t) => t.event_exception_id === e.options.event_exception_id,
                                        );
                                    t.subtarget = (0, U.i$)(
                                        i()(x.default.extractTimestamp(l?.event_exception_id ?? "0")),
                                        "LL",
                                    );
                                }
                                return (
                                    (e.action === F.F_X.MEMBER_MOVE || e.action === F.F_X.MEMBER_DISCONNECT) &&
                                        null != e.options.member_id &&
                                        "" !== e.options.member_id &&
                                        (t.member = M.default.getUser(e.options.member_id) ?? null),
                                    t
                                );
                            }
                            return e.options;
                        })(e),
                    )).changes
                ) {
                    let n = [];
                    (e.changes.forEach((l) => {
                        let r = (function (e, t, n) {
                            if (t.action === F.F_X.APPLICATION_COMMAND_PERMISSION_UPDATE) {
                                let t = e.newValue || e.oldValue;
                                switch (t.type) {
                                    case F.g0g.ROLE:
                                        e.subtarget = eA(
                                            t.id,
                                            (e) => L.A.getRole(n.id, e),
                                            (e) => e.name,
                                        );
                                        break;
                                    case F.g0g.USER:
                                        e.subtarget = eA(
                                            t.id,
                                            (e) => M.default.getUser(e),
                                            (e) => p.Ay.getUserTag(e),
                                        );
                                        break;
                                    case F.g0g.CHANNEL:
                                        t.id === a()(n.id).subtract(1).toString()
                                            ? (e.subtarget = v.intl.string(v.t.MSYhgh))
                                            : (e.subtarget = eA(
                                                  t.id,
                                                  (e) => h.A.getChannel(e),
                                                  (e) => (0, g.m1)(e, M.default, C.A, !0),
                                              ));
                                }
                                return e;
                            }
                            switch (e.key) {
                                case F.gGk.OWNER_ID:
                                    return e_(e, (e) => M.default.getUser(e));
                                case F.gGk.CHANNEL_ID:
                                case F.gGk.PARENT_ID:
                                case F.gGk.AFK_CHANNEL_ID:
                                case F.gGk.SYSTEM_CHANNEL_ID:
                                case F.gGk.RULES_CHANNEL_ID:
                                case F.gGk.PUBLIC_UPDATES_CHANNEL_ID:
                                    return e_(
                                        e,
                                        (e) => h.A.getChannel(e),
                                        (e) => (0, g.m1)(e, M.default, C.A, !0),
                                    );
                                case F.gGk.AFK_TIMEOUT:
                                    return e_(e, (e) => e / 60);
                                case F.gGk.BITRATE:
                                    return e_(e, (e) => e / 1e3);
                                case F.gGk.COLOR:
                                    return e_(e, (e) => (0, c.Hl)(e).toUpperCase());
                                case F.gGk.THEME_COLORS:
                                    return e_(
                                        e,
                                        (e) => `${(0, c.Hl)(e[0]).toUpperCase()}, ${(0, c.Hl)(e[1]).toUpperCase()}`,
                                    );
                                case F.gGk.MAX_AGE:
                                    return e_(e, (e) => {
                                        let t = f.Ay.getMaxAgeOptionByValue(e);
                                        return null !== t ? t.label : e;
                                    });
                                case F.gGk.PERMISSIONS: {
                                    let t = [],
                                        { added: n, removed: l } = eE(e.oldValue, e.newValue);
                                    if (n.length > 0) {
                                        let e = new R.QO(F.gGk.PERMISSIONS_GRANTED, null, n);
                                        t.push(e);
                                    }
                                    if (l.length > 0) {
                                        let e = new R.QO(F.gGk.PERMISSIONS_DENIED, null, l);
                                        t.push(e);
                                    }
                                    return t;
                                }
                                case F.gGk.PERMISSIONS_GRANTED:
                                case F.gGk.PERMISSIONS_DENIED: {
                                    let t = [],
                                        { added: n, removed: l } = eE(e.oldValue, e.newValue);
                                    if (n.length > 0) {
                                        let l = new R.QO(e.key, null, n);
                                        t.push(l);
                                    }
                                    if (l.length > 0) {
                                        let e = new R.QO(F.gGk.PERMISSIONS_RESET, l, l);
                                        t.push(e);
                                    }
                                    return t;
                                }
                                case F.gGk.FLAGS: {
                                    let t = [],
                                        { added: n, removed: l } = (function (e, t) {
                                            let n = "number" == typeof e ? e : 0,
                                                l = "number" == typeof t ? t : 0,
                                                r = _.VL(l, n),
                                                a = _.VL(n, l),
                                                s = [],
                                                i = [];
                                            for (let e of Object.values(P.lx))
                                                (_.Lt(r, e) && s.push(e), _.Lt(a, e) && i.push(e));
                                            return { added: s, removed: i };
                                        })(e.oldValue, e.newValue);
                                    if (n.length > 0) {
                                        let l = new R.QO(e.key, null, n);
                                        t.push(l);
                                    }
                                    if (l.length > 0) {
                                        let n = new R.QO(e.key, l, null);
                                        t.push(n);
                                    }
                                    return t;
                                }
                                case F.gGk.PREFERRED_LOCALE:
                                    return e_(e, (e) => {
                                        let t = (0, v.getAvailableLocales)().find((t) => t.value === e);
                                        return null != t ? t.name : null;
                                    });
                                case F.gGk.VIDEO_QUALITY_MODE:
                                    return e_(e, (e) =>
                                        e === F.K3c.FULL ? v.intl.string(v.t["7jOoJE"]) : v.intl.string(v.t.jjKYpu),
                                    );
                                case F.gGk.SYSTEM_CHANNEL_FLAGS:
                                    let l, r;
                                    return (
                                        (l = {
                                            [F.ogj.SUPPRESS_JOIN_NOTIFICATIONS]:
                                                F.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATIONS,
                                            [F.ogj.SUPPRESS_PREMIUM_SUBSCRIPTIONS]:
                                                F.gGk.SYSTEM_CHANNEL_FLAG_PREMIUM_SUBSCRIPTIONS,
                                            [F.ogj.SUPPRESS_GUILD_REMINDER_NOTIFICATIONS]:
                                                F.gGk.SYSTEM_CHANNEL_FLAG_REMINDER_NOTIFICATIONS,
                                            [F.ogj.SUPPRESS_JOIN_NOTIFICATION_REPLIES]:
                                                F.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATION_REPLIES,
                                        }),
                                        (r = []),
                                        Object.values(F.ogj).forEach((t) => {
                                            let n = (e.oldValue & t) === t,
                                                a = (e.newValue & t) === t;
                                            if (n === a) return;
                                            let s = new R.QO(l[t], !n, !a);
                                            r.push(s);
                                        }),
                                        r
                                    );
                                case F.gGk.AUTO_MODERATION_ACTIONS:
                                    if (t.targetType === F.GaG.AUTO_MODERATION_RULE)
                                        return e_(
                                            e,
                                            (e) => e.map((e) => e.type),
                                            (e) => e.map(G.PZ).join(", "),
                                        );
                                    break;
                                case F.gGk.AUTO_MODERATION_EVENT_TYPE:
                                    if (t.targetType === F.GaG.AUTO_MODERATION_RULE) return e_(e, G.X3);
                                    break;
                                case F.gGk.AUTO_MODERATION_TRIGGER_TYPE:
                                    if (t.targetType === F.GaG.AUTO_MODERATION_RULE) return e_(e, G.nl);
                                    break;
                                case F.gGk.AUTO_MODERATION_TRIGGER_METADATA:
                                    if (t.targetType === F.GaG.AUTO_MODERATION_RULE)
                                        return e_(e, (e) =>
                                            null != e && "object" == typeof e
                                                ? null != e.keyword_filter && Array.isArray(e.keyword_filter)
                                                    ? v.intl.formatToMarkdownString(v.t.y91UXV, {
                                                          newValue: e.keyword_filter.map((e) => `'${e}'`).join(", "),
                                                      })
                                                    : JSON.stringify(e)
                                                : e,
                                        );
                                    break;
                                case F.gGk.AUTO_MODERATION_ADD_KEYWORDS:
                                case F.gGk.AUTO_MODERATION_REMOVE_KEYWORDS:
                                case F.gGk.AUTO_MODERATION_ADD_REGEX_PATTERNS:
                                case F.gGk.AUTO_MODERATION_REMOVE_REGEX_PATTERNS:
                                case F.gGk.AUTO_MODERATION_ADD_ALLOW_LIST:
                                case F.gGk.AUTO_MODERATION_REMOVE_ALLOW_LIST:
                                    if (t.targetType === F.GaG.AUTO_MODERATION_RULE)
                                        return e_(e, (e) =>
                                            null != e && Array.isArray(e)
                                                ? e.map((e) => `'${e}'`).join(", ")
                                                : JSON.stringify(e),
                                        );
                                    break;
                                case F.gGk.AUTO_MODERATION_EXEMPT_CHANNELS:
                                    if (t.targetType === F.GaG.AUTO_MODERATION_RULE)
                                        return e_(
                                            e,
                                            (e) =>
                                                e
                                                    .map(h.A.getChannel)
                                                    .filter((e) => null != e)
                                                    .map((e) => (0, g.m1)(e, M.default, C.A, !0)),
                                            (e) =>
                                                null != e && e.length > 0 ? e.join(", ") : v.intl.string(v.t["K/EdV8"]),
                                        );
                                    break;
                                case F.gGk.AUTO_MODERATION_EXEMPT_ROLES:
                                    if (t.targetType === F.GaG.AUTO_MODERATION_RULE)
                                        return e_(
                                            e,
                                            (e) =>
                                                e
                                                    .map((e) => L.A.getRole(n.id, e))
                                                    .filter((e) => null != e)
                                                    .map((e) => e.name),
                                            (e) =>
                                                null != e && e.length > 0 ? e.join(", ") : v.intl.string(v.t["K/EdV8"]),
                                        );
                                    break;
                                case F.gGk.ROLE_IDS:
                                    if (t.targetType === F.GaG.INVITE)
                                        return e_(e, (e) =>
                                            e
                                                .map((e) => L.A.getRole(n.id, e))
                                                .filter((e) => null != e)
                                                .map((e) => ({ id: e.id, name: e.name })),
                                        );
                                    break;
                                case F.gGk.AVAILABLE_TAGS:
                                    return ec(e);
                                case F.gGk.APPLIED_TAGS:
                                    return eo(e, t);
                                case F.gGk.SCHEDULED_START_TIME:
                                case F.gGk.SCHEDULED_END_TIME:
                                    return e_(e, (e) => (0, U.i$)(i()(new Date(e)), "LLLL"));
                            }
                            return e;
                        })(l, e, t);
                        Array.isArray(r) ? r.forEach((e) => n.push(e)) : n.push(r);
                    }),
                        (e = e.set("changes", n)));
                }
                n.push(e);
            }
        }),
        n
    );
}
function eE(e, t) {
    let n = o.iu("string" == typeof e ? e : 0),
        l = o.iu("string" == typeof t ? t : 0),
        r = o.TF(l, n),
        a = o.TF(n, l),
        s = [],
        i = [];
    for (let e of Object.values(F.xBc)) (o.zy(r, e) && s.push(e), o.zy(a, e) && i.push(e));
    return { added: s, removed: i };
}
function eu(e) {
    return null == e
        ? null
        : {
              id: e.id,
              name: e.name,
              emojiId: 0 !== e.emoji_id ? e.emoji_id : void 0,
              emojiName: e.emoji_name,
              moderated: e.moderated,
          };
}
function eo(e, t) {
    let n = Array.isArray(e.oldValue) ? e.oldValue : [],
        l = Array.isArray(e.newValue) ? e.newValue : [],
        r = h.A.getChannel(t.targetId),
        a = r?.parent_id != null ? h.A.getChannel(r.parent_id) : null,
        s = a?.availableTags ?? [],
        i = {};
    s.forEach((e) => {
        i[e.id] = { name: e.name, emojiId: e.emojiId, emojiName: e.emojiName };
    });
    let E = new Set(n),
        u = new Set(l),
        o = l.filter((e) => !E.has(e)),
        c = n.filter((e) => !u.has(e)),
        _ = [];
    for (let e of o) {
        let t = i[e] ?? { id: e, name: e };
        _.push(new R.QO(F.gGk.AVAILABLE_TAG_ADD, null, t));
    }
    for (let e of c) {
        let t = i[e] ?? { id: e, name: e };
        _.push(new R.QO(F.gGk.AVAILABLE_TAG_DELETE, null, t));
    }
    return _.length > 0 ? _ : e;
}
function ec(e) {
    let { oldValue: t, newValue: n } = e,
        l = Array.isArray(t) ? t : [],
        r = Array.isArray(n) ? n : [];
    if (0 === l.length && 0 === r.length) return e;
    let a = {},
        s = {};
    if (
        (l.forEach((e) => {
            a[e.id] = e;
        }),
        r.forEach((e) => {
            s[e.id] = e;
        }),
        l.length < r.length)
    ) {
        for (let e in s) if (null == a[e]) return new R.QO(F.gGk.AVAILABLE_TAG_ADD, null, eu(s[e]));
    }
    if (l.length > r.length) {
        for (let e in a) if (null == s[e]) return new R.QO(F.gGk.AVAILABLE_TAG_DELETE, null, eu(a[e]));
    }
    for (let e in a) {
        let t = a[e],
            n = s[e];
        if (n?.name !== t.name || n?.emoji_id !== t.emoji_id || n?.emoji_name !== t.emoji_name)
            return new R.QO(F.gGk.AVAILABLE_TAG_EDIT, eu(t), eu(n));
    }
    return e;
}
function e_(e, t, n) {
    let l = e.newValue,
        r = e.oldValue;
    return (
        null != e.newValue && ((l = t(e.newValue)), null != n && null != l && (l = n(l))),
        null != e.oldValue && ((r = t(e.oldValue)), null != n && null != r && (r = n(r))),
        new R.QO(e.key, r || e.oldValue, l || e.newValue)
    );
}
function ed(e, t, n, l, r) {
    let a = null,
        s = n((r = r ?? e.targetId));
    if ((null != s && null != l && (a = l(s)), null == a)) {
        let t = k.A.deletedTargets[e.targetType];
        null != t && null != t[r] && (a = t[r]);
    }
    if (null == a && null != e.changes) {
        let n = e.changes.find((e) => e.key === t);
        null != n && (a = n.newValue || n.oldValue);
    }
    return a ?? r;
}
function eA(e, t, n) {
    let l = e,
        r = null != e ? t(e) : null;
    return (null != r && null != n && (l = n(r)), l);
}
function eg(e, t) {
    return (n) => (null == n.oldValue ? e : t);
}
function eI(e, t) {
    return (n) => (null == n.newValue ? e : t);
}
function eT(e, t, n, l) {
    return (r) => (null != r.newValue && null != r.oldValue ? e : null != r.newValue ? t : null != r.oldValue ? n : l);
}
function eN(e, t) {
    return (n) => (n.newValue ? e : t);
}
function eG(e) {
    return (t) => e[t.newValue];
}
function eO(e, t) {
    return (n) => e[n.newValue] ?? t;
}
