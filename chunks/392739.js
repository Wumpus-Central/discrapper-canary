let r = new Map(),
    l = new Map(),
    i = new Map();
function s(e, t, n) {
    a(e, t);
    let r = setTimeout(() => e.delete(t), 1e4);
    e.set(t, { ...n, timer: r });
}
function a(e, t) {
    let n = e.get(t);
    null != n && (clearTimeout(n.timer), e.delete(t));
}
function o(e, t) {
    s(i, t, { projectId: e });
}
n.d(
    t,
    {},
    {
        RP: function (e) {
            for (let [t, n] of [...r]) n.projectId === e && (r.delete(t), clearTimeout(n.timer), n.resolve(null));
            for (let t of [l, i]) for (let [n, r] of [...t]) r.projectId === e && a(t, n);
        },
        bm: function (e, t) {
            let n = r.get(t);
            null != n && (clearTimeout(n.timer), n.resolve(null));
            let i = l.get(t);
            return null != i
                ? (a(l, t), o(e, t), Promise.resolve({ uploadToken: i.uploadToken }))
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
                i.has(t) || s(l, t, { uploadToken: n, projectId: e });
                return;
            }
            (r.delete(t), clearTimeout(a.timer), o(e, t), a.resolve({ uploadToken: n }));
        },
    },
);
