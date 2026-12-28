var i = n(991690),
    r = n(91242),
    a = n(373677),
    s = n(165610);
let l = { type: i.U.APP_CHANNEL, channelId: "0" },
    o = { type: i.U.OVERLAY, ticketChannelId: "0" };
function d(e) {
    return (e.type === i.U.APP_CHANNEL || e.type === i.U.VOICE_CHANNEL) && "0" === e.channelId;
}
function u(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.U.APP_CHANNEL,
        n = arguments.length > 2 ? arguments[2] : void 0,
        r = (0, a.BR)(t);
    return r === i.U.APP_CHANNEL && null == e && null == n
        ? l
        : { type: r, channelId: "0", ...(null != e && { guildId: e }), ...(null != n && { instanceKey: n }) };
}
function c(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : r.A.getAllFrames();
    return t.filter((t) => t.applicationId === e && d(t.surface));
}
let _ = new Map();
function E(e) {
    let t = c(e),
        n = _.get(e);
    return (
        t.find((e) => {
            let { id: t } = e;
            return t === n;
        }) ??
        t.find(s.x1) ??
        t[0]
    );
}
function f(e) {
    return r.A.getFrame((0, s.VA)(e, o));
}
n.d(
    t,
    {},
    {
        Mm: c,
        NB: function (e) {
            let t = E(e);
            if ((0, s.x1)(t)) return t;
            let n = f(e);
            return (0, s.x1)(n)
                ? n
                : r.A.getAllFrames().find((t) => (0, s.x1)(t) && t.applicationId === e && t.surface.type === i.U.MAIN);
        },
        Op: u,
        Q5: d,
        Rc: E,
        Th: f,
        UT: function (e) {
            return e.surface.type === i.U.OVERLAY && "0" === e.surface.ticketChannelId;
        },
        _n: function (e) {
            return ("instanceKey" in e.surface ? e.surface.instanceKey : null) ?? null;
        },
        jS: function (e) {
            return e?.install_scope === "guild" ? e.guild_id : void 0;
        },
        p$: o,
        sY: function (e, t, n) {
            _.set(e, (0, s.VA)(e, u(void 0, t, n)));
        },
    },
);
