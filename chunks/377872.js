var n = r(485160);
r.d(
    t,
    {},
    {
        K: class {
            constructor(e) {
                this.ref = e;
            }
            getItemRect(e) {
                let t = this.ref.current;
                if (!t) return null;
                let r = null != e ? (0, n.au)(this.ref, e) : null;
                if (!r) return null;
                let i = t.getBoundingClientRect(),
                    a = r.getBoundingClientRect();
                return {
                    x: a.left - i.left - t.clientLeft + t.scrollLeft,
                    y: a.top - i.top - t.clientTop + t.scrollTop,
                    width: a.width,
                    height: a.height,
                };
            }
            getContentSize() {
                let e = this.ref.current;
                return { width: e?.scrollWidth ?? 0, height: e?.scrollHeight ?? 0 };
            }
            getVisibleRect() {
                let e = this.ref.current;
                return {
                    x: e?.scrollLeft ?? 0,
                    y: e?.scrollTop ?? 0,
                    width: e?.clientWidth ?? 0,
                    height: e?.clientHeight ?? 0,
                };
            }
        },
    },
);
