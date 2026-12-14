let r = new Map(),
    s = new Map(),
    l = new Map();
function i(e, t, n) {
    a(e, t);
    let r = setTimeout(() => e.delete(t), 1e4);
    e.set(t, { ...n, timer: r });
}
function a(e, t) {
    let n = e.get(t);
    null != n && (clearTimeout(n.timer), e.delete(t));
}
function o(e, t) {
    i(l, t, { projectId: e });
}
n.d(
    t,
    {},
    {
        RP: function (e) {
            for (let [t, n] of [...r]) n.projectId === e && (r.delete(t), clearTimeout(n.timer), n.resolve(null));
            for (let t of [s, l]) for (let [n, r] of [...t]) r.projectId === e && a(t, n);
        },
        bm: function (e, t) {
            let n = r.get(t);
            null != n && (clearTimeout(n.timer), n.resolve(null));
            let l = s.get(t);
            return null != l
                ? (a(s, t), o(e, t), Promise.resolve({ uploadToken: l.uploadToken }))
                : new Promise((n) => {
                      let s = setTimeout(() => {
                          (r.delete(t), n(null));
                      }, 5e3);
                      r.set(t, { resolve: n, timer: s, projectId: e });
                  });
        },
        n1: function (e, t, n) {
            let a = r.get(t);
            if (null == a) {
                l.has(t) || i(s, t, { uploadToken: n, projectId: e });
                return;
            }
            (r.delete(t), clearTimeout(a.timer), o(e, t), a.resolve({ uploadToken: n }));
        },
    },
);
