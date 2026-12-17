n(321073);
var i = n(887924),
    r = n(626584);
class a {
    tasks = [];
    enqueue(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            n = () => {
                let e = this.tasks.indexOf(i);
                (-1 !== e && this.tasks.splice(e, 1), i.stop(), t.onCancel?.());
            },
            i = { run: e, options: t, stop: () => t.signal?.removeEventListener("abort", n) };
        t.signal?.aborted ? t.onCancel?.() : (this.tasks.push(i), t.signal?.addEventListener("abort", n, { once: !0 }));
    }
    dequeue() {
        let e = this.tasks.shift();
        return (e?.stop(), e?.run);
    }
    filter(e) {
        return this.tasks
            .filter((t) =>
                Object.entries(e).every((e) => {
                    let [n, i] = e;
                    return t.options[n] === i;
                }),
            )
            .map((e) => e.run);
    }
    get size() {
        return this.tasks.length;
    }
}
class s extends i.A {
    constructor() {
        super({ concurrency: 5, intervalCap: 10, interval: 2e3, queueClass: a });
    }
    fetch(e, t, n) {
        let i = () => {},
            r = new Promise((e, t) => {
                i = () => {
                    void 0 !== n ? e(n) : t(Object.assign(Error("Message link lookup cancelled"), { code: "ABORTED" }));
                };
            });
        return Promise.race([
            this.add(e, {
                signal: t,
                onCancel: () => {
                    (i(), this.isPaused ? 0 === this.size && (this.start(), this.pause()) : this.start());
                },
            }),
            r,
        ]);
    }
}
let l = new r.A("codedLinkQueue"),
    o = new s(),
    d = new s();
(new s(),
    o.on("add", () => {
        o.size > 0 && l.warn("Message link fetch queue backlog:", o.size);
    }),
    n.d(
        t,
        {},
        {
            fZ: function (e, t) {
                return o.fetch(e, t);
            },
            qF: function (e, t, n) {
                return d.fetch(e, t, n);
            },
        },
    ));
