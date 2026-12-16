var i = n(991690);
function r(e) {
    if (null != e)
        switch (e.type) {
            case i.U.MAIN:
            case i.U.APP_CHANNEL:
            case i.U.VOICE_CHANNEL:
            case i.U.INTERACTION_MODAL:
                return e.channelId;
            case i.U.DEMO:
            case i.U.OVERLAY:
            default:
                return;
        }
}
n.d(
    t,
    {},
    {
        A: r,
        V: function (e) {
            return e.type === i.U.OVERLAY ? e.ticketChannelId : r(e);
        },
    },
);
