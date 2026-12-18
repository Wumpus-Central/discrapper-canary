n.d(t, { x: () => h, A: () => E });
var l,
    i = n(477900),
    s = n(582128),
    r = n(503698),
    o = n.n(r),
    a = n(73153),
    c = n(900210),
    u = n(297494);
let d = [
        { load: () => n.e(277339).then(n.t.bind(n, 420054, 19)) },
        { load: () => n.e(517087).then(n.t.bind(n, 44194, 19)) },
        { load: () => n.e(4289).then(n.t.bind(n, 141208, 19)) },
        { load: () => n.e(366414).then(n.t.bind(n, 33565, 19)) },
        { load: () => n.e(331165).then(n.t.bind(n, 414956, 19)) },
        { load: () => n.e(158541).then(n.t.bind(n, 221340, 19)) },
        { load: () => n.e(910169).then(n.t.bind(n, 710208, 19)) },
        { load: () => n.e(276601).then(n.t.bind(n, 333984, 19)) },
        { load: () => n.e(623997).then(n.t.bind(n, 851404, 19)) },
        { load: () => n.e(91770).then(n.t.bind(n, 95553, 19)) },
        { load: () => n.e(109302).then(n.t.bind(n, 16341, 19)) },
        { load: () => n.e(196515).then(n.t.bind(n, 178862, 19)) },
        { load: () => n.e(674149).then(n.t.bind(n, 965892, 19)) },
        { load: () => n.e(484163).then(n.t.bind(n, 211342, 19)) },
        { load: () => n.e(252029).then(n.t.bind(n, 714316, 19)) },
        { load: () => n.e(667133).then(n.t.bind(n, 821644, 19)) },
        { load: () => n.e(684765).then(n.t.bind(n, 51244, 19)) },
        { load: () => n.e(235583).then(n.t.bind(n, 668994, 19)) },
    ],
    m = async function (e, t, n) {
        arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        let l = d[(0, u.H)(`${e}${t}${n}`) % d.length];
        return await l.load();
    };
var f = n(60317);
n(652215);
var g = n(631612),
    h = (((l = {})[(l.NORMAL = 20)] = "NORMAL"), (l[(l.LARGE = 32)] = "LARGE"), l);
function E(e) {
    let { className: t, effect: l, onComplete: r, onStart: u, emojiSize: d = 20 } = e,
        h = s.useRef(null),
        E = 7.5 * d,
        p = (E + d) / 2,
        I = `translateY(${p}px)`;
    return (
        s.useEffect(() => {
            let e;
            if (null != l)
                return (
                    !(async function () {
                        if (null != h.current) {
                            let t = await (async function (e) {
                                    let { effect: t } = e,
                                        n = await m(t.channelId, t.messageId ?? "", t.emoji.name),
                                        l = await (0, f.f)(
                                            t.cacheKey ?? `${t.channelId}:${t.messageId}:${t.emoji.name}`,
                                            t.url,
                                            n,
                                            t.color,
                                        );
                                    return ((l.assets[0].p = t.url), l);
                                })({ effect: l }),
                                { default: i } = await n.e(996382).then(n.t.bind(n, 883885, 23));
                            null != h.current &&
                                ((e = i.loadAnimation({
                                    container: h.current,
                                    renderer: "svg",
                                    loop: !1,
                                    autoplay: !0,
                                    animationData: t,
                                })),
                                null != u && e.addEventListener("DOMLoaded", u),
                                e.addEventListener("complete", () => {
                                    (r?.(), e.destroy());
                                }),
                                null != l.channelId &&
                                    null != l.messageId &&
                                    null != l.emoji &&
                                    l.key === c.W.HOVER &&
                                    a.h.dispatch({
                                        type: "BURST_REACTION_ANIMATION_ADD",
                                        channelId: l.channelId,
                                        messageId: l.messageId,
                                        emoji: l.emoji,
                                        animation: e,
                                    }));
                        }
                    })(),
                    () => {
                        null != e && e.destroy();
                    }
                );
        }, [r, u, l, d]),
        (0, i.jsx)("div", {
            className: g.Y,
            children: (0, i.jsx)("div", {
                className: o()(g.Q, t),
                style: { transform: I, height: E, width: E },
                ref: h,
            }),
        })
    );
}
