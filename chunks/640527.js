r.d(t, { A: () => m });
var n = r(582128),
    a = r(855986),
    i = r(626584),
    o = r(287809),
    l = r(542674),
    s = r(655130),
    c = r(170418);
let d = new (class {
        parse;
        inputs = new Map();
        views = new Map();
        constructor(e = l.lJ) {
            this.parse = e;
        }
        prepare(e, t, r) {
            let n = this.views.get(e);
            if (n?.ownerId === t && n?.name === r) return !1;
            null != n && n.readers.delete(e);
            let a = `${t ?? "anonymous"}:${r}`,
                i = this.inputs.get(a);
            return (
                null == i && (i = { ownerId: t, name: r, title: this.parse(r), readers: new Set() }),
                i.readers.add(e),
                this.inputs.delete(a),
                this.inputs.set(a, i),
                this.views.set(e, i),
                this.prune(),
                null == n || n.title !== i.title || n.ownerId !== t
            );
        }
        get(e, t, r) {
            let n = this.views.get(e);
            return n?.ownerId === t && n?.name === r ? n.title : void 0;
        }
        release(e, t) {
            let r = this.views.get(e);
            null != r && r.ownerId === t && (r.readers.delete(e), this.views.delete(e), this.prune());
        }
        prune() {
            for (let [e, t] of this.inputs) {
                if (this.inputs.size <= 256) break;
                0 === t.readers.size && this.inputs.delete(e);
            }
        }
    })(),
    u = new Set(),
    p = new i.A("CapThreadTitlePresentation");
function _(e) {
    return (
        u.add(e),
        () => {
            u.delete(e);
        }
    );
}
function h() {
    return () => {};
}
function m(e, t) {
    let [r] = n.useState(() => Symbol("threadTitle")),
        i = (0, a.bG)([o.default], () => o.default.getCurrentUser()?.id),
        l = (0, a.bG)(
            [s.A],
            () => {
                let r = null == e ? void 0 : s.A.getThreadSignals(e);
                return r?.titleName === t ? r.title : void 0;
            },
            [e, t],
        ),
        m = n.useCallback(() => d.get(r, i, t), [r, i, t]),
        g = n.useSyncExternalStore(null == l ? _ : h, m);
    return (
        n.useLayoutEffect(() => {
            if (null == l) {
                try {
                    d.prepare(r, i, t) &&
                        (function () {
                            for (let e of u) e();
                        })();
                } catch (e) {
                    p.error("Unable to prepare conversation title", e);
                }
                return () => d.release(r, i);
            }
        }, [r, i, t, l]),
        l ?? g ?? c.v
    );
}
