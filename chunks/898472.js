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
        transformLogs: () => es,
    }),
    n(321073));
var l,
    r = n(824120),
    a = n.n(r),
    i = n(536637),
    s = n.n(i),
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
    L = n(734057),
    h = n(317525),
    C = n(994500),
    M = n(287809),
    U = n(5377),
    f = n(735547),
    x = n(661191),
    p = n(427262),
    k = n(523599),
    P = n(652215),
    F = n(746080),
    b = n(890634),
    j = n(539916),
    y = n(988794),
    v = n(146587),
    X = n(290782);
let B = new T.A("AuditLogUtils"),
    V = [d.pJ.DAYS, d.pJ.HOURS, d.pJ.MINUTES, d.pJ.SECONDS];
function H() {
    return { [P.gGk.REASON]: () => v.t["2IW3C5"] };
}
function w(e) {
    switch (e.targetType) {
        case P.GaG.GUILD:
            return {
                [P.gGk.NAME]: () => v.t.CkDiNH,
                [P.gGk.DESCRIPTION]: eI(v.t.RP3Ey3, v.t.QAVj1Y),
                [P.gGk.ICON_HASH]: () => v.t.iLZ8Q9,
                [P.gGk.SPLASH_HASH]: () => v.t["4VV6dn"],
                [P.gGk.DISCOVERY_SPLASH_HASH]: () => v.t["2pds6p"],
                [P.gGk.BANNER_HASH]: eI(v.t.Cxq4zO, v.t["H7eE/9"]),
                [P.gGk.OWNER_ID]: () => v.t["8ltsLT"],
                [P.gGk.REGION]: () => v.t.X9r5Kf,
                [P.gGk.PREFERRED_LOCALE]: () => v.t.UnXuDS,
                [P.gGk.AFK_CHANNEL_ID]: eI(v.t.ClBuA4, v.t["ms+xtL"]),
                [P.gGk.AFK_TIMEOUT]: () => v.t.q21fHa,
                [P.gGk.SYSTEM_CHANNEL_ID]: eI(v.t.H1VXaa, v.t.XhtmxJ),
                [P.gGk.RULES_CHANNEL_ID]: eI(v.t.OI6MG2, v.t.lik3tI),
                [P.gGk.PUBLIC_UPDATES_CHANNEL_ID]: eI(v.t.YxBKrY, v.t.Ehsnij),
                [P.gGk.MFA_LEVEL]: eG({ [P.EkJ.NONE]: v.t.voaCCQ, [P.EkJ.ELEVATED]: v.t.pRNVwz }),
                [P.gGk.WIDGET_ENABLED]: eN(v.t.ADIty8, v.t.nf58VY),
                [P.gGk.WIDGET_CHANNEL_ID]: eI(v.t["6SBsDc"], v.t.deQ5wO),
                [P.gGk.VERIFICATION_LEVEL]: eG({
                    [P.PvD.NONE]: v.t.W27rsc,
                    [P.PvD.LOW]: v.t["V8P+Pw"],
                    [P.PvD.MEDIUM]: v.t.ERQFau,
                    [P.PvD.HIGH]: v.t["83fN0j"],
                    [P.PvD.VERY_HIGH]: v.t.PnkQJE,
                }),
                [P.gGk.DEFAULT_MESSAGE_NOTIFICATIONS]: eG({
                    [P.orn.ALL_MESSAGES]: v.t.LDi76A,
                    [P.orn.ONLY_MENTIONS]: v.t["6K83ba"],
                }),
                [P.gGk.VANITY_URL_CODE]: eI(v.t.Zplsov, v.t.u6cArh),
                [P.gGk.EXPLICIT_CONTENT_FILTER]: eG({
                    [P.gh6.DISABLED]: v.t.fmOeL3,
                    [P.gh6.MEMBERS_WITHOUT_ROLES]: v.t["4FghYw"],
                    [P.gh6.ALL_MEMBERS]: v.t.olyrSm,
                }),
                [P.gGk.PREMIUM_PROGRESS_BAR_ENABLED]: eN(v.t.rBT0sn, v.t["gc+te5"]),
                [P.gGk.AUTO_MODERATION_TRIGGERED_RULE_NAME]: () => v.t.YbouFH,
                [P.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATIONS]: () => v.t.g3DMjB,
                [P.gGk.SYSTEM_CHANNEL_FLAG_PREMIUM_SUBSCRIPTIONS]: () => v.t["+fQAel"],
                [P.gGk.SYSTEM_CHANNEL_FLAG_REMINDER_NOTIFICATIONS]: () => v.t.E1fc4v,
                [P.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATION_REPLIES]: () => v.t.XbwtSA,
                ...H(),
            };
        case P.GaG.CHANNEL:
        case P.GaG.CHANNEL_OVERWRITE:
            return {
                [P.gGk.NAME]: eg(v.t.f8Rh0U, v.t.ebD4Qp),
                [P.gGk.POSITION]: eg(v.t.isS8te, v.t.t5uBis),
                [P.gGk.PARENT_ID]: eT(v.t.UzQe83, v.t["XbS++5"], v.t.JmRY4R),
                [P.gGk.TOPIC]: eT(v.t.esQcxn, v.t["m+veAn"], v.t["ws/1FA"]),
                [P.gGk.BITRATE]: eg(v.t.fw81ak, v.t.MFNlgZ),
                [P.gGk.RTC_REGION_OVERRIDE]: eT(v.t["6kajxx"], v.t.eGOlmU, v.t["0JMZdz"]),
                [P.gGk.USER_LIMIT]: eg(v.t.wk5t7p, v.t.XgjCEh),
                [P.gGk.RATE_LIMIT_PER_USER]: eg(v.t["7lirhF"], v.t.j4CCJR),
                [P.gGk.APPLICATION_ID]: eg(v.t.fnhin8, v.t.mcNs5B),
                [P.gGk.PERMISSIONS_RESET]: () => v.t["+vSBFY"],
                [P.gGk.PERMISSIONS_GRANTED]: () => v.t.EKLJv8,
                [P.gGk.PERMISSIONS_DENIED]: () => v.t.U3rO5X,
                [P.gGk.REASON]: () => v.t["2IW3C5"],
                [P.gGk.NSFW]: eN(v.t.H8Ri2Y, v.t.WW6cJw),
                [P.gGk.TYPE]: eg(v.t.Vn5zn2, v.t.aq4uWI),
                [P.gGk.VIDEO_QUALITY_MODE]: eg(v.t.e68fAU, v.t.djbES0),
                [P.gGk.DEFAULT_AUTO_ARCHIVE_DURATION]: eg(v.t.nYz2mg, v.t.oczvRI),
                [P.gGk.DEFAULT_THREAD_RATE_LIMIT_PER_USER]: eT(v.t.tOJ8h7, v.t.WaSgzk, v.t["lj+A4u"]),
                [P.gGk.FLAGS]: () => v.t.ImCQko,
                [P.gGk.AVAILABLE_TAG_ADD]: () => v.t.H86QQU,
                [P.gGk.AVAILABLE_TAG_EDIT]: () => v.t.YtUzls,
                [P.gGk.AVAILABLE_TAG_DELETE]: () => v.t["8QOseg"],
                [P.gGk.LINKED_LOBBY]: eI(v.t["+/3TkD"], v.t["5kDYS3"]),
            };
        case P.GaG.USER:
            return {
                [P.gGk.NICK]: eT(v.t.qXDsHv, v.t["m+qury"], v.t.DvLvjF),
                [P.gGk.DEAF]: eN(v.t.mArLlW, v.t.ddvVYG),
                [P.gGk.MUTE]: eN(v.t["bxs/lS"], v.t.FjecQM),
                [P.gGk.ROLES_REMOVE]: () => v.t["+2SDWV"],
                [P.gGk.ROLES_ADD]: () => v.t["B3/3IJ"],
                [P.gGk.PRUNE_DELETE_DAYS]: () => v.t["+Cvc+D"],
                [P.gGk.COMMUNICATION_DISABLED_UNTIL]: eT(v.t.LXTQr5, v.t.LXTQr5, v.t.ULSdnE),
                [P.gGk.BYPASSES_VERIFICATION]: eN(v.t.NBPBui, v.t.zATost),
                [P.gGk.AUTO_MODERATION_TRIGGERED_RULE_NAME]: () => v.t.YbouFH,
                ...H(),
            };
        case P.GaG.ROLE:
            return {
                [P.gGk.NAME]: eg(v.t.QBmlaD, v.t["Lfs4r+"]),
                [P.gGk.DESCRIPTION]: eg(v.t.XeYKWJ, v.t.PSfeIj),
                [P.gGk.PERMISSIONS_GRANTED]: () => v.t["9i/DvE"],
                [P.gGk.PERMISSIONS_DENIED]: () => v.t.pa1ZVh,
                [P.gGk.COLOR]: eO({ "#000000": v.t.TK6E1H }, v.t["2FQFiw"]),
                [P.gGk.COLORS]: (e) => (null == e.newValue.secondary_color ? v.t.U44ttm : v.t["WnSwL/"]),
                [P.gGk.HOIST]: eN(v.t.gWfe24, v.t["+tb8kN"]),
                [P.gGk.MENTIONABLE]: eN(v.t.LL8VFF, v.t.Z7xzmC),
                [P.gGk.ICON_HASH]: () => v.t["iEE79/"],
                [P.gGk.UNICODE_EMOJI]: () => v.t.KiLMM0,
                ...H(),
            };
        case P.GaG.ONBOARDING_PROMPT:
            return {
                ...H(),
                [P.gGk.TITLE]: eg(v.t["sNpuy/"], v.t["3Ukc/g"]),
                [P.gGk.DESCRIPTION]: eg(v.t.PP1q0x, v.t.z7pYLg),
                [P.gGk.OPTIONS]: () => v.t["3G5C9+"],
                [P.gGk.SINGLE_SELECT]: eN(v.t.v4WnR3, v.t["6Qg3uC"]),
                [P.gGk.REQUIRED]: eN(v.t["0MPAM6"], v.t.pwsXir),
            };
        case P.GaG.GUILD_ONBOARDING:
            return {
                ...H(),
                [P.gGk.DEFAULT_CHANNEL_IDS]: () => v.t["8M+D2s"],
                [P.gGk.ENABLE_DEFAULT_CHANNELS]: eN(v.t["EYd/ls"], v.t["36OZeQ"]),
                [P.gGk.ENABLE_ONBOARDING_PROMPTS]: eN(v.t.V3u8PV, v.t["r66lc/"]),
                [P.gGk.ENABLED]: eN(v.t.SODVIs, v.t.u8HY5U),
                [P.gGk.MODE]: eG({ [j.SD.ONBOARDING_ADVANCED]: v.t.JbzVsh, [j.SD.ONBOARDING_DEFAULT]: v.t.aCgU0S }),
            };
        case P.GaG.HOME_SETTINGS:
            return {
                ...H(),
                [P.gGk.WELCOME_MESSAGE]: () => v.t.dKQ1xd,
                [P.gGk.NEW_MEMBER_ACTIONS]: () => v.t.jDUIno,
                [P.gGk.RESOURCE_CHANNELS]: () => v.t.SIX0mr,
            };
        case P.GaG.INVITE:
            return {
                [P.gGk.CODE]: () => v.t.rrRHgb,
                [P.gGk.CHANNEL_ID]: () => v.t.Q1vd5q,
                [P.gGk.MAX_USES]: eO({ 0: v.t.Yx8LNm }, v.t["3ygnwU"]),
                [P.gGk.MAX_AGE]: eO({ [v.intl.string(v.t.PqEzn8)]: v.t.uWrLvw }, v.t["Q+5kcO"]),
                [P.gGk.TEMPORARY]: eN(v.t.MWp6H7, v.t.omiqTH),
                [P.gGk.FLAGS]: eG({ [u.Q.IS_GUEST_INVITE]: v.t.XYZMbL }),
                [P.gGk.ROLE_IDS]: () => v.t.gb1Owj,
                ...H(),
            };
        case P.GaG.WEBHOOK:
            return {
                [P.gGk.CHANNEL_ID]: eg(v.t.jhPprR, v.t.ar4qYO),
                [P.gGk.NAME]: eg(v.t.ZVGrzU, v.t.tywdZR),
                [P.gGk.AVATAR_HASH]: () => v.t.KB52Uj,
                [P.gGk.REASON]: () => v.t["2IW3C5"],
            };
        case P.GaG.EMOJI:
            return { [P.gGk.NAME]: eg(v.t.ahU1o5, v.t["wxs+vZ"]), ...H() };
        case P.GaG.STICKER:
            return {
                [P.gGk.NAME]: eg(v.t.cdl0Yo, v.t.o3W2ly),
                [P.gGk.TAGS]: eg(v.t["zwL+S2"], v.t["VYfKA+"]),
                [P.gGk.DESCRIPTION]: eg(v.t.XeYKWJ, v.t.PSfeIj),
                ...H(),
            };
        case P.GaG.INTEGRATION:
            return {
                [P.gGk.ENABLE_EMOTICONS]: eN(v.t.FI0m5x, v.t.olpKC6),
                [P.gGk.EXPIRE_BEHAVIOR]: eG({ 0: v.t["1Bb1+u"], 1: v.t.vjlW6m }),
                [P.gGk.EXPIRE_GRACE_PERIOD]: () => v.t.iovXMa,
                ...H(),
            };
        case P.GaG.STAGE_INSTANCE:
            return {
                [P.gGk.TOPIC]: eg(v.t["m+veAn"], v.t.esQcxn),
                [P.gGk.PRIVACY_LEVEL]: eG({ [y.dD.GUILD_ONLY]: v.t["EC+CDt"], [y.dD.PUBLIC]: v.t["pK/WG0"] }),
                ...H(),
            };
        case P.GaG.GUILD_SCHEDULED_EVENT:
            return {
                [P.gGk.NAME]: () => v.t["21EXHW"],
                [P.gGk.DESCRIPTION]: () => v.t.Vm1ofw,
                [P.gGk.PRIVACY_LEVEL]: eG({ [y.dD.GUILD_ONLY]: v.t["EC+CDt"], [y.dD.PUBLIC]: v.t["pK/WG0"] }),
                [P.gGk.STATUS]: eG({
                    [y.XG.SCHEDULED]: v.t.hXKDgq,
                    [y.XG.ACTIVE]: v.t.lRX1nz,
                    [y.XG.COMPLETED]: v.t["/eFIhq"],
                    [y.XG.CANCELED]: v.t.NWIYhj,
                }),
                [P.gGk.ENTITY_TYPE]: eG({
                    [y.Ps.NONE]: v.t["6sO3Ss"],
                    [y.Ps.STAGE_INSTANCE]: v.t["Wo+s1y"],
                    [y.Ps.VOICE]: v.t.XCVaIL,
                    [y.Ps.EXTERNAL]: v.t.IvhAj2,
                }),
                [P.gGk.CHANNEL_ID]: eI(v.t.yJBIcX, v.t["+PqSsi"]),
                [P.gGk.LOCATION]: eI(v.t.GaMBHy, v.t.PsICk0),
                [P.gGk.IMAGE_HASH]: eI(v.t.S3vcRK, v.t.KQu47I),
                ...H(),
            };
        case P.GaG.GUILD_SCHEDULED_EVENT_EXCEPTION:
            return {
                [P.gGk.SCHEDULED_START_TIME]: eI(v.t.zMIYVg, v.t.fzF8Gd),
                [P.gGk.SCHEDULED_END_TIME]: eI(v.t.vONSQA, v.t.IlIti3),
                [P.gGk.IS_CANCELED]: (e) => {
                    if (null != e.oldValue || !0 === e.newValue) {
                        if (!e.oldValue && e.newValue) return v.t["7RkicW"];
                        else if (e.oldValue && !e.newValue) return v.t.dRNTWW;
                    }
                },
                ...H(),
            };
        case P.GaG.THREAD:
            return {
                [P.gGk.PARENT_ID]: eI(v.t.NeUd53, v.t["p/Rd4u"]),
                [P.gGk.NAME]: eg(v.t.tUKRzX, v.t.kPCHON),
                [P.gGk.ARCHIVED]: eN(v.t.jDi9FK, v.t.F6dvbT),
                [P.gGk.LOCKED]: eN(v.t.JSy1QW, v.t.C7Jgo8),
                [P.gGk.INVITABLE]: eN(v.t.dxNUs9, v.t.biJvYG),
                [P.gGk.AUTO_ARCHIVE_DURATION]: eg(v.t.LuaG3y, v.t["18d9qr"]),
                [P.gGk.RATE_LIMIT_PER_USER]: eg(v.t["7lirhF"], v.t.j4CCJR),
                [P.gGk.FLAGS]: () => v.t.sSAQtj,
                [P.gGk.AVAILABLE_TAG_ADD]: () => v.t.H86QQU,
                [P.gGk.AVAILABLE_TAG_DELETE]: () => v.t["8QOseg"],
                ...H(),
            };
        case P.GaG.APPLICATION_COMMAND:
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
        case P.GaG.AUTO_MODERATION_RULE:
            return {
                [P.gGk.NAME]: () => v.t.XwxAJT,
                [P.gGk.AUTO_MODERATION_TRIGGER_TYPE]: () => v.t.fx0pyl,
                [P.gGk.AUTO_MODERATION_EVENT_TYPE]: () => v.t["46Y+L5"],
                [P.gGk.AUTO_MODERATION_ACTIONS]: () => v.t["8efxfv"],
                [P.gGk.AUTO_MODERATION_ENABLED]: (e) => (!0 === (e.newValue ?? e.oldValue) ? v.t.fCmxC2 : v.t.Wrg9Jn),
                [P.gGk.AUTO_MODERATION_EXEMPT_ROLES]: () => v.t.TRb7Nx,
                [P.gGk.AUTO_MODERATION_EXEMPT_CHANNELS]: () => v.t.mzitLE,
                [P.gGk.AUTO_MODERATION_TRIGGER_METADATA]: () => v.t["h/lM65"],
                [P.gGk.AUTO_MODERATION_ADD_KEYWORDS]: () => v.t["9V2yaC"],
                [P.gGk.AUTO_MODERATION_REMOVE_KEYWORDS]: () => v.t["4Qe9ny"],
                [P.gGk.AUTO_MODERATION_ADD_REGEX_PATTERNS]: () => v.t.GyZtxp,
                [P.gGk.AUTO_MODERATION_REMOVE_REGEX_PATTERNS]: () => v.t.OQDadc,
                [P.gGk.AUTO_MODERATION_ADD_ALLOW_LIST]: () => v.t["FvvR+K"],
                [P.gGk.AUTO_MODERATION_REMOVE_ALLOW_LIST]: () => v.t.p5nSvy,
                ...H(),
            };
        case P.GaG.GUILD_SOUNDBOARD:
            return {
                [P.gGk.NAME]: eg(v.t.VOtRSO, v.t.OK7B8E),
                [P.gGk.VOLUME]: eg(v.t.igrDB9, v.t.L5lDFJ),
                [P.gGk.EMOJI_NAME]: eT(v.t.IIanaY, v.t["z4w4U/"], v.t.V8TfyU),
                [P.gGk.EMOJI_ID]: eT(v.t.ainxMB, v.t["2NPsYu"], v.t["8crtns"]),
                ...H(),
            };
        case P.GaG.VOICE_CHANNEL_STATUS:
            return { [P.gGk.STATUS]: () => v.t.HyCSnI, ...H() };
        case P.GaG.GUILD_MEMBER_VERIFICATION:
            return {
                [P.gGk.VERIFICATION_ENABLED]: (e) => (!0 === e.newValue ? v.t.fnkzDY : v.t.WYT6ka),
                [P.gGk.MANUAL_APPROVAL_ENABLED]: (e) => (!0 === e.newValue ? v.t.jzSvVd : v.t.WxyOtj),
                ...H(),
            };
        case P.GaG.GUILD_PROFILE:
            return {
                [P.gGk.DESCRIPTION]: () => v.t.nsUZKY,
                [P.gGk.BRAND_COLOR_PRIMARY]: () => v.t.qe9mgN,
                [P.gGk.CUSTOM_BANNER_HASH]: () => v.t["04b5KC"],
                [P.gGk.TRAITS]: () => v.t.dEy9WO,
                [P.gGk.GAME_APPLICATION_IDS]: () => v.t["8BOT3x"],
                [P.gGk.VISIBILITY]: () => v.t.bCl1Ep,
                [P.gGk.SERVER_TAG]: eI(v.t.ix1dnX, v.t["4LKpKb"]),
            };
        default:
            return H();
    }
}
let W = {
    [P.GaG.CHANNEL]: { [P.gGk.ID]: !0, [P.gGk.PERMISSION_OVERWRITES]: !0 },
    [P.GaG.CHANNEL_OVERWRITE]: { [P.gGk.TYPE]: !0, [P.gGk.ID]: !0, [P.gGk.PERMISSION_OVERWRITES]: !0 },
    [P.GaG.INVITE]: { [P.gGk.INVITER_ID]: !0, [P.gGk.USES]: !0 },
    [P.GaG.WEBHOOK]: { [P.gGk.TYPE]: !0, [P.gGk.APPLICATION_ID]: !0 },
    [P.GaG.INTEGRATION]: { [P.gGk.TYPE]: !0, [P.gGk.NAME]: !0 },
    [P.GaG.THREAD]: { [P.gGk.ID]: !0, [P.gGk.TYPE]: !0 },
    [P.GaG.STICKER]: {
        [P.gGk.ID]: !0,
        [P.gGk.TYPE]: !0,
        [P.gGk.ASSET]: !0,
        [P.gGk.FORMAT_TYPE]: !0,
        [P.gGk.AVAILABLE]: !0,
        [P.gGk.GUILD_ID]: !0,
    },
    [P.GaG.GUILD_HOME]: { [P.gGk.ENTITY_TYPE]: !0 },
    [P.GaG.GUILD_ONBOARDING]: { [P.gGk.PROMPTS]: !0 },
    [P.GaG.GUILD_SOUNDBOARD]: { [P.gGk.ID]: !0, [P.gGk.SOUND_ID]: !0 },
};
function Y(e, t) {
    if (t.key === P.gGk.PARENT_ID && (e.action === P.F_X.CHANNEL_DELETE || e.action === P.F_X.THREAD_DELETE)) return !1;
    if (
        e.actionType === P.RWi.DELETE &&
        e.action !== P.F_X.MEMBER_BAN_ADD &&
        e.action !== P.F_X.MEMBER_KICK &&
        e.action !== P.F_X.MEMBER_PRUNE
    )
        return t.key !== P.gGk.REASON;
    let n = W[e.targetType];
    return null != n && !0 === n[t.key];
}
function K(e) {
    let { changes: t } = e;
    return null != t && t.some((t) => !Y(e, t));
}
let z = () => [
    { value: P.F_X.ALL, label: v.intl.string(v.t.QxEVcv), valueLabel: v.intl.string(v.t.an9Ry3) },
    { value: P.F_X.GUILD_UPDATE, label: v.intl.string(v.t["5INZa3"]) },
    { value: P.F_X.CHANNEL_CREATE, label: v.intl.string(v.t["2uh4vJ"]) },
    { value: P.F_X.CHANNEL_UPDATE, label: v.intl.string(v.t.mGsBLV) },
    { value: P.F_X.CHANNEL_DELETE, label: v.intl.string(v.t.hCHzAr) },
    { value: P.F_X.CHANNEL_OVERWRITE_CREATE, label: v.intl.string(v.t["8TnAMP"]) },
    { value: P.F_X.CHANNEL_OVERWRITE_UPDATE, label: v.intl.string(v.t.Jqx0Bi) },
    { value: P.F_X.CHANNEL_OVERWRITE_DELETE, label: v.intl.string(v.t.gBXOr4) },
    { value: P.F_X.CHANNEL_POSITION_UPDATE, label: v.intl.string(v.t.hKfSwp) },
    { value: P.F_X.MEMBER_KICK, label: v.intl.string(v.t["Q1/hN8"]) },
    { value: P.F_X.MEMBER_PRUNE, label: v.intl.string(v.t.tOTTja) },
    { value: P.F_X.MEMBER_BAN_ADD, label: v.intl.string(v.t["NfPn+e"]) },
    { value: P.F_X.MEMBER_BAN_REMOVE, label: v.intl.string(v.t.XCsGfI) },
    { value: P.F_X.MEMBER_UPDATE, label: v.intl.string(v.t["F/jmNJ"]) },
    { value: P.F_X.MEMBER_ROLE_UPDATE, label: v.intl.string(v.t.zAveSI) },
    { value: P.F_X.MEMBER_MOVE, label: v.intl.string(v.t.QshteR) },
    { value: P.F_X.MEMBER_DISCONNECT, label: v.intl.string(v.t.Z45os7) },
    { value: P.F_X.BOT_ADD, label: v.intl.string(v.t.vuH24Z) },
    { value: P.F_X.THREAD_CREATE, label: v.intl.string(v.t["+zl0DG"]) },
    { value: P.F_X.THREAD_UPDATE, label: v.intl.string(v.t.rbIry3) },
    { value: P.F_X.THREAD_DELETE, label: v.intl.string(v.t.hFjNEA) },
    { value: P.F_X.ROLE_CREATE, label: v.intl.string((0, I.dU)(v.t.AbxKtv, X.default["Cqw/LE"])) },
    { value: P.F_X.ROLE_UPDATE, label: v.intl.string(v.t.t3Z6sU) },
    { value: P.F_X.ROLE_DELETE, label: v.intl.string(v.t.YsFpa4) },
    { value: P.F_X.ROLE_POSITION_UPDATE, label: v.intl.string(v.t["g+lLUV"]) },
    { value: P.F_X.ONBOARDING_PROMPT_CREATE, label: v.intl.string(v.t.ZV9tqc) },
    { value: P.F_X.ONBOARDING_PROMPT_UPDATE, label: v.intl.string(v.t.PcOdvX) },
    { value: P.F_X.ONBOARDING_PROMPT_DELETE, label: v.intl.string(v.t["+r33Na"]) },
    { value: P.F_X.ONBOARDING_CREATE, label: v.intl.string(v.t.uDADde) },
    { value: P.F_X.ONBOARDING_UPDATE, label: v.intl.string(v.t.J1H1wg) },
    { value: P.F_X.HOME_SETTINGS_CREATE, label: v.intl.string(v.t.Di4cvI) },
    { value: P.F_X.HOME_SETTINGS_UPDATE, label: v.intl.string(v.t.tzyrJH) },
    { value: P.F_X.INVITE_CREATE, label: v.intl.string(v.t["0BNJdX"]) },
    { value: P.F_X.INVITE_UPDATE, label: v.intl.string(v.t["o++obV"]) },
    { value: P.F_X.INVITE_DELETE, label: v.intl.string(v.t.iP40Az) },
    { value: P.F_X.WEBHOOK_CREATE, label: v.intl.string(v.t["tBF4+S"]) },
    { value: P.F_X.WEBHOOK_UPDATE, label: v.intl.string(v.t.eV3McO) },
    { value: P.F_X.WEBHOOK_DELETE, label: v.intl.string(v.t.AAL3K1) },
    { value: P.F_X.EMOJI_CREATE, label: v.intl.string(v.t.RuWm0V) },
    { value: P.F_X.EMOJI_UPDATE, label: v.intl.string(v.t.WzdUY7) },
    { value: P.F_X.EMOJI_DELETE, label: v.intl.string(v.t.c3dK2L) },
    { value: P.F_X.MESSAGE_DELETE, label: v.intl.string(v.t.daTfXh) },
    { value: P.F_X.MESSAGE_BULK_DELETE, label: v.intl.string(v.t.nrBxeh) },
    { value: P.F_X.MESSAGE_PIN, label: v.intl.string(v.t.MUldyN) },
    { value: P.F_X.MESSAGE_UNPIN, label: v.intl.string(v.t.n4zKhA) },
    { value: P.F_X.INTEGRATION_CREATE, label: v.intl.string(v.t.deNm8x) },
    { value: P.F_X.INTEGRATION_UPDATE, label: v.intl.string(v.t.HT7Sfg) },
    { value: P.F_X.INTEGRATION_DELETE, label: v.intl.string(v.t["+kJ09q"]) },
    { value: P.F_X.STICKER_CREATE, label: v.intl.string(v.t["3DzNjU"]) },
    { value: P.F_X.STICKER_UPDATE, label: v.intl.string(v.t.tdhW5b) },
    { value: P.F_X.STICKER_DELETE, label: v.intl.string(v.t["+ZhGOk"]) },
    { value: P.F_X.STAGE_INSTANCE_CREATE, label: v.intl.string(v.t.sPbjA6) },
    { value: P.F_X.STAGE_INSTANCE_UPDATE, label: v.intl.string(v.t.cW9LfJ) },
    { value: P.F_X.STAGE_INSTANCE_DELETE, label: v.intl.string(v.t["U1r+yD"]) },
    { value: P.F_X.GUILD_SCHEDULED_EVENT_CREATE, label: v.intl.string(v.t.H81Zyy) },
    { value: P.F_X.GUILD_SCHEDULED_EVENT_UPDATE, label: v.intl.string(v.t["FM69l+"]) },
    { value: P.F_X.GUILD_SCHEDULED_EVENT_DELETE, label: v.intl.string(v.t.Rq28Bh) },
    { value: P.F_X.APPLICATION_COMMAND_PERMISSION_UPDATE, label: v.intl.string(v.t.iPdFOt) },
    { value: P.F_X.AUTO_MODERATION_BLOCK_MESSAGE, label: v.intl.string(v.t.gNq5z6) },
    { value: P.F_X.AUTO_MODERATION_RULE_CREATE, label: v.intl.string((0, I.dU)(v.t.f72Zqb, X.default.SrKhaY)) },
    { value: P.F_X.AUTO_MODERATION_RULE_UPDATE, label: v.intl.string(v.t.XeqIiv) },
    { value: P.F_X.AUTO_MODERATION_RULE_DELETE, label: v.intl.string(v.t.syAApU) },
    { value: P.F_X.GUILD_HOME_FEATURE_ITEM, label: v.intl.string(v.t.lhG5KN) },
    { value: P.F_X.GUILD_HOME_REMOVE_ITEM, label: v.intl.string(v.t.lRPRwS) },
    { value: P.F_X.SOUNDBOARD_SOUND_CREATE, label: v.intl.string(v.t.yoRi5r) },
    { value: P.F_X.SOUNDBOARD_SOUND_UPDATE, label: v.intl.string(v.t.uKlG0Z) },
    { value: P.F_X.SOUNDBOARD_SOUND_DELETE, label: v.intl.string(v.t.gq0iCT) },
    { value: P.F_X.VOICE_CHANNEL_STATUS_CREATE, label: v.intl.string(v.t.rGr0YM) },
    { value: P.F_X.VOICE_CHANNEL_STATUS_DELETE, label: v.intl.string(v.t.V9PEQ4) },
];
function J(e, t) {
    return null != t.changes ? t.changes.find((t) => t.key === e) : null;
}
function Q(e, t) {
    return null != t.changes ? t.changes.filter((t) => t.key === e) : [];
}
function q(e) {
    let t = z().find((t) => t.value === e.action);
    return null != J(P.gGk.COMMUNICATION_DISABLED_UNTIL, e) ? v.intl.string(v.t.z3wbj8) : (t?.label ?? null);
}
let Z = {
    [d.pJ.SECONDS]: (e) => v.intl.formatToPlainString(v.t.geSp4K, { seconds: e }),
    [d.pJ.MINUTES]: (e) => v.intl.formatToPlainString(v.t.iXLF9W, { minutes: e }),
    [d.pJ.HOURS]: (e) => v.intl.formatToPlainString(v.t.xCjYxK, { hours: e }),
    [d.pJ.DAYS]: (e) => v.intl.formatToPlainString(v.t["k2UNz+"], { days: e }),
};
function $(e) {
    let t = J(P.gGk.COMMUNICATION_DISABLED_UNTIL, e),
        n = Q(P.gGk.ROLES_ADD, e).length > 0,
        l = Q(P.gGk.ROLES_REMOVE, e).length > 0;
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
    let t = Q(P.gGk.ROLES_ADD, e),
        n = Q(P.gGk.ROLES_REMOVE, e),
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
        case P.F_X.GUILD_UPDATE:
            return v.t.LjZO31;
        case P.F_X.CHANNEL_CREATE:
            let t = null != e.changes ? e.changes.find((e) => e.key === P.gGk.TYPE) : null;
            if (null == t) throw Error("[AuditLog] Could not find type change for channel create");
            switch (t.newValue) {
                case P.rbe.GUILD_STAGE_VOICE:
                    return v.t["OKp4+o"];
                case P.rbe.GUILD_VOICE:
                    return v.t.NPOy4G;
                case P.rbe.GUILD_CATEGORY:
                    return v.t.T3KIjz;
                case P.rbe.GUILD_FORUM:
                    return v.t.VvNgHX;
                case P.rbe.GUILD_MEDIA:
                    return v.t["4NWSxa"];
                case P.rbe.GUILD_ANNOUNCEMENT:
                    return v.t.eYP6UV;
                default:
                    return v.t.wrYNG2;
            }
        case P.F_X.CHANNEL_UPDATE:
            return v.t.nTYk6B;
        case P.F_X.CHANNEL_DELETE:
            return v.t.ynfvkm;
        case P.F_X.CHANNEL_OVERWRITE_CREATE:
            return v.t.l5Cu1a;
        case P.F_X.CHANNEL_OVERWRITE_UPDATE:
            return v.t.uhtbNU;
        case P.F_X.CHANNEL_OVERWRITE_DELETE:
            return v.t["HASt/3"];
        case P.F_X.CHANNEL_POSITION_UPDATE:
            return v.t.d3aX5b;
        case P.F_X.MEMBER_KICK:
            return v.t.B5hDZX;
        case P.F_X.MEMBER_PRUNE:
            return v.t.qKOZTP;
        case P.F_X.MEMBER_BAN_ADD:
            return v.t["XklUm/"];
        case P.F_X.MEMBER_BAN_REMOVE:
            return v.t.o3Y6HD;
        case P.F_X.MEMBER_UPDATE:
            return v.t.pznhLN;
        case P.F_X.MEMBER_ROLE_UPDATE:
            return v.t.Vngfia;
        case P.F_X.MEMBER_MOVE:
            return et(e, { legacy: v.t.Yt6NkU, named: v.t.VW2XVd, users: v.t.hEqea3, usersOverflow: v.t.qXazAb });
        case P.F_X.MEMBER_DISCONNECT:
            return et(e, { legacy: v.t.K4eCZw, named: v.t.tTwGD8, users: v.t.lODaeu, usersOverflow: v.t.xuGjhY });
        case P.F_X.BOT_ADD:
            return v.t.fWvX0G;
        case P.F_X.ROLE_CREATE:
            return v.t.UTLTx6;
        case P.F_X.ROLE_UPDATE:
            return v.t.NRbN18;
        case P.F_X.ROLE_DELETE:
            return v.t["4s63tb"];
        case P.F_X.ROLE_POSITION_UPDATE:
            return v.t.jZeaoW;
        case P.F_X.INVITE_CREATE:
            return v.t.YHOXWy;
        case P.F_X.INVITE_UPDATE:
            return v.t.ja3kGS;
        case P.F_X.INVITE_DELETE:
            return v.t["3n/iWk"];
        case P.F_X.WEBHOOK_CREATE:
            return v.t.MhYhil;
        case P.F_X.WEBHOOK_UPDATE:
            return v.t["6GTlWB"];
        case P.F_X.WEBHOOK_DELETE:
            return v.t.in0VjZ;
        case P.F_X.EMOJI_CREATE:
            return v.t["7vekRO"];
        case P.F_X.EMOJI_UPDATE:
            return v.t.IsCKfh;
        case P.F_X.EMOJI_DELETE:
            return v.t.JnUaVG;
        case P.F_X.STICKER_CREATE:
            return v.t.DRZifq;
        case P.F_X.STICKER_UPDATE:
            return v.t.bhujGc;
        case P.F_X.STICKER_DELETE:
            return v.t.rGEP9U;
        case P.F_X.MESSAGE_DELETE:
            return v.t["HPkD+M"];
        case P.F_X.MESSAGE_BULK_DELETE:
            return v.t["3RIvLE"];
        case P.F_X.MESSAGE_PIN:
            return v.t.Yna7E7;
        case P.F_X.MESSAGE_UNPIN:
            return v.t.NCxXUW;
        case P.F_X.INTEGRATION_CREATE:
            return v.t.HYvCb3;
        case P.F_X.INTEGRATION_UPDATE:
            return v.t.ibCCOS;
        case P.F_X.INTEGRATION_DELETE:
            return v.t["8zScWY"];
        case P.F_X.STAGE_INSTANCE_CREATE:
            return v.t["n7x/DF"];
        case P.F_X.STAGE_INSTANCE_UPDATE:
            return v.t["0hQYU4"];
        case P.F_X.STAGE_INSTANCE_DELETE:
            if (null != e.userId) return v.t["Oi/in9"];
            return v.t["7ZIFm9"];
        case P.F_X.GUILD_SCHEDULED_EVENT_CREATE:
            return v.t.S7k52p;
        case P.F_X.GUILD_SCHEDULED_EVENT_UPDATE:
            return v.t.ebTK11;
        case P.F_X.GUILD_SCHEDULED_EVENT_DELETE:
            return v.t["/ARPKQ"];
        case P.F_X.GUILD_SCHEDULED_EVENT_EXCEPTION_CREATE:
        case P.F_X.GUILD_SCHEDULED_EVENT_EXCEPTION_UPDATE:
            return v.t["8qCI36"];
        case P.F_X.GUILD_SCHEDULED_EVENT_EXCEPTION_DELETE:
            return v.t.zYb2da;
        case P.F_X.THREAD_CREATE:
            let n = null != e.changes ? e.changes.find((e) => e.key === P.gGk.TYPE) : null;
            if (null == n) throw Error("[AuditLog] Could not find type change for thread create");
            switch (n.newValue) {
                case P.rbe.PRIVATE_THREAD:
                    return v.t.Br0y5w;
                case P.rbe.ANNOUNCEMENT_THREAD:
                    return v.t["6uaMmO"];
                default:
                    return v.t["2cxQ7G"];
            }
        case P.F_X.THREAD_UPDATE:
            return v.t.PSsy4t;
        case P.F_X.THREAD_DELETE:
            return v.t.s3Khn8;
        case P.F_X.APPLICATION_COMMAND_PERMISSION_UPDATE:
            return v.t.uzCqBm;
        case P.F_X.AUTO_MODERATION_BLOCK_MESSAGE:
            return v.t.NqWv2K;
        case P.F_X.AUTO_MODERATION_FLAG_TO_CHANNEL:
            if (e.options?.auto_moderation_rule_trigger_type === b.uh.USER_PROFILE.toString()) return v.t.YQsjej;
            return v.t.SD0PwJ;
        case P.F_X.AUTO_MODERATION_USER_COMMUNICATION_DISABLED:
            return v.t.Vk4TwX;
        case P.F_X.AUTO_MODERATION_QUARANTINE_USER:
            return v.t["/W5u5o"];
        case P.F_X.CREATOR_MONETIZATION_REQUEST_CREATED:
            return v.t.ONvWyr;
        case P.F_X.CREATOR_MONETIZATION_TERMS_ACCEPTED:
            return v.t["ryGLk+"];
        case P.F_X.AUTO_MODERATION_RULE_CREATE:
            return v.t["NKljj+"];
        case P.F_X.AUTO_MODERATION_RULE_UPDATE:
            return v.t["3wEA9u"];
        case P.F_X.AUTO_MODERATION_RULE_DELETE:
            return v.t.umua3n;
        case P.F_X.ONBOARDING_PROMPT_CREATE:
            return v.t["/8A1g2"];
        case P.F_X.ONBOARDING_PROMPT_UPDATE:
            return v.t.ArIrWI;
        case P.F_X.ONBOARDING_PROMPT_DELETE:
            return v.t.IuBTao;
        case P.F_X.ONBOARDING_CREATE:
            return v.t["wDaq3/"];
        case P.F_X.ONBOARDING_UPDATE:
            return v.t["yONu/l"];
        case P.F_X.HOME_SETTINGS_CREATE:
            return v.t.dSdCjG;
        case P.F_X.HOME_SETTINGS_UPDATE:
            return v.t.XHE8qv;
        case P.F_X.GUILD_HOME_FEATURE_ITEM:
            let l = null != e.changes ? e.changes.find((e) => e.key === P.gGk.ENTITY_TYPE) : null;
            if (null == l) return v.t["UZ+U3A"];
            switch (l.newValue) {
                case E.MESSAGE:
                    return v.t["PyEa+J"];
                case E.FORUM_POST:
                    return v.t.hCuAb1;
                default:
                    return v.t["UZ+U3A"];
            }
        case P.F_X.GUILD_HOME_REMOVE_ITEM:
            return v.t.kPReun;
        case P.F_X.SOUNDBOARD_SOUND_CREATE:
            return v.t["0PD83V"];
        case P.F_X.SOUNDBOARD_SOUND_UPDATE:
            return v.t.CM8n1w;
        case P.F_X.SOUNDBOARD_SOUND_DELETE:
            return v.t["kVz4/0"];
        case P.F_X.VOICE_CHANNEL_STATUS_CREATE:
            return v.t.MWjnU7;
        case P.F_X.VOICE_CHANNEL_STATUS_DELETE:
            return v.t.aS8Krq;
        case P.F_X.GUILD_MEMBER_VERIFICATION_UPDATE:
            return v.t["NUKUb+"];
        case P.F_X.GUILD_PROFILE_UPDATE:
            return v.t.Ed6hF1;
        case P.F_X.GUILD_MIGRATE_PIN_PERMISSION:
            return v.t["3Ne7MA"];
        case P.F_X.GUILD_MIGRATE_BYPASS_SLOWMODE_PERMISSION:
            return v.t["naflH+"];
        default:
            return null;
    }
}
function el(e) {
    switch (e) {
        case F.lx.GUILD_FEED_REMOVED:
            return v.intl.string(v.t["5G8ZD4"]);
        case F.lx.ACTIVE_CHANNELS_REMOVED:
            return v.intl.string(v.t["4YLtzC"]);
        case F.lx.PINNED:
            return v.intl.string(v.t["1QLRYb"]);
    }
    return null;
}
function er(e) {
    switch (e) {
        case F.lx.GUILD_FEED_REMOVED:
            return v.intl.string(v.t.S5kuWQ);
        case F.lx.ACTIVE_CHANNELS_REMOVED:
            return v.intl.string(v.t["8qpgcz"]);
        case F.lx.PINNED:
            return v.intl.string(v.t.CMweGA);
    }
    return null;
}
function ea(e, t) {
    switch (e) {
        case P.xBc.CREATE_INSTANT_INVITE:
            return v.intl.string(v.t.zJrgTG);
        case P.xBc.KICK_MEMBERS:
            return v.intl.string(v.t.pBNv6i);
        case P.xBc.BAN_MEMBERS:
            return v.intl.string(v.t.oTBA7N);
        case P.xBc.ADMINISTRATOR:
            return v.intl.string(v.t.PGvZqX);
        case P.xBc.MANAGE_CHANNELS:
            if (t.targetType === P.GaG.CHANNEL || t.targetType === P.GaG.CHANNEL_OVERWRITE)
                return v.intl.string(v.t.nAw15L);
            return v.intl.string(v.t["9qLtWs"]);
        case P.xBc.MANAGE_GUILD:
            return v.intl.string(v.t.QZRcfO);
        case P.xBc.VIEW_GUILD_ANALYTICS:
            return v.intl.string(v.t["rQJBE/"]);
        case P.xBc.VIEW_CREATOR_MONETIZATION_ANALYTICS:
            return v.intl.string(v.t["0lTLTv"]);
        case P.xBc.CHANGE_NICKNAME:
            return v.intl.string(v.t.dilOF6);
        case P.xBc.MANAGE_NICKNAMES:
            return v.intl.string(v.t["t+Ct5x"]);
        case P.xBc.MANAGE_ROLES:
            return v.intl.string(v.t["C8d+oG"]);
        case P.xBc.MANAGE_WEBHOOKS:
            return v.intl.string(v.t["/ADKmM"]);
        case P.xBc.CREATE_GUILD_EXPRESSIONS:
            return v.intl.string(v.t.HarVuP);
        case P.xBc.MANAGE_GUILD_EXPRESSIONS:
            return v.intl.string(v.t.bbuXIn);
        case P.xBc.VIEW_AUDIT_LOG:
            return v.intl.string(v.t.fZgLpA);
        case P.xBc.VIEW_CHANNEL:
            if (t.targetType === P.GaG.CHANNEL || t.targetType === P.GaG.CHANNEL_OVERWRITE)
                return v.intl.string(v.t["W/A4Qp"]);
            return v.intl.string(v.t.uV83yi);
        case P.xBc.SEND_MESSAGES:
            return v.intl.string(v.t.T32rkC);
        case P.xBc.SEND_TTS_MESSAGES:
            return v.intl.string(v.t.Mg7bku);
        case P.xBc.USE_APPLICATION_COMMANDS:
            return v.intl.string(v.t.shbR1a);
        case P.xBc.MANAGE_MESSAGES:
            return v.intl.string(v.t["6lU9xM"]);
        case P.xBc.EMBED_LINKS:
            return v.intl.string(v.t["969dEL"]);
        case P.xBc.ATTACH_FILES:
            return v.intl.string(v.t["3AS4UM"]);
        case P.xBc.READ_MESSAGE_HISTORY:
            return v.intl.string(v.t.l9ufaR);
        case P.xBc.MENTION_EVERYONE:
            return v.intl.string(v.t.Y78KGC);
        case P.xBc.USE_EXTERNAL_EMOJIS:
            return v.intl.string(v.t.BpBGZU);
        case P.xBc.USE_EXTERNAL_STICKERS:
            return v.intl.string(v.t["UeRs+b"]);
        case P.xBc.ADD_REACTIONS:
            return v.intl.string(v.t.yEoJAr);
        case P.xBc.CONNECT:
            return v.intl.string(v.t.S0W8Z5);
        case P.xBc.SPEAK:
            return v.intl.string(v.t["8w1tIR"]);
        case P.xBc.MUTE_MEMBERS:
            return v.intl.string(v.t["8EI30/"]);
        case P.xBc.DEAFEN_MEMBERS:
            return v.intl.string(v.t["9L47Fr"]);
        case P.xBc.MOVE_MEMBERS:
            return v.intl.string(v.t.YtjJPQ);
        case P.xBc.USE_VAD:
            return v.intl.string(v.t["08zAV7"]);
        case P.xBc.PRIORITY_SPEAKER:
            return v.intl.string(v.t.BVK71i);
        case P.xBc.STREAM:
            return v.intl.string(v.t.FlNoSV);
        case P.xBc.USE_SOUNDBOARD:
            return v.intl.string(v.t.Bco7NG);
        case P.xBc.USE_EXTERNAL_SOUNDS:
            return v.intl.string(v.t.pwaVJ6);
        case P.xBc.REQUEST_TO_SPEAK:
            return v.intl.string(v.t["5kicT2"]);
        case P.xBc.USE_EMBEDDED_ACTIVITIES:
            return v.intl.string(v.t.rLSGeh);
        case P.xBc.CREATE_EVENTS:
            return v.intl.string(v.t.qyjZua);
        case P.xBc.MANAGE_EVENTS:
            return v.intl.string(v.t.HIgA5a);
        case P.xBc.CREATE_PUBLIC_THREADS:
            return v.intl.string(v.t["25rKnX"]);
        case P.xBc.CREATE_PRIVATE_THREADS:
            return v.intl.string(v.t.QwbTSa);
        case P.xBc.SEND_MESSAGES_IN_THREADS:
            return v.intl.string(v.t.fTE74g);
        case P.xBc.MANAGE_THREADS:
            return v.intl.string(v.t.kEqgr7);
        case P.xBc.MODERATE_MEMBERS:
            return v.intl.string(v.t["+RL6pz"]);
        case P.xBc.SET_VOICE_CHANNEL_STATUS:
            return v.intl.string(v.t.VBwkUf);
        case P.xBc.SEND_POLLS:
            return v.intl.string(v.t.UMQ7Ww);
        case P.xBc.SEND_VOICE_MESSAGES:
            return v.intl.string(v.t.WlWSBT);
        case P.xBc.USE_EXTERNAL_APPS:
            return v.intl.string(v.t.TtA5rK);
        case P.xBc.PIN_MESSAGES:
            return v.intl.string(v.t.Y5BI39);
        case P.xBc.BYPASS_SLOWMODE:
            return v.intl.string(v.t.kqcjeV);
        case P.xBc.MANAGE_OFFICIAL_MESSAGES:
            return v.intl.string(v.t.Aj9ruN);
    }
    return null;
}
let ei = [
    P.F_X.MEMBER_PRUNE,
    P.F_X.MEMBER_DISCONNECT,
    P.F_X.MEMBER_MOVE,
    P.F_X.CHANNEL_POSITION_UPDATE,
    P.F_X.ROLE_POSITION_UPDATE,
    P.F_X.CREATOR_MONETIZATION_REQUEST_CREATED,
    P.F_X.CREATOR_MONETIZATION_TERMS_ACCEPTED,
];
function es(e, t) {
    let n = [];
    return (
        e.forEach((e) => {
            let l = (function (e, t) {
                    switch (e.targetType) {
                        case P.GaG.GUILD:
                        case P.GaG.GUILD_HOME:
                        case P.GaG.GUILD_PROFILE:
                            return t;
                        case P.GaG.CHANNEL:
                        case P.GaG.CHANNEL_OVERWRITE:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => L.A.getChannel(e),
                                (e) => (0, g.m1)(e, M.default, C.A, !0),
                            );
                        case P.GaG.USER:
                            return ed(
                                e,
                                P.gGk.NICK,
                                (e) => M.default.getUser(e),
                                (e) => e,
                            );
                        case P.GaG.ROLE:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => h.A.getRole(t.id, e),
                                (e) => e.name,
                            );
                        case P.GaG.ONBOARDING_PROMPT:
                            let n = ed(
                                e,
                                P.gGk.ID,
                                (e) => O.A.getOnboardingPrompt(e),
                                (e) => e.title,
                            );
                            return null == n || "" === n ? v.intl.string(v.t.ZNQyiR) : n;
                        case P.GaG.GUILD_ONBOARDING:
                        case P.GaG.GUILD_MEMBER_VERIFICATION:
                            return t;
                        case P.GaG.INVITE:
                            return ed(e, P.gGk.CODE, P.FXj);
                        case P.GaG.INTEGRATION:
                            return ed(
                                e,
                                P.gGk.TYPE,
                                (e) => k.A.integrations.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case P.GaG.WEBHOOK:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => k.A.webhooks.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case P.GaG.EMOJI:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => N.Ay.getGuildEmoji(t.id).find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case P.GaG.STICKER:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => D.A.getStickerById(e),
                                (e) => e.name,
                            );
                        case P.GaG.STAGE_INSTANCE:
                            return ed(
                                e,
                                P.gGk.TOPIC,
                                (e) => Object.values(m.A.getStageInstancesByGuild(t.id))?.find((t) => t.id === e),
                                (e) => e.topic,
                            );
                        case P.GaG.GUILD_SCHEDULED_EVENT:
                        case P.GaG.GUILD_SCHEDULED_EVENT_EXCEPTION:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => k.A.guildScheduledEvents.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case P.GaG.THREAD:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => k.A.threads.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case P.GaG.APPLICATION_COMMAND:
                            if (e.targetId === e.options.application_id) {
                                let t = k.A.integrations.find((t) => t.application?.id === e.targetId);
                                if (null != t) return t.name;
                                return e.targetId;
                            }
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => k.A.applicationCommands.find((t) => t.id === e),
                                (e) => {
                                    let t =
                                        null != e.name_localized && "" !== e.name_localized ? e.name_localized : e.name;
                                    return e.type === A.kc.CHAT ? `/\u2060${t}` : t;
                                },
                            );
                        case P.GaG.AUTO_MODERATION_RULE:
                            return ed(
                                e,
                                P.gGk.NAME,
                                (e) => k.A.automodRules.find((t) => t.id === e),
                                (e) => e.name,
                            );
                        case P.GaG.GUILD_SOUNDBOARD:
                            return ed(e, P.gGk.NAME, P.FXj);
                        case P.GaG.HOME_SETTINGS:
                            return ed(
                                e,
                                P.gGk.GUILD_ID,
                                (e) => S.h.getSettings(e),
                                () => v.intl.string(v.t.VbpLyU),
                                t.id,
                            );
                        case P.GaG.VOICE_CHANNEL_STATUS:
                            return ed(
                                e,
                                P.gGk.STATUS,
                                (e) => L.A.getChannel(e),
                                (e) => (0, g.m1)(e, M.default, C.A, !0),
                            );
                        default:
                            return (B.warn("Unknown targetType for log", e), null);
                    }
                })(e, t),
                r = M.default.getUser(e.userId);
            if (null != l || ei.includes(e.action)) {
                if (
                    null !=
                    (e = (e = (e = e.set("user", r)).set("target", l)).set(
                        "options",
                        (function (e) {
                            if (null != e.options) {
                                let t = { ...e.options };
                                switch (e.options.type) {
                                    case P.AO_.USER:
                                        t.subtarget = eA(
                                            e.options.id,
                                            (e) => M.default.getUser(e),
                                            (e) => p.Ay.getUserTag(e),
                                        );
                                        break;
                                    case P.AO_.ROLE:
                                        t.subtarget = eA(e.options.role_name, P.FXj);
                                }
                                if (
                                    (null != e.options.channel_id &&
                                        (t.channel = ed(
                                            e,
                                            "",
                                            (e) => L.A.getChannel(e),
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
                                        s()(x.default.extractTimestamp(l?.event_exception_id ?? "0")),
                                        "LL",
                                    );
                                }
                                return (
                                    (e.action === P.F_X.MEMBER_MOVE || e.action === P.F_X.MEMBER_DISCONNECT) &&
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
                            if (t.action === P.F_X.APPLICATION_COMMAND_PERMISSION_UPDATE) {
                                let t = e.newValue || e.oldValue;
                                switch (t.type) {
                                    case P.g0g.ROLE:
                                        e.subtarget = eA(
                                            t.id,
                                            (e) => h.A.getRole(n.id, e),
                                            (e) => e.name,
                                        );
                                        break;
                                    case P.g0g.USER:
                                        e.subtarget = eA(
                                            t.id,
                                            (e) => M.default.getUser(e),
                                            (e) => p.Ay.getUserTag(e),
                                        );
                                        break;
                                    case P.g0g.CHANNEL:
                                        t.id === a()(n.id).subtract(1).toString()
                                            ? (e.subtarget = v.intl.string(v.t.MSYhgh))
                                            : (e.subtarget = eA(
                                                  t.id,
                                                  (e) => L.A.getChannel(e),
                                                  (e) => (0, g.m1)(e, M.default, C.A, !0),
                                              ));
                                }
                                return e;
                            }
                            switch (e.key) {
                                case P.gGk.OWNER_ID:
                                    return e_(e, (e) => M.default.getUser(e));
                                case P.gGk.CHANNEL_ID:
                                case P.gGk.PARENT_ID:
                                case P.gGk.AFK_CHANNEL_ID:
                                case P.gGk.SYSTEM_CHANNEL_ID:
                                case P.gGk.RULES_CHANNEL_ID:
                                case P.gGk.PUBLIC_UPDATES_CHANNEL_ID:
                                    return e_(
                                        e,
                                        (e) => L.A.getChannel(e),
                                        (e) => (0, g.m1)(e, M.default, C.A, !0),
                                    );
                                case P.gGk.AFK_TIMEOUT:
                                    return e_(e, (e) => e / 60);
                                case P.gGk.BITRATE:
                                    return e_(e, (e) => e / 1e3);
                                case P.gGk.COLOR:
                                    return e_(e, (e) => (0, c.Hl)(e).toUpperCase());
                                case P.gGk.THEME_COLORS:
                                    return e_(
                                        e,
                                        (e) => `${(0, c.Hl)(e[0]).toUpperCase()}, ${(0, c.Hl)(e[1]).toUpperCase()}`,
                                    );
                                case P.gGk.MAX_AGE:
                                    return e_(e, (e) => {
                                        let t = f.Ay.getMaxAgeOptionByValue(e);
                                        return null !== t ? t.label : e;
                                    });
                                case P.gGk.PERMISSIONS: {
                                    let t = [],
                                        { added: n, removed: l } = eE(e.oldValue, e.newValue);
                                    if (n.length > 0) {
                                        let e = new R.QO(P.gGk.PERMISSIONS_GRANTED, null, n);
                                        t.push(e);
                                    }
                                    if (l.length > 0) {
                                        let e = new R.QO(P.gGk.PERMISSIONS_DENIED, null, l);
                                        t.push(e);
                                    }
                                    return t;
                                }
                                case P.gGk.PERMISSIONS_GRANTED:
                                case P.gGk.PERMISSIONS_DENIED: {
                                    let t = [],
                                        { added: n, removed: l } = eE(e.oldValue, e.newValue);
                                    if (n.length > 0) {
                                        let l = new R.QO(e.key, null, n);
                                        t.push(l);
                                    }
                                    if (l.length > 0) {
                                        let e = new R.QO(P.gGk.PERMISSIONS_RESET, l, l);
                                        t.push(e);
                                    }
                                    return t;
                                }
                                case P.gGk.FLAGS: {
                                    let t = [],
                                        { added: n, removed: l } = (function (e, t) {
                                            let n = "number" == typeof e ? e : 0,
                                                l = "number" == typeof t ? t : 0,
                                                r = _.VL(l, n),
                                                a = _.VL(n, l),
                                                i = [],
                                                s = [];
                                            for (let e of Object.values(F.lx))
                                                (_.Lt(r, e) && i.push(e), _.Lt(a, e) && s.push(e));
                                            return { added: i, removed: s };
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
                                case P.gGk.PREFERRED_LOCALE:
                                    return e_(e, (e) => {
                                        let t = (0, v.getAvailableLocales)().find((t) => t.value === e);
                                        return null != t ? t.name : null;
                                    });
                                case P.gGk.VIDEO_QUALITY_MODE:
                                    return e_(e, (e) =>
                                        e === P.K3c.FULL ? v.intl.string(v.t["7jOoJE"]) : v.intl.string(v.t.jjKYpu),
                                    );
                                case P.gGk.SYSTEM_CHANNEL_FLAGS:
                                    let l, r;
                                    return (
                                        (l = {
                                            [P.ogj.SUPPRESS_JOIN_NOTIFICATIONS]:
                                                P.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATIONS,
                                            [P.ogj.SUPPRESS_PREMIUM_SUBSCRIPTIONS]:
                                                P.gGk.SYSTEM_CHANNEL_FLAG_PREMIUM_SUBSCRIPTIONS,
                                            [P.ogj.SUPPRESS_GUILD_REMINDER_NOTIFICATIONS]:
                                                P.gGk.SYSTEM_CHANNEL_FLAG_REMINDER_NOTIFICATIONS,
                                            [P.ogj.SUPPRESS_JOIN_NOTIFICATION_REPLIES]:
                                                P.gGk.SYSTEM_CHANNEL_FLAG_JOIN_NOTIFICATION_REPLIES,
                                        }),
                                        (r = []),
                                        Object.values(P.ogj).forEach((t) => {
                                            let n = (e.oldValue & t) === t,
                                                a = (e.newValue & t) === t;
                                            if (n === a) return;
                                            let i = new R.QO(l[t], !n, !a);
                                            r.push(i);
                                        }),
                                        r
                                    );
                                case P.gGk.AUTO_MODERATION_ACTIONS:
                                    if (t.targetType === P.GaG.AUTO_MODERATION_RULE)
                                        return e_(
                                            e,
                                            (e) => e.map((e) => e.type),
                                            (e) => e.map(G.PZ).join(", "),
                                        );
                                    break;
                                case P.gGk.AUTO_MODERATION_EVENT_TYPE:
                                    if (t.targetType === P.GaG.AUTO_MODERATION_RULE) return e_(e, G.X3);
                                    break;
                                case P.gGk.AUTO_MODERATION_TRIGGER_TYPE:
                                    if (t.targetType === P.GaG.AUTO_MODERATION_RULE) return e_(e, G.nl);
                                    break;
                                case P.gGk.AUTO_MODERATION_TRIGGER_METADATA:
                                    if (t.targetType === P.GaG.AUTO_MODERATION_RULE)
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
                                case P.gGk.AUTO_MODERATION_ADD_KEYWORDS:
                                case P.gGk.AUTO_MODERATION_REMOVE_KEYWORDS:
                                case P.gGk.AUTO_MODERATION_ADD_REGEX_PATTERNS:
                                case P.gGk.AUTO_MODERATION_REMOVE_REGEX_PATTERNS:
                                case P.gGk.AUTO_MODERATION_ADD_ALLOW_LIST:
                                case P.gGk.AUTO_MODERATION_REMOVE_ALLOW_LIST:
                                    if (t.targetType === P.GaG.AUTO_MODERATION_RULE)
                                        return e_(e, (e) =>
                                            null != e && Array.isArray(e)
                                                ? e.map((e) => `'${e}'`).join(", ")
                                                : JSON.stringify(e),
                                        );
                                    break;
                                case P.gGk.AUTO_MODERATION_EXEMPT_CHANNELS:
                                    if (t.targetType === P.GaG.AUTO_MODERATION_RULE)
                                        return e_(
                                            e,
                                            (e) =>
                                                e
                                                    .map(L.A.getChannel)
                                                    .filter((e) => null != e)
                                                    .map((e) => (0, g.m1)(e, M.default, C.A, !0)),
                                            (e) =>
                                                null != e && e.length > 0 ? e.join(", ") : v.intl.string(v.t["K/EdV8"]),
                                        );
                                    break;
                                case P.gGk.AUTO_MODERATION_EXEMPT_ROLES:
                                    if (t.targetType === P.GaG.AUTO_MODERATION_RULE)
                                        return e_(
                                            e,
                                            (e) =>
                                                e
                                                    .map((e) => h.A.getRole(n.id, e))
                                                    .filter((e) => null != e)
                                                    .map((e) => e.name),
                                            (e) =>
                                                null != e && e.length > 0 ? e.join(", ") : v.intl.string(v.t["K/EdV8"]),
                                        );
                                    break;
                                case P.gGk.ROLE_IDS:
                                    if (t.targetType === P.GaG.INVITE)
                                        return e_(e, (e) =>
                                            e
                                                .map((e) => h.A.getRole(n.id, e))
                                                .filter((e) => null != e)
                                                .map((e) => ({ id: e.id, name: e.name })),
                                        );
                                    break;
                                case P.gGk.AVAILABLE_TAGS:
                                    return ec(e);
                                case P.gGk.APPLIED_TAGS:
                                    return eo(e, t);
                                case P.gGk.SCHEDULED_START_TIME:
                                case P.gGk.SCHEDULED_END_TIME:
                                    return e_(e, (e) => (0, U.i$)(s()(new Date(e)), "LLLL"));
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
        i = [],
        s = [];
    for (let e of Object.values(P.xBc)) (o.zy(r, e) && i.push(e), o.zy(a, e) && s.push(e));
    return { added: i, removed: s };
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
        r = L.A.getChannel(t.targetId),
        a = r?.parent_id != null ? L.A.getChannel(r.parent_id) : null,
        i = a?.availableTags ?? [],
        s = {};
    i.forEach((e) => {
        s[e.id] = { name: e.name, emojiId: e.emojiId, emojiName: e.emojiName };
    });
    let E = new Set(n),
        u = new Set(l),
        o = l.filter((e) => !E.has(e)),
        c = n.filter((e) => !u.has(e)),
        _ = [];
    for (let e of o) {
        let t = s[e] ?? { id: e, name: e };
        _.push(new R.QO(P.gGk.AVAILABLE_TAG_ADD, null, t));
    }
    for (let e of c) {
        let t = s[e] ?? { id: e, name: e };
        _.push(new R.QO(P.gGk.AVAILABLE_TAG_DELETE, null, t));
    }
    return _.length > 0 ? _ : e;
}
function ec(e) {
    let { oldValue: t, newValue: n } = e,
        l = Array.isArray(t) ? t : [],
        r = Array.isArray(n) ? n : [];
    if (0 === l.length && 0 === r.length) return e;
    let a = {},
        i = {};
    if (
        (l.forEach((e) => {
            a[e.id] = e;
        }),
        r.forEach((e) => {
            i[e.id] = e;
        }),
        l.length < r.length)
    ) {
        for (let e in i) if (null == a[e]) return new R.QO(P.gGk.AVAILABLE_TAG_ADD, null, eu(i[e]));
    }
    if (l.length > r.length) {
        for (let e in a) if (null == i[e]) return new R.QO(P.gGk.AVAILABLE_TAG_DELETE, null, eu(a[e]));
    }
    for (let e in a) {
        let t = a[e],
            n = i[e];
        if (n?.name !== t.name || n?.emoji_id !== t.emoji_id || n?.emoji_name !== t.emoji_name)
            return new R.QO(P.gGk.AVAILABLE_TAG_EDIT, eu(t), eu(n));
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
        i = n((r = r ?? e.targetId));
    if ((null != i && null != l && (a = l(i)), null == a)) {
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
