a.d(
    t,
    {},
    {
        b: class {
            timeout;
            deadline;
            onTick;
            constructor(e) {
                this.onTick = e;
            }
            schedule(e) {
                let t,
                    a = Date.now();
                for (let n of e) Number.isFinite(n) && n > a && (null == t || n < t) && (t = n);
                t === this.deadline ||
                    (this.clear(),
                    null != t &&
                        ((this.deadline = t),
                        (this.timeout = setTimeout(
                            () => {
                                ((this.timeout = void 0),
                                    (this.deadline = void 0),
                                    Date.now() < t ? this.schedule([t]) : this.onTick());
                            },
                            Math.min(t - a, 0x7fffffff),
                        ))));
            }
            clear() {
                (clearTimeout(this.timeout), (this.timeout = void 0), (this.deadline = void 0));
            }
        },
    },
);
