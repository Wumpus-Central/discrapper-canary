let r = new Map(),
    l = new Map(),
    s = new Map();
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
    i(s, t, { projectId: e });
}
n.d(
    t,
    {},
    {
        RP: function (e) {
            for (let [t, n] of [...r]) n.projectId === e && (r.delete(t), clearTimeout(n.timer), n.resolve(null));
            for (let t of [l, s]) for (let [n, r] of [...t]) r.projectId === e && a(t, n);
        },
        bm: function (e, t) {
            let n = r.get(t);
            null != n && (clearTimeout(n.timer), n.resolve(null));
            let s = l.get(t);
            return null != s
                ? (a(l, t), o(e, t), Promise.resolve({ uploadToken: s.uploadToken }))
                : new Promise((n) => {
                      let l = setTimeout(() => {
                          (r.delete(t), n(null));
                      }, 5e3);
                      r.set(t, { resolve: n, timer: l, projectId: e });
                  });
        },
        n1: function (e, t, n) {
            let a = r.get(t);
            if (null == a) {
                s.has(t) || i(l, t, { uploadToken: n, projectId: e });
                return;
            }
            (r.delete(t), clearTimeout(a.timer), o(e, t), a.resolve({ uploadToken: n }));
        },
    },
);
