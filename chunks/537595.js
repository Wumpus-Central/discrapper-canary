a(321073);
var n = a(73153);
a.d(
    t,
    {},
    {
        r: class {
            cleanups = [];
            add(e) {
                this.cleanups.push(e);
            }
            subscribe(e, t) {
                (n.h.subscribe(e, t), this.add(() => n.h.unsubscribe(e, t)));
            }
            listen(e, t) {
                (e.addChangeListener(t), this.add(() => e.removeChangeListener(t)));
            }
            clear() {
                let e = this.cleanups;
                for (let t of ((this.cleanups = []), e.reverse())) t();
            }
        },
    },
);
