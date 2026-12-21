n.d(e, { Q: () => u });
var i = n(477900);
n(582128);
var a = n(192308),
    l = n(579872),
    s = n(104217),
    r = n(390248),
    o = n(705833);
let c = (0, n(945810).mj)({
    name: "2026-12-per-upload-sensitive-media-feedback",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var d = n(146587);
function u(t, e) {
    if (
        ((0, r.hv)({ action: r.rY.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_BUTTON_CLICKED, messageId: e, channelId: t }),
        !o.A.canSubmitFpReport(e))
    ) {
        (l.A.show({
            title: d.intl.string(d.t["iS/eFN"]),
            body: d.intl.string(d.t.YrjcgR),
            confirmText: d.intl.string(d.t.BddRzS),
        }),
            s.A.disableFalsePositiveButton(t, e));
        return;
    }
    let u = (function (t) {
        let e = t > 1,
            { enabled: n } = c.getConfig({ location: "handleSenderFalsePositiveFlow" }, { autoTrackExposure: e });
        return e && n;
    })(o.A.getFpMessageInfo(e).attachments.length);
    (0, a.mM)(async () => {
        let { default: a } = await n(269856);
        return (n) => (0, i.jsx)(a, { channelId: t, messageId: e, requiresSelection: u, ...n });
    });
}
