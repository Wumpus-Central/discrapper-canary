var i = n(582128),
    r = n(287809),
    a = n(485389),
    s = n(681438);
let l = { accountId: void 0, eligible: !1, ready: !1 },
    o = new Map();
function d(e) {
    let t = r.default.getCurrentUser(),
        n = (0, a.L)(t) ? t?.id : void 0,
        i = null != n && (0, s.ru)(e.channel),
        l = null != n && (0, s.xt)(),
        o = e.value;
    if (n !== o.accountId || i !== o.eligible || l !== o.ready)
        for (let t of ((e.value = { accountId: n, eligible: i, ready: l }), e.listeners)) t();
}
function u(e) {
    let t = i.useCallback(
            (t) =>
                null == e
                    ? () => {}
                    : (function (e, t) {
                          let n = o.get(e.id);
                          if (null == n) {
                              let t = { channel: e, value: l, listeners: new Set(), stop: () => {} },
                                  a = r.default.getCurrentUser();
                              function i() {
                                  let e = r.default.getCurrentUser();
                                  a !== e && ((a = e), d(t));
                              }
                              let u = (0, s.X6)(() => d(t));
                              (r.default.addChangeListener(i),
                                  (t.stop = () => {
                                      (r.default.removeChangeListener(i), u());
                                  }),
                                  o.set(e.id, t),
                                  d((n = t)));
                          } else n.channel !== e && ((n.channel = e), d(n));
                          return (
                              n.listeners.add(t),
                              () => {
                                  (n.listeners.delete(t),
                                      queueMicrotask(() => {
                                          0 === n.listeners.size && o.get(e.id) === n && (n.stop(), o.delete(e.id));
                                      }));
                              }
                          );
                      })(e, t),
            [e],
        ),
        n = i.useCallback(() => (null == e ? l : (o.get(e.id)?.value ?? l)), [e]);
    return i.useSyncExternalStore(t, n);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            return u(e).eligible;
        },
        r: u,
    },
);
