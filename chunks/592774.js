let i;
var a = t(309010);
function d() {
    let e = a.Ay.getVoiceChannelId();
    e !== i?.channelId && (i = null != e ? { channelId: e } : void 0);
}
(a.Ay.addChangeListener(d),
    d(),
    t.d(
        n,
        {},
        {
            $: function (e) {
                return i?.channelId === e ? i : void 0;
            },
            h: function (e, n) {
                null != e && e === i && (e.reportId = n);
            },
        },
    ));
