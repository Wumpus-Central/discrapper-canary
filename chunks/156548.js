var l = n(582128),
    r = n(621466),
    i = n(976860),
    a = n(475815);
function s(e) {
    return null == e ? null : document.querySelector(`[data-frame-id="${CSS.escape(e)}"]`);
}
function u() {
    let e = document,
        t = e.fullscreenElement ?? e.webkitFullscreenElement ?? e.mozFullScreenElement ?? e.msFullscreenElement ?? null;
    return (0, r.vq)(t, HTMLElement) && t.hasAttribute("data-frame-id") ? t : null;
}
function o() {
    return u()?.getAttribute("data-frame-id") ?? null;
}
function c(e) {
    return null != e && o() === e;
}
let d = !1;
function f(e) {
    if (!c(e)) return;
    let t = s(e);
    null != t && (0, a.sP)(t);
}
function m(e) {
    return (0, a.a3)(document, e);
}
n.d(
    t,
    {},
    {
        BL: f,
        U8: function (e) {
            let t = s(e);
            null != t &&
                (0, a.Ub)(t) &&
                (c(e)
                    ? (0, a.sP)(t)
                    : ((function () {
                          if (d) return;
                          d = !0;
                          let e = (0, i.JK)(),
                              { pathname: t } = e.location;
                          e.listen((e) => {
                              let n = e.pathname !== t;
                              t = e.pathname;
                              let l = o();
                              n && null != l && f(l);
                          });
                      })(),
                      (0, a.tl)(t)));
        },
        YQ: function () {
            return l.useSyncExternalStore(m, u);
        },
        cR: function (e) {
            return l.useSyncExternalStore(m, () => c(e));
        },
        fl: s,
    },
);
