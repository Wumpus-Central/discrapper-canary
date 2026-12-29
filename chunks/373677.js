var i = n(991690),
    r = n(951178);
let a = [
        { type: i.U.APP_CHANNEL, declaredBy: r.q7.APP_CHANNEL },
        { type: i.U.VOICE_CHANNEL, declaredBy: r.q7.VOICE_CHANNEL },
        { type: i.U.MAIN, declaredBy: r.q7.ACTIVITY },
    ],
    s = [i.U.APP_CHANNEL];
function l(e) {
    let t = a
        .filter((t) => {
            let { declaredBy: n } = t;
            return e?.includes(n) === !0;
        })
        .map((e) => {
            let { type: t } = e;
            return t;
        });
    return t.length > 0 ? t : s;
}
function o(e, t) {
    return null != e && t.includes(e) ? e : (t[0] ?? i.U.APP_CHANNEL);
}
let d = [i.U.APP_CHANNEL];
function u(e, t, n) {
    return t !== i.U.APP_CHANNEL || n.length < 2 ? null : null != e && n.includes(e) ? e : n[0];
}
n.d(
    t,
    {},
    {
        BR: function (e) {
            return e === i.U.MAIN ? i.U.APP_CHANNEL : e;
        },
        Hc: function (e) {
            return a.some((t) => {
                let { declaredBy: n } = t;
                return e.includes(n);
            });
        },
        PH: o,
        hH: u,
        hR: l,
        hv: function (e, t, n, i, r) {
            let a = r?.frameSurface != null && t.includes(r.frameSurface) ? r.frameSurface : null,
                s = o(e?.frameSurface ?? a, t);
            if (i.length > 0)
                return {
                    frameSurface: s,
                    view:
                        i.find((t) => {
                            let { id: n } = t;
                            return n === e?.view;
                        }) ??
                        (r?.view != null
                            ? i.find((e) => {
                                  let { id: t } = e;
                                  return t === r.view?.id;
                              })
                            : void 0) ??
                        i[0],
                    appChannel: null,
                };
            let l = r?.appChannel != null && n.includes(r.appChannel) ? r.appChannel : null,
                d = u(e?.appChannel ?? l, s, n);
            return { frameSurface: s, view: null, appChannel: d };
        },
        ku: function (e, t) {
            return t.length > 0 ? d : l(e);
        },
    },
);
