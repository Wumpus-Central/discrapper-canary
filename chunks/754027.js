var i = n(991690),
    r = n(91242),
    a = n(373677),
    s = n(165610);
let l = { type: i.U.APP_CHANNEL, channelId: "0" },
    o = { type: i.U.OVERLAY, ticketChannelId: "0" };
function d(e) {
    return (e.type === i.U.APP_CHANNEL || e.type === i.U.VOICE_CHANNEL) && "0" === e.channelId;
}
function c(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.U.APP_CHANNEL,
        n = arguments.length > 2 ? arguments[2] : void 0,
        r = (0, a.BR)(t);
    return r === i.U.APP_CHANNEL && null == e && null == n
        ? l
        : { type: r, channelId: "0", ...(null != e && { guildId: e }), ...(null != n && { instanceKey: n }) };
}
function u(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : r.A.getAllFrames();
    return t.filter((t) => t.applicationId === e && d(t.surface));
}
let _ = new Map();
n.d(
    t,
    {},
    {
        Mm: u,
        Op: c,
        Q5: d,
        Rc: function (e) {
            let t = u(e),
                n = _.get(e);
            return (
                t.find((e) => {
                    let { id: t } = e;
                    return t === n;
                }) ??
                t.find(s.x1) ??
                t[0]
            );
        },
        Th: function (e) {
            let t = r.A.getFrame((0, s.VA)(e, s.ZN));
            return null != t && null == (0, s.zB)(t) ? t : void 0;
        },
        UT: function (e) {
            return e.surface.type === i.U.OVERLAY && null == (0, s.zB)(e);
        },
        Vt: function (e) {
            return _.get(e);
        },
        _n: function (e) {
            return ("instanceKey" in e.surface ? e.surface.instanceKey : null) ?? null;
        },
        jS: function (e) {
            return e?.install_scope === "guild" ? e.guild_id : void 0;
        },
        p$: o,
        sY: function (e, t, n) {
            _.set(e, (0, s.VA)(e, c(void 0, t, n)));
        },
    },
);
