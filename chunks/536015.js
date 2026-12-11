e.d(s, { default: () => l, K: () => o });
var n = e(477900);
e(582128);
var i = e(192308),
    c = e(38145),
    a = e(87719),
    r = e(831318),
    d = e(146587);
function o(t) {
    let { onSubscribeFinish: s, stackingBehavior: c } = t;
    (0, i.mM)(
        async () => {
            let { default: t } = await Promise.resolve().then(e.bind(e, 536015));
            return (e) => (0, n.jsx)(t, { onSubscribeFinish: s, ...e });
        },
        { stackingBehavior: c },
    );
}
function l(t) {
    let { onClose: s, ...e } = t;
    return (0, n.jsx)(r.A, {
        title: d.intl.string(d.t.reVc0M),
        subtitle: d.intl.string(d.t.KckEj7),
        graphic: {
            src: "https://cdn.discordapp.com/assets/content/47cc9b4a38d020f9f0bf747920f0a9b0d02109a9eb9a15510e7a08b7fb106350.svg",
            type: "image",
        },
        onSecondaryClick: () => {
            ((0, i.s7)(), (0, c.M)(), (0, a.x)(s));
        },
        secondaryCTA: d.intl.string(d.t.PcTCB7),
        onClose: s,
        ...e,
    });
}
